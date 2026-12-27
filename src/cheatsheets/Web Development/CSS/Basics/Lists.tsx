import { type Components } from "../../../../components/Documentation"

const list = <><li>Apple</li><li>Banana</li><li>Cherry</li></>

export const CSSList: Components[] = [
    {
        title: "What is CSS Lists?",
        nestedDefinitions: [
            {
                name: `CSS lists are used to style HTML list elements such as:`,
                list: [
                    {name: `<ul> → unordered list (bullets)`},{name: `<ol> → ordered list (numbers/letters)`},{name: `<li> → list item`}
                ]
            }, {
                name: `CSS controls:`,
                list: [{name: `Bullet/number style`}, {name: `Positioning`}, {name: `Custom icons`}, {name: `Spacing and layout`}]
            }
        ],
        example: {
            codeExample: {description: 'HTML', code: `<ul>\n  <li>Apple</li>\n  <li>Banana</li>\n  <li>Cherry</li>\n</ul>`},
            outputExample: {outputHTML: <ul>{list}</ul>},
            explanation: `Default: bullet points (•)`
        }
    }, {
        title: 'Change Bullet Style',
        example: {
            codeExample: {description: 'CSS', code: `ul {\n    list-style-type: square;\n}`},
            outputExample: {outputHTML: <ul style={{listStyleType: 'square'}}>{list}</ul>},
        },
        table: {
            equalWidth: true,
            caption: 'Values',
            th: ['Value', 'Result (Output)'],
            td: [
                ['disc', <ul style={{listStyleType: 'disc'}}>{list}</ul>],
                ['circle', <ul style={{listStyleType: 'circle'}}>{list}</ul>],
                ['square', <ul style={{listStyleType: 'square'}}>{list}</ul>],
                ['none', <ul style={{listStyleType: 'none'}}>{list}</ul>],
            ]
        }
    }, {
        title: 'Ordered List Styles',
        example: {
            isTwoCols: true,
            codeExample: {description: 'CSS', code: `ol {\n    list-style-type: decimal;\n}`},
            outputExample: {outputHTML: <ol style={{listStyleType: 'decimal'}}>{list}</ol>},
        },
        table: {
            equalWidth: true,
            caption: 'Values',
            th: ['Value', 'Result (Output)'],
            td: [
                ['decimal', <ol style={{listStyleType: 'decimal'}}>{list}</ol>],
                ['decimal-leading-zero', <ol style={{listStyleType: 'decimal-leading-zero'}}>{list}</ol>],
                ['lower-roman', <ol style={{listStyleType: 'lower-roman'}}>{list}</ol>],
                ['upper-roman', <ol style={{listStyleType: 'upper-roman'}}>{list}</ol>],
                ['lower-alpha', <ol style={{listStyleType: 'lower-alpha'}}>{list}</ol>],
                ['upper-alpha', <ol style={{listStyleType: 'upper-alpha'}}>{list}</ol>],
                ['none', <ol style={{listStyleType: 'none'}}>{list}</ol>],
            ]
        }
    }, {
        title: `List Style Image (Custom Bullet)`,
        definition: `Sets an image as the list item marker.`,
        example: {
            codeExample: {description: 'CSS', code: `ul {\n    list-style-type: url('CSS3.png')\n}`},
            explanation: `If the image is too large, it may not display correctly.`
        }
    }, {
        title: `List Style Position`,
        definition: `Controls the position of bullets or numbers.`,
        example: {
            isTwoCols: true,
            codeExample: {
                description: 'CSS',
                code: `ol {\n    list-style-position: outside;\n}\n\nul {\n    list-style-position: outside\n}`
            },
            outputExample: {
                outputHTML: (<>
                    <ol style={{listStylePosition: 'inside'}}>{list}</ol>
                    <ul style={{listStylePosition: 'outside'}}>{list}</ul>
                </>)
            },
        }
    }, {
        title: `list-style (Shorthand)`,
        definition: `A shorthand for all three properties: list-style-type, list-style-position, and list-style-image.`,
        example: {
            codeExamples: [
                {description: `Syntax`, code: `list-style: [type] [position] [image];`}, 
                {description: 'CSS',    code: `list-style: square inside url('bullet.png');`}
            ]
        }
    }, {
        title: 'Best Practices',
        definitions: [
            <span><strong>Use semantic HTML lists </strong>(&lt;ul&gt;, &lt;ol&gt;, &lt;dl&gt;) for proper document structure</span>,
            <span><strong>Maintain visual hierarchy </strong>with consistent indentation</span>,
            <span><strong>Consider accessibility </strong>when customizing markers</span>,
            <span><strong>Use CSS counters </strong>for complex numbering systems</span>,
            <span><strong>Prefer modern techniques </strong>(::marker, grid) for layout</span>,
            <span><strong>Avoid using lists just for layout </strong>without semantic meaning</span>,
        ]
    }
]