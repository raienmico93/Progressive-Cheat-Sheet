import { type Components } from "../../../../components/Documentation"
/*
import styled from "styled-components";

const p1: React.ReactNode = <><p>This element has width of 100px</p></>

const p2: React.ReactNode = <>
    <p id='p1'>This element has width of 50%</p>
    <p id='p2'>This element has width of 15em</p>
    <p id='p3'>This element has width of 50vw</p>
    <p id='p4'>This element has full width</p>
</>

const w1: string = `p {
    background-color: yellow;
    width: 100px;
}`
const W1 = styled.div`${w1}`

const w2: string = `p { background-color: yellow; }

#p1 { width: 50% }
#p2 { width: 15em }
#p3 { width: 50vw }
#p4 { width: auto }`
const W2 = styled.div`${w2}`

const p3: React.ReactNode = <><p>This element has height of 100px</p></>

const p4: React.ReactNode = <>
    <p id='p1'>This element has height of 50%</p>
    <p id='p2'>This element has height of 10em</p>
    <p id='p3'>This element has height of 20vh</p>
    <p id='p4'>This element has full height</p>
</>

const h1: string = `p {\n    background-color: yellow;\n    height: 100px;\n}`
const H1 = styled.div`${h1}`

const h2: string = `#p1 {\n    background-color: pink;\n    height: 50%;\n}
#p2 {\n    background-color: lightyellow;\n    height: 10em;\n}
#p3 {\n    background-color: lightgreen;\n    height: 20vw;\n}
#p4 {\n    background-color: lightblue;\n    height: auto;\n}`
const H2 = styled.div`${h2}`
*/

export const CSSWidth: Components[] = [
    {
        title: "CSS Width",
        definitions: [
            "CSS width is a property that sets the width of an element's content area, controlling how wide the element appears in the layout.",
            "In the CSS box model, width specifies the horizontal size of the content box. With default box-sizing: content-box, the total rendered width includes width plus padding, border, and scrollbar (if any). With border-box, width includes padding and border.",
            "Think of width as the horizontal space an element occupies on the page. You can set it to a fixed value like 300px, a percentage of its parent, or let it be automatic."
        ],
        lists: [
            // Core Concept 1: Width Property (Basic)
            {
                title: 'Width Property (Basic)',
                definitions: [
                    "The width property sets the width of an element's content area.",
                    "Syntax: width: <length> | <percentage> | auto | fit-content | min-content | max-content | etc. The default value is auto. It applies to block-level and replaced elements, and to flex/grid items (where auto behaves differently).",
                    "Width is like setting the horizontal size of a box on a webpage. You can choose a specific size (like 200px), a relative size (like 50%), or let the browser decide (auto)."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'General syntax',
                                    code: `width: auto;\nwidth: 300px;\nwidth: 50%;\nwidth: 20em;\nwidth: 50vw;\nwidth: fit-content;\nwidth: min-content;\nwidth: max-content;`,
                                    explanations: [
                                        "auto: browser calculates width based on content and available space.",
                                        "300px: fixed width in pixels.",
                                        "50%: half the width of the containing block.",
                                        "20em: relative to the font size of the element.",
                                        "50vw: 50% of the viewport width.",
                                        "fit-content: shrink-to-fit based on content but not exceed available space.",
                                        "min-content: intrinsic minimum width (e.g., longest word).",
                                        "max-content: intrinsic maximum width (the width the content would take if no wrapping)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Setting a fixed width',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Fixed Width</div>`,
                                        explanation: 'A div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {\n    width: 300px;\n    background-color: lightblue;\n}`,
                                        explanation: 'The div is exactly 300px wide (content width). The background only covers the content area if box-sizing is content-box; but background extends to padding/border if any.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:"300px",backgroundColor: "lightblue"}}>Fixed Width</div>,
                                    explanations: [
                                        "The element is 300px wide.",
                                        "If the container is wider, the element does not stretch beyond 300px.",
                                        "If the container is narrower, the element may overflow unless overflow is handled."
                                    ]
                                }
                            },
                            {
                                description: 'Using percentage width',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">\n    <div class="half">50% Width</div>\n</div>`,
                                        explanation: 'Container with a child div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {\n    width: 600px;\n    background-color: #eee;\n}\n.half {\n    width: 50%;\n    background-color: lightgreen;\n}`,
                                        explanation: 'The child div is 50% of the container width (300px).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:'600px',backgroundColor:'#eee'}}><div style={{width:'50%',backgroundColor:'lightgreen'}}>50% Width</div></div>,
                                    explanations: [
                                        "The child is 300px wide because 50% of 600px = 300px.",
                                        "As the container width changes, the child width scales proportionally."
                                    ]
                                }
                            },
                            {
                                description: 'Auto width block element',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="block">Auto Width</div>`,
                                        explanation: 'A block div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.block {
    background-color: lightcoral;
    /* width is auto by default */
}`,
                                        explanation: 'The div has no explicit width, so it stretches to fill its parent container.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{backgroundColor:'lightcoral'}}>Auto Width</div>,
                                    explanations: [
                                        "The element takes up the full available width of its parent because block-level elements have auto width that fills the containing block.",
                                        "This is the default behavior."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Setting a fixed width for a sidebar or navigation menu.",
                            "Using percentage width for a two-column layout that adjusts on resize.",
                            "Letting a paragraph stretch to full container width by default (auto)."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Setting width on an inline element',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {\n    width: 200px;\n}`,
                                        explanation: 'Inline elements ignore width. The span will remain as wide as its content.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {\n    display: inline-block;\n    width: 200px;\n}`,
                                        explanation: 'Change display to inline-block or block to allow width to take effect.'
                                    }
                                ]
                            },
                            {
                                description: 'Forgetting padding/border increases total width',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {\n    width: 200px;\n    padding: 20px;\n    border: 5px solid;\n}`,
                                        explanation: 'With default content-box, total width becomes 200 + 40 padding + 10 border = 250px, which may break layout.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {\n    box-sizing: border-box;\n    width: 200px;\n    padding: 20px;\n    border: 5px solid;\n}`,
                                        explanation: 'Using border-box ensures the total width remains 200px, with content area shrinking to 130px.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: width - https://developer.mozilla.org/en-US/docs/Web/CSS/width",
                            "W3C CSS Box Model: width - https://www.w3.org/TR/css-box-3/#width",
                            "CSS-Tricks: width property - https://css-tricks.com/almanac/properties/w/width/"
                        ]
                    }
                ]
            },

            // Core Concept 2: Max-Width and Min-Width
            {
                title: 'Max-Width and Min-Width',
                definitions: [
                    "Max-width sets the maximum width an element can have, while min-width sets the minimum width. Both override the width property when conflicts arise.",
                    "min-width: <length> | <percentage> | auto | etc. max-width: <length> | <percentage> | none | auto | etc. These properties constrain the computed width within the specified bounds.",
                    "These are like safety rails for width: max-width prevents an element from growing too wide, and min-width prevents it from shrinking too narrow, regardless of the width property."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Syntax for min/max width',
                                    code: `min-width: <length> | <percentage> | auto | max-content | min-content | fit-content;\nmax-width: none | <length> | <percentage> | auto | max-content | min-content | fit-content;`,
                                    explanations: [
                                        "Common values: e.g., min-width: 320px; max-width: 1200px;",
                                        "max-width: none is default; no upper bound.",
                                        "Use min-width: 0 on flex/grid items to allow them to shrink below content size if needed.",
                                        "max-width: 100% is often used on images to make them responsive."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Responsive container with max-width',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">Content</div>`,
                                        explanation: 'A container div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {\n    width: 100%;\n    max-width: 800px;\n    margin: 0 auto;\n    background-color: lightblue;\n}`,
                                        explanation: 'The container takes 100% width but never exceeds 800px. Auto margins center it when narrower than the viewport.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:'100%',maxWidth:'800px',margin:'0 auto',backgroundColor:'lightblue'}}>Content</div>,
                                    explanations: [
                                        "On a viewport wider than 800px, the container is exactly 800px and centered.",
                                        "On a narrower viewport, it fills the full width (100%) but does not exceed max-width."
                                    ]
                                }
                            },
                            {
                                description: 'Using min-width to prevent squishing',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<input type="text" class="search">`,
                                        explanation: 'A text input.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.search {\n    width: 100%;\n    min-width: 200px;\n    padding: 10px;\n}`,
                                        explanation: 'The input stretches to fill its container but never becomes narrower than 200px, ensuring usability.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <input type="text" style={{width:'100%',minWidth:'200px',padding:'10px'}} className="search"/>,
                                    explanations: [
                                        "If the container is 300px wide, input width is 300px.",
                                        "If container is 150px wide, input remains at least 200px, causing overflow in container unless handled."
                                    ]
                                }
                            },
                            {
                                description: 'max-width: 100% on image',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<img src="large-image.jpg" class="responsive-img" alt="Responsive">`,
                                        explanation: 'An image with a large intrinsic width.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.responsive-img {\n    max-width: 100%;\n    height: auto;\n}`,
                                        explanation: 'The image will shrink to fit its container but never grow beyond its original size, maintaining aspect ratio.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <img src='/CSS.png' style={{maxWidth:'100%',height:'auto'}} className="responsive-img" alt="Responsive"/>,
                                    explanations: [
                                        "If the container is narrower than the image's natural width, the image scales down to container width.",
                                        "If the container is wider, the image stays at its intrinsic size (does not upscale)."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Limiting a blog article's content width for readability (max-width: 65ch).",
                            "Ensuring buttons never become too small to tap on mobile (min-width: 44px).",
                            "Making images responsive by setting max-width: 100% and height: auto."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Conflicting min-width and max-width',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {\n    width: 200px;\n    min-width: 300px;\n    max-width: 250px;\n}`,
                                        explanation: 'min-width (300px) is larger than max-width (250px), so min-width wins, and the element will be 300px wide. The max-width is ignored, which may cause layout issues.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {\n    width: 200px;\n    min-width: 200px;\n    max-width: 300px;\n}`,
                                        explanation: 'Set min-width less than or equal to max-width, or adjust values to be consistent.'
                                    }
                                ]
                            },
                            {
                                description: 'Forgetting to set min-width: 0 on flex items',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.flex-item {\n    flex: 1;\n    /* min-width defaults to auto, may prevent shrinking below content size */\n}`,
                                        explanation: 'The flex item may overflow the container if its content is larger than available space because min-width: auto prevents shrinking below min-content size.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.flex-item {\n    flex: 1;\n    min-width: 0; /* allow shrinking below content size */\n}`,
                                        explanation: 'Setting min-width: 0 allows the flex item to shrink and respect the flex algorithm, preventing overflow.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: min-width - https://developer.mozilla.org/en-US/docs/Web/CSS/min-width",
                            "MDN: max-width - https://developer.mozilla.org/en-US/docs/Web/CSS/max-width",
                            "W3C CSS Box Model: min-width, max-width - https://www.w3.org/TR/css-box-3/#min-width-max-width"
                        ]
                    }
                ]
            },

            // Core Concept 3: Percentage Width
            {
                title: 'Percentage Width',
                definitions: [
                    "Percentage width specifies an element's width as a percentage of its containing block's width.",
                    "A percentage value for width is relative to the width of the containing block (the nearest block-level ancestor). If the containing block's width is not explicitly set, the percentage may resolve to auto or 0 depending on context.",
                    "When you set width: 50%, the element will be half as wide as its parent container, making layouts fluid and responsive."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Percentage width examples',
                                    code: `.half {\n    width: 50%;\n}\n.third {\n    width: 33.333%;\n}\n.full {\n    width: 100%;\n}`,
                                    explanations: [
                                        "50% sets the element to half the width of its containing block.",
                                        "33.333% for three equal columns (with some rounding).",
                                        "100% fills the entire containing block width."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Two-column layout with percentage widths',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="row">
    <div class="col left">Left</div>
    <div class="col right">Right</div>
</div>`,
                                        explanation: 'Row with two columns.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.row {\n    width: 100%;\n    max-width: 800px;\n    margin: 0 auto;\n}\n\n.col {\n    float: left;\n}\n\n.left {\n    width: 30%;\n    background-color: lightblue;\n}\n\n.right {\n    width: 70%;\n    background-color: lightgreen;\n}`,
                                        explanation: 'Left column takes 30% of row width, right takes 70%. Floats are used for simplicity; modern flexbox/grid is recommended.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:'100%',maxWidth:'800px',margin:'0 auto'}}><div style={{float:'left', width:'30%', backgroundColor:'lightblue'}}>Left</div><div style={{float:'left',width:'70%',backgroundColor:'lightgreen'}}>Right</div></div>,
                                    explanations: [
                                        "The row is max 800px. Left column is 30% of 800px = 240px, right is 70% = 560px.",
                                        "On smaller screens, the columns shrink proportionally since percentages are relative to the row's actual width."
                                    ]
                                }
                            },
                            {
                                description: 'Width: 100% with padding causing overflow',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">\n    <div class="full-width">Full width with padding</div>\n</div>`,
                                        explanation: 'Container with child having width 100% and padding.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {\n    width: 400px;\n    background-color: #eee;\n}\n\n.full-width {\n    width: 100%;\n    padding: 20px;\n    background-color: lightpink;\n}`,
                                        explanation: 'The child has width 100% of 400px = 400px, plus 40px padding, making total 440px, overflowing the container.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:400px;background-color:#eee;"><div style="width:100%;padding:20px;background-color:lightpink;">Full width with padding</div></div>`,
                                    explanations: [
                                        "The child's content width is 400px, but padding adds 20px each side, total 440px, exceeding container width (400px) by 40px, causing overflow.",
                                        "Solution: use box-sizing: border-box or reduce width (e.g., width: calc(100% - 40px))."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating a multi-column layout where each column is a percentage of the container.",
                            "Setting width: 100% on a hero section to fill the viewport width.",
                            "Building responsive grids using percentage widths instead of fixed pixels."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Percentage width on inline element',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {\n    width: 50%;\n}`,
                                        explanation: 'Inline elements ignore width; span will not become 50% wide.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {\n    display: inline-block;\n    width: 50%;\n}`,
                                        explanation: 'Change display to inline-block or block for width to apply.'
                                    }
                                ]
                            },
                            {
                                description: 'Parent width not definite causing percentage to fail',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.parent {\n    /* width not set; parent's width may be auto and content-based */\n}\n\n.child {\n    width: 50%;\n}`,
                                        explanation: 'If parent width is auto and not determined by other constraints, the child\'s 50% may resolve to auto, not the expected half of parent.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.parent {\n    width: 100%; /* or any definite width */\n}\n\n.child {\n    width: 50%;\n}`,
                                        explanation: 'Set a definite width on parent to provide a reference for percentage.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: width - https://developer.mozilla.org/en-US/docs/Web/CSS/width#percentage",
                            "W3C CSS Values and Units: Percentages - https://www.w3.org/TR/css-values-3/#percentages",
                            "CSS-Tricks: Percentage Widths - https://css-tricks.com/percentage-widths/"
                        ]
                    }
                ]
            },

            // Core Concept 4: Auto Width and Intrinsic Sizing Keywords
            {
                title: 'Auto Width and Intrinsic Sizing Keywords',
                definitions: [
                    "Auto width lets the browser calculate the width based on the element's content, available space, and layout context. Intrinsic sizing keywords (min-content, max-content, fit-content) provide explicit control over content-based sizing.",
                    "auto: default; for block-level elements, it means fill available space; for replaced elements, use intrinsic width. min-content: the smallest width the content can take without overflowing (e.g., the longest word). max-content: the width the content would take if it never wrapped. fit-content: shrink-to-fit, using max-content but limited by available space.",
                    "Auto width is like 'let the browser decide'. Intrinsic keywords let you fine-tune based on the content's natural size, like 'use the smallest possible width without breaking' (min-content) or 'use the full natural width' (max-content)."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Intrinsic sizing keywords',
                                    code: `width: auto;\nwidth: min-content;\nwidth: max-content;\nwidth: fit-content;\nwidth: fit-content(200px); /* CSS Sizing 4 */`,
                                    explanations: [
                                        "auto: default.",
                                        "min-content: intrinsic minimum width.",
                                        "max-content: intrinsic maximum width.",
                                        "fit-content: shrink-to-fit.",
                                        "fit-content(<length>) is not widely supported; use fit-content without argument."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Using min-content to fit longest word',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="min-content-box">Supercalifragilisticexpialidocious</div>`,
                                        explanation: 'Div with a long word.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.min-content-box {\n    width: min-content;\n    background-color: lightblue;\n    padding: 10px;\n}`,
                                        explanation: 'The div\'s width becomes the width of the longest word (since it cannot break), causing the text to be on one line and the box tightly wraps it.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:'min-content',backgroundColor:'lightblue',padding:'10px'}}>Supercalifragilisticexpialidocious</div>,
                                    explanations: [
                                        "The box is exactly as wide as the long word, because min-content is the smallest width without breaking content.",
                                        "The text stays on one line, potentially causing horizontal scroll if the word is wider than viewport."
                                    ]
                                }
                            },
                            {
                                description: 'Using fit-content for centered block',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="fit">This box shrinks to content but not exceed container</div>`,
                                        explanation: 'Div with text.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.fit {\n    width: fit-content;\n    margin: 0 auto;\n    background-color: lightgreen;\n    padding: 10px;\n}`,
                                        explanation: 'The box\'s width will be the content\'s preferred width (max-content) as long as it fits within the container; otherwise, it shrinks but not below min-content. Auto margins center it.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:'fit-content',margin:'0 auto',backgroundColor:'lightgreen',padding:'10px'}}>This box shrinks to content but not exceed container</div>,
                                    explanations: [
                                        "If the container is wide, the box takes the natural width of the text on one line.",
                                        "If the container is narrow, the box shrinks to fit, allowing text to wrap, but not smaller than the longest word."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Using max-content to prevent text wrapping in a header or label.",
                            "Using fit-content to create inline-block-like behavior for block elements.",
                            "Using min-content to size a grid column to its smallest intrinsic width."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using fit-content(<length>) expecting broad support',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.box {\n    width: fit-content(200px);\n}`,
                                        explanation: 'fit-content(<length>) is not supported in most browsers; the declaration will be ignored.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.box {\n    width: fit-content;\n    max-width: 200px; /* to mimic fit-content(200px) */\n}`,
                                        explanation: 'Use fit-content without argument and add max-width to limit the maximum size.'
                                    }
                                ]
                            },
                            {
                                description: 'Expecting auto width to always shrink to content',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `div {\n    width: auto; /* expecting shrink-to-fit */\n}`,
                                        explanation: 'For block-level elements, auto width fills the parent, not shrink to content. This misconception leads to unexpected full-width elements.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `div {\n    width: fit-content; /* for shrink-to-fit */\n}`,
                                        explanation: 'Use fit-content or display: inline-block if you want shrink-to-fit behavior.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: width - https://developer.mozilla.org/en-US/docs/Web/CSS/width#values",
                            "W3C CSS Box Sizing Module Level 3: Intrinsic Sizes - https://www.w3.org/TR/css-sizing-3/#intrinsic-sizes",
                            "CSS-Tricks: Intrinsic Sizing - https://css-tricks.com/intrinsic-sizing-css/"
                        ]
                    }
                ]
            },

            // Core Concept 5: Width with Box-Sizing
            {
                title: 'Width with Box-Sizing',
                definitions: [
                    "Box-sizing determines whether the width property sets the content width (content-box) or the border-box width (border-box). This significantly affects how padding and border contribute to the element's total rendered width.",
                    "content-box (default): width sets only the content area; padding and border are added outside, increasing total width. border-box: width includes content, padding, and border, so the total width is exactly as specified.",
                    "Box-sizing changes what the width number means. By default, width is just the content area. With border-box, width includes everything up to the border, making layout math easier."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Setting box-sizing',
                                    code: `.element {
    box-sizing: content-box; /* default */
    width: 200px;
    padding: 20px;
    border: 5px solid;
    /* total width = 200 + 40 + 10 = 250px */
}

.element2 {
    box-sizing: border-box;
    width: 200px;
    padding: 20px;
    border: 5px solid;
    /* total width = 200px; content width = 200 - 40 - 10 = 150px */
}`,
                                    explanations: [
                                        "With content-box, padding and border add to the specified width.",
                                        "With border-box, the specified width is the total including padding and border."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Content-box default behavior',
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
}`,
                                        explanation: 'Default content-box, so total width = 200 + 60 = 260px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:200px;padding:30px;background-color:lightblue;">Content-Box</div>`,
                                    explanations: [
                                        "The content area is 200px, but the total visible width (including padding) is 260px.",
                                        "This can cause layout shifts if the container expects a 200px element."
                                    ]
                                }
                            },
                            {
                                description: 'Border-box for fixed total width',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Border-Box</div>`,
                                        explanation: 'A div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    box-sizing: border-box;
    width: 200px;
    padding: 30px;
    background-color: lightgreen;
}`,
                                        explanation: 'Total width remains 200px; content area shrinks to 140px (200 - 60).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="box-sizing:border-box;width:200px;padding:30px;background-color:lightgreen;">Border-Box</div>`,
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
                            "Using border-box globally to prevent padding from breaking responsive layouts.",
                            "Keeping form inputs at a fixed width regardless of internal padding.",
                            "Simplifying width calculations in CSS grid/flex layouts."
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
                                        explanation: 'Without border-box, the button will be 160px wide (120 + 40), possibly breaking layout in a tight container.'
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
                                description: 'Padding larger than width in border-box',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    box-sizing: border-box;
    width: 100px;
    padding: 0 60px; /* total horizontal padding 120px > width */
}`,
                                        explanation: 'The content area becomes negative or zero, causing overflow; text may overflow the element.'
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

            // Core Concept 6: Width on Inline and Replaced Elements
            {
                title: 'Width on Inline and Replaced Elements',
                definitions: [
                    "The width property has no effect on non-replaced inline elements (like <span>, <a>) because their width is determined by their content. However, replaced inline elements (like <img>, <canvas>, <video>) do respect width.",
                    "Non-replaced inline elements have an 'inline box' whose width is the shrink-to-fit width of their content. Setting width is ignored. Replaced inline elements are treated as atomic inline-level boxes; their width can be set and they affect the line box accordingly.",
                    "You can't set the width of a normal span or link just by using the width property; you need to change its display to inline-block or block. But images and videos are special inline elements that do accept width."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Applying width to different display types',
                                    code: `/* Non-replaced inline: width ignored */
span { width: 200px; } /* no effect */

/* Inline-block: width applies */
span.inline-block { display: inline-block; width: 200px; }

/* Replaced inline: width applies */
img { width: 300px; }`,
                                    explanations: [
                                        "For a normal span, width is ignored; it stays content-sized.",
                                        "For an inline-block span, width works as expected.",
                                        "For an img, width sets the displayed width."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Attempting width on span (no effect)',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<p>This is a <span class="test">span with width</span> in a paragraph.</p>`,
                                        explanation: 'Paragraph with span.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.test {
    width: 200px;
    background-color: yellow;
}`,
                                        explanation: 'The width is ignored; the span remains as wide as its text.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<p>This is a <span style="width:200px;background-color:yellow;">span with width</span> in a paragraph.</p>`,
                                    explanations: [
                                        "The span's width is still content-sized; background only highlights the text, not 200px.",
                                        "No layout change occurs from the width property."
                                    ]
                                }
                            },
                            {
                                description: 'Using inline-block to apply width',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<p>This is a <span class="test">span with width</span> in a paragraph.</p>`,
                                        explanation: 'Same paragraph but with different class.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.test {
    display: inline-block;
    width: 200px;
    background-color: yellow;
}`,
                                        explanation: 'Now the span behaves as inline-block, so width: 200px is applied, and the background covers the full 200px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<p>This is a <span style="display:inline-block;width:200px;background-color:yellow;">span with width</span> in a paragraph.</p>`,
                                    explanations: [
                                        "The span now is 200px wide, and the background extends to the full width.",
                                        "It still sits inline with the text, but the line height may increase to accommodate the box."
                                    ]
                                }
                            },
                            {
                                description: 'Setting width on an image',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<img src="example.jpg" class="small-img" alt="Example">`,
                                        explanation: 'An image element.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.small-img {
    width: 300px;
    height: auto;
}`,
                                        explanation: 'The image is displayed 300px wide; height auto maintains aspect ratio.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<img src="example.jpg" style="width:300px;height:auto;" class="small-img" alt="Example">`,
                                    explanations: [
                                        "The image is scaled to 300px width, preserving its original aspect ratio unless the intrinsic ratio is different from the specified height (height auto ensures ratio)."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Making a navigation link a block-level area by setting display: block or inline-block with width.",
                            "Controlling the size of images in a responsive layout.",
                            "Creating horizontal menus with inline-block items of fixed width."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Trying to set width on a normal span',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    width: 100px;
}`,
                                        explanation: 'Span is non-replaced inline; width is ignored. No effect.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: inline-block;
    width: 100px;
}`,
                                        explanation: 'Change to inline-block to make width effective.'
                                    }
                                ]
                            },
                            {
                                description: 'Forgetting height auto on images',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `img {
    width: 200px;
    height: 100px; /* may distort */
}`,
                                        explanation: 'Setting both width and height to specific values can distort the image if the ratio does not match intrinsic aspect ratio.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `img {
    width: 200px;
    height: auto; /* keeps aspect ratio */
}`,
                                        explanation: 'Set height to auto so the browser adjusts height proportionally.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: Inline elements - https://developer.mozilla.org/en-US/docs/Web/HTML/Inline_elements",
                            "MDN: Replaced elements - https://developer.mozilla.org/en-US/docs/Web/CSS/Replaced_element",
                            "CSS Inline Layout Module Level 3 - https://www.w3.org/TR/css-inline-3/"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: "What is Width in CSS?",
        definition: `Width defines the horizontal size of an element.`,
    }, {
        title: 'Width Values',
        table: {
            th: ['Unit', 'Description'],
            td: [
                ['px', 'Pixels (absolute)'],
                ['%', 'Percentage of parent element'],
                ['em', 'Relative to font-size'],
                ['rem', 'Relative to root font-size'],
                ['vw', '% of viewport width'],
                ['auto', 'Adjusts size based on content'],
                ['min-content', 'Size based on content mininimum'],
                ['max-content', 'Size based on content maximum'],
            ]
        }
    }, {
        title: 'Example 1',
        example: {
            codeExamples: [
                {description: 'HTML', code: `<p>This element has width of 100px</p>`},
                {description: 'CSS', code: w1}
            ],
            outputExample: {outputHTML: <W1>{p1}</W1>}
        }
    }, {
        title: 'Example 2',
        example: {
            codeExamples: [
                {description: 'HTML', code: `<p id='p1'>This element has width of 50%</p>
<p id='p2'>This element has width of 15em</p>
<p id='p3'>This element has width of 50vw</p>
<p id='p4'>This element has full width</p>`},
                {description: 'CSS', code: w2}
            ],
            outputExample: {outputHTML: <W2>{p2}</W2>}
        }
    }
]*/


export const CSSHeight: Components[] = [
    {
        title: "CSS Height",
        definitions: [
            "CSS height is a property that sets the height of an element's content area, controlling how tall the element appears vertically in the layout.",
            "In the CSS box model, height specifies the vertical size of the content box. With default box-sizing: content-box, the total rendered height includes height plus padding, border, and scrollbar (if any). With border-box, height includes padding and border.",
            "Height is the vertical counterpart to width. You can set it to a fixed value like 200px, a percentage of its parent's height, or let the browser decide based on content (auto)."
        ],
        lists: [
            {
                header: 'Key Features',
                definitions: [
                    "Height can be specified in absolute units (px, cm), relative units (em, rem, vh, %), or the keyword auto.",
                    "By default (box-sizing: content-box), height sets only the content height; padding and border are added outside.",
                    "With box-sizing: border-box, height includes content, padding, and border.",
                    "Height can be constrained using min-height and max-height properties.",
                    "Percentage height is relative to the containing block's height, but only if the parent has an explicit height.",
                    "Auto height is the default; the browser calculates it based on content, padding, and available space.",
                    "Height does not inherit, but some elements (like images) have intrinsic height.",
                    "The height property has no effect on non-replaced inline elements; it works on block, inline-block, and replaced elements."
                ]
            },
            {
                header: 'Prerequisites',
                definitions: [
                    "Basic understanding of HTML element types (block vs inline).",
                    "Familiarity with the CSS box model (content, padding, border, margin).",
                    "Knowledge of CSS length units (px, em, rem, %, vh, etc.).",
                    "Understanding of the box-sizing property and how it affects dimensions.",
                    "Awareness that percentage height requires a definite height on the parent."
                ]
            },
            {
                header: 'Related Concepts',
                definitions: [
                    "CSS Width – horizontal counterpart of height.",
                    "CSS Box-Sizing – determines whether height includes padding and border.",
                    "CSS Min-Height and Max-Height – constraints on the height.",
                    "CSS Padding and Border – affect total element height when using content-box.",
                    "CSS Flexbox and Grid – modern layout models that can override or interact with height.",
                    "CSS Overflow – behavior when content is taller than the specified height.",
                    "CSS Viewport Units – vh, dvh, svh, lvh for responsive height.",
                    "CSS Aspect Ratio – property to maintain width-to-height proportions."
                ]
            },

            // Core Concept 1: Height Property (Basic)
            {
                title: 'Height Property (Basic)',
                definitions: [
                    "The height property sets the height of an element's content area.",
                    "Syntax: height: <length> | <percentage> | auto | fit-content | min-content | max-content | etc. The default value is auto. It applies to block-level, inline-block, and replaced elements, and to flex/grid items (where auto behaves differently).",
                    "Height is like setting the vertical size of a box. You can choose a specific size (like 200px), a relative size (like 50%), or let the browser decide (auto)."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'General syntax',
                                    code: `height: auto;
height: 200px;
height: 50%;
height: 20em;
height: 50vh;
height: fit-content;
height: min-content;
height: max-content;`,
                                    explanations: [
                                        "auto: browser calculates height based on content and available space.",
                                        "200px: fixed height in pixels.",
                                        "50%: 50% of the containing block's height (parent must have explicit height).",
                                        "20em: relative to the font size of the element.",
                                        "50vh: 50% of the viewport height.",
                                        "fit-content: shrink-to-fit based on content but not exceed available space.",
                                        "min-content: intrinsic minimum height (content without wrapping).",
                                        "max-content: intrinsic maximum height (content with no wrapping)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Setting a fixed height',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Fixed Height</div>`,
                                        explanation: 'A div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    height: 100px;
    width: 200px;
    background-color: lightblue;
}`,
                                        explanation: 'The div is exactly 100px tall. Content may overflow if it exceeds that height.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="height:100px;width:200px;background-color:lightblue;">Fixed Height</div>`,
                                    explanations: [
                                        "The element is 100px tall, regardless of content height.",
                                        "If content is taller than 100px, it will overflow the box (visible overflow by default)."
                                    ]
                                }
                            },
                            {
                                description: 'Using percentage height with explicit parent height',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="half">50% Height</div>
</div>`,
                                        explanation: 'Container with a child div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    height: 300px;
    background-color: #eee;
}
.half {
    height: 50%;
    background-color: lightgreen;
}`,
                                        explanation: 'The child div is 50% of the container height (150px).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="height:300px;background-color:#eee;"><div style="height:50%;background-color:lightgreen;">50% Height</div></div>`,
                                    explanations: [
                                        "The child is 150px tall because 50% of 300px = 150px.",
                                        "The parent must have an explicit height (300px) for percentage to work."
                                    ]
                                }
                            },
                            {
                                description: 'Auto height block element',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="block">This content determines the height.</div>`,
                                        explanation: 'A block div with content.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.block {
    width: 200px;
    background-color: lightcoral;
    /* height is auto by default */
}`,
                                        explanation: 'The div has no explicit height, so it grows to fit its content.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:200px;background-color:lightcoral;">This content determines the height.</div>`,
                                    explanations: [
                                        "The element's height is as tall as needed to contain its text.",
                                        "Auto is the default behavior, adjusting dynamically with content changes."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Setting a fixed height for a header or navigation bar.",
                            "Creating a hero section with a height of 100vh to fill the viewport.",
                            "Letting a card's height be determined by its content (auto)."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Setting height on an inline element',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    height: 100px;
}`,
                                        explanation: 'Inline elements ignore height. The span will remain as tall as its content.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: inline-block;
    height: 100px;
}`,
                                        explanation: 'Change display to inline-block or block to allow height to take effect.'
                                    }
                                ]
                            },
                            {
                                description: 'Using percentage height without explicit parent height',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.parent {
    /* no height set; height is auto */
}
.child {
    height: 50%;
}`,
                                        explanation: 'The child\'s percentage height resolves to auto because the parent height is not explicitly set, so it may not be 50% as expected.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.parent {
    height: 400px; /* explicit height */
}
.child {
    height: 50%;
}`,
                                        explanation: 'Set an explicit height on parent to provide a reference for percentage.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: height - https://developer.mozilla.org/en-US/docs/Web/CSS/height",
                            "W3C CSS Box Model: height - https://www.w3.org/TR/css-box-3/#height",
                            "CSS-Tricks: height property - https://css-tricks.com/almanac/properties/h/height/"
                        ]
                    }
                ]
            },

            // Core Concept 2: Min-Height and Max-Height
            {
                title: 'Min-Height and Max-Height',
                definitions: [
                    "Min-height sets the minimum height an element can have, while max-height sets the maximum height. Both override the height property when conflicts arise.",
                    "min-height: <length> | <percentage> | auto | etc. max-height: <length> | <percentage> | none | auto | etc. These properties constrain the computed height within the specified bounds.",
                    "These are like vertical safety rails: max-height prevents an element from growing too tall, and min-height prevents it from shrinking too short, regardless of the height property."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Syntax for min/max height',
                                    code: `min-height: <length> | <percentage> | auto | max-content | min-content | fit-content;
max-height: none | <length> | <percentage> | auto | max-content | min-content | fit-content;`,
                                    explanations: [
                                        "Common values: e.g., min-height: 50px; max-height: 500px;",
                                        "max-height: none is default; no upper bound.",
                                        "Use min-height: 0 on flex/grid items to allow them to shrink below content size if needed.",
                                        "max-height: 100% can be used to limit height to the parent's height."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Using min-height to ensure a section is tall enough',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="section">This section has a minimum height.</div>`,
                                        explanation: 'A section div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.section {
    min-height: 300px;
    background-color: lightblue;
    padding: 20px;
}`,
                                        explanation: 'Even if the content is short, the section will be at least 300px tall.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="min-height:300px;background-color:lightblue;padding:20px;">This section has a minimum height.</div>`,
                                    explanations: [
                                        "The div is at least 300px tall, but can grow if content exceeds that.",
                                        "The background covers the full min-height area."
                                    ]
                                }
                            },
                            {
                                description: 'Using max-height with overflow to create scrollable area',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="scroll-box">
    <p>Lots of content here...</p>
</div>`,
                                        explanation: 'A div with a lot of text.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.scroll-box {
    max-height: 200px;
    overflow-y: auto;
    border: 1px solid #ccc;
    padding: 10px;
}`,
                                        explanation: 'The box will grow with content but never exceed 200px; if content is taller, a vertical scrollbar appears.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="max-height:200px;overflow-y:auto;border:1px solid #ccc;padding:10px;"><p>Lots of content here...</p></div>`,
                                    explanations: [
                                        "If the content's natural height is less than 200px, the box shrinks to fit.",
                                        "If content exceeds 200px, the box height is capped at 200px and a scrollbar appears to allow scrolling."
                                    ]
                                }
                            },
                            {
                                description: 'min-height and max-height together',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="dynamic-box">Content with variable height.</div>`,
                                        explanation: 'A div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.dynamic-box {
    min-height: 100px;
    max-height: 300px;
    background-color: lightgreen;
    padding: 20px;
    overflow: auto;
}`,
                                        explanation: 'The box will be between 100px and 300px tall, with scroll if content exceeds 300px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="min-height:100px;max-height:300px;background-color:lightgreen;padding:20px;overflow:auto;">Content with variable height.</div>`,
                                    explanations: [
                                        "The div adjusts to content, but stays within the min-max range.",
                                        "If content is shorter than 100px, the div is 100px; if taller than 300px, it is capped at 300px and scrollable."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Setting a minimum height for a hero section to look good on all devices.",
                            "Limiting a chat message container's height and adding scroll.",
                            "Ensuring a button is at least 44px tall for touch targets."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Conflicting min-height and max-height',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    height: 200px;
    min-height: 300px;
    max-height: 250px;
}`,
                                        explanation: 'min-height (300px) is larger than max-height (250px), so min-height wins, and the element will be 300px tall. The max-height is ignored, which may cause layout issues.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    height: 200px;
    min-height: 200px;
    max-height: 300px;
}`,
                                        explanation: 'Set min-height less than or equal to max-height, or adjust values to be consistent.'
                                    }
                                ]
                            },
                            {
                                description: 'Forgetting to set min-height: 0 on flex items',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.flex-item {
    flex: 1;
    /* min-height defaults to auto, may prevent shrinking below content size */
}`,
                                        explanation: 'The flex item may overflow its container vertically if the content is taller than available space because min-height: auto prevents shrinking below min-content size.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.flex-item {
    flex: 1;
    min-height: 0; /* allow shrinking below content size */
}`,
                                        explanation: 'Setting min-height: 0 allows the flex item to shrink and respect the flex algorithm, preventing overflow.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: min-height - https://developer.mozilla.org/en-US/docs/Web/CSS/min-height",
                            "MDN: max-height - https://developer.mozilla.org/en-US/docs/Web/CSS/max-height",
                            "W3C CSS Box Model: min-height, max-height - https://www.w3.org/TR/css-box-3/#min-height-max-height"
                        ]
                    }
                ]
            },

            // Core Concept 3: Percentage Height
            {
                title: 'Percentage Height',
                definitions: [
                    "Percentage height specifies an element's height as a percentage of its containing block's height, but only if the containing block has a definite height set (not auto).",
                    "A percentage value for height is relative to the height of the containing block. If the containing block's height is auto (the default), the percentage height resolves to auto, effectively ignoring the percentage.",
                    "When you set height: 50%, the element will be half as tall as its parent, but only if the parent has a specified height (like 300px). Otherwise, the percentage may not work as expected."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Percentage height examples',
                                    code: `.half {
    height: 50%;
}
.third {
    height: 33.333%;
}
.full {
    height: 100%;
}`,
                                    explanations: [
                                        "50% sets the element to half the height of its containing block (if parent has definite height).",
                                        "33.333% for three equal rows.",
                                        "100% fills the entire containing block height."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Two-row layout with percentage heights',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="row top">Top</div>
    <div class="row bottom">Bottom</div>
</div>`,
                                        explanation: 'Container with two rows.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    height: 400px;
    background-color: #eee;
}
.row {
    width: 100%;
}
.top {
    height: 30%;
    background-color: lightblue;
}
.bottom {
    height: 70%;
    background-color: lightgreen;
}`,
                                        explanation: 'Top row takes 30% of 400px = 120px, bottom takes 70% = 280px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="height:400px;background-color:#eee;"><div style="width:100%;height:30%;background-color:lightblue;">Top</div><div style="width:100%;height:70%;background-color:lightgreen;">Bottom</div></div>`,
                                    explanations: [
                                        "The container has a definite height (400px), so percentage heights work.",
                                        "Rows stack vertically, filling the container exactly."
                                    ]
                                }
                            },
                            {
                                description: 'Percentage height without parent height (fails)',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="child">50% of parent height</div>
</div>`,
                                        explanation: 'Container with no explicit height.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    /* no height set; height is auto */
    background-color: #eee;
}
.child {
    height: 50%;
    background-color: lightpink;
}`,
                                        explanation: 'The child\'s 50% height resolves to auto because the parent has no definite height, so it just fits its content.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="background-color:#eee;"><div style="height:50%;background-color:lightpink;">50% of parent height</div></div>`,
                                    explanations: [
                                        "The parent's height is determined by its content, not specified.",
                                        "The child's percentage height is ignored; it behaves as height: auto, so its height is based on its own content."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating a split-screen layout with two halves (height: 50% each) inside a full-viewport container.",
                            "Setting a modal to fill 80% of its parent's height.",
                            "Building a flex column where children use percentage heights within a fixed-height container."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using percentage height without explicit parent height',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.parent {
    /* no height set */
}
.child {
    height: 50%;
}`,
                                        explanation: 'The child\'s percentage height resolves to auto, not 50% of parent, because parent height is not definite.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.parent {
    height: 500px; /* definite height */
}
.child {
    height: 50%;
}`,
                                        explanation: 'Set an explicit height on parent to make percentage work.'
                                    }
                                ]
                            },
                            {
                                description: 'Percentage height on inline element',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    display: inline;
    height: 50%;
}`,
                                        explanation: 'Inline elements ignore height, and percentage height would also be ignored even if display changed (but display: inline-block would work).'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: inline-block;
    height: 50%;
}`,
                                        explanation: 'Change display to inline-block or block to allow height to apply, and ensure parent height is definite.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: height - https://developer.mozilla.org/en-US/docs/Web/CSS/height#percentage",
                            "W3C CSS Values and Units: Percentages - https://www.w3.org/TR/css-values-3/#percentages",
                            "CSS-Tricks: Percentage Heights - https://css-tricks.com/percentage-heights/"
                        ]
                    }
                ]
            },

            // Core Concept 4: Viewport Height Units (vh, dvh, svh, lvh)
            {
                title: 'Viewport Height Units (vh, dvh, svh, lvh)',
                definitions: [
                    "Viewport height units are CSS relative length units that represent a percentage of the viewport's height: 1vh = 1% of the viewport height. Modern additions dvh, svh, lvh address dynamic viewport changes on mobile browsers.",
                    "vh: 1% of the initial containing block's height. dvh: dynamic viewport height, which changes as the browser UI (address bar) shows/hides. svh: small viewport height (when browser UI is expanded). lvh: large viewport height (when browser UI is collapsed).",
                    "These units let you size elements relative to the visible screen height. vh is the classic unit; dvh, svh, lvh are newer to handle mobile browser UI changes that affect the visible height."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Viewport height units',
                                    code: `height: 100vh; /* full viewport height (initial) */
height: 100dvh; /* dynamic viewport height */
height: 100svh; /* small viewport height */
height: 100lvh; /* large viewport height */
min-height: 50vh;`,
                                    explanations: [
                                        "100vh: always based on the initial viewport height; may cause content to be hidden behind browser UI on mobile.",
                                        "100dvh: adjusts dynamically, so the element always fits the visible viewport height.",
                                        "100svh: based on the smallest viewport, ensuring content is never hidden even when browser UI is expanded.",
                                        "100lvh: based on the largest viewport, useful when browser UI is hidden."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Full-screen hero with 100vh',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<section class="hero">Full Viewport Hero</section>`,
                                        explanation: 'A hero section.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.hero {
    height: 100vh;
    background-color: lightblue;
    display: flex;
    align-items: center;
    justify-content: center;
}`,
                                        explanation: 'The section takes 100% of the initial viewport height, centered content using flexbox.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<section style="height:100vh;background-color:lightblue;display:flex;align-items:center;justify-content:center;">Full Viewport Hero</section>`,
                                    explanations: [
                                        "On desktop, the section exactly fills the visible height of the browser window.",
                                        "On mobile, 100vh may be larger than the visible area because it doesn't account for browser UI, causing some content to be cut off."
                                    ]
                                }
                            },
                            {
                                description: 'Using dvh for dynamic viewport',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<section class="hero">Dynamic Viewport Hero</section>`,
                                        explanation: 'A hero section.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.hero {
    height: 100vh; /* fallback */
    height: 100dvh; /* modern */
    background-color: lightgreen;
}`,
                                        explanation: 'Fallback for older browsers, then dvh for modern browsers to adjust to dynamic browser UI.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<section style="height:100vh; height:100dvh;background-color:lightgreen;">Dynamic Viewport Hero</section>`,
                                    explanations: [
                                        "In browsers that support dvh, the hero will always match the visible viewport height, even when mobile browser bars show/hide.",
                                        "In older browsers, it falls back to vh."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating a landing page hero that fills the screen on all devices.",
                            "Building a mobile app-like interface with full-height containers using 100dvh.",
                            "Setting min-height on a content area to avoid being covered by mobile browser chrome using svh."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using only vh without considering mobile browser UI',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.full-screen {
    height: 100vh;
}`,
                                        explanation: 'On mobile browsers, 100vh may exceed the visible area due to browser address bar, causing part of the element to be hidden.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.full-screen {
    height: 100vh;
    height: 100dvh; /* override where supported */
}`,
                                        explanation: 'Use dvh with fallback to handle dynamic viewport height.'
                                    }
                                ]
                            },
                            {
                                description: 'Assuming vh is static on mobile (it is initial)',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `/* Developer expects vh to always match visible area, but it doesn't on mobile */
.element { height: 100vh; }`,
                                        explanation: 'vh is based on the initial viewport height, which is often larger than the visible area when browser chrome is shown.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `/* Use dvh for dynamic */
.element { height: 100dvh; }`,
                                        explanation: 'dvh adjusts to the actual visible viewport.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: Viewport-relative units - https://developer.mozilla.org/en-US/docs/Web/CSS/length#viewport-percentage_lengths",
                            "W3C CSS Values and Units Level 4: Viewport-percentage lengths - https://www.w3.org/TR/css-values-4/#viewport-relative-lengths",
                            "web.dev: The large, small, and dynamic viewport units - https://web.dev/viewport-units/"
                        ]
                    }
                ]
            },

            // Core Concept 5: Height with Box-Sizing
            {
                title: 'Height with Box-Sizing',
                definitions: [
                    "Box-sizing determines whether the height property sets the content height (content-box) or the border-box height (border-box). This significantly affects how padding and border contribute to the element's total rendered height.",
                    "content-box (default): height sets only the content area; padding and border are added outside, increasing total height. border-box: height includes content, padding, and border, so the total height is exactly as specified.",
                    "Box-sizing changes what the height number means. By default, height is just the content area. With border-box, height includes everything up to the border, making layout math easier."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Setting box-sizing',
                                    code: `.element {
    box-sizing: content-box; /* default */
    height: 200px;
    padding: 20px;
    border: 5px solid;
    /* total height = 200 + 40 + 10 = 250px */
}

.element2 {
    box-sizing: border-box;
    height: 200px;
    padding: 20px;
    border: 5px solid;
    /* total height = 200px; content height = 200 - 40 - 10 = 150px */
}`,
                                    explanations: [
                                        "With content-box, padding and border add to the specified height.",
                                        "With border-box, the specified height is the total including padding and border."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Content-box default behavior',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Content-Box</div>`,
                                        explanation: 'A div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    height: 100px;
    padding: 30px;
    background-color: lightblue;
}`,
                                        explanation: 'Default content-box, so total height = 100 + 60 = 160px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="height:100px;padding:30px;background-color:lightblue;">Content-Box</div>`,
                                    explanations: [
                                        "The content area is 100px, but the total visible height (including padding) is 160px.",
                                        "This can cause layout shifts if the container expects a 100px element."
                                    ]
                                }
                            },
                            {
                                description: 'Border-box for fixed total height',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Border-Box</div>`,
                                        explanation: 'A div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    box-sizing: border-box;
    height: 100px;
    padding: 30px;
    background-color: lightgreen;
}`,
                                        explanation: 'Total height remains 100px; content area shrinks to 40px (100 - 60).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="box-sizing:border-box;height:100px;padding:30px;background-color:lightgreen;">Border-Box</div>`,
                                    explanations: [
                                        "The element's total height stays 100px, so it fits exactly in a 100px container.",
                                        "The text has less vertical space because padding consumes part of the height."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Using border-box globally to prevent padding from breaking vertical layouts.",
                            "Keeping form inputs at a fixed height regardless of internal padding.",
                            "Simplifying height calculations in CSS grid/flex layouts."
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
    height: 50px;
    padding: 10px 0;
}`,
                                        explanation: 'Without border-box, the button will be 70px tall (50 + 20), possibly breaking vertical alignment.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.button {
    height: 50px;
    padding: 10px 0;
    box-sizing: border-box;
}`,
                                        explanation: 'Add border-box to keep the button exactly 50px tall, including padding.'
                                    }
                                ]
                            },
                            {
                                description: 'Padding larger than height in border-box',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    box-sizing: border-box;
    height: 100px;
    padding: 60px 0; /* total vertical padding 120px > height */
}`,
                                        explanation: 'The content area becomes negative or zero, causing overflow; text may overflow the element.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    box-sizing: border-box;
    height: 200px;
    padding: 60px 0; /* content height = 200 - 120 = 80px */
}`,
                                        explanation: 'Ensure height is large enough to accommodate padding while leaving positive content area.'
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

            // Core Concept 6: Height on Inline and Replaced Elements
            {
                title: 'Height on Inline and Replaced Elements',
                definitions: [
                    "The height property has no effect on non-replaced inline elements (like <span>, <a>) because their height is determined by line-height and content. However, replaced inline elements (like <img>, <canvas>, <video>) do respect height.",
                    "Non-replaced inline elements have an 'inline box' whose height is based on the line box and line-height, not the height property. Replaced inline elements are treated as atomic inline-level boxes; their height can be set and they affect the line box accordingly.",
                    "You can't set the height of a normal span or link just by using the height property; you need to change its display to inline-block or block. But images and videos are special inline elements that do accept height."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Applying height to different display types',
                                    code: `/* Non-replaced inline: height ignored */
span { height: 100px; } /* no effect */

/* Inline-block: height applies */
span.inline-block { display: inline-block; height: 100px; }

/* Replaced inline: height applies */
img { height: 200px; }`,
                                    explanations: [
                                        "For a normal span, height is ignored; it stays line-box height.",
                                        "For an inline-block span, height works as expected.",
                                        "For an img, height sets the displayed height."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Attempting height on span (no effect)',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<p>This is a <span class="test">span with height</span> in a paragraph.</p>`,
                                        explanation: 'Paragraph with span.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.test {
    height: 50px;
    background-color: yellow;
}`,
                                        explanation: 'The height is ignored; the span remains as tall as the line box.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<p>This is a <span style="height:50px;background-color:yellow;">span with height</span> in a paragraph.</p>`,
                                    explanations: [
                                        "The span's height is still line-box height; background only highlights the text, not 50px.",
                                        "No layout change occurs from the height property."
                                    ]
                                }
                            },
                            {
                                description: 'Using inline-block to apply height',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<p>This is a <span class="test">span with height</span> in a paragraph.</p>`,
                                        explanation: 'Same paragraph but with different class.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.test {
    display: inline-block;
    height: 50px;
    width: 100px;
    background-color: yellow;
}`,
                                        explanation: 'Now the span behaves as inline-block, so height: 50px is applied, and the background covers the full area.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<p>This is a <span style="display:inline-block;height:50px;width:100px;background-color:yellow;">span with height</span> in a paragraph.</p>`,
                                    explanations: [
                                        "The span now is 50px tall and 100px wide, and the background extends to the full area.",
                                        "It still sits inline with the text, but the line height may increase to accommodate the box."
                                    ]
                                }
                            },
                            {
                                description: 'Setting height on an image',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<img src="example.jpg" class="small-img" alt="Example">`,
                                        explanation: 'An image element.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.small-img {
    height: 200px;
    width: auto;
}`,
                                        explanation: 'The image is displayed 200px tall; width auto maintains aspect ratio.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<img src="example.jpg" style="height:200px;width:auto;" class="small-img" alt="Example">`,
                                    explanations: [
                                        "The image is scaled to 200px height, preserving its original aspect ratio unless the intrinsic ratio is different from the specified width (width auto ensures ratio)."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Making a navigation link a block-level area by setting display: block or inline-block with height.",
                            "Controlling the size of images in a responsive layout.",
                            "Creating vertical menus with inline-block items of fixed height."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Trying to set height on a normal span',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    height: 100px;
}`,
                                        explanation: 'Span is non-replaced inline; height is ignored. No effect.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: inline-block;
    height: 100px;
}`,
                                        explanation: 'Change to inline-block to make height effective.'
                                    }
                                ]
                            },
                            {
                                description: 'Forgetting width auto on images',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `img {
    height: 200px;
    width: 100px; /* may distort */
}`,
                                        explanation: 'Setting both width and height to specific values can distort the image if the ratio does not match intrinsic aspect ratio.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `img {
    height: 200px;
    width: auto; /* keeps aspect ratio */
}`,
                                        explanation: 'Set width to auto so the browser adjusts width proportionally.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: Inline elements - https://developer.mozilla.org/en-US/docs/Web/HTML/Inline_elements",
                            "MDN: Replaced elements - https://developer.mozilla.org/en-US/docs/Web/CSS/Replaced_element",
                            "CSS Inline Layout Module Level 3 - https://www.w3.org/TR/css-inline-3/"
                        ]
                    }
                ]
            },

            // Core Concept 7: Height Auto and Intrinsic Sizing Keywords
            {
                title: 'Height Auto and Intrinsic Sizing Keywords',
                definitions: [
                    "Auto height lets the browser calculate the height based on the element's content, padding, and available space. Intrinsic sizing keywords (min-content, max-content, fit-content) provide explicit control over content-based vertical sizing.",
                    "auto: default; for block-level elements, it means the element grows to fit its content. min-content: the smallest height the content can take without overflowing vertically (e.g., all text on one line). max-content: the height the content would take if it never wrapped vertically (the natural full height). fit-content: shrink-to-fit based on content but limited by available space.",
                    "Auto height is like 'let the browser decide'. Intrinsic keywords let you fine-tune based on the content's natural vertical size, like 'use the smallest possible height without breaking' (min-content) or 'use the full natural height' (max-content)."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Intrinsic sizing keywords for height',
                                    code: `height: auto;
height: min-content;
height: max-content;
height: fit-content;`,
                                    explanations: [
                                        "auto: default.",
                                        "min-content: intrinsic minimum height with maximum wrapping.",
                                        "max-content: intrinsic maximum height with no wrapping.",
                                        "fit-content: shrink-to-fit."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Using auto height (default)',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="auto-box">This box grows with content.</div>`,
                                        explanation: 'A div with text.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.auto-box {
    width: 200px;
    background-color: lightblue;
    /* height: auto is default */
}`,
                                        explanation: 'The box height is determined by its content.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:200px;background-color:lightblue;">This box grows with content.</div>`,
                                    explanations: [
                                        "The box height expands to contain all the text, wrapping as needed.",
                                        "Auto is the most common for content-driven layouts."
                                    ]
                                }
                            },
                            {
                                description: 'Using fit-content for height',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="fit">This box shrink-wraps vertically to content but not exceed available space.</div>`,
                                        explanation: 'A div with text.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.fit {
    width: 200px;
    height: fit-content;
    background-color: lightgreen;
    padding: 10px;
}`,
                                        explanation: 'The height will be the natural height of the content (max-content) as long as it fits within the containing block, but not below min-content.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:200px;height:fit-content;background-color:lightgreen;padding:10px;">This box shrink-wraps vertically to content but not exceed available space.</div>`,
                                    explanations: [
                                        "If the container has enough vertical space, the box height matches the content's natural height.",
                                        "If space is limited, it shrinks but does not go below the minimum height required by the content (min-content)."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Using auto for most content containers.",
                            "Using fit-content for centered modals that adjust to content height.",
                            "Using min-content or max-content in grid/flex to size rows based on content."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Expecting auto height to always fill parent',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `div {
    height: auto; /* expecting it to fill parent height */
}`,
                                        explanation: 'For block-level elements, auto height means content height, not fill parent. To fill parent, use height: 100% (if parent has definite height) or flex/grid stretch.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `div {
    height: 100%; /* if parent has height */
    /* or use flexbox */
}`,
                                        explanation: 'Use percentage or flexbox for filling parent height.'
                                    }
                                ]
                            },
                            {
                                description: 'Using max-content for height causing vertical overflow',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    height: max-content;
}`,
                                        explanation: 'If the content is very long (e.g., a paragraph with no wrapping), max-content height could be extremely tall, causing overflow.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    height: auto; /* or fit-content with max-height */
    max-height: 500px;
}`,
                                        explanation: 'Use auto or fit-content with max-height to prevent excessive vertical growth.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: height - https://developer.mozilla.org/en-US/docs/Web/CSS/height#values",
                            "W3C CSS Box Sizing Module Level 3: Intrinsic Sizes - https://www.w3.org/TR/css-sizing-3/#intrinsic-sizes",
                            "CSS-Tricks: Intrinsic Sizing - https://css-tricks.com/intrinsic-sizing-css/"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: "What is Height in CSS?",
        definition: `Height defines the vertical size of an element.`,
    }, {
        title: 'Width Values',
        table: {
            th: ['Unit', 'Description'],
            td: [
                ['px', 'Pixels (absolute)'],
                ['%', 'Percentage of parent element'],
                ['em', 'Relative to font-size'],
                ['rem', 'Relative to root font-size'],
                ['vh', '% of viewport height'],
                ['auto', 'Adjusts size based on content'],
                ['min-content', 'Size based on content mininimum'],
                ['max-content', 'Size based on content maximum'],
            ]
        }
    }, {
        title: 'Example 1',
        example: {
            codeExamples: [
                {description: 'HTML', code: `<p>This element has height of 100px</p>`},
                {description: 'CSS', code: h1}
            ],
            outputExample: {outputHTML: <H1>{p3}</H1>}
        }
    }, {
        title: 'Example 2',
        example: {
            codeExamples: [
                {description: 'HTML', code: `<p id='p1'>This element has height of 50%</p>
<p id='p2'>This element has height of 10em</p>
<p id='p3'>This element has height of 20vh</p>
<p id='p4'>This element has full height</p>`},
                {description: 'CSS', code: h2}
            ],
            outputExample: {outputHTML: <H2>{p4}</H2>}
        }
    }
]*/
