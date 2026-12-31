import styled from "styled-components";
import { type Components } from "../../../../components/Documentation"
import { code, codeExample, codeSyntax, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable";

const generalSyntaxes = [
    '**`{ }`** - Contains the CSS declarations.',
    '**`property`** - Specifies the style characteristic.',
    '**`value`** - Specifies the desired style.'
]

const Universal = `* {\n    color: blue;\n}`
const Element   = `p {\n\tcolor: green;\n}`
const Classes   = `.highlight {\n\tcolor: red;\n\tfont-weight: bold;\n}`
const ID        = `#main-title {\n\tcolor: blue;\n\ttext-align: center;\n}\n#special {\n\tcolor: red;\n\tfont-weight: bold;\n}`
const Grouping  = `h1, h2, p {\n\tcolor: purple;\n}`
const Compound  = `p.highlight {\n    color: red;\n}`
const Example   = `p {\n\tcolor: green;\n}\n\n.heading {\n\tcolor: blue;\n}\n\n#title {\n\tcolor: red;\n}`
const FullExample = `/* Universal Selector */\n* {\n    font-family: Arial, sans-serif;\n}\n
/* Element Selector */\np {\n    font-size: 18px;\n}\n
/* Class Selector */\n.highlight {\n    color: blue;\n    font-weight: bold;\n}\n
/* ID Selector */\n#title {\n    color: red;\n    text-align: center;\n}`

const S1 = styled.div`${Universal}`
const S2 = styled.div`${Element}`
const S3 = styled.div`${Classes}`
const S4 = styled.div`${ID}`
const S5 = styled.div`${Grouping}`
const S6 = styled.div`${Compound}`
const S7 = styled.div`${Example}`
const S8 = styled.div`${FullExample}`

// const CSS = styled.div<{ $style?: string }>`${(props) => props.$style || ''}`;

export const CSSSelectors: Components[] = [TDE('What are CSS Selectors?', [
    '**CSS Selectors** are patterns used to identify and target specific HTML elements in a web page so that CSS styles can be applied to them.',
    'CSS stands for **Cascading Style Sheets**. It controls the appearance and layout of HTML elements, including their colors, fonts, sizes, spacing, borders, and positioning.',
    'Selectors tell the browser *which HTML elements should receive particular styles*.',
    'According to MDN, CSS basic selectors include the universal, type, class, ID, and attribute selectors.'], {
        ...codeExample(`p {\n\tcolor: blue;\n}`, [
            '`p` is the CSS selector.',
            '`color` is the CSS property.',
            '`blue` is the property value.',
            'The browser applies the specified style to all matching paragraph elements.'
        ]), ...outputExample(``, 'All paragraph texts (`<p>`) on the page appear blue.')
    }
), {
    ...TDE('Basic CSS Syntax and Components', '', {
        ...syntax(`selector {\n\tproperty: value;\n}`, [
            '**Selector** - Identifies the HTML element to style.',
            '**`{`** - Marks the beginning of the CSS declaration block.',
            '**Property** - Specifies which style characteristic to change.',
            '**`:`** - Separates the property from its value.',
            '**Value** - Specifies the desired style.',
            '**`;`** - Terminates a CSS declaration.',
            '**`}`** - Marks the end of the declaration block.'
        ])
    }), lists: [{example: {
        codeExamples: [
            code(`<h1>Hello World!</h1>`, '', 'HTML'),
            code(`h1 {\n\tcolor: red;\n\tfont-size: 30px;\n}`, '', 'CSS')
        ], ...outputExample(<h1 style={{color: 'red', fontSize: '30px'}}>Hello World!</h1>, [
            '`h1` selects all heading-one elements.',
            '`color: red;` changes their text color to red.',
            '`font-size: 30px;` sets their text size to 30 pixels.',
            'Each declaration ends with a semicolon.'
        ])
    }}]
}, TDList('Types of CSS Basic Selectors', <>There are five fundamental CSS selector types:<ol>
        <li>Universal Selector (`*`)</li>
        <li>Element or Type Selector (`elementname`)</li>
        <li>Class Selector (`.classname`)</li>
        <li>ID Selector (`#idname`)</li>
    </ol></>, [
    TDSCOE('A. Universal Selector (`*`)', 'The Universal Selector selects all HTML elements on a webpage, regardless of their element names, classes, or IDs.', 
        codeSyntax(`* {\n\tproperty: value;\n}`, ['**`*`** - Asterisk symbol representing all elements.', ...generalSyntaxes]), [
        code(`<h1>Welcome</h1>\n<p>This is a paragraph.</p>\n<button>Click Me</button>`, '', 'HTML'),
        code(Universal, '', 'CSS')
    ], output(<S1><h1>Welcome</h1><p>This is a paragraph.</p><button>Click Me</button></S1>), [
        'The `*` selector targets every element in the HTML document. Therefore, the heading, paragraph, and button text all become blue.',
        '**Common use:** Applying general styles or CSS resets to all elements.'
    ]), {...TDSCOE('B. Element or Type Selector', [
        'An Element Selector, also called a Type Selector or Tag Selector, selects HTML elements based on their tag names.',
        'It applies the same CSS styles to all elements with the specified HTML tag.'
    ], codeSyntax(`elementname {\n\tproperty: value;\n}`, ['**`elementname`** - The HTML tag name to target.', ...generalSyntaxes]), [
        code(`<h1>My Website</h1>\n\n<p>First paragraph.</p>\n<p>Second paragraph.</p>\n<p>Third paragraph.</p>`, '', 'HTML'),
        code(Element, '', 'CSS')
    ], output(<S2><h1>My Website</h1><p className="text-[green]">First paragraph.</p><p className="text-[green]">Second paragraph.</p><p className="text-[green]">Third paragraph.</p></S2>), [
        '`p` selects all paragraph elements.',
        '`color: green;` changes the text color to green.',
        'The heading remains unaffected because it is an `<h1>` element, not a `<p>` element.'
    ]), ...table(
        ['Selector', 'Target HTML element'],
        [['`h1`', 'All first-level headings'], ['`h2`', 'All second-level headings'], ['`p`', 'All paragraphs'], ['`div`', 'All division elements'],
        ['`span`', 'All span elements'], ['`a`', 'All hyperlinks'], ['`img`', 'All images'], ['`button`', 'All buttons']], '', 'Common examples of Element Selectors:'
    )}, TDE('C. Class Selector (`.`)', [
        'A Class Selector selects HTML elements based on the value of their `class` attribute.',
        'It is commonly used when multiple HTML elements need to share the same styling.',
        'A class selector begins with a period (`.`) followed by the class name.'
    ], [{
        ...syntax(`.classname {\n\tproperty: value;\n}`, ['**`.`** - Period symbol indicating a class selector.', ...generalSyntaxes]), 
        codeExamples: [
            code(`<h1 class="highlight">Welcome</h1>\n\n<p class="highlight">This paragraph is highlighted.</p>\n<p>This paragraph is normal.</p>`, '', 'HTML'),
            code(Classes, '', 'CSS')
        ], ...outputExample(<S3><h1 className="highlight">Welcome</h1><p className="highlight">This paragraph is highlighted.</p><p>This paragraph is normal.</p></S3>, [
        '`.highlight` selects all elements with `class="highlight"`.',
        '`color: red;` changes their text color to red.',
        '`font-weight: bold;` makes their text bold.',
        'The third paragraph is unaffected because it does not have the `highlight` class.'
    ]), explanation: <>Important notes:<ul><li>Multiple elements can share the same class.</li><li>An HTML element can have multiple classes.</li><li>Class names are case-sensitive in CSS.</li></ul></>
    }, {
        description: 'Example of multiple classes', codeExamples: [
            code(`<p class="highlight important">\n    Important announcement!\n</p>`, '', 'HTML'),
            code(`.highlight {\n\tcolor: red;\n}\n.important {\n\tfont-weight: bold;\n}`, '', 'CSS')
        ]
    }]), TDSCOE('D. ID Selector (**`#`**)', [
        'An ID Selector selects an HTML element based on the value of its `id` attribute.',
        'It begins with a hash symbol (`#`) followed by the ID name.',
        'An ID is intended to uniquely identify one element within an HTML document.'
    ], codeSyntax(`#idname {\n    property: value;\n}`, ['**`#`** - Hash symbol indicating an ID selector.', ...generalSyntaxes]), [
        code(`<h1 id="main-title">My Website</h1>\n\n<p>Welcome to my website.</p>\n<p id="special">This is a special paragraph.</p>`, '', 'HTML'),
        code(ID, '', 'CSS')
    ], output(<S4><h1 id="main-title">My Website</h1><p>Welcome to my website.</p><p id="special">This is a special paragraph.</p></S4>, [
        '`#main-title` selects the heading with `id="main-title"`.',
        '`color: blue;` makes the heading blue.',
        '`text-align: center;` centers the heading.',
        '`#special` selects the paragraph with `id="special"`.',
        '`color: red;` makes the paragraph red.',
        '`font-weight: bold;` makes its text bold.'
    ]), <>Important notes:<ul>
        <li>An ID should be unique within an HTML document.</li>
        <li>An element can have only one `id` attribute value.</li>
        <li>ID selectors have higher specificity than class and type selectors.</li>
    </ul></>)
]), TDList('CSS Selector Combinations', 'Basic selectors can also be combined to make more specific selections.', [
    TDSCOE('A. Grouping Selector (**`,`**)', 'A Grouping Selector allows multiple selectors to share the same CSS declarations.', 
    codeSyntax(`selector1, selector2, selector3 {\n    property: value;\n}`), [
        code(`<h1>Welcome</h1>\n<h2>About Us</h2>\n<p>Learn more about us.</p>`, '', 'HTML'),
        code(Grouping, '', 'CSS')
    ], output(<S5><h1>Welcome</h1><h2>About Us</h2><p>Learn more about us.</p></S5>), 
        'All three selectors share the same declaration. Therefore, the heading, subheading, and paragraph all become purple.'
    ), TDSCOE('B. Compound Selector', 'A Compound Selector combines multiple simple selectors without spaces to target an element that matches all the specified conditions.', 
    codeSyntax(`element.classname {\n    property: value;\n}`), [
        code(`<p class="highlight">Highlighted paragraph.</p>\n\n<h1 class="highlight">Highlighted heading.</h1>`, '', 'HTML'),
        code(Compound, '', 'CSS')
    ], output(<S6><p className="highlight">Highlighted paragraph.</p><h1 className="highlight">Highlighted heading.</h1></S6>), [
        '`p.highlight` selects only paragraph elements that have the `highlight` class.',
        'The heading is not selected because it is not a paragraph.'
    ])
]), {
    ...TD('CSS Basic Selectors Quick Reference Table', 'This table summarizes the most important selectors and their purposes.'), ...table(
    ['Selector', 'Name', 'Purpose'],
    [['`*`', 'Universal', 'Selects all elements.'],
    ['`p`', 'Element / Type', 'Selects all paragraph elements.'],
    ['`.name`', 'Class', 'Selects elements with a specified class.'],
    ['`#name`', 'ID', 'Selects an element with a specified ID.'],
    ['`h1, p`', 'Grouping', 'Selects both headings and paragraphs.'],
    ['`p.highlight`', 'Compound', 'Selects paragraphs with the specified class.']])
}, {
    title: 'Differences Between the Five Basic CSS Selectors', ...table(
    ['Selector', 'Symbol', 'HTML attribute or target', 'Main purpose'],
    [['Universal', '`*`', 'All elements', 'Apply styles globally.'],
    ['Element', 'No special symbol', 'HTML tag name', 'Style elements of a particular type.'],
    ['Class', '`.`', '`class`', 'Style one or multiple elements sharing a class.'],
    ['ID', '`#`', '`id`', 'Style an element with a specific ID.']]), lists: [{
        ...TD('Class Selector vs. ID Selector', 'These two selectors are frequently confused.'), ...table(
        ['Class Selector', 'ID Selector'],
        [['Uses a period (`.`).', 'Uses a hash (`#`).'],
        ['Uses the `class` attribute.', 'Uses the `id` attribute.'],
        ['Can be applied to multiple elements.', 'Should uniquely identify one element per document.'],
        ['An element can have multiple classes.', 'An element has one ID value.'],
        ['Has lower specificity than an ID selector.', 'Has higher specificity than a class selector.']])
    }, {
        example: {
            codeExamples: [
                code(`<p class="message">First message</p>\n<p class="message">Second message</p>\n<p id="notice">Important notice</p>`, '', 'HTML'),
                code(`.message {\n    color: blue;\n}\n\n#notice {\n    color: red;\n}`, '', 'CSS'),
            ], ...outputExample(<><p className="message" style={{color: 'blue'}}>First message</p><p className="message" style={{color: 'blue'}}>Second message</p><p id="notice" style={{color: 'red'}}>Important notice</p></>)
        }
}]}, {
    ...TD('CSS Selector Specificity', 'Specificity is the system browsers use to determine which CSS declaration takes priority when multiple CSS rules target the same element and property.'), ...table(
    ['Selector Type', 'Specificity Level', 'Examples'],
    [['Inline styles', 'Highest', '`style="color: red;"`'],
    ['ID selectors', 'High', '`#heading`'],
    ['Class, attribute, pseudo-class selectors', 'Medium', '`.title`, `[type="text"]`, `:hover`'],
    ['Element and pseudo-element selectors', 'Low', '`p`, `h1`, `::before`'],
    ['Universal selector', 'Zero specificity', '`*`']]), lists: [{example: {
        codeExamples: [
            code(`<p id="title" class="heading">\n    Hello World!\n</p>`, '', 'HTML'),
            code(`p {\n\tcolor: green;\n}\n\n.heading {\n\tcolor: blue;\n}\n\n#title {\n\tcolor: red;\n}`, '', 'CSS')
        ], ...outputExample(<S7><p id="title" className="heading">Hello World!</p></S7>, [
            'All three CSS selectors target the same paragraph and specify different text colors.',
            'The ID selector has higher specificity than the class and element selectors, so red is applied.',
            'Note: Specificity is not the only factor in the CSS cascade. Origin, importance, cascade layers, scope, and source order can also affect which declaration wins.'
        ])
    }}]
}, {
    ...TDE('Complete HTML and CSS Example', 'The following example combines the five basic selectors in one webpage.', {
        codeExamples: [
            code(`<h1 id="title">CSS Basic Selectors</h1>\n
<p class="highlight">This is a highlighted paragraph.</p>\n
<p>This is a normal paragraph.</p>`, '', 'HTML'),
            code(FullExample, '', 'CSS')
        ], ...outputExample(<S8><h1 id="title">CSS Basic Selectors</h1><p className="highlight">This is a highlighted paragraph.</p><p>This is a normal paragraph.</p></S8>, [
            '**`*`** - All elements use Arial font.',
            '**`p`** - All paragraphs have an 18px font size.',
            '**`.highlight`** - The highlighted paragraph becomes blue and bold.',
            '**`#title`** - The main heading becomes red and centered.'
        ]), explanation: 'The example demonstrates how different CSS selectors can target different HTML elements within one webpage.'
    })
}, keyTakeways([
    'CSS selectors identify which HTML elements receive styling.',
    'The Universal Selector (`*`) targets all elements.',
    'The Element Selector targets HTML tags such as `p`, `h1`, and `div`.',
    'The Class Selector (`.`) targets elements sharing a class name.',
    'The ID Selector (`#`) targets an element with a particular ID.',
    'The Attribute Selector (`[]`) targets elements based on their attributes.',
    'Grouping selectors allow multiple elements to share CSS declarations.',
    'Compound selectors combine conditions to target specific elements.',
    'Combinators select elements based on their relationships with other elements.',
    'Specificity helps determine which CSS rule takes priority.'
]), links([
    'MDN – Basic CSS Selectors - [Read MDN Basic CSS Selectors](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors?utm_source=chatgpt.com)',
    'MDN – CSS Selectors Reference - [Read CSS Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference?utm_source=chatgpt.com)',
    'MDN – Selectors and Combinators - [Read Selectors and Combinators](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors/Selectors_and_combinators?utm_source=chatgpt.com)',
    'MDN – CSS Selector Structure - [Read CSS Selector Structure](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors/Selector_structure?utm_source=chatgpt.com)'
])]
/*
Beginner-friendly explanations of universal, type, class, and ID selectors, with examples.
A broader reference covering basic selectors, attribute selectors, grouping, and other selector types.
Detailed explanations of selector relationships, combinators, and pseudo-classes.
Explains simple, compound, complex, and relative selectors.

**Suggested next study topic:** CSS Advanced Selectors Cheat Sheet, covering pseudo-class selectors (`:hover`, `:focus`, `:first-child`), pseudo-element selectors (`::before`, `::after`), and advanced attribute selectors. These build on the basic selectors discussed above.
*/