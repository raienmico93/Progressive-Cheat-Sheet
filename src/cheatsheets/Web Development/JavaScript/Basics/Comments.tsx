import { type Components } from "../../../../components/Documentation"

export const JSComments: Components[] = [
    {
        title: 'What is JavaScript Comments?',
        definitions: [
            <span>Comments are <strong>non-executable</strong> lines in code used to explain, document, or temporarily disable parts of a program. </span>,
            <span>They help make code <strong>easier to read, understand, and maintain</strong>.</span>,
        ]
    }, {
        title: 'Single Line Comments',
        definitions: [
            `Use // for comments that occupy a single line.`,
            `Used for short explanations or to temporarily disable code in one line. `,
            `Anything after // on the same line is ignored by JavaScript.`
        ], 
        example: {
            codeExample: {code: `// This is a single-line comment\nlet x = 10; // Variable to store number`}
        }
    }, {
        title: 'Multi Line Comments',
        definitions: [
            `Used for longer or detailed explanations that span multiple lines.`,
            `Starts with /* and ends with */.`,
            `Useful for block documentation or disabling large chunks of code.`
        ],
        example: {
            codeExample: {code: `/*
  This is a multi-line comment.
  It can span across multiple lines.
  Useful for detailed nestedExplanations.
*/
let y = 20;`}
        }
    }, {
        title: 'Commenting Out Code',
        definitions: [
            `Temporarily disable code without deleting it.`,
            `Helps in debugging by turning certain lines on/off.`,
            `Prevents accidental code deletion.`
        ],
        example: {
            codeExample: {code: `// console.log("This will not run");\nconsole.log("This will run");`}
        }
    }, {
        title: 'Documentation Comments (JSDoc Style)',
        definitions: [
            `Special comments used for function documentation and tools like JSDoc.`,
            `/** ... */ syntax is recognized by documentation tools.`,
            `Used for functions, classes, APIs, libraries, or large projects to make code maintainable.`
        ],
        example: {codeExample: {code: `/**
  * Adds two numbers together
  * @param {number} a - The first number
  * @param {number} b - The second number
  * @returns {number} Sum of a and b
  */
function add(a, b) {
  return a + b;
}

console.log(add(1,2));`}}
    }
]