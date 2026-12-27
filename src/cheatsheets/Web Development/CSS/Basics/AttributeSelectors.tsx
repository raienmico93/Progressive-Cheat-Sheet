import { type Components } from "../../../../components/Documentation"
import styled from "styled-components";

const attr = `input {\n    width: 100%;\n    border: 1px solid black;\n}\n\ninput[required] {\n    background-color: yellow\n}`
const ATTR = styled.div`${attr}`

const attr2 = `input {\n    width: 100%;\n    border: 1px solid black;\n}\n\ninput[type='text'] {\n    background-color: yellow\n}`
const ATTR2 = styled.div`${attr2}`

const attr3 = `p[class~='one'] {\n    background-color: yellow;\n}`
const ATTR3 = styled.div`${attr3}`

const attr4 = `p[class|='paragraph'] {\n    background-color: yellow;\n}\n\np[class|='one'] {\n    background-color: pink\n}\n`
const ATTR4 = styled.div`${attr4}`

const attr5 = `p[class^='para'] {\n    background-color: yellow;\n}\n\np[class^='on'] {\n    background-color: lightblue;\n}`
const ATTR5 = styled.div`${attr5}`

const attr6 = `p[class$='raph'] {\n    background-color: yellow;\n}\n
p[class$='ne'] {\n    background-color: lightblue;\n}`
const ATTR6 = styled.div`${attr6}`

const attr7 = `p[id*='agra'] {\n    background-color: pink;\n}\n
p[id*='ex'] {\n    background-color: yellow;\n}\n
p[id*='cl'] {\n    background-color: lightblue;\n}`
const ATTR7 = styled.div`${attr7}`


export const CSSAttributeSelectors: Components[] = [
    {
        title: "What is CSS Attribute Selectors?",
        definition: <span>CSS Attribute Selectors allow you to select HTML elements based on their attributes or attribute values.</span>,
        example: {
            description: 'Syntaxes:',
            codeExamples: [
                {description: 'Syntax: Matches element with that attribute', code: `element[attribute]`},
                {description: 'Syntax: Matches element with only two attributes', code: `element[attr1][attr2]`},
                {description: 'Syntax: Matches element with exact value',    code: `element[attribute="value"]`}
            ]
        },
        lists: [
            {
                title: '[attr]',
                definition: `Selects an element if the specified attribute is present, regardless of its value.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: attr},
                    outputExample: {outputHTML: <ATTR>
                        <input type='text' value={`<input type='text'/>`}/>
                        <input type='text' required value={`<input type='text required'/>`}/>
                    </ATTR>},
                    explanations: [
                        `This targets any <input> element containing a target attribute (e.g., <input required>).`,
                        `Links without a target attribute remain unaffected.`
                    ]
                }
            }, {
                title: '[attr=\'value\']',
                definition: `Selects elements whose attribute value matches the exact string provided.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: attr2},
                    outputExample: {outputHTML: <ATTR2>
                        <input type='text' placeholder={`<input type='text'/>`}/>
                        <input type='email' placeholder={`<input type='email'/>`}/>
                    </ATTR2>},
                    explanations: [
                        `This rule applies strictly to <input type="text"> elements.`,
                        `It skips <input type="email"> or any element where the type value deviates by a single character.`
                    ]
                }
            }, {
                title: '[attr~=\'value\']',
                definition: `Selects elements with an attribute value containing a specific whole word separated by spaces.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: attr3},
                    outputExample: {outputHTML: <ATTR3>
                        <p className='paragraph'>class='paragraph'</p>
                        <p className="paragraph one">class='paragraph one'</p>
                        <p className="one paragraph">class='one paragraph'</p>
                    </ATTR3>},
                    explanations: [
                        `This matches <p className='paragraph one'> or <p className='one paragraph'>.`,
                        `It fails to match <img title="one-paragraph"> because "one" must exist as an independent, space-isolated word.`
                    ]
                }
            }, {
                title: '[attr|=\'value\']',
                definition: `Value or Hyphenated Value. Use for target language-specific.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: attr4},
                    outputExample: {outputHTML: <ATTR4>
                        <p className='paragraph'>class='paragraph'</p>
                        <p className="paragraph-one">class='paragraph-one'</p>
                        <p className="one-paragraph">class='one-paragraph'</p>
                    </ATTR4>},
                    explanations: [
                        `This primarily handles language codes.`,
                        `It targets <p cla="en"> and <div lang="en-US">. `,
                        `It ignores <div lang="en UK"> or <div lang="fr">.`
                    ]
                }
            }, {
                title: '[attr^=\'value\']',
                definition: `Matches elements whose attribute value begins with the exact specified prefix string. Useful for identifying secure external web links.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: attr5},
                    outputExample: {outputHTML: <ATTR5>
                        <p className='paragraph'>class='paragraph'</p>
                        <p className="paragraph-one">class='paragraph-one'</p>
                        <p className="one-paragraph">class='one-paragraph'</p>
                    </ATTR5>},
                    explanations: [
                        `Any anchor tag starting with "para" changes to yellow.`,
                        `Any anchor tag starting with "on" changes to light-blue.`
                    ]
                }
            }, {
                title: '[attr$=\'value\']',
                definition: `Matches elements whose attribute value ends with the exact specified suffix string. Use for Image or file extension by format.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: attr6},
                    outputExample: {outputHTML: <ATTR6>
                        <p className='paragraph'>class='paragraph'</p>
                        <p className="paragraph-one">class='paragraph-one'</p>
                        <p className="one-paragraph">class='one-paragraph'</p>
                    </ATTR6>},
                    explanations: [
                        `Any anchor tag ending with "raph" changes to yellow.`,
                        `Any anchor tag ending with "ne" changes to light-blue.`
                    ]
                }
            }, {
                title: '[attr*=\'value\']',
                definition: `Matches elements whose attribute value contains the given substring anywhere inside it.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: attr7},
                    outputExample: {outputHTML: <ATTR7>
                        <p id='paragraph'>id='paragraph'</p>
                        <p id="text">id='text'</p>
                        <p id="class">id='class'</p>
                    </ATTR7>}
                }
            }, {
                title: 'Gotchas to Watch For',
                definitions: [
                    `[attr="value"] is case-sensitive in HTML.`,
                    `[class~="value"] only matches whole words (space-separated).`,
                    `These selectors don’t work for dynamically created attributes not yet rendered in the DOM (without re-render).`,
                    `Attribute Selectors can now combine`
                ]
            }
        ]
    }, 
]
