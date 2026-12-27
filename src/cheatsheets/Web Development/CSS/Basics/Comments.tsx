import { type Components } from "../../../../components/Documentation"

export const CSSComments: Components[] = [
    {
        title: 'What is CSS Comments?',
        definitions: [
            `CSS comments are non-executable notes used to explain code, organize sections, or temporarily disable rules.`,
            `They begin with /* and end with */.`,
            `CSS relies entirely on this single syntax, but it is incredibly versatile depending on how you structure it.`,
            `Review this clear, structured guide to how developers write and apply CSS comments.`
        ]
    }, {
        title: "Single Line Comments",
        definitions: [
            `Used for brief and inline explanations.`,
            `While it only takes up one line logically, the /* */ syntax can sit on the same line as your code.`
        ],
        example: {
            syntax: {codeSyntax: `/* This is Single Line Comment */`},
            codeExamples: [
                {description: "Usage (Outside)", code: `/* This is Single Line Comment Outside */\n\np {\n    color: red;\n}`},
                {description: "Usage (Inside)",  code: `p {\n    color: red; /* This is Single Line Comment Inside */\n}`
                }
            ],
            explanation: `The comment /* Dark gray heading */ simply serves as a quick, readable note for a developer to know exactly what the color value represents without having to look up color codes.`
        },
    }, {
        title: 'Multi-Line Comment',
        definitions: [
            `Stretches across two or more lines.`,
            `It is primarily used for comprehensive documentation, licensing, or explaining complex logic.`
        ],
        example: {
            codeExample: {
                code: `/* 
    Navigation Bar Styles
    Ensures the header remains fixed at the top of the viewport 
    and adapts seamlessly to mobile screens.
*/
nav {
    position: fixed;
    top: 0;
    width: 100%;
}`
            },
            explanations: [
                `This spans multiple lines to clearly document the purpose of the nav block.`,
                `It is highly useful when maintaining large stylesheets or working in a team environment.`
            ]
        }
    }, {
        title: 'Code-Out (Debugging / Testing)',
        definitions: [
            `A comment that wraps around an active line of code.`,
            `This stops the browser from applying the property while allowing the developer to keep the code for future reference.`
        ],
        example: {
            codeExample: {
                code: `.button {
    background-color: blue;
    /* color: white; Temporarily removed to test contrast */
    font-size: 16px;
}`
            },
            explanation: `By placing /* and */ around color: white;, the developer temporarily disabled the white text without permanently deleting it from the stylesheet.`
        }
    }, {
        title: 'Section Dividers (Visual Grouping)', 
        definition: `Uses repeated characters or whitespace within the comment block to divide a large stylesheet into distinct, easy-to-find sections.`,
        example: {
            codeExample: {
                code: `/* =========================================================
   Typography & Base Styles
   ========================================================= */
body {
    font-family: Arial, sans-serif;
}`
            },
            explanation: `The structured spacing and symbols create a highly visible "header" inside your CSS file, making it much easier to scroll and find specific sections of your layout.`
        }
    }
]
