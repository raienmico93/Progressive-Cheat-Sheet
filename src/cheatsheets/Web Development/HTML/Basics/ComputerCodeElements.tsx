import { type Components } from "../../../../components/Documentation"

export const HTMLComputerCode: Components[] = [
    {
        title: 'What is HTML Text Formatting?',
        definition: 'HTML contains several elements for defining text with a special meaning.',
        example: {
            codeExample: {code: ``},
            outputExample: {outputHTML: <></>}
        }
    }, {
        title: '<code> - Code Element',
        definitions: [
            `Represents a fragment of computer code.`,
            `Usually displayed in a monospace font.`,
            `Used for inline snippets of code.`
        ], 
        example: {
            codeExample: {code: `<code>let x = 5;</code>`},
            outputExample: {outputHTML: <code>let x = 5;</code>}
        }
    }, {
        title: '<pre> - Preformatted Text',
        definition: [
            `Displays text exactly as written (preserves spaces, tabs, and line breaks).`,
            `Often used to show blocks of code. `,
            `Usually combined with <code>.`
        ],
        example: {
            codeExample: {code: `<pre>Text in a pre element 
is displayed in a fixed-width
font, and it preserves
both      spaces and
line breaks</pre>`},
        outputExample: {outputHTML: <pre>
            {`Text in a pre element
is displayed in a fixed-width
font, and it preserves
both      spaces and
line breaks`}
                </pre>}
        }
    }, {
        title: '<kbd> - Keyboard Input',
        definition: [
            `Represents user input from a keyboard, voice, or other input device.`,
            `Typically styled in a monospace or keyboard-style font.`,
        ],
        example: {
            codeExample: {code: `Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy.`},
            outputExample: {outputHTML: <>Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy.</>}
        }
    }, {
        title: '<ssamp> - Sample Output',
        definition: [
            `Represents sample output from a program or computer.`,
            `Also displayed in monospace font.`,
        ],
        example: {
            codeExample: {code: `<samp>Hello, World!</samp>`},
            outputExample: {outputHTML: <samp>Hello, World!</samp>}
        }
    }, {
        title: '<var> - Variable',
        definition: [
            `Represents the name of a variable, often displayed in italic or monospace.`,
            `Used when referring to variables or arguments.`,
        ],
        example: {
            codeExample: {code: `The value of <var>x</var> is 10.`},
            outputExample: {outputHTML: <>The value of <var>x</var> is 10.</>}
        }
    }, {
        title: '<output> - Output Element',
        definition: [
            `Represents the result of a calculation or user action. `,
            `Typically used in forms or with JavaScript.`,
        ],
        example: {
            codeExample: {code: `<output id="result">42</output>`},
            outputExample: {outputHTML: <output id="result">42</output>}
        }
    }
]