import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable"

function TDS2COhtmlE(t: string, d: string[], s: string, html: string, css: string, o: React.ReactNode, e: React.ReactNode[]) {
    return {
        title: t, definitions: d, example: {
            syntax: {codeSyntax: s}, 
            codeExamples: [
                {description: 'HTML', code: html},
                {description: 'CSS', code: css},
            ], outputExample: {outputHTML: o}, 
            explanations: e
        }
    }
}

export const HTMLDOMDimensions: Components[] = [
    {
        title: 'What is DOM Element Dimensions?', definitions: [
            '**DOM Element Dimensions** refer to the measurements of an HTML element\'s width and height within a web page. These measurements are used in JavaScript to determine how much space an element occupies, how much of its content is visible, and whether its content exceeds its boundaries.',
            'DOM stands for **Document Object Model**. It represents an HTML document as a tree of objects that JavaScript can access and manipulate.',
            <ul>JavaScript provides several DOM properties and methods for measuring element dimensions, including:
                <li>`offsetWidth`</li>
                <li>`offsetHeight`</li>
                <li>`clientWidth`</li>
                <li>`clientHeight`</li>
                <li>`scrollWidth`</li>
                <li>`scrollHeight`</li>
                <li>`getBoundingClientRect()`</li>
            </ul>,
            'These properties are useful for responsive web design, layout calculations, scrolling, animations, and detecting overflowing content.'
        ]
    }, {
        title: 'Understanding the CSS Box Model', definitions: [
            'Before learning DOM element dimensions, it is important to understand the CSS Box Model.',
            'Every HTML element is represented as a rectangular box consisting of four main components.'
        ], examples: [{
            outputExample: {outputImage: 'https://images.openai.com/static-rsc-4/Qr1a8SB7F62HHYFBwOr05KN5q4kTzMRw8h4q4FrpsaTrzLzR7V5Edsxj9wN7x5KpOtov52DwKG5ZYllmP6jef4wBT8JgRGA3NZtPQAwM6p9Oec7vgTGytrxJDz7p5074FSDQSI-7Nfje5I2gvpBiDk03iShkbS39aj2GT_jPQ0E?purpose=inline'},
            explanations: [
                '**Content** - The actual text, image, or other content inside the element.',
                '**Padding** - Space between the content and the border.',
                '**Border** - The boundary surrounding the padding and content.',
                '**Margin** - Space outside the border that separates the element from other elements.'
            ]
        }, {
            description: 'CSS', codeExample: {code: `.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 5px solid black;
    margin: 10px;
}`, explanations: [
                'Width: 200px',
                'Height: 100px',
                'Padding: 20px on each side',
                'Border: 5px on each side',
                'Margin: 10px on each side'
            ]}, explanations: [
                <ul>With the default `box-sizing: content-box`, the total outer dimensions are:
                    <li>Width = 200 + 40 + 10 = <b>250px</b></li>
                    <li>Height = 100 + 40 + 10 = <b>150px</b></li>
                </ul>,
                'The margin is excluded from `offsetWidth` and `offsetHeight`.'
            ]
        }]
    }, {
        title: 'DOM Element Dimension Properties and Methods', lists: [TDS2COhtmlE(
            'A. `offsetWidth`', ['Returns the total layout width of an HTML element, including its content, padding, borders, and any rendered vertical scrollbar. It does not include margins.'], `element.offsetWidth;`,
            `<div id="box">Hello World</div>

<script>
    let box = document.getElementById("box");

    console.log(box.offsetWidth);
</script>`, `#box {
    width: 200px;
    padding: 20px;
    border: 5px solid black;
}`,
            `250`, [<>The `offsetWidth` property calculates:<ul><li>200 + 20 + 20 + 5 + 5 = <b>250px</b></li></ul></>, 'It includes the content width, left and right padding, and left and right borders.']
        ), TDS2COhtmlE(
            'B. `offsetHeight`', ['Returns the total layout height of an HTML element, including content, padding, borders, and any rendered horizontal scrollbar. It excludes margins.'], `element.offsetHeight;`,
            `<div id="box">Hello World</div>

<script>
    let box = document.getElementById("box");

    console.log(box.offsetHeight);
</script>`, `#box {
    height: 100px;
    padding: 20px;
    border: 5px solid black;
}`,
            `150`, [<>The `offsetHeight` property calculates:<ul><li>100 + 20 + 20 + 5 + 5 = <b>150px</b></li></ul></>, `It includes the content height, top and bottom padding, and top and bottom borders.`]
        ), TDS2COhtmlE(
            'C. `clientWidth`', ['Returns the inner width of an HTML element, including left and right padding but excluding borders, margins, and vertical scrollbars.'], `element.clientWidth;`,
            `<div id="box">Hello World</div>

<script>
    let box = document.getElementById("box");

    console.log(box.clientWidth);
</script>`, `#box {
    width: 200px;
    padding: 20px;
    border: 5px solid black;
}`,
            `240`, [<>The `clientWidth` property calculates:<ul><li>200 + 20 + 20 = <b>240px</b></li></ul></>, `It excludes the borders and margins.`]
        ), TDS2COhtmlE(
            'D. `clientHeight`', ['Returns the inner height of an HTML element, including top and bottom padding but excluding borders, margins, and horizontal scrollbars.'], `element.clientHeight;`,
            `<div id="box">Hello World</div>

<script>
    let box = document.getElementById("box");

    console.log(box.clientHeight);
</script>`, `#box {
    height: 100px;
    padding: 20px;
    border: 5px solid black;
}`,
            `140`, [<>The `clientHeight` property calculates:<ul><li>100 + 20 + 20 = <b>140px</b></li></ul></>, `It excludes the borders and margins.`]
        ), TDS2COhtmlE(
            'E. `scrollWidth`', ['Returns the total width of an element\'s content, including content that is not currently visible because of horizontal overflow. It includes padding but excludes borders and margins.'], `element.scrollWidth;`,
            `<div id="box">
    This is a very long text that exceeds the container width.
</div>

<script>
    let box = document.getElementById("box");

    console.log(box.scrollWidth);
</script>`, `#box {
    width: 200px;
    height: 50px;
    padding: 10px;
    white-space: nowrap;
    overflow: auto;
}`,
            `[Greater than 220]`, [
                'The exact value depends on the rendered text width and browser font metrics.',
                'The `scrollWidth` property measures the full width needed to display the content without horizontal scrolling.',
                'If the content fits inside the element, `scrollWidth` is normally equal to `clientWidth`.',
                'If the content exceeds the visible area, `scrollWidth` becomes greater than `clientWidth`.'
            ]
        ), TDS2COhtmlE(
            'F. `scrollHeight`', ['Returns the total height of an element\'s content, including content that is not currently visible because of vertical overflow. It includes padding but excludes borders and margins.'], `element.scrollHeight;`,
            `<div id="box">
    <p>First paragraph</p>
    <p>Second paragraph</p>
    <p>Third paragraph</p>
    <p>Fourth paragraph</p>
</div>

<script>
    let box = document.getElementById("box");

    console.log(box.scrollHeight);
</script>`, `#box {
    width: 200px;
    height: 50px;
    padding: 10px;
    overflow-y: auto;
}`,
            `[Greater than 70]`, [
                'The exact value depends on the rendered paragraph heights and spacing.',
                'The `scrollHeight` property measures the entire height required to display the content, even when some content is hidden outside the visible area.',
                'It is useful when creating scrollable containers and detecting vertical overflow.'
            ]
        ), TDS2COhtmlE(
            'G. `getBoundingClientRect()`', ['A DOM method that returns an object\'s rectangular size and position relative to the browser\'s viewport.', 
                'Unlike the previous properties, which return individual measurements, `getBoundingClientRect()` returns a `DOMRect` object containing several properties.'], `element.getBoundingClientRect();`,
            `<div id="box">Hello World</div>

<script>
    let box = document.getElementById("box");

    let rect = box.getBoundingClientRect();

    console.log("Width:", rect.width);
    console.log("Height:", rect.height);
    console.log("Top:", rect.top);
    console.log("Left:", rect.left);
    console.log("Right:", rect.right);
    console.log("Bottom:", rect.bottom);
</script>`, `#box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 5px solid black;
    margin: 30px;
}`,
            `Width: 250
Height: 150
Top: 30
Left: 30
Right: 280
Bottom: 180`, [
                'Assuming no transforms and the element\'s top-left position is at 30px, 30px',
                <>The `getBoundingClientRect()` method returns a `DOMRect` object with the following properties:<ul>
                    <li><b>`width` </b> - Total rendered width of the element, including padding and borders.</li>
                    <li><b>`height`</b> - Total rendered height of the element, including padding and borders.</li>
                    <li><b>`top`</b> - Distance from the viewport's top edge to the element's top edge.</li>
                    <li><b>`left`</b> - Distance from the viewport's left edge to the element's left edge.</li>
                    <li><b>`right` </b> - Position of the element's right edge relative to the viewport.</li>
                    <li><b>`bottom`</b> - Position of the element's bottom edge relative to the viewport.</li>
                    <li><b>`x`</b> - Horizontal position of the rectangle.</li>
                    <li><b>`y`</b> - Vertical position of the rectangle.</li>
                </ul></>,
                '**Important:** The `top`, `left`, `right`, and `bottom` values are relative to the viewport. They can change when the page scrolls. The width and height include padding and borders, but exclude margins.'
            ]
        )]
    }, {
        title: 'Comparison of DOM Element Dimension Properties', definition: 'The following table summarizes the differences between the seven main DOM dimension properties and methods.', table: {
            th: ['Property / Method', 'Width', 'Height', 'Includes padding', 'Includes border', 'Includes margin'], td: [
                ['`offsetWidth`', 'Yes', 'No', 'Yes', 'Yes', 'No'],
                ['`offsetHeight`', 'No', 'Yes', 'Yes', 'Yes', 'No'],
                ['`clientWidth`', 'Yes', 'No', 'Yes', 'No', 'No'],
                ['`clientHeight`', 'No', 'Yes', 'Yes', 'No', 'No'],
                ['`scrollWidth`', 'Yes', 'No', 'Yes', 'No', 'No'],
                ['`scrollHeight`', 'No', 'Yes', 'Yes', 'No', 'No'],
                ['`getBoundingClientRect()`', 'Yes', 'Yes', 'Yes', 'Yes', 'No']
            ], explanation: 'Note: Scrollbar inclusion and exact measurements depend on the property\'s definition and browser rendering. The table describes the general behavior for ordinary HTML elements.'
        }
    }, {
        title: 'Complete Example: Comparing DOM Element Dimensions', definition: 'This example demonstrates how the different DOM dimension properties work together.', example: {
            codeExamples: [
                {description: 'HTML', code: `<div id="box">\n    This is an example of DOM element dimensions.\n</div>`},
                {description: 'CSS', code: `#box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 5px solid black;
    margin: 10px;
    overflow: auto;
}`},
                {description: 'JS', code: `let box = document.getElementById("box");

console.log("Offset Width:", box.offsetWidth);
console.log("Offset Height:", box.offsetHeight);\n
console.log("Client Width:", box.clientWidth);
console.log("Client Height:", box.clientHeight);\n
console.log("Scroll Width:", box.scrollWidth);
console.log("Scroll Height:", box.scrollHeight);\n
let rect = box.getBoundingClientRect();
console.log("Bounding Width:", rect.width);
console.log("Bounding Height:", rect.height);`}
            ],
            outputExample: {description: 'Expected output (assuming no scrollbars are needed)', outputCode: `Offset Width: 250
Offset Height: 150

Client Width: 240
Client Height: 140

Scroll Width: 240
Scroll Height: 140

Bounding Width: 250
Bounding Height: 150`, explanations: [
                '`offsetWidth` returns 250 because it includes the content, padding, and borders.',
                '`offsetHeight` returns 150 because it includes the content, padding, and borders.',
                '`clientWidth` returns 240 because it excludes borders.',
                '`clientHeight` returns 140 because it excludes borders.',
                '`scrollWidth` returns 240 because the content fits within the available width.',
                '`scrollHeight` returns 140 because the content fits within the available height.',
                '`getBoundingClientRect()` returns the rendered width and height, which are 250 and 150 pixels.'
            ]}, explanation: 'The exact output can vary if the browser renders scrollbars or if the content changes.'
        }
    }, {
        title: 'Setting DOM Element Dimensions Using JavaScript', definitions: [
            'The previous properties retrieve dimensions. JavaScript can also change an element\'s dimensions through its `style` property.',
            '**Definition:** The `style.width` and `style.height` properties modify an HTML element\'s CSS width and height.'
        ], example: {
            syntax: {codeSyntax: `element.style.width = "value";\nelement.style.height = "value";`, explanations: [
                '**`element`** - The HTML element to modify.',
                '**`style`** - Accesses the element\'s inline CSS styles.',
                '**`width`** - Changes the element\'s width.',
                '**`height`** - Changes the element\'s height.',
                '**`"value"`** - The new dimension, usually with a CSS unit such as `px`.'
            ]}, codeExamples: [
                {description: 'HTML', code: `<div id="box">Hello World</div>

<script>
    let box = document.getElementById("box");

    box.style.width = "300px";
    box.style.height = "150px";

    console.log(box.style.width);
    console.log(box.style.height);
</script>`, explanations: [
                    '`getElementById("box")` selects the HTML element.',
                    '`style.width = "300px"` changes its width to 300 pixels.',
                    '`style.height = "150px"` changes its height to 150 pixels.',
                    '`console.log()` displays the assigned CSS values.'
                ]}, {description: 'CSS', code: `#box {\n    background-color: lightblue;\n}`}
            ], outputExample: {outputCode: `300px\n150px`}, explanations: [
                '`offsetWidth`, `clientWidth`, and `scrollWidth` retrieve measurements.',
                '`getBoundingClientRect()` retrieves dimensions and position.',
                '`style.width` and `style.height` modify CSS dimensions.'
            ]
        }
    }, {
        title: 'Quick DOM Dimensions Cheat Sheet', table: {
            th: ['Property / Method', 'Main purpose', 'Syntax'], td: [
                ['`offsetWidth`', 'Get total element width', '`element.offsetWidth`'],
                ['`offsetHeight`', 'Get total element height', '`element.offsetHeight`'],
                ['`clientWidth`', 'Get inner element width', '`element.clientWidth`'],
                ['`clientHeight`', 'Get inner element height', '`element.clientHeight`'],
                ['`scrollWidth`', 'Get total content width', '`element.scrollWidth`'],
                ['`scrollHeight`', 'Get total content height', '`element.scrollHeight`'],
                ['`getBoundingClientRect()`', 'Get dimensions and position', '`element.getBoundingClientRect()`'],
                ['`style.width`', 'Set element width', '`element.style.width = "300px"`'],
                ['`style.height`', 'Set element height', '`element.style.height = "150px"`']
            ]
        }
    }, keyTakeways([
        'DOM element dimensions measure the width and height of HTML elements.',
        'The CSS Box Model consists of content, padding, border, and margin.',
        '`offsetWidth` and `offsetHeight` measure the element\'s layout dimensions, including padding and borders.',
        '`clientWidth` and `clientHeight` measure the inner dimensions, including padding but excluding borders.',
        '`scrollWidth` and `scrollHeight` measure the full content dimensions, including overflowing content.',
        '`getBoundingClientRect()` returns the element\'s dimensions and position relative to the viewport.',
        '`style.width` and `style.height` allow JavaScript to change element dimensions.',
        'Most of these dimension properties return measurements in CSS pixels.',
        'Most dimension properties are read-only; CSS styles are used to change dimensions.'
    ]), links([
        'MDN – Determining the Dimensions of Elements - https://developer.mozilla.org/en-US/docs/Web/API/CSS_Object_Model/Determining_the_dimensions_of_elements?utm_source=chatgpt.com – Comparison of element measurement properties.',
        'MDN – offsetWidth - https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/offsetWidth?utm_source=chatgpt.com – Total layout width.',
        'MDN – clientWidth - https://developer.mozilla.org/en-US/docs/Web/API/Element/clientWidth?utm_source=chatgpt.com – Inner element width.',
        'MDN – scrollWidth - https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollWidth?utm_source=chatgpt.com – Total content width.',
        'MDN – getBoundingClientRect() - https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect...?utm_source=chatgpt.com – Element dimensions and position.',
        'W3C – CSSOM View Module - https://www.w3.org/TR/cssom-view/?utm_source=chatgpt.com – Technical specification for DOM measurement properties.'
    ])
]
// **Recommended next topic:** DOM Element Positioning (`offsetTop`, `offsetLeft`, `offsetParent`, `scrollTop`, and `scrollLeft`). These properties complement DOM Element Dimensions by explaining where elements are positioned and how they move within scrollable containers.