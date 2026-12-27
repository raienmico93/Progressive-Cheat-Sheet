import { type Components } from "../../../../components/Documentation"

export const HTMLQuotesAndCites: Components[] = [
    {
        title: 'What is HTML Text Formatting?',
        definition: 'HTML contains several elements for defining text with a special meaning.',
    }, {
        title: '<blockquote> - Blockquote Text',
        definitions: [
            `Used for long quotations (block-level).`,
            `Displays the quote as an indented block. `,
            `The optional cite attribute specifies the source URL.`
        ],
        example: {
            codeExample: {code: `<blockquote cite="https:&#47&#47example.com">\n    This is a quoted paragraph.\n</blockquote>`}, 
            outputExample: {outputHTML: <blockquote cite="https://example.com">This is a quoted paragraph.</blockquote>}
        }
    }, {
        title: '<q> - Inline Quotation Text',
        definitions: [
            `Used for short, inline quotations.`,
            `Automatically adds quotation marks around the content.`
        ],
        example: {
            codeExample: {code: `<p>He said, <q>Hello world</q>.</p>`},
            outputExample: {outputHTML: <p>He said, <q>Hello world</q>.</p>}
        }
    }, {
        title: '<cite> - Cite Text',
        definitions: [
            `Specifies the title of a work (book, movie, article, etc.).`,
            `Usually italicized by default. Use only for titles of creative works.`
        ],
        example: {
            codeExample: {code: `<p>
   <cite>The Great Gatsby</cite> by F. Scott Fitzgerald
</p>`}, outputExample: {outputHTML: <p><cite>The Great Gatsby</cite> by F. Scott Fitzgerald</p>}
        }
    }, {
        title: '<abbr> - Abbreviation Text',
        definitions: [
            `Indicates an abbreviation or acronym, with a tooltip for full form.`,
            `Hovering shows the full form. Helps with accessibility and understanding.`
        ],
        example: {
            codeExample: {code: `<abbr title="HyperText Markup Language">HTML</abbr>`},
            outputExample: {outputHTML: <abbr title="HyperText Markup Language">HTML</abbr>}
        }
    }, {
        title: '<dfm> - Definition',
        definitions: [
            `Indicates a term being defined.`,
            `Typically used when defining a term. Can be styled uniquely to highlight definitions.`
        ],
        example: {
            codeExample: {code: `<p>
   <dfn>HTTP</dfn> 
   stands for HyperText Transfer Protocol.
</p>`},
                        outputExample: {outputHTML: <p>
   <dfn>HTTP</dfn> 
   stands for HyperText Transfer Protocol.
</p>}
        }
    },  {
        title: '<address> - Address',
        definitions: [
            `Provides contact info or author/owner info.`,
            `Typically used in footers or author info. Usually displayed in italic and on a new line.`
        ],
        example: {
            codeExample: {code: `<address>Written by John Doe. Visit us at example.com</address>`},
            outputExample: {outputHTML: <address>Written by John Doe. Visit us at example.com</address>}
        }
    }, {
        title: '<blockquote> - Citation Source URL cite (attribute)',
        definitions: [
            `Specifies the source of a quotation or cited work (used with <blockquote>, <q>, <del>, <ins>).`,
            `Not visible on the page, but useful for SEO, accessibility, and browsers.`
        ],
        example: {
            codeExample: {code: `<blockquote cite="https://example.com/article">Quoted text</blockquote>	`},
            outputExample: {outputHTML: <blockquote cite="https://example.com/article">Quoted text</blockquote>	}
        }
    }, {
        title: '<bdo> - Bi-Directional Override',
        definitions: [
            `Overrides the current text direction.`,
            `Useful for supporting languages that are written right-to-left (like Arabic or Hebrew).`
        ],
        example: {
            codeExample: {code: `<bdo dir="rtl">This text will be right-to-left</bdo>`},
            outputExample: {outputHTML: <bdo dir="rtl">This text will be right-to-left</bdo>}
        }
    }, {
        title: '<time> - Time and Date',
        definitions: [
            `Represents a specific time or date.`,
            `Helps search engines and screen readers understand temporal data. Can include full datetime attribute.`
        ],
        example: {
            codeExample: {code: `<time datetime="2025-04-09">April 9, 2025</time>`},
            outputExample: {outputHTML: <time dateTime="2025-04-09">April 9, 2025</time>}
        }
    }
]