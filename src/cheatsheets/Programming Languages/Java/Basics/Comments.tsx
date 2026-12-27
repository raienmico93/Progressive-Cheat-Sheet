import { type Components } from "../../../../components/Documentation"

export const JavaComments: Components[] = [
    {
        title: "What is Comments in Java?",
        definition: "Comments are ignored by the compiler and used to explain code, making it easier to read and maintain."
    }, {
        title: "Single Line Comments",
        definitions: [
            "Use // to write a comment that ends at the line break. ",
            "Used for short explanations or to temporarily disable code in one line.",
            "Comments are for humans, not for the computer.",
            "They help with documentation, debugging, and code understanding.",
        ],
        example: {
            codeExample: {
                code: `// This is a comment
int x = 10;         // Store the number 10 in variable x`
            }
        }
    }, {
        title: "Multi-Line Comments",
        definitions: [
            "Starts with /* and ends with */.",
            "Used for longer or detailed nestedExplanations that span multiple lines.",
            "Useful for block documentation or disabling large chunks of code.",
            "Often used to comment out blocks of code during testing.",
        ],
        example: {
            codeExample: {
                code: `/*
 This is a multi-line comment.
 It can span across multiple lines.
 Useful for detailed nestedExplanations.
*/
int y = 20;`
            }
        }
    }, {
        title: "Commenting Out Code",
        definitions: [
            'Temporarily disable code by making it a comment',
            'Useful for debugging without deleting code.',
            'Helps in debugging by turning certain lines on/off.',
            'Prevents accidental code deletion.'
        ],
        example: {
            codeExample: {
                code: `//  System.out.println("This won't run");`
            }
        }
    }, {
        title: "Documentation Comments (JavaDoc)",
        definitions: [
            "Special comments used for function documentation and tools like JavaDoc",
            "Starts with /** instead of /*.",
            "Special comments (/** ... */) used to generate HTML documentation for classes, methods, and fields. ",
            "JavaDoc tags like @param and @return help produce API documentation.",
            "Used for functions, classes, APIs, libraries, or large projects to make code maintainable."
        ],
        example: {
            codeExample: {
                code: `/**
 * Calculates the sum of two integers.
 * @param a first number
 * @param b second number
 * @return sum of a and b
 */

public int add(int a, int b) { 
    return a + b; 
}`
            }
        }
    }
]