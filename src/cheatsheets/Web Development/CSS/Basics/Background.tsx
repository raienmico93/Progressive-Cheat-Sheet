import { type Components } from "../../../../components/Documentation"
import styled from "styled-components";
import image from './CSS3.png'

const htmlTextInput: React.ReactElement = <p>Add Background Image</p>;

const bg1: string = `p {\n    background-color: red;\n}`;
const P1 = styled.div`${bg1}`;

const bg2: string = `p { 
    background-image: url(${image}); 
    background-color: #ccc;
    height: 50vh;
}`;
const BG2 = styled.div`${bg2}`;

const BG3 = styled.div<{size?: string, height?: string, position?: string, repeat?: string, attachment?: string}>`p { 
    background-image: url(${image}); 
    background-size: ${props => props.size || "auto"};
    background-position: ${props => props.position || "auto"};
    background-repeat: ${props => props.repeat || "repeat"};
    background-attachment: ${props => props.attachment || "auto"};
    height: ${props => props.height || "15vh"};
}`;

const htmlTextInputMore: React.ReactElement = (
    <>
        <p>
            Add Background Image
            <div>Text</div><div>Text</div><div>Text</div><div>Text</div><div>Text</div>
            <div>Text</div><div>Text</div><div>Text</div><div>Text</div><div>Text</div>
        </p>
    </>
);

export const CSSBackground: Components[] = [
    {
        title: "What is CSS Background?",
        definition: "It allow you to add visual effects to elements by controlling colors, images, and their behavior.",
    }, {
        title: "Background Color",
        definition: "It is used to set background color.",
        example: {
            codeExamples: [
                {description: "HTML", code: `<p>My first paragraph that add border color</p>`},
                {description: "CSS",  code: bg1,}
            ],
            outputExample: {outputHTML: <P1>{htmlTextInput}</P1>},
        }
    }, {
        title: "Background Image",
        definition: "It is used to set background image.",
        example: {
            codeExamples: [
                {description: "HTML", code: `<p>My first paragraph that add border color</p>`},
                {
                description: "CSS",
                code: `p { 
    background-image: url(CSS3.png); 
    background-color: #ccc;
    height: 50vh;
}`,
            }],
            outputExample: {outputHTML: <BG2>{htmlTextInput}</BG2>},
        }
    }, {
        title: "Background Size",
        definition: "It is used to set background size.",
        example: {
            codeExample: {
                description: "CSS",
                code: `p { 
    background-image: url("CSS3.png"); 
    background-size: 50px; /* Set Background Size */
    height: 15vh;
}`,
            },
            outputExample: {outputHTML: <BG3 size="50px">{htmlTextInput}</BG3>},
        },
        table: {
            caption: 'background-size Values',
            th: ['Value', 'Example'],
            td: [
                ['background-size: auto', <BG3 size="auto">{htmlTextInput}</BG3>],
                ['background-size: cover', <BG3 size="contain">{htmlTextInput}</BG3>],
                ['background-size: contain', <BG3 size="cover">{htmlTextInput}</BG3>],
                ['background-size: 100px', <BG3 size="100px">{htmlTextInput}</BG3>]
            ]
        }
    }, {
        title: "Background Position",
        definition: "It is used to set background position.",
        example: {
            codeExample: {
                description: "CSS",
                code: `p { 
    background-image: url(CSS3.png); 
    background-size: 50px;
    bavkground-position: center left;
    height: 15vh;
}`,
            },
            outputExample: {outputHTML: <BG3 size="50px" position="center left">{htmlTextInput}</BG3>},
        },
        table: {
            caption: 'background-position Values',
            th: ['Value', 'Example'],
            td: [
                ['background-position: center center', <BG3 size="50px" position="center center">{htmlTextInput}</BG3>],
                ['background-position: top left', <BG3 size="50px" position="top left">{htmlTextInput}</BG3>],
                ['background-position: bottom right', <BG3 size="50px" position="bottom right">{htmlTextInput}</BG3>],
                ['background-position: 50% 50%', <BG3 size="50px" position="50% 50%">{htmlTextInput}</BG3>]
            ]
        }
    }, {
        title: "Background Repeat",
        definition: "It is used to set background repetition.",
        example: {
            codeExample: {
                description: "CSS",
                code: `p { 
    background-image: url(CSS3.png); 
    background-size: 50px;
    bavkground-repeat: no-repeat;
    height: 15vh;
}`,
            },
            outputExample: {outputHTML: <BG3 size="50px" repeat="no-repeat">{htmlTextInput}</BG3>},
        },
        table: {
            caption: 'background-repeat Values',
            th: ['Value', 'Example'],
            td: [
                ['background-repeat: repeat', <BG3 size="50px" repeat="repeat">{htmlTextInput}</BG3>],
                ['background-repeat: top left', <BG3 size="50px" repeat="no-repeat">{htmlTextInput}</BG3>],
                ['background-repeat: repeat-x', <BG3 size="50px" repeat="repeat-x">{htmlTextInput}</BG3>],
                ['background-repeat: repeat-y', <BG3 size="50px" repeat="repeat-y">{htmlTextInput}</BG3>],
                ['background-repeat: space', <BG3 size="50px" repeat="space">{htmlTextInput}</BG3>],
                ['background-repeat: round', <BG3 size="50px" repeat="round">{htmlTextInput}</BG3>]
            ]
        }
    }, {
        title: "Background Repeat",
        definition: "It is used to set background repetition.",
        example: {
            codeExample: {
                description: "CSS",
                code: `p { 
    background-image: url(CSS3.png); 
    background-size: 50px;
    background-repeat: no-repeat;
    background-attachment: fixed;
    height: 15vh;
}`,
            },
            outputExample: {outputHTML: <BG3 size="50px" repeat="repeat" attachment="fixed" style={{overflow: "auto"}}>{htmlTextInputMore}</BG3>},
        },
        table: {
            caption: 'backhround-attachement',
            th: ['Value', 'Example'],
            td: [
                ['background-attachment: fixed', 
                <BG3 size="50px" attachment="fixed" style={{overflow: "auto"}}>{htmlTextInputMore}</BG3>],
                ['background-attachment: scroll', 
                <BG3 size="50px" attachment="scroll" style={{overflow: "auto"}}>{htmlTextInputMore}</BG3>],
            ]
        }
    }
]
/*

            // Core Concept 3: The background-color Property
            {
                title: 'The background-color Property',
                definitions: [
                    "The 'background-color' property sets the background color of an element, covering the content, padding, and border areas (but not margin).",
                    "It accepts any valid CSS color value. The background is painted behind any background-image. It is not inherited.",
                    "This property lets you color the background of a box, like painting the wall behind your content."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Basic usage',
                                    code: `background-color: <color>;`,
                                    explanations: [
                                        "<color> can be any color value."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Setting a background color',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="highlight">Highlighted box</div>`,
                                        explanation: 'A div with background.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.highlight {
    background-color: #ffeb3b;
    padding: 10px;
}`,
                                        explanation: 'Yellow background with padding.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="background-color:#ffeb3b;padding:10px;">Highlighted box</div>`,
                                    explanations: [
                                        "The div has a yellow background covering content and padding area."
                                    ]
                                }
                            },
                            {
                                description: 'Using transparent background',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="transparent-box">Transparent background</div>`,
                                        explanation: 'A div with transparent background.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.transparent-box {
    background-color: transparent;
    border: 1px solid #ccc;
    padding: 10px;
}`,
                                        explanation: 'The background is transparent; only border and text show.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="background-color:transparent;border:1px solid #ccc;padding:10px;">Transparent background</div>`,
                                    explanations: [
                                        "The element's background is see-through, so whatever is behind the div shows through."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Setting a page background color.",
                            "Creating alternating row colors in tables.",
                            "Highlighting active navigation items."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using color instead of background-color',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.box { color: #ff0000; }`,
                                        explanation: 'This sets text color, not background. The background remains transparent or default.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.box { background-color: #ff0000; }`,
                                        explanation: 'Use background-color to change the background.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: background-color - https://developer.mozilla.org/en-US/docs/Web/CSS/background-color",
                            "W3C CSS Backgrounds and Borders Module: background-color - https://www.w3.org/TR/css-backgrounds-3/#background-color"
                        ]
                    }
                ]
            },
*/