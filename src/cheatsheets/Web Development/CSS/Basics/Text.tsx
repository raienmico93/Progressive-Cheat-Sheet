import { type Components } from "../../../../components/Documentation"
import styled from "styled-components";

const htmlp1: React.ReactNode = (
    <>
        <p id="p1">The Paragraph 1</p>
        <p id="p2">The Paragraph 2</p>
        <p id="p3">The Paragraph 3</p>
        <p id="p4">The Paragraph 4</p>
    </>
)

const text1: string = `#p1 { color: red; }
#p2 { color: #f80; }
#p3 { color: rgb(0, 128, 0); }
#p4 { color: hsl(240, 100%, 50%); }`
const Text1 = styled.div`${text1}`

const text2: string = `#p1 { text-align: left; }
#p2 { text-align: right; }
#p3 { text-align: center; }
#p4 { text-align: justify; }`
const Text2 = styled.div`${text2}`

const text3: string = `#p1 { text-align-last: left; }
#p2 { text-align-last: right; }
#p3 { text-align-last: center; }
#p4 { text-align-last: justify; }`
const Text3 = styled.div`${text3}`

const htmlp2: React.ReactNode = (
    <>
        <p>The Paragraph<span id="p1"> 1</span></p>
        <p>The Paragraph<span id="p2"> 2</span></p>
        <p>The Paragraph<span id="p3"> 3</span></p>
        <p>The Paragraph<span id="p4"> 4</span></p>
    </>
)

const text4: string = `p {
    background-color: yellow;
    margin: 10px;
    height: 40px;
}
#p1 { vertical-align: baseline; }
#p2 { vertical-align: sub; }
#p3 { vertical-align: super; }
#p4 { vertical-align: top; }`
const Text4 = styled.div`${text4}`

const text5: string = `#p1 { text-decoration-line: none; }
#p2 { text-decoration-line: underline; }
#p3 { text-decoration-line: overline; }
#p4 { text-decoration-line: line-through; }`
const Text5 = styled.div`${text5}`

const text6: string = `p { text-decoration-line: underline }

#p1 { text-decoration-color: red; }
#p2 { text-decoration-color: #f80; }
#p3 { text-decoration-color: rgb(0, 128, 0); }
#p4 { text-decoration-color: hsl(240, 100%, 50%); }`
const Text6 = styled.div`${text6}`

const text7: string = `p { text-decoration-line: underline }

#p1 { text-decoration-style: double; }
#p2 { text-decoration-style: dotted; }
#p3 { text-decoration-style: dashed; }
#p4 { text-decoration-style: wavy; }`
const Text7 = styled.div`${text7}`

const text8: string = `p { text-decoration-line: underline }

#p1 { text-decoration-thickness: 2px; }
#p2 { text-decoration-thickness: 4px; }
#p3 { text-decoration-thickness: 10%; }
#p4 { text-decoration-thickness: 50%; }`
const Text8 = styled.div`${text8}`

const Paragraph = ({vL}: {vL: string}) => <p>The Paragraph<span style={{verticalAlign: vL}}> TEXT</span></p>


export const CSSText: Components[] = [
    {
        title: "What is CSS Text?",
        definition: 'It allow for the precise control of typography on web pages, including the manipulation of spacing, alignment, decoration, and case transformation.',
    }, {
            title: "Text Color",
            definition: 'Define the color of text',
            example: {
                codeExample: {description: "CSS", code: text1},
                outputExample: {outputHTML: <Text1>{htmlp1}</Text1>}
            }
        }, {
            title: "Text Alignment (Horizontal)",
            lists: [
            {
                title: "text-align",
                definition: "Controls horizontal alignment of text.",
                example: {
                    codeExample: {description: "CSS", code: text2},
                    outputExample: {outputHTML: <Text2>{htmlp1}</Text2>}
                },
                table: {
                    th: ["Value", "Description"], 
                    td: [
                        ["left", "Aligns text to the left"],
                        ["right", "Aligns text to the right"],
                        ["center", "Centers text"],
                        ["justify", "Aligns text to both sides"],
                    ]
                }
            },
            {
                title: "text-align-last",
                definition: "The text-align-last property specifies how to align the last line of a text.",
                example: {
                    codeExample: {description: "CSS", code: text3},
                    outputExample: {outputHTML: <Text3>{htmlp1}</Text3>}
                },
                table: {
                    th: ["Value", "Description"], 
                    td: [
                        ["left", "Aligns text to the left on the last line"],
                        ["right", "Aligns text to the right on the last line"],
                        ["center", "Centers text on the last line"],
                        ["justify", "Aligns text to both sides on the last line"],
                    ]
                }
            }
        ]
    }, {
        title: "Text Alignment (Vertical)",
        lists: [
            {
                title: "vertical-align",
                definition: "The vertical-align property sets the vertical alignment of an element.",
                example: {
                    codeExamples: [
                        {
                            description: "HTML",
                            code: `<p>The Paragraph<span id="p1"> 1</span></p>
<p>The Paragraph<span id="p2"> 2</span></p>
<p>The Paragraph<span id="p3"> 3</span></p>
<p>The Paragraph<span id="p4"> 4</span></p>`
                        },{description: "CSS",code: text4}
                    ],
                    outputExample: {outputHTML: <Text4>{htmlp2}</Text4>}
                },
                table: {
                    th: ["Value","Description", "Example"],
                    td: [
                        ['baseline' ,'Aligns the element\'s baseline with the parent\'s.' ,<Paragraph vL="baseline"/>],
                        ['sub' ,'Aligns with the parent\'s subscript-baseline.' ,<Paragraph vL="sub"/>],
                        ['super' ,'Aligns with the parent\'s superscript-baseline.' ,<Paragraph vL="super"/>],
                        ['top' ,'Aligns with top of the line box.' ,<Paragraph vL="top"/>],
                        ['text-top' ,'Aligns with the top of the parent\'s font.' ,<Paragraph vL="text-top"/>],
                        ['middle' ,'Positions element based on parent\'s font x-height.' ,<Paragraph vL="middle"/>],
                        ['bottom' ,'Aligns with bottom of the line box.' ,<Paragraph vL="bottom"/>],
                        ['text-bottom' ,'Aligns with the bottom of the parent\'s font.' ,<Paragraph vL="text-bottom"/>],
                        ['10px' ,'increase 10 pixels' ,<Paragraph vL="10px"/>],
                        ['-10px' ,'decrease 10 pixels' ,<Paragraph vL="-10px"/>],
                    ]
                }
            }
        ]
    }, {
        title: "Text Decoration",
        definition: 'Controls underline, overline, or strikethrough effects.',
        lists: [
            {
                title: "text-decoration-line",
                definition: "Specifies the type of decoration (underline, overline, line-through)",
                example: {
                    codeExample: {description: "CSS", code: text5},
                    outputExample: {outputHTML: <Text5>{htmlp1}</Text5>}
                }
            }, {
                title: "text-decoration-color",
                definition: "Specifies the color of the text decoration",
                example: {
                    codeExample: {description: "CSS", code: text6},
                    outputExample: {outputHTML: <Text6>{htmlp1}</Text6>}
                }
            }, {
                title: "text-decoration-style",
                definition: "Defines the style of the decoration (solid, dashed, dotted)",
                example: {
                    codeExample: {description: "CSS", code: text7},
                    outputExample: {outputHTML: <Text7>{htmlp1}</Text7>}
                }
            }, {
                title: "text-decoration-thickness",
                definition: "Sets the thickness of the decoration",
                example: {
                    codeExample: {description: "CSS", code: text8},
                    outputExample: {outputHTML: <Text8>{htmlp1}</Text8>}
                }
            }
        ]
    }
]

/*
// Core Concept 2: The color Property
            {
                title: 'The color Property',
                definitions: [
                    "The 'color' property sets the foreground color of an element's text content and also sets the value of 'currentColor'.",
                    "It applies to text, text decorations, and other foreground elements like list markers. It is inherited by child elements.",
                    "This is the property that changes the color of your text. It also affects things like the default color of borders if not explicitly set (via currentColor)."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Basic usage',
                                    code: `color: <color>;`,
                                    explanations: [
                                        "<color> can be any color value (hex, rgb, etc.)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Setting text color',
                                codeExamples: [
                                    {description: 'HTML',code: `<p>This text will be blue.</p>`,},
                                    {description: 'CSS',code: `p {\n    color: blue;\n}`,explanation: 'Text color set to blue.'}
                                ],
                                outputExample: {
                                    outputHTML: <p style={{color:"blue"}}>This text will be blue.</p>,
                                    explanations: ["The paragraph text appears blue."]
                                }
                            },
                            {
                                description: 'Using currentColor for borders',
                                codeExamples: [
                                    {
                                        description: 'HTML',code: `<div class="box">I have a matching border.</div>`,
                                        explanation: 'Div with text and border.'
                                    },
                                    {
                                        description: 'CSS',code: `.box {\n    color: green;\n    border: 2px solid currentColor;\n    padding: 10px;\n}`,
                                        explanation: 'The border color will be green because currentColor resolves to the text color (green).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="color:green;border:2px solid currentColor;padding:10px;">I have a matching border.</div>`,
                                    explanations: ["The border is green, same as the text, because currentColor inherits the color property value."]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Setting the default text color for a website.",
                            "Using currentColor to keep icon colors consistent with text.",
                            "Overriding text color for specific sections or states."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Trying to set background with color property',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.box { color: #fff; background-color: #000; }`,
                                        explanation: 'Actually this is fine; but the error could be assuming color changes background. Correction: use background-color for background.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.box { color: #fff; background-color: #000; }`,
                                        explanation: 'This is correct; the misconception is that color property only affects text, not background.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: color - https://developer.mozilla.org/en-US/docs/Web/CSS/color",
                            "W3C CSS Color Module: color property - https://www.w3.org/TR/css-color-4/#the-color-property"
                        ]
                    }
                ]
            }, 
*/