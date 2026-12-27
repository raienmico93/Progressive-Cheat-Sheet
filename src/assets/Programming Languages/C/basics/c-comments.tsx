import { type Components } from "../../../../components/Documentation"

export const CComments: Components[] = [
    {
        title: 'What is Comments?',
        definitions: [
            `The Comments are non-executable annotations ignored by the compiler.`,
            `They are used exclusively by developers to document logic or temporarily disable code.`,
            `The language features Single-line and Multi-line comments. Single-line comments start with // and end at the newline.`
        ]
    }, {
        title: 'Types of Comments',
        lists: [
            {
                title: 'Single Comments',
                definitions: [
                    `Begins with two forward slashes //.`, 
                    `Everything on that specific line after the slashes is treated as a comment and ignored by the C compiler.`, 
                ],
                examples: [
                    {
                        description: 'Above a Code Line (Documentation)',
                        codeExample: {code: `// Calculate the total price including tax\ndouble final_price = item_price + tax;`},
                        explanation: `The comment sits on the line prior to the execution step, explaining what the upcoming formula does.`
                    }, {
                        description: 'End of a Line (In-line explanation)',
                        codeExample: {code: `int age = 25;      // Store the user's age`},
                        explanation: `The comment explains the purpose of the variable on the exact same line.`
                    }, {
                        description: 'Disabling Code (Debugging)',
                        codeExample: {code: `// printf("The value of X is: %d\n", x);`},
                        explanation: `By placing // in front of the printf statement, the compiler turns this line into a comment, disabling its execution during testing.`
                    }
                ]
            }, {
                title: 'Multiline Comments',
                definitions: [
                    `Multi-line comments (often called C-style block comments) allow you to write notes or disable code that spans multiple lines.`, 
                    `They begin with /* and end with */. `, 
                    `The compiler ignores everything enclosed within these delimiters, so it will not affect your compiled program.`
                ],
                examples: [
                    {
                        description: 'File & Function Documentation',
                        codeExample: {
                            code: `/* 
 * Filename: math_utils.c
 * Author: Jane Doe
 * Date: May 29, 2026
 * Description: This file contains advanced 
 * mathematical functions for the application.
 */`
                        },
                        explanations: [
                            `The compiler treats the entire block from the opening /* to the closing */ as metadata. `,
                            `It is highly useful for team collaborations so others understand the purpose of the file at a glance.`
                        ]
                    }, {
                        description: 'Complex Algorithm Explanation',
                        codeExample: {
                            code: `/*
 * Calculate the trajectory of the projectile.
 * Formula used: d = v*t + (1/2)*a*t^2
 * 
 * Step 1: Compute initial velocity.
 * Step 2: Account for gravitational pull.
 * Step 3: Return final distance.
 */
float distance = (velocity * time) + (0.5 * gravity * (time * time));`
                        },
                        explanation: `Multi-line comments are preferred here instead of multiple single-line comments (//) because they keep dense paragraphs of text contained in a clean, unified documentation block.`
                    }, {
                        description: 'Debugging (Commenting Out Code)',
                        codeExample: {
                            code: `#include <stdio.h>

int main() {
    int x = 10;
    int y = 20;

    /* 
     * printf("The value of x is %d\\n", x);
     * printf("The value of y is %d\\n", y);
     * printf("Skipping these lines temporarily for debugging.\\n");
     */

    int sum = x + y;
    printf("Sum is: %d\\n", sum);
    return 0;
}`
                        },
                        explanation: `The compiler completely ignores the three printf statements enclosed within the block comment, allowing the developer to safely test the rest of the code.`
                    }
                ]
            }
        ]
    }
]



