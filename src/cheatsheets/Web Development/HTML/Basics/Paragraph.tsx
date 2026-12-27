import { type Components } from "../../../../components/Documentation"

export const HTMLParagraphs: Components[] = [
    {
        title: 'What is HTML Paragraphs?',
        definitions: [
            `Defines a block of text as a paragraph.`,
            `<p> - Paragraph Element.`
        ],
        example: {
            codeExample: {code: `<p>This is a regular paragraph of text</p>`},
            outputExample: {outputHTML: <p>This is a regular paragraph of text</p>}
        }
    }, {
        title: 'Important Rules',
        lists: [
            {
                definition: 'Don’t nest <p> tags inside other <p> tags it’s invalid HTML.',
                example: {
                    codeExamples: [
                        {description: 'Invalid', code: `<p>This is <p>wrong</p></p>`},
                        {description: 'Correct', code: `<p>This is correct.</p>\n<p>Another paragraph.</p>`}
                    ]
                }
            }, {
                definition: 'Empty <p></p tags render as blank space, avoid unnecessary ones.'
            }, {
                definition: 'Combine with <strong>, <em>, <a>, etc. inside for rich formatting.',
                example: {
                    codeExample: {code: `<p>This is 
   <strong>bold</strong> and 
   <em>emphasized</em> text inside a paragraph with a 
   <a href="#">link</a>.</p>`}, outputExample: {outputHTML: <p>This is <strong>bold</strong> and <em>emphasized</em> text inside a paragraph with a <a href="#">link</a>.</p>}
                }
            }
        ],
    }, {
        title: 'Common Use Cases',
        definitions: [
            `Structuring readable content (articles, posts, documentation)`,
            `Separating sections of text`,
            `Working with CSS classes for typography`
        ]
    }, {
        title: 'Best Practices',
        definitions: [
            `Use one &lt;p&gt; per logical paragraph.`,
            `Use semantic tags (&lt;h1&gt;, &lt;blockquote&gt;, etc.) where appropriate instead of misusing &lt;p&gt;.`,
            `Combine with &lt;strong&gt;, &lt;em&gt;, &lt;a&gt;, etc. inside for rich formatting.`
        ]
    }
]