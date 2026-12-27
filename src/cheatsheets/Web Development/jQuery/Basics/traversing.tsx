import type { Components } from "../../../../components/Documentation";

import ancestor1 from "../src/ancestor1.png"
import ancestor2 from "../src/ancestor2.png"
import ancestor3 from "../src/ancestor3.png"
import descendant1 from "../src/descendant1.png"
import descendant2 from "../src/descendant2.png"
import sibling1 from "../src/sibling1.png"
import sibling2 from "../src/sibling2.png"
import sibling3 from "../src/sibling3.png"
import sibling4 from "../src/sibling4.png"
import sibling5 from "../src/sibling5.png"
import sibling6 from "../src/sibling6.png"
import sibling7 from "../src/sibling7.png"
import sibling8 from "../src/sibling8.png"

export const Ancestors: Components[] = [
    {
        title: "What is Traversing Ancestor?", definitions: [
            'In jQuery, ancestor traversing methods allow you to move upward through the DOM tree to select parent, grandparent, or great-grandparent elements.',
            'These methods are crucial for targeting container elements dynamically without needing exact IDs or classes.'
        ],
    }, {
        title: '.parent()', definitions: ['Returns the immediate, direct parent of the selected element.','It only traverses exactly one level up the DOM tree.'], example: {
            codeExample: {description: 'Selects the <ul> parent of the <li> element and changes its border', code: `$("#child").parent().css("border", "1px solid red");`},
            outputExample: {outputImage: ancestor1},
            explanation: 'If a <li class="child"> is wrapped in a <ul>, calling .parent() targets that specific <ul> and applies the red border style directly to it.'
        }
    }, {
        title: '.parents()', definitions: ['Returns all ancestor elements of the selected element, traveling all the way up the DOM tree to the document root <html>.','This can optionally take a selector to filter results.'], example: {
            codeExample: {description: 'Targets all <div id="grandparent"> ancestors of the <span id="child"> element', code: `$("#child").parents("#grandparent").css("background-color", "yellow");`},
            outputExample: {outputImage: ancestor2},
            explanations: [
                'If a <span> is inside a <p id="child">, which is inside a <div id="grandparent">, which is inside a <form>, calling .parents() retrieves all of these ancestors.',
                'By adding the "#grandparent" filter, it limits the background color change to only the <div  id="grandparent"> elements.'
            ]
        }
    }, {
        title: '.parentsUntil()', definitions: ['Returns all ancestor elements between the selected element and a specified stop element.','The stop element itself is not included in the result.'], example: {
            codeExample: {description: 'Finds all ancestors between <span> and <div>', code: `$("#child").parentsUntil("#grandparent").css("background-color", "yellow");`},
            outputExample: {outputImage: ancestor3},
            explanation: 'If a <span id="child"> is inside a <p>, which is inside a <section>, which is finally inside a <div id="grandparent">, calling .parentsUntil("#grandparent") will traverse up and style the <p> and <section> elements, but stops before reaching the div.'
        }
    }, {
        title: '.closest()', definitions: ['Traverses upward and returns the first ancestor that matches a given selector.','If the element itself matches the selector, it returns itself.'], example: {
            codeExample: {description: 'Finds the nearest ancestor with the class \'.container\'', code: `$("#child").closest("#grandparent").css("background-color", "yellow");`},
            outputExample: {outputImage: ancestor2},
            explanation: 'Even if the #grandparent class is several layers up (like on a <div> or <section>), .closest() stops searching the moment it finds the first ancestor that matches that class and background-color.'
        }
    }
]

export const Descendants: Components[] = [
    {
        title: "What is Traversing Descendants?", definitions: [
            'In jQuery, descendant traversing means moving downward the DOM tree to target elements that are nested inside a selected parent element.',
            'A descendant can be a child, grandchild, great-grandchild, and so on.',
            'There are two primary methods used to traverse downwards: `.children()` and `.find()`. Here is your complete detailed cheat sheet.',
        ],
    }, {
        title: '.children()', definitions: [
            'The `.children()` method travels **exactly one level down** the DOM tree to select the direct children of the targeted element.',
            'It completely ignores deeper nested elements (grandchildren or great-grandchildren).'
        ], example: {
            syntaxes: [
                {description: 'Selects *all* direct children.', codeSyntax: `$(selector).children()`},
                {description: 'Selects all direct children that match a specific filtering selector.', codeSyntax: `$(selector).children(filter)`}
            ], codeExamples: [
                {description: 'HTML', code: `<div class="container">\n    <p class="highlight">I am a direct child (Paragraph 1).</p>\n    <p>I am a direct child (Paragraph 2).</p>\n    <div>\n        <p>I am a grandchild (nested inside a div).</p>\n    </div>\n</div>`},
                {description: 'JS', code: `// Target only the direct paragraph children with the class "highlight"\n$(".container").children("p.highlight").css("border", "2px solid red");`}
            ], outputExample: {outputImage: descendant1}, explanations: [
                'In this setup, calling `$(".container").children()` evaluates only the two `<p>` tags and the inner `<div>` because they sit precisely one level deep inside `.container`.',
                'Because we passed the filter `"p.highlight"`, jQuery bypasses the second paragraph and the inner `<div>`.',
                'Crucially, it never even looks at the grandchild `<p>` tag inside the nested `<div>`, because `.children()` refuses to travel past the first tier of the hierarchy.'
            ]
        }
    }, {
        title: '.find()', definitions: [
            'The `.find()` method travels all the way down to the last descendant of the DOM tree.',
            'It searches through children, grandchildren, great-grandchildren, and every subsequent tier to discover any element that matches the required selector.'
        ], example: {
            syntax: {description: '$(selector).find(filter)', codeSyntax: `Loops through all descendants and returns those matching the filter.`, 
                explanation: 'Note: Unlike `.children()`, the `.find()` method **requires** a filter parameter to know what it is searching for. If you want to select absolutely every descendant, you must explicitly pass the universal selector: `$(selector).find("*")`.'
            }, codeExamples: [
                {description: 'HTML', code: `<div class="shop-wrapper">\n    <ul>\n        <li>Item 1 <span class="price">$10</span></li>\n        <li>Item 2 <span class="price">$15</span></li>\n    </ul>\n    <span class="promo-code">SAVE20</span>\n</div>`},
                {description: 'JS', code: `// Find every single span element anywhere inside the shop wrapper\n$(".shop-wrapper").find("span").css("background-color", "yellow");`}
            ], outputExample: {outputImage: descendant2}, explanations: [
                'When `$(".shop-wrapper").find("span")` runs, jQuery scans the entire tree structure inside `.shop-wrapper`.',
                'It immediately catches `<span class="promo-code">`, which is a direct child. It then drills deeper down into the `<ul>` and the `<li>` items to find the two `<span class="price">` elements, which are grandchildren.',
                'All three `<span>` elements receive the green color because `.find()` leaves no stone unturned across any tier.'
            ]
        }
    }, {
        title: '.children() vs .find()', table: {
            th: ['Feature / Behavior', '.children()', '.find()'], td: [
                ['Search Depth', 'Single tier (Direct children only)', 'Deep scan (All descendants)'],
                ['Is Selector Required?', 'No (Defaults to all direct children if left empty)', 'Yes (Must specify what to look for, or use `"*"` for everything)'],
                ['Performance Speed', 'Generally faster because it stops searching immediately after layer one', 'Slightly slower on massive DOM structures due to full-depth traversal'],
                ['Primary Use Case', 'When you only want to manipulate immediate structural sub-elements (like top-tier lists)', 'When you need to grab elements deeply embedded inside wrappers, sidebars, or grids'],
            ], equalWidth: true
        }
    }
]

export const Siblings: Components[] = [
    {
        title: "What is Traversing Siblings?", definitions: [
            'In the Document Object Model (DOM), siblings are elements that share the same direct parent.',
            'Traversing sideways through these elements is a common task when building interactive layouts like tabs, accordions, or custom form validation.',
        ], example: {
            description: 'To keep things straightforward, every example below uses this same HTML structure',
            codeExample: {
                code: `<div class="parent">\n    <span class="mark-prev">Element 1 (Span)</span>\n    <p>Element 2 (Paragraph)</p>\n    <h2 class="target">Element 3 (Target Heading)</h2>\n    <p>Element 4 (Paragraph)</p>\n    <span class="mark-next">Element 5 (Span)</span>\n</div>`
            }
        }
    }, {
        title: 'siblings()', definitions: ['Selects all sibling elements of the targeted element, completely ignoring the target itself.','You can pass an optional selector inside the parentheses to filter the results.'], 
        examples: [
            {
                description: 'Selects Elements 1, 2, 4, and 5', codeExample: {code: `$(".target").siblings().css("color", "blue");`},
                outputExample: {outputImage: sibling1},
                explanation: 'The first line looks at `.target` (Element 3), scans its parent container, and changes the text color of every other child to blue. The target element remains unchanged. '
            }, {
                description: 'Optional Filter: Selects only the <span> siblings (Elements 1 and 5)', codeExample: {code: `$(".target").siblings("span").css("font-weight", "bold");`},
                outputExample: {outputImage: sibling2},
                explanation: 'The second line does the exact same scan but filters out the paragraph tags, targeting only the spans.'
            }
        ]
    }, {
        title: 'next()', definitions: ['Selects the immediate next sibling element located right after the target.','If the next element doesn\'t match an optional filter parameter, an empty set is returned.'], example: {
            description: 'Selects Element 4', codeExample: {code: `$(".target").next().css("color", "red");`},
            outputExample: {outputImage: sibling3},
            explanation: 'This jumps exactly one step forward from `.target` (Element 3) to grab Element 4. It ignores any elements further down the line (like Element 5).',
        }
    }, {
        title: 'nextAll()', definitions: ['Selects all sibling elements that appear *after* the targeted element all the way down to the end of the parent container.'], example: {
            description: 'Selects Element 4 and Element 5', codeExample: {code: `$(".target").nextAll().css("color", "green");`},
            outputExample: {outputImage: sibling4},
            explanation: 'Instead of stopping at the next element, `nextAll()` targets everything to the right (or below) the current target within that parent block.',
        }
    }, {
        title: 'nextUntil()', definitions: ['Selects all following sibling elements between the target and a specified stop-point selector.','It is **exclusive**, meaning it won\'t include the target or the stop-point element itself.'], example: {
            description: 'Selects Element 4 (stops right before Element 5)', codeExample: {code: `$(".target").nextUntil(".mark-next").css("background", "yellow");`},
            outputExample: {outputImage: sibling5},
            explanation: ['This starts looking forward from `.target` (Element 3) and grabs elements until it hits an element with the class `.mark-next` (Element 5).','Because it\'s exclusive, only Element 4 receives the yellow background.']
        }
    }, {
        title: 'prev()', definitions: ['Selects the immediate previous sibling element located right before the target.'], example: {
            description: 'Selects Element 2', codeExample: {code: `$(".target").prev().css("color", "red");`},
            outputExample: {outputImage: sibling6},
            explanation: 'This works exactly like `next()`, but steps one slot backward in the DOM tree. It targets Element 2 and completely ignores Element 1.'
        }
    }, {
        title: 'prevAll()', definitions: ['Selects all sibling elements that appear *before* the targeted element, tracking all the way back up to the start of the parent container.'], example: {
            description: 'Selects Element 2 and Element 1', codeExample: {code: `$(".target").prevAll().css("color", "orange");`},
            outputExample: {outputImage: sibling7},
            explanation: ['This scans backward from `.target` (Element 3) and captures everything before it inside that parent element.','The resulting collection is returned in reverse order (closest sibling first).']
        }
    }, {
        title: 'prevUntil()', definitions: ['Selects all preceding sibling elements between the target and a specified stop-point selector.','Like `nextUntil()`, it does not include the target or the stopper element.'], example: {
            description: '// Selects Element 2 (stops right before Element 1)', codeExample: {code: `$(".target").prevUntil(".mark-prev").css("background", "gray");`},
            outputExample: {outputImage: sibling8},
            explanation: ['This travels backward from `.target` (Element 3) searching for `.mark-prev` (Element 1).','It collects everything in between, leaving only Element 2 styled with a gray background.']
        }
    }
]

export const Filtering: Components[] = [
    {
        title: "What is Traversing Filtering?", definitions: [
            '',
            ''
        ],
    }
]