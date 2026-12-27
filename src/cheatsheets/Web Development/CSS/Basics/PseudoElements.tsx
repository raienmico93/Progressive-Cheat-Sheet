import styled from "styled-components";

import { type Components } from "../../../../components/Documentation"

export const CSSPseudoElements: Components[] = [
    {
        title: "What is Pseudo-Elements?",
        definitions: [
            `Pseudo-elements are keywords added to a selector that let you style a specific part of the selected element(s).`,
            `They are denoted by double colons (::) in modern CSS (though single colons (:) are still supported for backward compatibility).`
        ],
    }
]


const paragraphs = <><p id="p1">Paragraph 1</p><p id="p2">Paragraph 2</p><p id="p3">Paragraph 3</p><p id="p4">Paragraph 4</p></>

const before = `p::before {\n    content: 'Before: ';\n    color: blue;\n}`
const BEFORE = styled.div`${before}`

const after = `p::after {\n    content: ': After';\n    color: red;\n}`
const AFTER = styled.div`${after}`

export const CSSContentPsE: Components[] = [
    {
        title: "What is Content Pseudo Elements?",
        lists: [
            {
                title: '::before',
                definition: `Inserts something before the content of the specified element`,
                example: {
                    codeExamples: [
                        {description: 'HTML', code: `<p id="p1">Paragraph 1</p>
<p id="p2">Paragraph 2</p>
<p id="p3">Paragraph 3</p>
<p id="p4">Paragraph 4</p>`},
                        {description: 'CSS', code: before}
                    ],
                    outputExample: {outputHTML: <BEFORE>{paragraphs}</BEFORE>}
                }
            }, {
                title: '::after',
                definition: `Inserts something after the content of the specified element`,
                example: {
                    codeExamples: [
                        {description: 'HTML', code: `<p id="p1">Paragraph 1</p>
<p id="p2">Paragraph 2</p>
<p id="p3">Paragraph 3</p>
<p id="p4">Paragraph 4</p>`},
                        {description: 'CSS', code: after}
                    ],
                    outputExample: {outputHTML: <AFTER>{paragraphs}</AFTER>}
                }
            }
        ]
    }, 
]


const firstletter = `p::first-letter {\n    font-size: 2rem;\n    font-weight: bold;\n    color: crimson;\n}`
const FIRSTLETTER = styled.div`${firstletter}`

const firstline = `p::first-line {\n    font-size: 2rem;\n    font-weight: bold;\n    color: crimson;\n}`
const FIRSTLINE = styled.div`${firstline}`


export const CSSTypographyPsE: Components[] = [
    {
        title: "What are the Typography Pseudo Elements",
        lists: [
            {
                title: `::first-letter`,
                definitions: [
                    `Targets the first letter of a block-level element (great for drop caps).`,
                    <span>Works best with: <code>font-size, float, margin, and color</code>.</span>
                ],
                example: {
                    codeExample: {description: 'CSS',code: firstletter},
                    outputExample: {outputHTML: <FIRSTLETTER>{paragraphs}</FIRSTLETTER>},
                    explanations: [`Enlarges and styles the first letter`, `Common in magazines/blog designs`,]
                }
            }, {
                title: `::first-line`,
                definitions: [`Styles only the first line of text in a block.`, `Useful for: Intro emphasis and Headlines inside paragraphs`],
                example: {
                    codeExample: {
                        description: 'CSS',
                        code: firstline
                    },
                    outputExample: {outputHTML: <FIRSTLINE>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                           Ipsum autem repellat quos aliquid adipisci ipsam fuga itaque similique quis. 
                           Officiis similique quae dicta nemo veritatis velit autem, ex natus quibusdam aut beatae tempora voluptatum sed earum vero quam et pariatur consequatur repellat aspernatur. 
                           Exercitationem suscipit tempora magnam incidunt libero ratione.</p>
                    </FIRSTLINE>},
                    
                }
            }
        ]
    }
]


const marker1 = `li::marker {\n    color: red;\n    font-size: 1.5em;\n}`
const MARKER1 = styled.div`${marker1}`

const marker2 = `ul li::marker {\n    color: teal;\n    font-weight: bold;\n}`
const MARKER2 = styled.div`${marker2}`

const marker3 = `ol li::marker {\n    color: orange;\n    font-weight: 1.2em;\n}`
const MARKER3 = styled.div`${marker3}`

export const CSSListPsE: Components[] = [
    {
        title: "What are the Lists Pseudo Classes",
        definition: ``,
        lists: [
            {
                title: `::marker`,
                definition: `Targets the actual list marker (bullet/number) of <li> elements. Works with: <ul> (bullets) and <ol> (numbers)`,
                examples: [
                    {
                        codeExample: {description: 'CSS', code: marker1}, 
                        outputExample: {outputHTML: <MARKER1><ul><li>List 1</li><li>List 2</li><li>List 3</li><li>List 4</li></ul></MARKER1>},
                        explanation: `Styles the bullet itself. Keeps semantic list structure intact.`
                    }, {
                        codeExample: {description: 'CSS', code: marker2}, 
                        outputExample: {outputHTML: <MARKER2><ul><li>List 1</li><li>List 2</li><li>List 3</li><li>List 4</li></ul></MARKER2>},
                        explanation: `Makes bullets visually stronger without changing layout`
                    }, {
                        codeExample: {description: 'CSS', code: marker3}, 
                        outputExample: {outputHTML: <MARKER3><ol><li>List 1</li><li>List 2</li><li>List 3</li><li>List 4</li></ol></MARKER3>},
                        explanation: `Styles numbers (1., 2., etc.). Useful for branded numbered lists`
                    }
                ]
            }, {
                title: `Limitations of ::marker`,
                nestedDefinitions: [
                    {
                        name: `Only supports limited properties:`,
                        list: [{name: `color`}, {name: `font-*`}, {name: `content (partial support)`}, {name: `white-space`}]
                    }, {
                        name: `Cannot use:`,
                        list: [{name: `margin`}, {name: `padding`}, {name: `transform`}, {name: `background`}]
                    }
                ]
            }
        ]
    }
]


const placeholder = `input::placeholder {\n    color: red;\n    font-style: italic;\n}`
const PLACEHOLDER = styled.div`${placeholder}`

const placeholder2 = `input::placeholder {\n    color: #999;\n    letter-spacing: 1px;\n}`
const PLACEHOLDER2 = styled.div`${placeholder2}`

const filesb1 = `input[type="file"]::file-selector-button {
    background: blue;
    color: white;
    border: none;
    padding: 8px 12px;
    cursor: pointer;
}`
const FILESB1 = styled.div`${filesb1}`


export const CSSFormandInputPsE: Components[] = [
    {
        title: "What are the Form and Input Pseudo Elements",
        definition: ``,
        lists: [
            {
                title: `::placeholder`,
                definition: `Targets the placeholder text inside <input> and <textarea>.`,
                examples: [
                    {
                        codeExample: {description: 'CSS',code: placeholder}, 
                        outputExample: {outputHTML: <PLACEHOLDER>
                                <input type='text' placeholder="Placeholder" style={{border: '1px solid black'}}/>
                            </PLACEHOLDER>
                        },
                        nestedExplanations: [{name: `Styles only the hint text (not user input)`}, {name: `Disappears when user starts typing`}]
                    }, {
                        codeExample: {description: 'CSS', code: placeholder2}, 
                        outputExample: {outputHTML: <PLACEHOLDER2>
                                <input type='text' placeholder="Placeholder" style={{border: '1px solid black'}}/>
                            </PLACEHOLDER2>
                        },
                        explanation: `Improves readability and UX`
                    }
                ]
            }, {
                title: '::file-selector-button',
                definition: `Styles the button inside <input type="file">.`,
                example: {
                    codeExample: {description: 'CSS', code: filesb1},
                    outputExample: {outputHTML: <FILESB1><input type='file'/></FILESB1>},
                    explanations: [`Targets only the button, not the filename text`, `Modern replacement for older hacks`]
                }
            }
        ]
    }
]


const selection = `::selection {\n    background-color: yellow;\n    color: black;\n}`
const SELECTION = styled.div`${selection}`

const spellingerror = `::spelling-error {\n    color: red;\n}`
const SPELLINGERROR = styled.p`${spellingerror}`

const grammarerror = `::grammar-error {\n    color: red;\n}`
const GRAMMARERROR = styled.p`${grammarerror}`


export const CSSHighlightandErrorPsE: Components[] = [
    {
        title: "What are the Highlight Pseudo Classes",
        definition: ``,
        lists: [
            {
                title: '::selection',
                definition: `Styles the portion of an element that a user selects (click + drag highlight). Works globally or on specific elements.`,
                example: {
                    codeExample: {description: 'CSS', code: selection},
                    outputExample: {outputHTML: <SELECTION>{<p>Drag Highlight this text.</p>}</SELECTION>},
                    explanations: [
                        `When users highlight text, it turns yellow with black text`,
                        'Only affects: color, background, and text-shadow (limited support)'
                    ]
                },
            }, {
                title: '::spelling-error',
                definition: `Targets text flagged as a spelling mistake by the browser.`,
                example: {
                    codeExample: {description: 'CSS', code: spellingerror},
                    outputExample: {outputHTML: <SPELLINGERROR>{<p contentEditable='true' spellCheck='true'>This is a praggagraph. It is editable. Try to change the text.</p>}</SPELLINGERROR>},
                    explanations: [
                        `Applies to text inside inputs or editable content.`,
                        'Overrides default browser red squiggly line.'
                    ]
                },
            }, {
                title: '::grammar-error',
                definition: `Targets grammar mistakes detected by the browser.`,
                example: {
                    codeExample: {description: 'CSS', code: grammarerror},
                    outputExample: {outputHTML: <GRAMMARERROR>{<p contentEditable='true' spellCheck='true'>This is a praggagraph. It is editable. Try to change the text.</p>}</GRAMMARERROR>},
                    explanations: [
                        `Less commonly supported than spelling errors.`,
                        'Useful for writing/editing apps.'
                    ]
                },
            }
        ]
    }
]


export const CSSViewTaMPsE: Components[] = [
    {
        title: "",
        definition: ``
    }
]

export const CSSShadowDOMPsE: Components[] = [
    {
        title: "",
        definition: ``
    }
]
