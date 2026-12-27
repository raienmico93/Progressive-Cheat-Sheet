import { type Components } from "../../../../components/Documentation"
import styled from "styled-components";
/*
const html = <div id='div1'>
    <h1 id='h1'>Header 1</h1>
    <p id='p11'>Paragraph 1.1</p><p id='p12'>Paragraph 1.2</p><p id='p13'>Paragraph 1.3</p>
    <div id='div2'>
        <h2 id='h2'>Header 1.1</h2>
        <p id='p111'>Paragraph 1.1.1</p><p id='p112'>Paragraph 1.1.2</p><p id='p113'>Paragraph 1.1.3</p>
    </div>
    <div id='div3'>
        <h2 id='h2'>Header 1.2</h2>
        <p id='p121'>Paragraph 1.2.1</p><p id='p122'>Paragraph 1.2.2</p><p id='p123'>Paragraph 1.1.3</p>
    </div>
</div>

const com1 = `#div1 p {\n    background-color: yellow;\n}`
const COM1 = styled.div`${com1}`

const com2 = `div > p {\n    color: red;\n}\n\n#div1 > p {\n    background-color: yellow;\n}\n\n#div2 > p {\n    color: blue;\n}`
const COM2 = styled.div`${com2}`

const com3 = `h1 + p { color: red; }\n\np + p { color: blue; }\n\np + div { background-color: yellow; }`
const COM3 = styled.div`${com3}`

const com4 = `h1 ~ p { color: red; }\n\np ~ div { background-color: yellow; }`
const COM4 = styled.div`${com4}`*/

const CSS = styled.div<{ $style?: string }>`${(props) => props.$style || ''}`;

export const CSSCombinators: Components[] = [
    {
        title: "CSS Combinators",definitions: [
            "CSS Combinators are selectors that define the relationship between two or more simple selectors, allowing you to target elements based on their position in the document tree relative to other elements.",
            "In CSS Selectors Level 3, combinators are syntactic tokens that combine two sequences of simple selectors to form a complex selector. The four standard combinators are: descendant (whitespace), child (>), adjacent sibling (+), and general sibling (~). Each combinator expresses a different tree relationship (ancestor, parent, immediate preceding sibling, any preceding sibling) between the elements matched by the selector.",
            "Combinators are like relationship words in a sentence. Instead of selecting an element by its own tag or class, you can select it based on where it sits relative to another element, like 'a paragraph inside a div' (descendant) or 'a list item directly after a heading' (adjacent sibling)."
        ],lists: [
            // Core Concept: Descendant Combinator
            {
                title: 'Descendant Combinator',definitions: [
                    "The descendant combinator is a whitespace between two selectors that selects elements matching the second selector that are descendants (children, grandchildren, etc.) of elements matching the first selector.",
                    "In CSS, the descendant combinator is represented by one or more whitespace characters (space, tab, newline) between compound selectors. It matches an element B if there exists an ancestor element A (not necessarily direct parent) such that A matches the first selector and B matches the second selector.",
                    "Think of the descendant combinator as 'any element inside another, no matter how deep'. If you write 'div p', you are selecting all paragraphs that are somewhere inside a div, even if there are other elements in between."
                ],sublists: [
                    {
                        header: 'Syntax',syntax: {
                            codeExamples: [
                                {
                                    description: 'General syntax',code: `ancestor descendant {\n    property: value;\n}`,explanations: [
                                        "ancestor and descendant are simple selectors (e.g., div, .class, #id, element).",
                                        "The whitespace between them is the descendant combinator.",
                                        "The rule applies to all descendant elements that match the second selector within any ancestor matching the first selector."
                                    ]
                                }
                            ]
                        }
                    },{
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Basic descendant styling',codeExamples: [
                                    {
                                        description: 'HTML',code: `<div class="container">
    <p>Direct paragraph</p>
    <div>Indirect paragraph</div>
    <section>
        <p>Nested paragraph inside section</p>
    </section>
</div>`,
                                        explanation: 'A div containing a direct p and a nested p inside a section.'
                                    },{
                                        description: 'CSS',
                                        code: `.container p {\n    color: blue;\n}`,
                                        explanation: 'Selects all <p> elements that are descendants of an element with class "container", regardless of depth.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <CSS $style={".container p { color: blue; }"}><div className="container">
    <p>Direct paragraph</p><div>Indirect paragraph</div><section><p>Nested paragraph inside section</p></section>
</div></CSS>,
                                    explanations: [
                                        "Both paragraphs are colored blue because they are descendants of the .container div.",
                                        "The section does not block the descendant relationship."
                                    ]
                                }
                            },{
                                description: 'Descendant with multiple levels',codeExamples: [
                                    {
                                        description: 'HTML',code: `<nav class="menu">
    <ul>
        <li>Home</li>
        <li>About
            <ul>
                <li>Team</li>
                <li>History</li>
            </ul>
        </li>
    </ul>
</nav>`,
                                        explanation: 'A navigation menu with nested lists.'
                                    },{
                                        description: 'CSS',
                                        code: `.menu ul {
    list-style-type: none;
    padding-left: 20px;
}
.menu > ul > li {
    font-weight: bold;
}`,
                                        explanation: 'First rule applies to all ul elements inside .menu, including nested ones. Second rule uses child combinator to target only direct li of direct ul (will be explained in child section).'
                                    }
                                ],outputExample: {
                                    outputHTML: <CSS $style={`.menu ul { list-style-type: none; padding-left: 20px; } .menu > ul > li { font-weight: bold; }`}><nav className="menu">
    <ul>
        <li>Home</li>
        <li>About<ul><li>Team</li><li>History</li></ul></li>
    </ul>
</nav></CSS>,
                                    explanations: [
                                        "The .menu ul rule removes bullets and adds left padding to both the outer and inner ul.",
                                        "The second rule (using child >) makes only the outer li elements bold, not the nested ones.",
                                        "This shows the difference between descendant (applies to all nested) and child (only direct) combinators."
                                    ]
                                }
                            }
                        ]
                    },{
                        header: 'Real-World Cases',definitions: [
                            "Styling all paragraphs inside an article content area.",
                            "Targeting all links inside a navigation bar, including those in dropdowns.",
                            "Applying a base font size to all elements within a widget container.",
                            "Setting background colors for table cells within a specific table class."
                        ]
                    },{
                        header: 'Common Errors',examples: [
                            {
                                description: 'Omitting the space between selectors',codeExamples: [
                                    {
                                        description: 'Incorrect',code: `.containerp { color: blue; }`,
                                        explanation: 'This is a single compound selector meaning an element that has both classes "containerp" (or a class named containerp). It does not select p inside .container.'
                                    },{
                                        description: 'Correct',code: `.container p { color: blue; }`,
                                        explanation: 'The space creates the descendant relationship.'
                                    }
                                ]
                            },{
                                description: 'Using too broad descendant selector causing performance issues',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',code: `body * {\n    margin: 0;\n}`,
                                        explanation: 'Applies to every element, which is inefficient and overrides intended styles.',
                                    },{
                                        description: 'Correct',code: `body > * {\n    margin: 0;\n}`,
                                        explanation: 'Use child combinator for only direct children if that is the intent, or scope more narrowly.'
                                    }
                                ]
                            }
                        ]
                    },{
                        header: 'References',references: [
                            "MDN: Descendant combinator - https://developer.mozilla.org/en-US/docs/Web/CSS/Descendant_combinator",
                            "W3C Selectors Level 3: Descendant combinator - https://www.w3.org/TR/selectors-3/#descendant-combinators",
                            "CSS-Tricks: Child and Descendant Selectors - https://css-tricks.com/child-and-descendant-selectors/"
                        ]
                    }
                ]
            },

            // Core Concept: Child Combinator
            {
                title: 'Child Combinator',
                definitions: [
                    "The child combinator (>) selects elements that are direct children of a specified parent element.",
                    "In CSS, the child combinator is represented by a greater-than sign (>) between two selectors. It matches an element B if B is a child (immediate descendant) of an element A that matches the first selector.",
                    "The child combinator is like saying 'only the direct kids, not the grandchildren'. 'div > p' selects paragraphs that are immediate children of a div, but not paragraphs nested deeper inside other elements within that div."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'General syntax',
                                    code: `parent > child {\n    property: value;\n}`,
                                    explanations: [
                                        "parent and child are simple selectors.",
                                        "The > symbol indicates direct child relationship.",
                                        "The rule applies to any child element matching the child selector that is a direct child of an element matching the parent selector."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Selecting direct list items',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<ul class="menu">
    <li>Home</li>
    <li>About
        <ul>
            <li>Team</li>
            <li>History</li>
        </ul>
    </li>
</ul>`,
                                        explanation: 'A menu with nested list.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.menu > li {\n    font-weight: bold;\n    color: darkblue;\n}`,
                                        explanation: 'Only the top-level li elements (direct children of .menu) become bold dark blue; nested li elements are unaffected.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <CSS $style={`.menu > li { font-weight: bold; color: darkblue; }`}><ul className="menu">
    <li>Home</li>
    <li>About
        <ul>
            <li>Team</li>
            <li>History</li>
        </ul>
    </li>
</ul></CSS>,
                                    explanations: [
                                        "The direct li items are styled.",
                                        "The nested li items (Team, History) are not bold or dark blue because they are not direct children of .menu; they are children of the nested ul."
                                    ]
                                }
                            },
                            {
                                description: 'Child combinator with multiple levels',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="card">
    <h2>Title</h2>
    <div class="content">
        <p>Paragraph one</p>
        <p>Paragraph two</p>
    </div>
</div>`,
                                        explanation: 'A card with title and content div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.card > h2 {
    margin-bottom: 10px;
    color: #333;
}
.card > .content > p {
    line-height: 1.6;
}`,
                                        explanation: 'First rule styles the h2 that is a direct child of .card. Second rule styles p elements that are direct children of .content, which itself is a direct child of .card.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <CSS $style={`.card > h2 { margin-bottom: 10px; color: #333; } .card > .content > p { line-height: 1.6; }`}><div className="card">
    <h2>Title</h2><div className="content"><p>Paragraph one</p><p>Paragraph two</p></div>
</div></CSS>,
                                    explanations: [
                                        "The h2 is styled because it is a direct child of .card.",
                                        "The p elements are styled because they are direct children of .content, and .content is a direct child of .card.",
                                        "If there were an extra wrapper div between .card and p, the p would not be styled."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Styling top-level navigation items without affecting dropdown sub-items.",
                            "Targeting direct children of a grid container to apply equal margins.",
                            "Selecting the main sections of a page that are direct children of body or main.",
                            "Applying styles to first-level list items in a multi-level menu."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Expecting child combinator to select grandchildren',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `div > p { color: red; } /* assumes it selects all p inside div */`,
                                        explanation: 'This only selects direct p children of div. If p is inside a section inside div, it will not be selected.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `div p { color: red; } /* for all descendants */`,
                                        explanation: 'Use descendant combinator if you want all nested p.'
                                    }
                                ]
                            },
                            {
                                description: 'No spaces around > causing confusion (though valid)',
                                codeExamples: [
                                    {
                                        description: 'Incorrect (style-wise but not syntax error)',
                                        code: `div>p { color: red; }`,
                                        explanation: 'This is syntactically correct, but some developers find it less readable. It still means the same as div > p.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `div > p { color: red; }`,
                                        explanation: 'Spaces around > improve readability.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: Child combinator - https://developer.mozilla.org/en-US/docs/Web/CSS/Child_combinator",
                            "W3C Selectors Level 3: Child combinator - https://www.w3.org/TR/selectors-3/#child-combinators",
                            "CSS-Tricks: Child combinator - https://css-tricks.com/child-and-descendant-selectors/"
                        ]
                    }
                ]
            },

            // Core Concept: Adjacent Sibling Combinator
            {
                title: 'Adjacent Sibling Combinator',
                definitions: [
                    "The adjacent sibling combinator (+) selects an element that immediately follows another element, and both share the same parent.",
                    "In CSS, the adjacent sibling combinator is represented by a plus sign (+) between two selectors. It matches element B if B immediately follows element A (i.e., no other elements between them) and they have the same parent.",
                    "The adjacent sibling combinator is like 'the very next brother or sister'. 'h1 + p' selects the first paragraph that comes right after an h1, as long as they are siblings under the same parent."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'General syntax',
                                    code: `previous + target {\n    property: value;\n}`,
                                    explanations: [
                                        "previous and target are simple selectors.",
                                        "The + indicates immediate adjacency.",
                                        "The rule applies to any target element that immediately follows a previous element, both sharing the same parent."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Styling a paragraph after a heading',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<h1>Section Title</h1>
<p>This paragraph directly follows the h1.</p>
<div>Some other element</div>
<p>This paragraph does not directly follow h1.</p>`,
                                        explanation: 'An h1 followed by a p, then a div, then another p.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `h1 + p {
    font-style: italic;
    color: #666;
}`,
                                        explanation: 'Only the first paragraph immediately after the h1 will be italic and gray.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <CSS $style={`h1 + p { font-style: italic; color: #666; }`}><h1>Section Title</h1>
<p>This paragraph directly follows the h1.</p>
<div>Some other element</div>
<p>This paragraph does not directly follow h1.</p></CSS>,
                                    explanations: [
                                        "The first p is styled because it is immediately after the h1.",
                                        "The second p is not styled because there is a div between it and the h1."
                                    ]
                                }
                            },
                            {
                                description: 'Adjacent sibling to adjust margins',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<ul class="list">
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
</ul>`,
                                        explanation: 'A simple list.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.list li + li {
    margin-top: 10px;
}`,
                                        explanation: 'Adds top margin to every li that immediately follows another li, i.e., all except the first.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <CSS $style={`.list li + li { margin-top: 10px; `}><ul className="list">
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
</ul></CSS>,
                                    explanations: [
                                        "Item 1 has no top margin because it is not preceded by an li.",
                                        "Item 2 and Item 3 have 10px top margin, creating space between list items without an extra margin on the first."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Adding spacing between consecutive list items or paragraphs.",
                            "Styling an error message that follows an input field.",
                            "Adjusting the first paragraph after a heading to have a special lead style.",
                            "Creating a divider between adjacent sections without adding extra elements.",
                            "Applying a different background to a table row that immediately follows another row."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Assuming it selects all following siblings',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `h1 + p { color: red; } /* only first p after h1 */`,
                                        explanation: 'This only selects the immediate following p. If there are multiple p after h1 separated by other elements, they won\'t be selected.',
                                    },
                                    {
                                        description: 'Correct (if all following siblings wanted)',
                                        code: `h1 ~ p { color: red; } /* general sibling */`,
                                        explanation: 'Use ~ for all following siblings.'
                                    }
                                ]
                            },
                            {
                                description: 'Forgetting that the elements must share the same parent',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `div > h1 + p { ... } /* h1 and p must be siblings under div, but if p is not direct child of div? */`,
                                        explanation: 'Adjacent sibling requires same parent. If the structure is h1 inside div and p outside div, they are not siblings.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `div > h1 + p { ... } /* only works if both h1 and p are direct children of the same div */`,
                                        explanation: 'Ensure they share the same parent.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: Adjacent sibling combinator - https://developer.mozilla.org/en-US/docs/Web/CSS/Adjacent_sibling_combinator",
                            "W3C Selectors Level 3: Adjacent sibling combinator - https://www.w3.org/TR/selectors-3/#adjacent-sibling-combinators",
                            "CSS-Tricks: Adjacent sibling combinator - https://css-tricks.com/child-and-sibling-selectors/"
                        ]
                    }
                ]
            },

            // Core Concept: General Sibling Combinator
            {
                title: 'General Sibling Combinator',definitions: [
                    "The general sibling combinator (~) selects elements that are siblings of a specified element and appear after it, not necessarily immediately.",
                    "In CSS, the general sibling combinator is represented by a tilde (~) between two selectors. It matches element B if B shares the same parent as element A, and B comes after A in the document order, with any number of other siblings in between.",
                    "The general sibling combinator is like 'any later brother or sister'. 'h1 ~ p' selects all paragraphs that are siblings after an h1, regardless of whether they are immediately after or separated by other elements."
                ],sublists: [
                    {
                        header: 'Syntax',syntax: {
                            codeExamples: [
                                {
                                    description: 'General syntax',code: `previous ~ siblings {\n    property: value;\n}`,explanations: [
                                        "previous and siblings are simple selectors.",
                                        "The ~ indicates general sibling relationship.",
                                        "The rule applies to all siblings matching the second selector that appear after any element matching the first selector, within the same parent."
                                    ]
                                }
                            ]
                        }
                    },{
                        header: 'Examples',examples: [
                            {
                                description: 'Styling all following paragraphs after an h1',codeExamples: [
                                    {
                                        description: 'HTML',code: `<h1>Heading</h1>
<p>First paragraph</p>
<div>Some div</div>
<p>Second paragraph</p>
<span>Text</span>
<p>Third paragraph</p>`,
                                        explanation: 'An h1 followed by several siblings of different types.'
                                    },{
                                        description: 'CSS',code: `h1 ~ p {
    color: darkgreen;
    font-weight: bold;
}`,
                                        explanation: 'All p elements that are siblings of h1 and appear after it will be dark green and bold.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <CSS $style={`h1 ~ p { color: darkgreen; font-weight: bold }`}><h1>Heading</h1>
<p>First paragraph</p>
<div>Some div</div>
<p>Second paragraph</p>
<span>Text</span>
<p>Third paragraph</p></CSS>,
                                    explanations: [
                                        "All three paragraphs are styled because they are siblings of h1 and come after it, regardless of the div and span in between.",
                                        "The h1 itself is not styled."
                                    ]
                                }
                            },{
                                description: 'General sibling for form styling using :checked',
                                codeExamples: [
                                    {
                                        description: 'HTML',code: `<input type="checkbox" id="toggle">
<label for="toggle">Show more</label>
<div class="content">
    <p>Hidden content that appears when checkbox is checked.</p>
</div>

<!-- When checkbox is checked, the CSS rule changes .content display to block, showing it -->
<!-- In actual rendered page, if you check the box, content appears -->`,
                                        explanation: 'A checkbox, label, and a content div. The content should be hidden unless checkbox is checked.'
                                    },{
                                        description: 'CSS',code: `.content {
    display: none;
}
#toggle:checked ~ .content {
    display: block;
}`,
                                        explanation: 'The content is hidden by default. When the checkbox is checked, using general sibling combinator, the .content div (which is a sibling of the checkbox and comes after it) becomes visible.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <CSS $style={`.content { display: none; } #toggle:checked ~ .content { display: block; }`}><input type="checkbox" id="toggle"/>
<label form="toggle">Show more</label>
<div className="content"><p>Hidden content that appears when checkbox is checked.</p></div></CSS>,
                                    explanations: [
                                        "The general sibling combinator selects .content because it is a sibling of the input and appears after it.",
                                        "When the checkbox is checked, the rule #toggle:checked ~ .content applies, overriding display:none to display:block, showing the content.",
                                        "This is a common CSS-only toggle pattern.",
                                        'Note: This is a dynamic behavior; the output HTML shows default state, but the CSS rule is applied when checked.'
                                    ]
                                }
                            }
                        ]
                    },{
                        header: 'Real-World Cases',definitions: [
                            "Showing or hiding a menu when a checkbox is checked (CSS-only dropdowns).",
                            "Styling all subsequent rows in a table after a header row.",
                            "Applying a different background to all items that follow a selected item in a list.",
                            "Creating a star rating widget where hovering over a star highlights all previous and current stars (using general sibling with direction).",
                            "Adjusting margins on all elements after a certain class within a container."
                        ]
                    },{
                        header: 'Common Errors',examples: [
                            {
                                description: 'Expecting it to select preceding siblings',codeExamples: [
                                    {
                                        description: 'Incorrect',code: `p ~ h1 { color: red; } /* attempts to style h1 that comes before p, but h1 is before p, so no match */`,
                                        explanation: 'General sibling only selects elements that come after the first selector. If h1 is before p, p ~ h1 selects nothing because h1 is not after p.',
                                    },{
                                        description: 'Correct',code: `h1 ~ p { color: red; }`,
                                        explanation: 'Use the earlier element as the first selector.'
                                    }
                                ]
                            },{
                                description: 'Assuming it works across different parents',codeExamples: [
                                    {
                                        description: 'Incorrect',code: `.parent1 h1 ~ p { ... } /* if p is not a sibling of h1 but a child of different parent within .parent1 */`,
                                        explanation: 'General sibling requires same parent. If h1 and p are not siblings (e.g., h1 in one div, p in another div), the selector does not match.'
                                    },{
                                        description: 'Correct',code: `.parent1 > h1 ~ p { ... } /* only if both are direct children of .parent1 */`,
                                        explanation: 'Ensure both are siblings under the same parent.'
                                    }
                                ]
                            }
                        ]
                    },{
                        header: 'References',references: [
                            "MDN: General sibling combinator - https://developer.mozilla.org/en-US/docs/Web/CSS/General_sibling_combinator",
                            "W3C Selectors Level 3: General sibling combinator - https://www.w3.org/TR/selectors-3/#general-sibling-combinators",
                            "CSS-Tricks: Child and Sibling Selectors - https://css-tricks.com/child-and-sibling-selectors/"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: "What is Combinators?",definitions: [
            `Combinators are used to define the relationship between different HTML elements in CSS selectors.`,
            `It allowing developers to precisely target elements in the HTML document based on their hierarchy and position.`
        ],example: {
            codeExample: {
                description: 'HTML',code: `<div id='div1'>\n    <h1 id='h1'>Header 1</h1>\n    <p id='p1'>Paragraph 1.1</p>\n    <p id='p2'>Paragraph 1.2</p>
    <div id='div2'>\n        <h2 id='h2'>Header 1.1</h2>\n        <p id='p3'>Paragraph 1.1.1</p>\n        <p id='p4'>Paragraph 1.1.2</p>\n    </div>
    <div id='div3'>\n        <h2 id='h2'>Header 1.2</h2>\n        <p id='p5'>Paragraph 1.2.1</p>\n        <p id='p6'>Paragraph 1.2.2</p>\n    </div>\n</div>`
            }
        }, 
        lists: [
            {
                title: 'Descendant Combinator (space)',definition: <span>Selects <strong>any element</strong> that is <strong>nested inside another, at any level</strong>. descendants of a specified element</span>,example: {
                    codeExample: {description: 'CSS', code: com1},outputExample: {outputHTML: <COM1>{html}</COM1>},explanation: `This will target all <p> tags inside <div>, even deeply nested ones.`
                }
            }, {
                title: 'Child Combinator (>)',definition: <span>Selects all elements that are <strong>direct children only</strong> of a specified parent.</span>,example: {
                    codeExample: {description: 'CSS', code: com2},outputExample: {outputHTML: <COM2>{html}</COM2>},explanation: `This targets only <li> elements that are direct children of <ul>.`
                }
            }, {
                title: 'Adjacent Sibling Combinator (+)',definition: <span>Selects the element that is the immediate next sibling of a specific element. directly next to another element</span>,example: {
                    codeExample: {description: 'CSS', code: com3},outputExample: {outputHTML: <COM3>{html}</COM3>},explanation: `This will target the first <p> that comes right after an <h2>.`
                },
            }, {
                title: 'General Sibling Combinator (~)',definition: <span>Selects all sibling elements that come after the first element (not necessarily directly).</span>,example: {
                    codeExample: {description: 'CSS', code: com4},outputExample: {outputHTML: <COM4>{html}</COM4>},explanation: `This will select all <p> elements that follow an <h2> sibling-wise.`
                }
            }, {
                title: `Pro Tips`,definitions: [`Use descendant selectors carefully they can affect performance on large DOMs.`,`Prefer child selectors when structure is predictable.`,`Siblings are useful for forms, headings, and styling based on layout flow.`]
            }
        ]
    }
]*/