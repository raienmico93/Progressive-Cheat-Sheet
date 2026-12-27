import { type Components } from "../../../../components/Documentation"

export const HTMLHeadings: Components[] = [
    {
        title: 'What is HTML Headings?',
        definitions: [
            `HTML headings define the structure and hierarchy of content`,
            `They range from <h1>; (most important) to <h6> (least important).`
        ],
        example: {
            isTwoCols: true,
            codeExample: {code: `<h1>Main Heading</h1>
<h2>Subheading</h2>
<h3>Section Heading</h3>
<h4>Subsection</h4>
<h5>Minor Heading</h5>
<h6>Smallest Heading</h6>`},
            outputExample: {outputHTML: <><h1>Main Heading</h1>
            <h2>Subheading</h2>
            <h3>Section Heading</h3>
            <h4>Subsection</h4>
            <h5>Minor Heading</h5>
            <h6>Smallest Heading</h6></>}
        }
    }, {
        title: 'Headings Levels and Hierarchy',
        table: {
            equalWidth: true,
            th: ['Tag', 'Description', 'Use case example'],
            td: [
                ['h1', 'Main title or top-level heading', 'Page Title or Aritcle Title'],
                ['h2', 'Major Section', 'Section within an article'],
                ['h3', 'Subsection', 'Subsection inside a section'],
                ['h4', 'Detail Subsection', 'Further division of <h3>'],
                ['h5', 'Minor Detail', 'Optional, fine-grained sections'],
                ['h6', 'Least Significant Heading', 'Rare, used for deep nesting'],
            ], 
        }
    }, {definition: `Only one <h1> per page is recommended for SEO and accessibility.`}
]