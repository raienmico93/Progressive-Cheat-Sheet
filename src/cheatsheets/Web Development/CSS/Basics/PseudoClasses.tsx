import styled from "styled-components";
import { type Components } from "../../../../components/Documentation"

export const CSSPseudoClasses: Components[] = [
    {
        title: "What is Pseudo-Classes",
        definition: `A pseudo-class is a keyword added to a selector that specifies a special state of an element.`,
    }
]


const button = `button {\n    padding: 10px; \n    background-color: #ccc; \n}`
const hover = `${button}\n\nbutton:hover {\n    background-color: black;\n    color: white;\n}`
const PSC1 = styled.button`${hover}`

const active = `${button}\n\nbutton:active {\n    background-color: black;\n    color: white;\n}`
const PSC2 = styled.button`${active}`

const focus = `${button}\n\nbutton:focus {\n    background-color: black;\n    color: white;\n}`
const PSC3 = styled.button`${focus}`

const focusv = `input {\n    border: 1px solid black;\n}\n\ninput:focus-visible {\n    background-color: blue;\n    color: white;\n}`
const PSC4 = styled.button`${focusv}`

const focusw = `input {\n    border: 1px solid black;\n}\n\nlabel:focus-within {\n    background-color: blue;\n    color: white;\n}`
const PSC5 = styled.button`${focusw}`


export const CSSUserInteractionPsC: Components[] = [
    {
        title: 'What is User Interaction Pseudo-Classes?',
        lists: [
            {
                title: `:hover`,
                definition: `Applies when a user places the mouse over an element. `,
                example: {
                    codeExample: {code: hover},
                    outputExample: {outputHTML: <PSC1><button>Hover Me</button></PSC1>},
                    explanation: `Used for hover effects like buttons, menus`
                }
            }, {
                title: `:active`,
                definition: `Applies when an element is being clicked. `,
                example: {
                    codeExample: {code: active},
                    outputExample: {outputHTML: <PSC2><button>Click Me</button></PSC2>},
                    explanation: `Gives “pressed” feedback`
                }
            }, {
                title: `:focus`,
                definition: `Applies when an element (like input) is focused.`,
                example: {
                    codeExample: {code: focus},
                    outputExample: {outputHTML: <PSC3><button>Click Me</button></PSC3>},
                    explanation: `Important for forms and accessibility`
                }
            }, {
                title: `:focus-visible`,
                definition: `Applies when focus is visible (keyboard navigation).`,
                example: {
                    codeExample: {code: focusv},
                    outputExample: {outputHTML: <PSC4><label>First Name: <input type='text' name='first-name'/></label></PSC4>},
                    explanation: `Better UX for keyboard users`
                }
            }, {
                title: `:focus-within`,
                definition: `Applies if an element contains a focused child.`,
                example: {
                    codeExample: {code: focusw},
                    outputExample: {outputHTML: <PSC5><label>First Name: <input type='text' name='first-name'/></label></PSC5>},
                    explanation: `Useful for highlighting active form sections`
                }
            }
        ]
    }
]

const paragraphs = <>
    <p id="p1">Paragraph 1</p><p id="p2">Paragraph 2</p>
    <p id="p3">Paragraph 3</p><p id="p4">Paragraph 4</p>
    <p id="p5">Paragraph 5</p>
</>

const firstc = `p:first-child {\n    color: red;\n}`
const PSC6 = styled.button`${firstc}`

const lastc = `p:last-child {\n    color: red;\n}`
const PSC7 = styled.button`${lastc}`

const nthc1 = `p:nth-child(4) {\n    color: red;\n}`
const PSC8A = styled.button`${nthc1}`

const nthc2 = `p:nth-child(odd) {\n    background-color: red;\n}`
const PSC8B = styled.button`${nthc2}`

const nthc3 = `p:nth-child(3n + 1) {\n    color: blue;\n}`
const PSC8C = styled.button`${nthc3}`

const ntht = `p:nth-of-type(2) {\n    color: red;\n}`
const PSC9 = styled.button`${ntht}`

const prntchld1 = <>
    <div>
        <h1>This is header 1</h1>
        <p>This is child 1</p>
    </div>
    <div>
        <p>This is child 2</p>
    </div>
</>

const onlychild = `div {\n    padding: 10px;\n}\n
p:only-child {\n    background-color: blue;\n}`
const PSC10 = styled.div`${onlychild}`

const prntchld2 = <>
    <div>
        This is Parent 1 and has child
        <p>This is child</p>
    </div>
    <div></div>
</>

const empty = `div {\n    padding: 10px;\n}\n
div:empty {\n    background-color: yellow;\n}`
const PSC11 = styled.div`${empty}`


export const CSSStructuralPsC: Components[] = [
    {
        title: 'What is Structural Pseudo-Classes?',
        lists: [
            {
                title: `:first-child`,
                definition: `Selects the first child of a parent.`,
                example: {
                    codeExample: {code: firstc},
                    outputExample: {outputHTML: <PSC6>{paragraphs}</PSC6>},
                    explanation: `Only works if it's literally the first element`
                }
            }, {
                title: `:last-child`,
                definition: `Selects the last child of a parent.`,
                example: {
                    codeExample: {code: lastc},
                    outputExample: {outputHTML: <PSC7>{paragraphs}</PSC7>},
                    explanation: `Only works if it's literally the first element`
                }
            }, {
                title: `:nth-child(n)`,
                definition: `Selects elements based on position.`,
                examples: [
                    {
                        description: 'Example 1: Select the 4th position.',
                        codeExample: {code: nthc1},
                        outputExample: {outputHTML: <PSC8A>{paragraphs}</PSC8A>},
                    }, {
                        description: 'Example 2: Select the odd position',
                        codeExample: {code: nthc2},
                        outputExample: {outputHTML: <PSC8B>{paragraphs}</PSC8B>},
                    }, {
                        description: 'Example 3: Select the first and fourth position',
                        codeExample: {code: nthc3},
                        outputExample: {outputHTML: <PSC8C>{paragraphs}</PSC8C>},
                        explanations: [`3(0) + 1 = 1`, `3(1) + 1 = 4`]
                    }
                ]
            }, {
                title: `:nth-of-type(n)`,
                definition: `Selects based on type, ignoring other elements.`,
                example: {
                    codeExample: {code: ntht},
                    outputExample: {outputHTML: <PSC9>{paragraphs}</PSC9>},
                    explanation: `Safer than nth-child when mixed elements exist`
                }
            },  {
                title: `:only-child`,
                definition: `Select elements with no siblings.`,
                example: {
                    codeExamples: [
                        {description: 'HTML', code: `<div>
    <h1>This is header 1</h1>
    <p>This is child 1</p>
</div>
<div>
    <p>This is child 2</p>
</div>`},
                        {description: 'CSS', code: onlychild}
                    ],
                    outputExample: {outputHTML: <PSC10>{prntchld1}</PSC10>},
                }
            }, {
                title: `:empty`,
                definition: `Select elements with no content.`,
                example: {
                    codeExamples: [
                        {description: 'HTML', code: `<div>
    This is Parent 1 and has child
    <p>This is child</p>
</div>
<div></div>
`},
                        {description: 'CSS', code: empty}
                    ],
                    outputExample: {outputHTML: <PSC11>{prntchld2}</PSC11>},
                }
            }
        ]
    }
]


const checked = `input:checked {\n    accent-color: red;\n}
input:checked + label {\n    color: red;\n    font-weight: bold;\n}`
const PSC12 = styled.div`${checked}`

const text = `input {\n    border: 1px solid black;\n}\n`
const disabled = `${text}\ninput:disabled {\n    background-color: red;\n}\n`
const PSC13 = styled.div`${disabled}`

const enabled = `${text}\ninput:enabled {\n    background-color: green;\n}`
const PSC14 = styled.div`${enabled}`

const form = <form>
    <label form="name">Name: </label>
    <input id="name" name="name" type="text" /><br/>
    
    <label form="email">Email: <span className="req">*</span></label>
    <input id="email" name="email" type="email" required /><br/>
    
    <label form="country">Country: </label>
    <input id="country" name="country" type="text" />
    
    <p><span className="req">*</span> Required field</p>
</form>

const required = `input {\n    border: 1px solid black;\n}\n\ninput:required {
    background-color: yellow;\n    border-color: orange;\n}\n\n.req { color: red;}`
const PSC15 = styled.div`${required}`

const optional = `input {\n    border: 1px solid black;\n}\n\ninput:optional {
    background-color: cyan;\n    border-color: blue;\n}\n\n.req { color: red;}`
const PSC16 = styled.div`${optional}`

const validation = <form>
    <label form="email">Email: </label>
    <input id="email" name="email" type="email"/>
    <p>Input a number between 1 and 10: <input type="number" min="1" max="10"/></p>
</form>

const valid = `input {\n    border: 1px solid black;\n}\n\ninput:valid {
    background-color: lightgreen;\n    border-color: green; \n}`
const PSC17 = styled.div`${valid}`

const invalid = `input {\n    border: 1px solid black;\n}\n\ninput:invalid {
    background-color: pink;\n    border-color: red; \n}`
const PSC18 = styled.div`${invalid}`


export const CSSFormInputPsC: Components[] = [
    {
        title: 'What is Form and Input Pseudo-Classes?', 
        lists: [
            {
                title: ':checked',
                definition: `When a checkbox or radio is checked`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS',code: checked},
                    outputExample: {outputHTML: <PSC12><input type="checkbox" id='check'/><label form="check"> Check</label></PSC12>}
                }
            }, {
                title: ':disabled',
                definition: 'Select disabled form elements.',
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS',code: disabled},
                    outputExample: {
                        outputHTML: <PSC13>
                            <input type="text" placeholder="Disabled" disabled/><br/>
                            <input type="text" placeholder="Enabled"/>
                        </PSC13>
                    }
                }
            }, {
                title: ':enabled',
                definition: 'Select enabled form elements.',
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS',code: disabled},
                    outputExample: {
                        outputHTML: <PSC14>
                            <input type="text" placeholder="Disabled" disabled/><br/>
                            <input type="text" placeholder="Enabled"/>
                        </PSC14>
                    }
                }
            }, {
                title: ':required',
                definition: 'Targets required form fields.',
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS',code: required},
                    outputExample: {outputHTML: <PSC15>{form}</PSC15>}
                }
            }, {
                title: ':optional',
                definition: 'Target non-required form fields.',
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS',code: optional},
                    outputExample: {outputHTML: <PSC16>{form}</PSC16>}
                }
            }, {
                title: ':valid',
                definition: 'Selects form elements with valid input.',
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS',code: valid},
                    outputExample: {outputHTML: <PSC17>{validation}</PSC17>}
                }
            }, {
                title: ':invalid',
                definition: 'Selects form elements with invalid input.',
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS',code: invalid},
                    outputExample: {outputHTML: <PSC18>{validation}</PSC18>}
                }
            }
        ]
    }
]
