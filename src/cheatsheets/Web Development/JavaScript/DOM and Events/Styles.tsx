import { type Components } from "../../../../components/Documentation"

function TDSCOhtmlE(t: string, d: string, s: string, h: string, sc: string, o: React.ReactNode, e: React.ReactNode) {
    return {
        title: t, definition: d, example: {
            syntax: {codeSyntax: s}, 
            codeExample: {code: `${h}\n\n<script>\n    ${sc}\n</script>`},
            outputExample: {outputHTML: o}, 
            explanation: e
        }
    }
}

export const HTMLDOMCreatingElements: Components[] = [
    {
        title: 'What are DOM Element Styles?', definitions: [
            '**DOM Element Styles** refer to the CSS styling properties of HTML elements that can be accessed, retrieved, modified, added, or removed using JavaScript through the Document Object Model (DOM).',
            'The DOM allows JavaScript to interact with HTML elements and dynamically change their appearance without manually editing the HTML or CSS files.',
            'DOM element styles are commonly manipulated using the JavaScript `style` property.'
        ], example: {
            codeExample: {code: `<p id="message">Hello, World!</p>\n\n<script>\n    document.getElementById("message").style.color = "blue";\n</script>`, explanations: [
                '`document.getElementById("message")` selects the paragraph element.',
                '`.style` accesses the element\'s inline CSS styles.',
                '`.color` identifies the CSS text-color property.',
                '`= "blue"` assigns blue as the new text color.'
            ]}, outputExample: {outputHTML: <p style={{color: 'blue'}}>Hello, World!</p>}, 
            explanation: 'The browser immediately updates the appearance of the paragraph.'
        }
    }, {
        title: 'What is DOM Style Property?', definitions: [
            'The DOM `style` property is a JavaScript property of an HTML element that provides access to its inline CSS styles.',
            'It returns a live style object that allows developers to read, modify, and remove individual CSS declarations.',
            'Modern browser documentation describes this object as `CSSStyleProperties`, which inherits from `CSSStyleDeclaration`. Older documentation commonly uses `CSSStyleDeclaration` to describe the object.'
        ]
    }, {
        title: 'Basic DOM Element Style Syntax', example: {
            syntax: {codeSyntax: `document.getElementById("elementId").style.property = "value";`, explanations: [
                '**`document`** - Represents the current HTML document.',
                '**`getElementById()`** - Selects an HTML element using its ID.',
                '**`"elementId"`** - The ID of the target HTML element.',
                '**`.style`** - Accesses the element\'s inline CSS styles.',
                '**`.property`** - Specifies the CSS property to modify.',
                '**`=`** - Assignment operator used to assign a value.',
                '**`"value"`** - The new CSS property value.'
            ]}, codeExamples: [
                {description: 'HTML', code: `<h1 id="title">Welcome</h1>`},
                {description: 'JS', code: `document.getElementById("title").style.fontSize = "30px";`}
            ], outputExample: {outputHTML: <h1 style={{fontSize: "30px"}}>Welcome</h1>}, 
            explanation: 'The JavaScript code selects the heading with the ID `title` and changes its font size to 30 pixels.'
        }
    }, {
        title: 'Common DOM Element Style Properties', definition: 'The following are commonly used CSS properties that can be manipulated through JavaScript.', 
        lists: [TDSCOhtmlE(
            'A. `color` – Change Text Color', 'Changes the color of an element\'s text.', `element.style.color = "color";`,
            `<p id="text">Learning JavaScript</p>`, `document.getElementById("text").style.color = "red";`,
            <p style={{color: 'red'}}>Learning JavaScript</p>, 'The `color` property changes the paragraph\'s text color to red.'
        ), TDSCOhtmlE(
            'B. `backgroundColor` – Change Background Color', 'Changes the background color of an HTML element.', `element.style.backgroundColor = "color";`,
            `<div id="box">Hello!</div>`, `document.getElementById("box").style.backgroundColor = "yellow";`,
            <div style={{backgroundColor: 'yellow'}}>Hello!</div>, 'The `backgroundColor` property changes the background of the selected `div` element to yellow.'
        ), TDSCOhtmlE(
            'C. `fontSize` – Change Text Size', 'Changes the size of the text inside an HTML element.', `element.style.fontSize = "size";`,
            `<p id="text">Hello World!</p>`, `document.getElementById("text").style.fontSize = "30px";`,
            <p style={{fontSize: '30px'}}>Hello World!</p>, 'The `fontSize` property changes the text size to 30 pixels.'
        ), TDSCOhtmlE(
            'D. `fontFamily` – Change Font Style', 'Changes the typeface or font family used by the text.', `element.style.fontFamily = "font-family";`,
            `<p id="text">Welcome to JavaScript!</p>`, `document.getElementById("text").style.fontFamily = "Arial";`,
            <p style={{fontFamily: "arial"}}>Welcome to JavaScript!</p>, 'Displayed using Arial when available. The `fontFamily` property changes the font family to Arial.'
        ), TDSCOhtmlE(
            'E. `fontWeight` – Change Text Thickness', 'Controls the thickness or boldness of text.', `element.style.fontWeight = "value";`,
            `<p id="text">Important Message</p>`, `document.getElementById("text").style.fontWeight = "bold";`,
            <p style={{fontWeight: 'bold'}}>Important Message</p>, 'The `fontWeight` property makes the text bold.'
        ), TDSCOhtmlE(
            'F. `textAlign` – Align Text', 'Controls the horizontal alignment of inline content within a block element.', `element.style.textAlign = "alignment";`,
            `<p id="text">Centered Text</p>`, `document.getElementById("text").style.textAlign = "center";`,
            <p>Centered Text</p>, 'The `textAlign` property centers the paragraph\'s text.'
        ), TDSCOhtmlE(
            'G. `border` – Add a Border', 'Adds or changes the border surrounding an HTML element.', `element.style.border = "width style color";`,
            `<div id="box">Sample Box</div>`, `document.getElementById("box").style.border =\n        "2px solid black";`,
            <div style={{}}>Sample Box</div>, <ul><li>`2px` specifies the border thickness.</li><li>`solid` specifies the border style.</li><li>`black` specifies the border color.</li></ul>
        ), TDSCOhtmlE(
            'H. `width` – Change Element Width', 'Sets the width of an HTML element.', `element.style.width = "value";`,
            `<div id="box">Box</div>`,`document.getElementById("box").style.width = "200px";`,
            <div style={{}}>Box</div>, 'The `width` property sets the element\'s width to 200 pixels.'
        ), TDSCOhtmlE(
            'I. `height` – Change Element Height', 'Sets the height of an HTML element.', `element.style.height = "value";`,
            `<div id="box">Box</div>`,`document.getElementById("box").style.height = "100px";`,
            <div style={{}}>Box</div>, 'The `height` property sets the element\'s height to 100 pixels.'
        ), TDSCOhtmlE(
            'J. `margin` – Change Outer Spacing', 'Controls the space outside an HTML element\'s border.', `element.style.margin = "value";`,
            `<div id="box">Sample Box</div>`,`document.getElementById("box").style.margin = "20px";`,
            <div style={{}}>Box</div>, 'The `margin` property adds 20 pixels of space around the element.'
        ), TDSCOhtmlE(
            'K. `padding` – Change Inner Spacing', 'Controls the space between an element\'s content and its border.', `element.style.padding = "value";`,
            `<div id="box">Sample Box</div>`,`document.getElementById("box").style.padding = "20px";`,
            <div style={{}}></div>, 'The `padding` property adds 20 pixels of internal spacing around the content.'
        ), TDSCOhtmlE(
            'L. `display` – Control Element Display', 'Specifies how an HTML element participates in the page layout and whether it is displayed.', `element.style.display = "value";`,
            `<p id="text">This text will disappear.</p>`,`document.getElementById("text").style.display = "none";`,
            <p>The paragraph is no longer visible on the webpage.</p>, 'The `display` property is set to `none`, which removes the element from the rendered layout without deleting it from the DOM.'
        ), TDSCOhtmlE(
            'M. `visibility` – Control Element Visibility', 'Determines whether an element is visible or hidden while preserving its layout space.', `element.style.visibility = "value";`,
            `<p id="text">Hello World!</p>`,`document.getElementById("text").style.visibility = "hidden";`,
            <p></p>, 'The text becomes invisible, but its original layout space remains reserved. The `visibility` property hides the element without removing its space from the page layout.'
        ), TDSCOhtmlE(
            'N. `opacity` – Change Transparency', 'Controls the transparency level of an HTML element.', `element.style.opacity = "value";`,
            `<div id="box">Transparent Box</div>`,`document.getElementById("box").style.opacity = "0.5";`,
            <div style={{opacity: '0.5'}}>Transparent Box</div>, <ul>
                <li>The box appears 50% opaque (partially transparent).</li>
                <li>`1` means fully opaque.</li>
                <li>`0.5` means 50% opaque.</li>
                <li>`0` means fully transparent.</li>
            </ul>
        ), TDSCOhtmlE(
            'O. `borderRadius` – Create Rounded Corners', 'Controls the roundness of an element\'s corners.', `element.style.borderRadius = "value";`,
            `<div id="box" style="border: 1px solid black;">Rounded Box</div>`,`document.getElementById("box").style.borderRadius = "15px";`,
            <div style={{borderRadius: '15px', border: '1px solid black'}}>Rounded Box</div>, 'The box has rounded corners with a radius of 15 pixels. The `borderRadius` property rounds the corners of the selected element.'
        ), TDSCOhtmlE(
            'P. `cursor` – Change Mouse Cursor', 'Changes the appearance of the mouse pointer when it moves over an element.', `element.style.cursor = "value";`,
            `<button id="btn">Click Me</button>`,`document.getElementById("btn").style.cursor = "pointer";`,
            <button style={{cursor: 'pointer'}}></button>, 'The mouse cursor changes to a hand pointer when hovering over the button. The `cursor` property changes the mouse pointer to indicate that the button is interactive.'
        )]
    }, {
        title: 'DOM Style Methods and Additional Syntaxes', definition: 'Aside from accessing individual CSS properties, JavaScript provides methods for manipulating element styles.', lists: [TDSCOhtmlE(
            'A. `setProperty()` – Set a CSS Property', 'Adds or changes a CSS declaration using the CSS property\'s name and value.', `element.style.setProperty("property-name", "value");`,
            `<p id="text">Hello World!</p>`, `const text = document.getElementById("text");

    text.style.setProperty("color", "blue");
    text.style.setProperty("font-size", "25px");`,
            <p style={{color: 'blue', fontSize: '25px'}}>Hello World!</p>, 'Unlike dot notation, `setProperty()` uses the original CSS property name with hyphens.'
        )/*- `setProperty()` modifies a CSS declaration.
- `"color"` identifies the CSS property.
- `"blue"` specifies its value.
- `"font-size"` identifies another CSS property.
- `"25px"` specifies the font size.*/, TDSCOhtmlE(
            'B. `getPropertyValue()` – Retrieve a CSS Property Value', 'Retrieves the value of a specified CSS property from an element\'s inline style.', `element.style.getPropertyValue("property-name");`,
            `<p id="text" style="color: red;">
    Hello World!
</p>`, `const text = document.getElementById("text");

    let color = text.style.getPropertyValue("color");

    console.log(color);`,
            <>red</>, 'The `getPropertyValue()` method retrieves the inline value assigned to the `color` property.'
        ), TDSCOhtmlE(
            'C. `removeProperty()` – Remove a CSS Property', 'Removes a specified CSS declaration from an element\'s inline style.', `element.style.removeProperty("property-name");`,
            `<p id="text" style="color: red; font-size: 25px;">
    Hello World!
</p>`, `const text = document.getElementById("text");

    text.style.removeProperty("color");`,
            <>font-size: 25px;</>, <>The paragraph no longer has an inline red text-color declaration.<ul>
                <li>`removeProperty()` removes the specified declaration.</li>
                <li>`"color"` identifies the CSS property to remove.</li>
                <li>The other inline style, `font-size`, remains unchanged.</li>
            </ul></>
        ), TDSCOhtmlE(
            'D. `cssText` – Retrieve or Replace All Inline Styles', 'Gets or sets the complete text representation of an element\'s inline CSS declarations.', 
            `element.style.cssText;\n\nTo assign styles:\nelement.style.cssText = "property: value;";`,
            `<p id="text" style="color: red;">
    Hello World!
</p>`, `const text = document.getElementById("text");

    text.style.cssText = "color: blue; font-size: 25px;";

    console.log(text.style.cssText);`,
            <>color: blue; font-size: 25px;</>, <ul>
                <li>The `cssText` property replaces the element's existing inline style declarations with the newly assigned declarations.</li>
                <li>**Important:** Unlike changing one property through dot notation, assigning a new `cssText` replaces all existing inline styles.</li>
            </ul>
        ), TDSCOhtmlE(
            'E. `getComputedStyle()` – Retrieve Computed CSS Styles', 'Retrieves the computed CSS styles of an element after the browser applies the CSS cascade, inheritance, and other applicable styling rules.', 
            `window.getComputedStyle(element);`, `<p id="text" style="color: red; font-size: 20px;">
    Hello World!
</p>`, `const text = document.getElementById("text");

    const styles = window.getComputedStyle(text);

    console.log(styles.color);
    console.log(styles.fontSize);`,
            <>rgb(255, 0, 0)<br/>20px</>, <ul>
            <li>`window` represents the browser window.</li>
            <li>`getComputedStyle()` retrieves the element's computed styles.</li>
            <li>`text` is the selected HTML element.</li>
            <li>`styles` stores the returned style object.</li>
            <li>`styles.color` retrieves the computed text color.</li>
            <li>`styles.fontSize` retrieves the computed font size.</li>
            <li>Unlike `element.style`, `getComputedStyle()` can retrieve styles originating from external stylesheets, internal stylesheets, inline styles, and inherited CSS rules.</li>
            <li>The returned computed style object is read-only.</li></ul>
        )]
    }, {
        title: 'CSS Property Naming in JavaScript', definitions: [
            'One important concept when manipulating DOM styles is the difference between CSS property names and JavaScript style property names.',
            'CSS commonly uses kebab-case, while JavaScript\'s dot notation uses camelCase.'
        ], table: {
            th: ['CSS property', 'JavaScript property'], td: [
                ['`background-color`', '`backgroundColor`'], ['`font-size`', '`fontSize`'],
                ['`font-family`', '`fontFamily`'],           ['`font-weight`', '`fontWeight`'],
                ['`text-align`', '`textAlign`'],             ['`border-radius`', '`borderRadius`'],
                ['`margin-top`', '`marginTop`'],             ['`padding-left`', '`paddingLeft`'],
                ['`border-width`', '`borderWidth`'],         ['`line-height`', '`lineHeight`']
            ]
        }, lists: [{example: {
            codeExamples: [
                {description: 'Using camelCase', code: `element.style.backgroundColor = "yellow";`},
                {description: 'Using `setProperty()`', code: `element.style.setProperty("background-color", "yellow");`}],
            explanations: [
                'Both examples produce the same styling result.',
                '**Important rule:** When using dot notation, remove the hyphen and capitalize the first letter of the following word.'
            ]
        }}]
    }, {
        title: 'Difference Between `display: none` and `visibility: hidden`', definition: 'Both properties hide an HTML element, but they affect the page layout differently.', example: {
            outputExamples: [
                {description: 'display: none',      outputCode: `First element
Next element
Hidden element takes no layout space.`},
                {description: 'visibility: hidden', outputCode: `First element
Hidden element's space
Next element
Hidden element retains its layout space.`}
            ]
        }, table: {
            th: ['Property', '`display: none`', '`visibility: hidden`'], td: [
                ['Hides element', 'Yes', 'Yes'],
                ['Reserves layout space', 'No', 'Yes'],
                ['Removes from DOM', 'No', 'No'],
                ['Can be made visible again', 'Yes', 'Yes']
            ]
        }
    }, {
        title: 'Complete DOM Element Styles Example', definitions: [
            'The following example combines multiple DOM style properties in one HTML document.',
            '**Scenario:** A webpage contains a heading, paragraph, and button. When the user clicks the button, JavaScript changes the appearance of the heading and paragraph.'
        ], example: {
            codeExample: {code: `<!DOCTYPE html>
<html>
<head>
    <title>DOM Element Styles</title>
</head>
<body>
    <h1 id="title">Welcome!</h1>

    <p id="message">
        Learning DOM Element Styles.
    </p>

    <button id="changeBtn">
        Change Styles
    </button>

    <script>
        const title = document.getElementById("title");
        const message = document.getElementById("message");
        const button = document.getElementById("changeBtn");

        button.addEventListener("click", function() {

            title.style.color = "blue";
            title.style.fontSize = "35px";

            message.style.backgroundColor = "yellow";
            message.style.padding = "15px";
            message.style.fontWeight = "bold";

            button.style.backgroundColor = "green";
            button.style.color = "white";
        });
    </script>
</body>
</html>`},
            outputExample: {outputHTML: <DomElementStyles/>, explanations: [
                'The heading changes its text color to blue.',
                'The heading\'s font size increases to 35 pixels.',
                'The paragraph receives a yellow background.',
                'The paragraph receives 15 pixels of padding.',
                'The paragraph\'s text becomes bold.',
                'The button receives a green background and white text.'
            ]}, explanation: 'The `addEventListener()` method detects the button click and executes the function containing the DOM style modifications.'
        }
    }, {
        title: 'DOM Element Styles Syntax Summary', definition: 'This table provides a quick reference to the most commonly used DOM styling properties and methods.', table: {
            th: ['Property / Method', 'Syntax', 'Purpose'], td: [
                ['`color`', '`element.style.color = "red"`', 'Change text color'],
                ['`backgroundColor`', '`element.style.backgroundColor = "yellow"`', 'Change background'],
                ['`fontSize`', '`element.style.fontSize = "20px"`', 'Change text size'],
                ['`fontFamily`', '`element.style.fontFamily = "Arial"`', 'Change font'],
                ['`fontWeight`', '`element.style.fontWeight = "bold"`', 'Make text bold'],
                ['`textAlign`', '`element.style.textAlign = "center"`', 'Align text'],
                ['`border`', '`element.style.border = "1px solid black"`', 'Add border'],
                ['`width`', '`element.style.width = "200px"`', 'Set width'],
                ['`height`', '`element.style.height = "100px"`', 'Set height'],
                ['`margin`', '`element.style.margin = "10px"`', 'Set outer spacing'],
                ['`padding`', '`element.style.padding = "10px"`', 'Set inner spacing'],
                ['`display`', '`element.style.display = "none"`', 'Hide or change layout'],
                ['`visibility`', '`element.style.visibility = "hidden"`', 'Control visibility'],
                ['`opacity`', '`element.style.opacity = "0.5"`', 'Set transparency'],
                ['`borderRadius`', '`element.style.borderRadius = "10px"`', 'Round corners'],
                ['`cursor`', '`element.style.cursor = "pointer"`', 'Change mouse cursor'],
                ['`setProperty()`', '`element.style.setProperty("color", "blue")`', 'Set CSS declaration'],
                ['`getPropertyValue()`', '`element.style.getPropertyValue("color")`', 'Retrieve inline CSS value'],
                ['`removeProperty()`', '`element.style.removeProperty("color")`', 'Remove CSS declaration'],
                ['`cssText`', '`element.style.cssText`', 'Access all inline declarations'],
                ['`getComputedStyle()`', '`getComputedStyle(element)`', 'Retrieve computed styles']
            ]
        }
    }, {
        title: 'Important Concepts to Remember', definitionsOrderly: [
            '**DOM** stands for Document Object Model. It represents an HTML document as a structured tree of objects.',
            '`document` provides access to the current HTML document.',
            '`getElementById()` selects an element using its ID.',
            '`style` accesses an element\'s inline CSS declarations.',
            '**CSS properties** define the visual appearance of HTML elements.',
            '**JavaScript camelCase** is used when accessing CSS properties through dot notation.',
            '`setProperty()` adds or modifies an individual CSS declaration.',
            '`removeProperty()` removes a specific CSS declaration.',
            '`getComputedStyle()` retrieves the final computed CSS values.',
            '**DOM styling** allows webpages to change their appearance dynamically in response to user interactions.'
        ]
    }, links([
        '[MDN – HTMLElement: style property](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style?utm_source=chatgpt.com) — Explains accessing and modifying inline element styles.',
        '[MDN – CSSStyleDeclaration](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleDeclaration.?utm_source=chatgpt.com) — Explains CSS declaration objects and their properties and methods.',
        '[MDN – CSSStyleProperties](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleProperties?utm_source=chatgpt.com) — Explains the CSS style object and its available properties.',
        '[MDN – CSSStyleDeclaration: cssText](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleDeclaration/cssText?utm_source=chatgpt.com) — Explains retrieving and replacing inline CSS declarations.'
    ])
]
/*
Research note: This guide covers standard JavaScript DOM styling APIs supported by modern browsers.
**Suggested next topic:** DOM Element Attributes and DOM Event Listeners. These concepts build on DOM styling and explain how JavaScript modifies HTML attributes and responds to user actions.
*/

import React, { useState } from 'react';
import { links } from "../../../../components/Reusable";

function DomElementStyles() {
    const [isStyled, setIsStyled] = useState<boolean>(false);
    const handleStyleChange = () => setIsStyled(true);
    return <div>
        <h1 style={isStyled ? { color: 'blue', fontSize: '35px' } : undefined}>Welcome!</h1>
        <p style={isStyled ? { backgroundColor: 'yellow', padding: '15px', fontWeight: 'bold' } : undefined}>Learning DOM Element Styles.</p>
        <button onClick={handleStyleChange} style={isStyled ? { backgroundColor: 'green', color: 'white' } : undefined}>Change Styles</button>
    </div>;
};
