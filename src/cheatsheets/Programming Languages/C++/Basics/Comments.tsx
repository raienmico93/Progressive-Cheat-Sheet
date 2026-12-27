import { type Components } from "../../../../components/Documentation"

export const CPPComments: Components[] = [
    {
        title: 'What is Comments?',
        definition: 'Comments are ignored by the compiler and used to explain code, making it easier to read and maintain.'
    }, {
        title: 'Types of Comments in C++',
        lists: [
            {
                title: 'Single Line Comment',
                definitions: [
                    "Use // to write a comment that ends at the line break. ",
                    "Used for short explanations or to temporarily disable code in one line.",
                    "Comments are for humans, not for the computer.",
                    "They help with documentation, debugging, and code understanding.",
                ],
                example: {
                    syntax: {codeSyntax: `// This is a single-line comment`},
                    codeExample: {code: `#include <iostream>
using namespace std;

int main() {
    
    // Display message on screen
    cout << "Hello World";

    return 0;
}`, explanations: [
    `This comment explains what the next line does.`,
    `The compiler skips this line completely`
]}}
            }, {
                title: 'Multiline Comment',
                definitions: [
                    "Starts with /* and ends with */.",
                    "Used for longer or detailed nestedExplanations that span multiple lines.",
                    "Useful for block documentation or disabling large chunks of code.",
                    "Often used to comment out blocks of code during testing.",
                ],
                example: {
                    syntaxes: [
                        {codeSyntax: `/* comment */`},
                        {codeSyntax: `/*
multiple line comment
*/`}
                    ],
                    codeExample: {code: `#include <iostream>
using namespace std;

int main() {

    /*
       This program prints
       a welcome message
       to the user
    */

    cout << "Welcome";

    return 0;
}`, explanation: `The entire block between: /* and */ is ignored by the compiler.`}
                }
            }, {
                title: 'Documentation Comments',
                definition: 'Often start with /** or /// and are used by tools like Doxygen to automatically generate external documentation.',
                example: {codeExample: {code: `/**
 * Function to add two numbers
 * @param a first number
 * @param b second number
 * @return sum of numbers
 */
int add(int a, int b) {
    return a + b;
}`, explanations: [`Professional projects`, `API documentation`, `Auto-generated manuals`]}}
            }
        ]
    }, {
        title: 'Comments Within Statements',
        definition: 'Comments can also appear inside statements.',
        examples: [
            {
                description: 'Single Line',
                codeExample: {
                    code: `#include <iostream>
using namespace std;

int main() {

    cout << "This line"   // comment here
         << " contains a comment";

    return 0;
}`
                },
                outputExample: {outputCode: `This line contains a comment`}
            }, {
                description: 'Multiline',
                codeExample: {
                    code: `#include <iostream>
using namespace std;

int main() {

    cout << "This line"
         /* comment inside statement */
         << " contains a comment";

    return 0;
}`
                }, 
                outputExample: {outputCode: 'This line contains a comment'}
            }, 
        ]
    }, {
        title: 'Nesting Comments',
        definition: `You cannot directly nest the same type of comments inside each other. However, one type can appear inside another type.`,
        example: {
            codeExample: {
                code: `#include <iostream>
using namespace std;

int main() {

    /* Commenting out code

    cout << "Hello"; // prints Hello

    */

    cout << "New Hello World!";

    return 0;
}`,
            },
            outputExample: {outputCode: 'New Hello World!'}
        }
    }, {
        title: 'When to Use Single-line vs Multi-line Comments',
        table: {
            equalWidth: true,
            th: ['Comment Type', 'Best Used For'],
            td: [
                ['// Single-line', 'Short explanations or quick notes'],
                ['/* */ Multi-line', 'Detailed explanations or documentation'],
            ]
        }
    }, {
        title: 'Purpose of Comments in C++',
        definitions: [
            `Explain code logic`,
            `Improve readability`,
            `Help other programmers understand the program`,
            `Leave notes or reminders`,
            `Temporarily disable code during debugging`,
            `Add documentation for projects`,
            `Describe algorithms or complex sections`
        ]
    }, {
        title: 'Best Practices for Comments',
        definitions: [
            `Keep comments short and meaningful.`,
            `Avoid obvious comments.`,
            `Update comments when code changes.`,
            `Use comments to explain why, not just what.`
        ]
    }
]