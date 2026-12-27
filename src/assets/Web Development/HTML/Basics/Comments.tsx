import { type Components } from "../../../../components/Documentation"

export const HTMLComments: Components[] = [
    {
        title: 'What is HTML Comments?',
        definition: `HTML comments are used to add notes or nestedExplanations within the code that are ignored by the web browser and not displayed on the webpage.`
    }, {
        title: 'Basic HTML Comment Syntax',
        definitions: [
            `Used to add notes inside HTML code.`,
            `Ignored by browsers and does not appear in the rendered page.`
        ]
    }, {
        title: 'Single Line Comment',
        definition: '',
        example: {
            codeExample: {code: `<!-- This is a comment -->`}
        }
    }, {
        title: 'Multiline Comment',
        definition: '',
        example: {
            codeExample: {code: `<!-- 
    This is a multi-line comment.
    It can span multiple lines.
-->`}
        }
    }, {
        title: 'Commenting Out Code',
        definition: 'Useful for debugging or temporarily disabling code.',
        example: {
            codeExample: {code: `<!-- <p>This paragraph is commented out and will not be displayed.</p> -->`}
        }
    }, {
        title: 'Comment Inside HTML Elements',
        definition: 'Comments inside elements do not affect their behavior. This is visible to users.',
        example: {
            codeExample: {code: `<p>This is visible <!-- but this part is hidden --> to users.</p>`}
        }
    }
]