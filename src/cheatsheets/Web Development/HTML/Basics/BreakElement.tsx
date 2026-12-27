import { type Components } from "../../../../components/Documentation"

export const HTMLBreak: Components[] = [
    {
        title: 'What is HTML Break Element?',
        definitions: [
            `Inserts a single line break in text. Commonly used in poems, addresses, or to break lines in content where paragraphs are not desired.`,
            `Not a container element – it's a void tag (no closing tag).`
        ],
        example: {
            codeExample: {
                code: `Hello<br/>World`
            },
            outputExample: {
                outputHTML: <>Hello<br/>World</>
            }
        }
    }, {
        title: 'What is HTML Thematic Break Element?',
        definitions: [
            `Represents a thematic break or shift in content (e.g., scene change, topic change).`,
            `Displays as a horizontal line across the page.`,
            `Semantic meaning: Indicates separation or transition.`,
            `Also a void tag.`
        ],
        example: {
            codeExample: {
                code: `<hr> draws a line across the page.`
            },
            outputExample: {
                outputHTML: `<hr/> draws a line across the page.`
            }
        }
    }, {
        title: 'Non-Breaking Space',
        definitions: [
            `Not a tag, but an HTML entity.`,
            `It inserts a space that will not break into a new line.`,
            `Useful for preventing line breaks between words or numbers.`,
            `Keeps on the same line.`
        ],
        example: {
            codeExample: {
                code: `10&nbsp;km`
            }, 
            outputExample: {
                outputHTML: <>10&nbsp;km</>
            }
        }
    }, {
        title: 'Common Use Cases',
        lists: [
            {
                title: 'Line Breaks in Text (e.g., Address or Poem)',
                example: {
                    codeExample: {code: `<p>123 Main St<br>Springfield, USA</p>`},
                    outputExample: {outputHTML: <p>123 Main St<br/>Springfield, USA</p>}
                }
            }, {
                title: 'Thematic Divider Between Sections',
                example: {
                    codeExample: {code: `<h2>Chapter 1</h2>
<p>Introduction content...</p>
<hr>
<h2>Chapter 2</h2>
<p>More content...</p>`},
                    outputExample: {outputHTML: <><h2>Chapter 1</h2>
                <p>Introduction content...</p>
                <hr/>
                <h2>Chapter 2</h2>
                <p>More content...</p></>}
                }
            }, {
                title: 'Prevent Line Breaks in Inline Text',
                example: {
                    codeExample: {code: `<p>Call&nbsp;
    <strong>1&nbsp;800&nbsp;555&nbsp;0199</strong> 
&nbsp;for help.</p>`},
                    outputExample: {outputHTML: <><p>Call&nbsp;
                    <strong>1&nbsp;800&nbsp;555&nbsp;0199</strong> 
                &nbsp;for help.</p></>}
                }
            }
        ]
    }
]