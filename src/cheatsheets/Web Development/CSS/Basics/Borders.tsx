import { type Components } from "../../../../components/Documentation"
import styled from "styled-components";

const htmlTextInput: React.ReactElement = (<p>My first paragraph that add border</p>);
    
const border: string = `p { \n    border: 1px solid black;\n}`;
const Border1 = styled.div`${border}`;

const borderSides: string = `p { 
    border-top: 1px solid black; 
    border-right: 2px solid red;
    border-bottom: 3px solid green;
    border-left: 4px solid blue;
}`;
const BorderSides = styled.div`${borderSides}`;

export const CSSBorders: Components[] = [
    {
        title: "What is CSS Borders?",
        definitions: [
            "A border is the line drawn around an element's box.",
            "You can control its width, style, color, radius (rounded corners), and even add images to it."
        ],
        example: {
            codeExamples: [
                {description: "HTML", code: `<p>My first paragraph that add border</p>`},
                {description: "CSS",  code: border}
            ],
            outputExample: {outputHTML: <Border1>{htmlTextInput}</Border1>},
            nestedExplanations: [{
                name: "This shorthand includes:",
                list: [{name: "border-width: 1px"},{name: "border-style: solid"},{name: "border-color: black"},]
            },
            ]
        }
    }, { 
        title: "Border Sides (Individual)", 
        lists: [
            {
            title: "Specific Side Shorthand",
            definition: "You can define the width, style, and color for a single side using these shorthand properties",
            example: {
                codeExample: {description: "CSS",code: borderSides},
                outputExample: {outputHTML: (<BorderSides>{htmlTextInput}</BorderSides>)}
            },
            table: {
                th: ['Property', "Desription"],
                td: [
                    ['border-top', 'Sets all top border properties'],
                    ['border-right', 'Sets all right border properties'],
                    ['border-bottom', 'Sets all bottom border properties'],
                    ['border-left', 'Sets all left border properties']
                ]
            },
        },
        {
            title: "Multi-value Shorthand",
            definition: "You can define the width, style, and color for a single side using these shorthand properties: ",
            table: {
                th: ['Number of Values', 'Description', 'Example'],
                td: [
                    ['1 Value', 'All sides', 'border-color: red'],
                    ['2 Value', (<ul><li>1st: Top/Bottom</li><li>2nd: Left/Right</li></ul>), 'border-color: red blue'],
                    ['3 Value', (<ul><li>1st: Top</li><li>2nd: Left/Right</li><li>3rd: Bottom</li></ul>), 'border-style: dotted dashed'],
                    ['4 Value', (<ul><li>1st: Top</li><li>2nd: Right</li><li>3rd: Bottom</li><li>4th: Left</li></ul>), 'border-width: 1px 3px 5px 7px'],
                ]
            }
        },
        {
            title: "Granular Individual Properties",
            definition: "For the most precise control, you can target a specific attribute (width, style, or color) for a specific side:",
            tables: [{
                caption: "Top",
                th: ['Property', 'Example'],
                td: [['border-top-width'],['border-top-style'],['border-top-color'],
                ]
            },{
                caption: "Right",
                th: ['Property', 'Example'],
                td: [['border-right-width'],['border-right-style'],['border-right-color'],]
            },{
                caption: "Bottom",
                th: ['Property', 'Example'],
                td: [['border-bottom-width'],['border-bottom-style'],['border-bottom-color'],]
            },{
                caption: "Left",
                th: ['Property', 'Example'],
                td: [['border-left-width'],['border-left-style'],['border-left-color'],]
            }]
        },
        {
            title: "Logical Properties",
            definition: "Modern CSS also supports logical properties that adapt to the text direction (e.g., Left-to-Right vs. Right-to-Left):",
            table: {
                th: ['Property', 'Description'],
                td: [['border-block'],['border-inline']]
            }
        }
        ]
    }
]


const bwidth: string = `p {\n    border-width: 5px;\n}`;
const B1 = styled.div`${bwidth}`;

const bwidthside: string = `p { 
    border-top-width: 5px; 
    border-right-width: 10px; 
    border-bottom-width: 15px; 
    border-left-width: 20px; 
}`;
const B2 = styled.div`${bwidthside}`;

const moreparagraph: React.ReactElement = (
    <>
        <p id="p1">My first paragraph that add border</p>
        <p id="p2">My second paragraph that add border</p>
        <p id="p3">My third paragraph that add border</p>
        <p id="p4">My fourth paragraph that add border</p>
    </>
);

const bwidthShorthand: string = `p {\n    margin: 5px;\n}\n\n
#p1 {\n    border-width: 10px;\n}\n
#p2 {\n    border-width: 10px 5px;\n}\n
#p3 {\n    border-width: 10px 5px 15px;\n}\n
#p4 {\n    border-width: 10px 5px 15px 20px;\n}`;
const B3 = styled.div`${bwidthShorthand}`;


export const CSSBorderWidth: Components[] = [
    {
        title: "What is Border Width?",
        definition: "Specifies the thickness of the border.",
        example: {
            codeExamples: [
                {description: "HTML", code: `<p>My first paragraph that add border</p>`},
                {description: "CSS",  code: bwidth,}
            ],
            outputExample: {outputHTML: <B1>{htmlTextInput}</B1>},
        }
    }, {
        title: "Border Width Individual Properties",
        definition: "You can control each side individually using the following properties:",
        example: {
            codeExample: {description: "CSS",code: bwidthside,},
            outputExample: {outputHTML: <B2>{htmlTextInput}</B2>},
        },
        table: {
            caption: "Properties",
            th: ['Property', 'Description'],
            td: [
                ['border-top-width', 'Sets the top border width'],
                ['border-right-width', 'Sets the right border width'],
                ['border-bottom-width', 'Sets the bottom border width'],
                ['border-left-width', 'Sets the left border width']
            ]
        }
    }, {
        title: "Border Width Shorthand Property",
        definition: "It allows you to specify values for multiple sides in a single declaration The order follows a clockwise pattern (Top, Right, Bottom, Left)",
        example: {
            codeExamples: [
                {
                    description: "HTML",
                    code: `<p id="p1">My first paragraph that add border</p>
<p id="p2">My second paragraph that add border</p>
<p id="p3">My third paragraph that add border</p>
<p id="p4">My fourth paragraph that add border</p>`
                },
                {description: "CSS",code: bwidthShorthand,}
            ],
            outputExample: {outputHTML: <B3>{moreparagraph}</B3>},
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
    }, 
]

const bstyle: string = `p {\n    border-width: 3px;\n    border-style: dotted;\n}`;
const B4 = styled.div`${bstyle}`;
    
const bstyleside: string = `p { 
    border-width: 5px;
    border-color: black;

    border-top-style: solid; 
    border-right-style: dotted; 
    border-bottom-style: dashed; 
    border-left-style: double; 
}`;
const B5 = styled.div`${bstyleside}`;

    
const bstyleShorthand: string = `p {
    border-width: 5px;
    border-color: black;
    margin-block: 10px
}\n
#p1 {\n    border-style: solid;\n}\n
#p2 {\n    border-style: solid dotted;  \n}\n
#p3 {\n    border-style: solid dotted dashed; \n}\n
#p4 {\n    border-style: solid dotted dashed double; \n}`;
const B6 = styled.div`${bstyleShorthand}`;


export const CSSBorderStyle: Components[] = [
    {
        title: "What is Border Style?",
        definitions: [
            "CSS property defines the visual appearance of an element's border.",
            "A border will not be visible unless its style property is explicitly set, as the default value is none."
        ],
        example: {
            codeExamples: [
                {description: "HTML", code: `<p>My first paragraph that add border</p>`},
                {description: "CSS",  code: bstyle,}
            ],
            outputExample: {outputHTML: <B4>{htmlTextInput}</B4>},
        }
    }, {
        title: "Border Styles",
        table: {
            th: ['Style', 'Description', 'Example'],
            td: [
                ['none', 'No Border', <p style={{border: "5px none black"}}>Paragraph</p>],
                ['hidden', 'No Border', <p style={{border: "5px hidden black"}}>Paragraph</p>],
                ['solid', 'Straight Line', <p style={{border: "5px solid black"}}>Paragraph</p>],
                ['dotted', 'Rounded Dots', <p style={{border: "5px dotted black"}}>Paragraph</p>],
                ['dashed', 'Short line Segments or Dashes', <p style={{border: "5px dashed black"}}>Paragraph</p>],
                ['double', 'Double Straight Line', <p style={{border: "5px double black"}}>Paragraph</p>],
                ['groove', 'Creates a 3D, carved-in effect', <p style={{border: "5px groove black"}}>Paragraph</p>],
                ['ridge', 'Creates a 3D, raised or extruded effect', <p style={{border: "5px ridge black"}}>Paragraph</p>],
                ['inset', 'Creates a 3D, appear embedded or pushed', <p style={{border: "5px inset black"}}>Paragraph</p>],
                ['outset', 'Creates a 3D, appear embossed or popped-out', <p style={{border: "5px outset black"}}>Paragraph</p>]
            ]
        }
    }, {
        title: "Border Style Individual Properties",
        definition: "You can control each side individually using the following properties:",
        example: {
            codeExample: {description: "CSS",code: borderSides,},
            outputExample: {outputHTML: <B5>{moreparagraph}</B5>},
        },
        table: {
            caption: "Properties",
            th: ['Property', 'Description'],
            td: [
                ['border-top-style', 'Sets the top border style'],
                ['border-right-style', 'Sets the right border style'],
                ['border-bottom-style', 'Sets the bottom border style'],
                ['border-left-style', 'Sets the left border style']
            ]
        }
    }, {
        title: "Margin Shorthand Property",
        definition: "It allows you to specify values for multiple sides in a single declaration The order follows a clockwise pattern (Top, Right, Bottom, Left)",
        example: {
            codeExamples: [
                {
                    description: "HTML",
                    code: `<p id="p1">My first paragraph that add border style</p>
<p id="p2">My second paragraph that add border style</p>
<p id="p3">My third paragraph that add border style</p>
<p id="p4">My fourth paragraph that add border style</p>`
                },
                {description: "CSS",code: bstyleShorthand,}
                ],
            outputExample: {outputHTML: <B6>{moreparagraph}</B6>},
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
]


const bcolor: string = `p { 
    border-width: 5px;
    border-color: red; 
}`;
const B7 = styled.div`${bcolor}`;

const bcolorSide: string = `p { 
    border-width: 5px;
    
    border-top-color: red; 
    border-right-color: yellow; 
    border-bottom-color: green; 
    border-left-color: blue; 
}`;
const B8 = styled.div`${bcolorSide}`;

const bcolorShorthand: string = `p {\n    margin: 5px;\n    border-width: 5px;\n}\n
#p1 {\n    border-color: red;\n}\n
#p2 {\n    border-color: red yellow;\n}\n
#p3 {\n    border-color: red yellow green;\n}\n
#p4 {\n    border-color: red yellow green blue;\n}`;
const B9 = styled.div`${bcolorShorthand}`;


export const CSSBorderColor: Components[] = [
    {
        title: "What is Border Color?",
        definition: "Defines the color of the border.",
        example: {
            codeExamples: [
                {description: "HTML", code: `<p>My first paragraph that add border color</p>`},
                {description: "CSS",  code: bcolor,}
            ],
            outputExample: {outputHTML: <B7>{htmlTextInput}</B7>},
        }
    }, {
        title: "Border Color Individual Properties",
        definition: "You can control each side individually using the following properties:",
        example: {
            codeExample: {description: "CSS",code: bcolorSide,},
            outputExample: {outputHTML: <B8>{htmlTextInput}</B8>},
        },
        table: {
            caption: "Properties",
            th: ['Property', 'Description'],
            td: [
                ['border-top-color', 'Sets the top border width'],
                ['border-right-color', 'Sets the right border width'],
                ['border-bottom-color', 'Sets the bottom border width'],
                ['border-left-color', 'Sets the left border width']
            ]
        }
    }, {
        title: "Border Color Shorthand Property",
        definition: "It allows you to specify values for multiple sides in a single declaration The order follows a clockwise pattern (Top, Right, Bottom, Left)",
        example: {
            codeExamples: [
                {
                    description: "HTML",
                    code: `<p id="p1">My first paragraph that add border color</p>
<p id="p2">My second paragraph that add border color</p>
<p id="p3">My third paragraph that add border color</p>
<p id="p4">My fourth paragraph that add border color</p>`
                },
                {description: "CSS",code: bcolorShorthand,}
            ],
            outputExample: {outputHTML: <B9>{moreparagraph}</B9>},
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
]


const bradius: string = `p {\n    border: 1px solid black;\n    border-radius: 10px;\n}`;
const B10 = styled.div`${bradius}`;

const bradiusSide: string = `p {\n    border: 5px solid black;\n    height: 100px;\n
    border-top-left-radius: 10px; 
    border-top-right-radius: 20px; 
    border-bottom-right-radius: 30px; 
    border-bottom-left-radius: 40px; 
}`;
const B11 = styled.div`${bradiusSide}`;


const bradiusShorthand: string = `p {\n    margin: 5px;\n    border: 5px solid black;\n    height: 50px;\n}\n
#p1 {\n    border-radius: 10px;\n}\n
#p2 {\n    border-radius: 10px 20px;\n}\n
#p3 {\n    border-radius: 10px 20px 30px;\n}\n
#p4 {\n    border-radius: 10px 20px 30px 40px;\n}`;
const B12 = styled.div`${bradiusShorthand}`;

const circle: string = `p {
    height: 50px;
    width: 50px;
    border: 5px solid black;
    border-radius: 50%;
}`;
const Circle = styled.div`${circle}`;

const ellipse: string = `p {
    height: 50px;
    width: 50px;
    border: 5px solid black;
    border-radius: 50% / 25%;
}`;
const Ellipse = styled.div`${ellipse}`;


export const CSSBorderRadius: Components[] = [
    {
        title: "What is Border Radius?",
        definition: "Rounds the corners of an element.",
        example: {
            codeExamples: [
                {description: "HTML",code: `<p>My first paragraph that add rounded border</p>`},
                {description: "CSS",code: bradius,}
            ],
            outputExample: {outputHTML: <B10>{htmlTextInput}</B10>},
        }
    }, {
        title: "Border Color Individual Properties",
        definition: "You can control each side individually using the following properties:",
        example: {
            codeExample: {description: "CSS", code: bradiusSide,},
            outputExample: {outputHTML: <B11>{htmlTextInput}</B11>},
        },
        table: {
            caption: "Properties",
            th: ['Property', 'Description'],
            td: [
                ['border-top-left-color', 'Sets the top left rounded border'],
                ['border-top-right-color', 'Sets the top right rounded border'],
                ['border-bottom-right-color', 'Sets the bottom right rounded border'],
                ['border-bottom-left-color', 'Sets the bottom left rounded border']
            ]
        }
    }, {
        title: "Border Color Shorthand Property",
        definition: "It allows you to specify values for multiple sides in a single declaration The order follows a clockwise pattern (Top, Right, Bottom, Left)",
        example: {
            codeExamples: [
                {
                    description: "HTML",
                    code: `<p id="p1">My first paragraph that add rounded border</p>
<p id="p2">My second paragraph that add rounded border</p>
<p id="p3">My third paragraph that add rounded border</p>
<p id="p4">My fourth paragraph that add rounded border</p>`
                }, 
                {description: "CSS",code: bradiusShorthand,}
            ],
            outputExample: {outputHTML: <B12>{moreparagraph}</B12>},
        },
        table: {
            caption: "Properties",
            th: ['Number of Values', 'Description'],
            td: [
                ['1', 'Sets all sides'],
                ['2', <ul>
                    <li>First: <strong>Top-Left and Bottom-Right</strong></li>
                    <li>Second: <strong>Top-Right and Bottom-Left</strong></li>
                </ul>],
                ['3', <ul>
                    <li>First: <strong>Top-Left</strong></li>
                    <li>Second: <strong>Bottom-Left and Top-Right</strong></li>
                    <li>Third: <strong>Bottom-Right</strong></li>
                </ul>],
                ['4', <ul>
                    <li>First: <strong>Top-Left</strong></li>
                    <li>Second: <strong>Top-Right</strong></li>
                    <li>Third: <strong>Bottom-Right</strong></li>
                    <li>Fourth: <strong>Bottom-Left</strong></li>
                </ul>]
            ]
        }
    }, {
        title: "Perfect Circle",
        example: {
            codeExample: {description: "Input", code: circle},
            outputExample: {outputHTML: <Circle><p></p></Circle>}
        }
    }, {
        title: "Elliptical Radius",
        example: {
            codeExample: {description: "Input", code: ellipse},
            outputExample: {outputHTML: <Ellipse><p></p></Ellipse>}
        }
    }
]
