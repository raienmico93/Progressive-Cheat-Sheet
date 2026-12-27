import { type Components } from "../../../../components/Documentation"

export const PHPComments: Components[] = [
    {
        title: "What is Comments in PHP?",
        definition: 'Comments in PHP are used to explain code and make it more readable. They are ignored by the PHP interpreter.',
    }, {
        title: 'Single-line Comment',
        definition: 'This type of comment that commonly used for short notes or disabling a single line of code.',
        lists: [
                    {
                        title: 'Using Double Slash //',
                        example: {
                            codeExample: {
                                code: `<?php
// This is a single-line comment
echo "Hello World"; // Prints Hello World
?>`
                            }
                        }
                    }, {
                        title: 'Using Hash #',
                        example: {
                            codeExample: {
                                code: `<?php
# This is also a single-line comment
echo "PHP is fun!"; # Inline comment
?>`
                            }
                        }
                    }
                ]
    }, {
                    title: 'Multiline Comments',
                    definition: 'Used to comment out multiple lines of code or write detailed explanations.',
                    example: {
                        codeExample: {
                            code: `<?php
/* 
   This is a multi-line comment. 
   It can span across multiple lines.
   Great for documentation!
*/
echo "Learning PHP";
/* echo "This line won’t run"; */
?>`
                        }
                    }
                }, {
                    title: 'Commenting Out Code',
                    definitions: [
                        'Temporarily disable code without deleting it.',
                        'Helps in debugging by turning certain lines on/off.',
                        'Prevents accidental code deletion.'
                    ],
                    example: {
                        codeExample: {
                            code: `// echo 'This prohibited to execute the code';\necho 'This allowed to execute the code';`
                        }
                    }
                }, 
]