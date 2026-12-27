import { type Components } from "../../../../components/Documentation"

export const HTMLLists: Components[] = [
    {
        title: 'What is HTML Lists?', definitions: [
            `HTML lists are used to group related items into clean, structured formats.`,
            `It allow web developers to group a set of related items in lists.`,
            `It used to present information in a structured and easy-to-read format, improving accessibility and organization of content.`,
            `The three primary types of HTML lists are unordered lists (bulleted), ordered lists (numbered), and description lists (term/definition pairs)`
        ],
    }, {
        title: '<ul> - Unordered List', definitions: [
            `An unordered list groups items that do not require a specific numerical sequence.`,`By default, browsers display these items with solid circular bullets.`
        ],
        exampleForm: {
            inputsForms: [
                {label: 'What are the values inside the <ul>', value: 'Item A,Item B,Item C'}
            ],
            example: (e) => ({
                codeExample: {code: `<ul>${e[0].value?.split(",").map(value => `\n    <li>${value}</li>`).join("")}\n</ul>`},
                outputExample: {outputHTML: <ul>{e[0].value?.split(",").map(value => (
                    <li>{value}</li>
                ))}</ul>},
                explanations: [
                    <><strong>{'The Container (<ul>)'}</strong>: Tells the browser to start a bulleted list. You should never place raw text directly inside this tag; it should only contain {'<li>'} elements.</>,
                    <><strong>{'The Items (<li>)'}</strong>: Stands for "List Item." Each one represents a distinct bullet point.</>,
                    <><strong>Semantic Value</strong>: Use this for navigation menus, feature lists, or simple bullet points.</>
                ]
            })
        }
    }, {
        title: '<ol> - Ordered List', definitions: [
            `An ordered list is used when the sequence of items is critical.`,`Browsers automatically number these items sequentially (1, 2, 3...).`
        ], exampleForm: {
            inputsForms: [
                {label: 'What are the values inside the <ol>', value: 'Item 1,Item 2,Item 3'},
                {label: 'What number starts with', value: '1'},
                {label: 'What specfic style type', selectValues: {
                    values: ["1", "A", "a", "I", "i"],
                    selected: "1"
                }},
            ],
            example: (e) => ({
                codeExample: {code: `<ol${(e[1].value != '1') ? ` start="${e[1].value}"` : ""}${(e[2].selectValues?.selected != undefined) && ` type="${e[2].selectValues?.selected}"`}>${e[0].value?.split(",").map(value => (
                    `\n    <li>${value}</li>`
                )).join("")}\n</ol>`},
                outputExample: {outputHTML: <ol start={Number(e[1].value)} 
                                                style={{
                            listStyleType:  e[2].selectValues?.selected == "1" ?  'decimal' :
                                            e[2].selectValues?.selected == "A" ?  'upper-alpha' :
                                            e[2].selectValues?.selected == "a" ?  'lower-alpha' :
                                            e[2].selectValues?.selected == "I" ?  'upper-roman' :
                                            e[2].selectValues?.selected == "i" ?  'lower-roman' : ""
                        }}>
                        {e[0].value?.split(",").map(value => (
                    <li>{value}</li>
                ))}</ol>},
                explanations: [
                    <><strong>The Container ({`<ol>`})</strong>: Tells the browser to number the list items automatically. If you add or remove an item later, the browser adjusts the numbers for you.</>,
                    <><strong>Key Attributes</strong>:
                    <ul>
                        <li><strong>type</strong>: Changes the numbering style. Options include 1 (numbers), A or a (letters), and I or i (Roman numerals).</li>
                        <li><strong>start</strong>: Defines the starting number (e.g., start="5" begins the list at 5).</li>
                        <li><strong>reversed</strong>: A boolean attribute (written just as reversed) that counts down instead of up.</li>
                    </ul></>
                ]
            })
        },
    }, {
        title: '<dl> - Description Lists', definitions: [
            `Formerly known as a definition list, a description list arranges items in a key-value or term-description layout.`, 
            `Used to organize terms and their definitions or descriptions, like in a glossary.`,
            `This list type uses a different structure than the others.`,
            `It doesn't use bullets or numbers by default; instead, browsers typically indent the description.`
        ],
        example: {
            codeExample: {
                code: `<dl>\n    <dt>Term 1</dt>\n    <dd>Definition of Term 1.</dd>\n    <dt>Term 2</dt>\n    <dd>Definition of Term 2.</dd>\n</dl>`
            },
            outputExample: {
                outputHTML: <dl>
    <dt>Term 1</dt>
    <dd>Definition of Term 1.</dd>
    <dt>Term 2</dt>
    <dd>Definition of Term 2.</dd>
</dl>
            }
        },
        table: {
            equalWidth: true,
            th: ['Element', 'Description'],
            td: [
                ['<dl>', 'Defines a Description Lists'],
                ['<dt>', 'Defines a term'],
                ['<dd>', 'Defines a description'],
            ]
        }
    }
]

/*
Explanation
The Container (<dl>): Wraps the entire description group.

The Term (<dt>): The word, phrase, or key you want to describe.

The Description (<dd>): The details, definition, or value. You can actually have multiple <dd> tags for a single <dt> if a term has more than one definition, or multiple <dt> tags sharing one <dd>.

4. Nested Lists
Definition
A nested list is simply a list inside another list. This is essential for creating sub-menus, outlines, or multi-level hierarchies.

Example
HTML
<ul>
  <li>Coffee Drinks
    <ul>
      <li>Latte</li>
      <li>Cappuccino</li>
    </ul>
  </li>
  <li>Tea Drinks
    <ul>
      <li>Matcha</li>
      <li>Earl Grey</li>
    </ul>
  </li>
</ul>
Explanation
Crucial Rule: The sub-list must be placed inside a specific <li> tag, not directly between them. Notice in the example above how the sub-list <ul> opens before the parent <li> closes (</li>). If you close the parent item too early, your HTML becomes invalid and can break screen reader accessibility.
*/