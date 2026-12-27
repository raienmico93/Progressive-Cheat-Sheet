import { type Components } from "../../../../components/Documentation"

export const PHPEcho: Components[] = [
    {
        title: "What is echo?",
        definition: <span><strong>echo</strong> is a language construct in PHP used to output one or more strings to the screen.</span>,
        definitions: [
            `It is a not function but parentheses are optional`,
            'Can output multiple strings',
            `Slightly faster than print`,
            `Does not return a value`
        ],
        lists: [
                    {
                        title: 'Example 1: Basic Output',
                        definition: `Displays the string directly in the browser.`,
                        example: {isTwoCols: true,codeExample: {code: `echo "Hello, World!";`}, outputExample: {outputHTML: 'Hello World!'}}
                    }, {
                        title: 'Example 2: Multiple Strings',
                        definition: `echo can output multiple strings separated by commas.`,
                        example: {isTwoCols: true,codeExample: {code: `echo "Hello", " ", "World!";`}, outputExample: {outputHTML: 'Hello World!'}}
                    }, {
                        title: 'Example 3: Variables',
                        definition: `. is used for concatenation.`,
                        example: {isTwoCols: true,codeExample: {code: `$name = "John";\necho "Hello " . $name;`},outputExample: {outputHTML: 'Hello John'}}
                    }, {
                        title: 'Example 4: HTML Output',
                        definition: `Outputs HTML that the browser renders.`,
                        example: {isTwoCols: true,codeExample: {code: `echo "<h1>Welcome</h1>";`},outputExample: {outputHTML: <h1>Welcome</h1>}}
                    }
                ]
    }, 
]


export const PHPPrint: Components[] = [
    {
        title: "What is print?",
        definition: <span><strong>print</strong> is a also language construct in PHP used to output one string.</span>,
        definitions: [
            `Acts like a function (but technically not)`,
            'Can output only one string',
            `Slightly slower than echo`,
            `Returns 1, so it can be used in expressions`
        ],
        lists: [
                    {
                        title: 'Example 1: Basic Output',
                        definition: `Works similarly to echo but only accepts one argument.`,
                        example: {isTwoCols: true,codeExample: {code: `print "Hello, World!";`}, outputExample: {outputHTML: 'Hello World!'}}
                    }, {
                        title: 'Example 2: Variables',
                        definition: `. is used for concatenation.`,
                        example: {isTwoCols: true,codeExample: {code: `$name = "John";\nprint "Hello " . $name;`},outputExample: {outputHTML: 'Hello John'}}
                    }, {
                        title: 'Example 3: Used in Expression',
                        example: {codeExample: {code: `$result = print "Hello";`}}
                    }
                ]
    }, {
                    title: 'echo vs print',
                    table: {
                        th: ['Feature', 'echo', 'print'],
                        td: [
                            ['Arguments', 'Multiple allowed', 'Only one'],
                            ['Return value', 'None', 'Returns 1'],
                            ['Speed', 'Slightly faster', 'Slightly slower'],
                            ['Use in expressions', 'No', 'Yes'],
                            ['Parentheses', 'Optional', 'Optional'],
                        ]
                    }
    }, {
        title: 'Common Mistakes',
        lists: [
                    {
                        title: '1. Print does not allowed to input multiple values',
                        example: {
                            codeExample: {
                                code: `echo "A", "B", "C";   // Outputs: ABC
                                
print "A";            // Outputs: A
// print "A", "B";    // ❌ ERROR (only one argument allowed)`
                            }
                        }
                    }
                ]
    }
]
