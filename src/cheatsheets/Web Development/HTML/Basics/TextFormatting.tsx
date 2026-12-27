import { type Components } from "../../../../components/Documentation"

export const HTMLTextFormatting: Components[] = [
    {
        title: 'What is HTML Text Formatting?',
        definition: `HTML contains several elements for defining text with a special meaning.`,
    }, {
        title: '<b> - Bold Text',
        definitions: [
            `Makes text bold without emphasizing meaning.`,
            `You just want visual boldness, not semantic emphasis.`
        ],
        example: {isTwoCols: true,
            codeExample: {code: `<b>This text is bold</b>`},
            outputExample: {outputHTML: <b>This text is bold</b>}
        }
    }, {
        title: '<strong> - Important Text',
        definitions: [
            `Semantically emphasizes strong importance.`,
            `Screen readers emphasize this text more than <b>.`
        ],
        example: {isTwoCols: true,
            codeExample: {code: `<strong>This is important</strong>`},
            outputExample: {outputHTML: <strong>This is important</strong>}
        }
    }, {
        title: '<i> - Italic Text',
        definition: `Makes text italic for styling, no emphasis implied.`,
        example: {isTwoCols: true,
            codeExample: {code: `<i>This text is italic</i>`},
            outputExample: {outputHTML: <i>This text is italic</i>}
        }
    }, {
        title: '<em> - Emphasized Text',
        definitions: [
            `Semantically emphasizes text (usually italic).`,
            `Conveys meaning to screen readers and search engines.`
        ],
        example: {isTwoCols: true,
            codeExample: {code: `<em>This text is emphasized</em>`},
            outputExample: {outputHTML: <em>This text is emphasized</em>}
        }
    }, {
        title: '<u> - Underlined Text',
        definitions: [
            `Underlines text without semantic meaning.`,
            `Use sparingly, as it can be confused with links.`
        ],
        example: {isTwoCols: true,
            codeExample: {code: `<u>This is underlined</u>`},
            outputExample: {outputHTML: <u>This is underlined</u>}
        }
    }, {
        title: '<mark> - Marked Text',
        definitions: [
            `Highlights text as if marked with a highlighter`,
            `Use when: You want to call attention to specific terms.`
        ],
        example: {isTwoCols: true,
            codeExample: {code: `<mark>This text is highlighted</mark>`},
            outputExample: {outputHTML: <mark>This text is highlighted</mark>}
        }
    }, {
        title: '<small> - Small Text',
        definitions: [
            `Renders text in a smaller font.`,
            `Often used for disclaimers, copyright, or fine print.`
        ],
        example: {isTwoCols: true,
            codeExample: {code: `<small>This text is smaller</small>`},
            outputExample: {outputHTML: <small>This text is smaller</small>}
        }
    }, {
        title: '<del> - Deleted Text',
        definitions: [
            `Shows content that has been removed (strikethrough).`,
            `Often used in document revisions or edits.`
        ],
        example: {isTwoCols: true,
            codeExample: {code: `<del>This text was removed</del>`},
            outputExample: {outputHTML: <del>This text was removed</del>}
        }
    }, {
        title: '<ins>  - Inserted Text',
        definitions: [
            `Indicates added content, typically underlined.`,
            `Used for version control in collaborative writing.`
        ],
        example: {isTwoCols: true,
            codeExample: {code: `<ins>This text was added</ins>`},
            outputExample: {outputHTML: <ins>This text was added</ins>}
        }
    }, {
        title: '<sub> - Subscript Text',
        definitions: [
            `Makes text appear below the baseline.`,
            `Common in chemical formulas and footnotes.`
        ],
        example: {isTwoCols: true,
            codeExample: {code: `H<sub>2</sub>O`},
            outputExample: {outputHTML: <>H<sub>2</sub>O</>}
        }
    }, {
        title: '<sup> - Superscript Text',
        definitions: [
            `Makes text appear above the baseline.`,
            `Common for math exponents, trademarks (e.g., TM), etc.`
        ],
        example: {isTwoCols: true,
            codeExample: {code: `E = mc<sup>2</sup>`},
            outputExample: {outputHTML: <>E = mc<sup>2</sup></>}
        }
    }
]