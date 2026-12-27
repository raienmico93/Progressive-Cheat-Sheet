import { type Components } from "../../../../components/Documentation";

export const PythonComments: Components[] = [
    {
        title: "What is Comments in Python?",
        nestedDefinitions: [
            {name: <span>Comments are <strong>non-executable</strong> lines in code used to explain, document, or temporarily disable parts of a program. </span>},
            {name: <span>They help make code <strong>easier to read, understand, and maintain</strong>.</span>},
            {
                name: 'Types of Comments in Python',
                list: [{name: 'Single Line Comment'},{name: 'Inline Comment'},{name: 'Multiline Comment'},{name: 'Docstrings'}]
            }
        ],
    }, {
        title: "Single-line Comment",
        definitions: [
            'The interpreter ignores everything after # on that line.',
            'The # symbol starts a comment.',
            'Good for notes or explaining a single line.'
        ],
        example: {
            codeExample: {code: `# This is a single-line comment\n\nname = "Alice"`}
            }
        }, {
            title: "Inline Comment",
            definitions: [
                <span>Comments written on the <strong>same line as code</strong> and should be used sparingly.</span>,
                <span>The # symbol starts a comment.</span>,
                <span>Good for notes or explaining a single line.</span>
            ],
            example: {codeExample: {code: `x = 10  # Assigning value 10 to x`}}
        }, {
            title: "Multi-line Comment using (#)",
            definitions: [
                'You can use it to explain longer blocks of code',
                'Python doesn’t have a true multi-line comment syntax.',
                'While not technically "comments" (they are string literals), if not assigned to a variable or used as a docstring, they behave like comments.'
            ],
            example: {
                codeExample: {code: `# This is a multi-line comment.\n# It doesn't get executed.\n\nage = 25`}}
        }, {
            title: "Docstrings (Special Multi-line Comment)",
            definitions: [
                'Docstrings are placed at the beginning of a function, class, or module.',
                `Triple quotes (''' or """) can span multiple lines.`,
                'Used to document what the block does.',
                'Can be accessed via help() or .__doc__.'
            ],
            examples: [
                {
                    description: `Use Single Line Docstrings for brief Documentation.`,
                    codeExample: {
                        code: `def greet():
""" This function prints a greeting message. """
print("Hello, world!")`
                    }
                },
                {
                    description: `Use Multiline Docstrings for longer Documentation`,
                    codeExample: {
                        code: `def greet(name):
    """
    This function greets the user.

    Parameters:
    name (str): The name of the user

    Returns:
    None
    """

print("Hello", name)`
                }
            }
        ]
    }, {
        title: "Commenting Out Code",
        definition: <span>Temporarily disabling code and use for debugging.</span>,
        example: {  codeExample: {code: `# print("This won't run")\nprint("This will run")`}},
    }
]