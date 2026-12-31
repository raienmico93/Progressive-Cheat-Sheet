import styled from "styled-components";
import { type Components } from "../../../../components/Documentation"
import { code, codeExample, codeSyntax, outputExample, syntax, table, TD, TDE, TDList } from "../../../../components/Reusable"

const ContentBox = `.box {\n\twidth: 200px;\n\theight: 100px;\n\tpadding: 20px;\n\tborder: 5px solid black;\n\tbox-sizing: content-box;\n}`
const BorderBox  = `.box {\n\twidth: 200px;\n\theight: 100px;\n\tpadding: 20px;\n\tborder: 5px solid black;\n\tbox-sizing: border-box;\n}`

const C1 = styled.div`${ContentBox}`
const C2 = styled.div`${BorderBox}`

const PositionValue = ['**1st:** 10px (Top)', '**2nd:** 20px (Right)', '**3rd:** 30px (Bottom)', '**4th:** 40px (Left)']

export const CSSBoxModel: Components[] = [TD('What is CSS Box Model?', [
    'The **CSS Box Model** is a fundamental concept in Cascading Style Sheets (CSS) that describes how HTML elements are represented as rectangular boxes on a webpage.',
    'It explains how the dimensions of an element are calculated and how spacing is applied around its content.',
    <>Every element's box consists of four main components:<ol><li>Content</li><li>Padding</li><li>Border</li><li>Margin</li></ol></>,
    'These components work together to determine the total space an element occupies in a webpage layout.'
]), {
    ...TDE('Components of the CSS Box Model', 'CSS Box Model Diagram', {
        outputExample: {outputImage: 'https://images.openai.com/static-rsc-4/Qr1a8SB7F62HHYFBwOr05KN5q4kTzMRw8h4q4FrpsaTrzLzR7V5Edsxj9wN7x5KpOtov52DwKG5ZYllmP6jef4wBT8JgRGA3NZtPQAwM6p9Oec7vgTGytrxJDz7p5074FSDQSI-7Nfje5I2gvpBiDk03iShkbS39aj2GT_jPQ0E?purpose=inline'},
        explanations: ['Text, images, and other HTML content', 'The four nested areas of the CSS Box Model. The outermost layer is margin; the innermost is content.']
    }), lists: [
        TDE('A. Content', [
            'The content is the innermost part of the box where the actual information of an HTML element is displayed.',
            <>It can contain:<ul><li>Text</li><li>Images</li><li>Videos</li><li>Other HTML elements</li></ul></>, 
            <>CSS properties:<ul><li>`width`</li><li>`height`</li><li>`min-width`</li><li>`max-width`</li><li>`min-height`</li><li>`max-height`</li></ul></>
        ], {
            ...syntax(`selector {\n    width: value;\n    height: value;\n}`),
            ...codeExample(`.box {\n    width: 200px;\n    height: 100px;\n}`, 'The content area has: **Width: 200 pixels** and **Height: 100 pixels**'),
            explanation: 'The `width` property specifies the content area\'s width, while `height` specifies its height under the default `content-box` sizing model.'
        }), TDE('B. Padding', [
            'Padding is the space between the content and the border of an element.',
            'It creates internal spacing and prevents content from touching the element\'s border.',
            <>CSS properties:<ul><li>`padding`</li><li>`padding-top`</li><li>`padding-right`</li><li>`padding-bottom`</li><li>`padding-left`</li></ul></>
        ], {
            ...syntax(`selector {\n    padding: value;\n}`),
            ...codeExample(`.box {\n    padding: 20px;\n}`, 'The element has 20 pixels of internal spacing on all four sides.'),
            explanation: 'The `padding` property creates space inside the element, surrounding its content.'
        }), TDE('C. Border', [
            'A border is the visible outline surrounding the padding and content of an element.',
            'It can be customized through its width, style, and color.',
            <>CSS properties:<ul><li>`border`</li><li>`border-width`</li><li>`border-style`</li><li>`border-color`</li><li>`border-top`</li><li>`border-right`</li><li>`border-bottom`</li><li>`border-left`</li></ul></>
        ], {
            ...syntax(`selector {\n    border: width style color;\n}`),
            ...codeExample(`.box {\n    border: 5px solid black;\n}`, ['`5px` specifies the border thickness.', '`solid` specifies the border style.', '`black` specifies the border color.']), 
            explanation: 'The element displays a solid black border with a thickness of 5 pixels on all four sides.'
        }), TDE('D. Margin', [
            'Margin is the external space surrounding an element\'s border. It creates distance between an element and neighboring elements.',
            <>CSS properties:<ul><li>`margin`</li><li>`margin-top`</li><li>`margin-right`</li><li>`margin-bottom`</li><li>`margin-left`</li></ul></>
        ], {
            ...syntax(`selector {\n    margin: value;\n}`),
            ...codeExample(`.box {\n    margin: 15px;\n}`, 'The element has 15 pixels of external spacing on all four sides.'),
            explanations: [
                'The `margin` property creates space outside the border, helping separate an element from other elements.',
                'Unlike padding, margin is transparent and is not included in the element\'s border-box dimensions.'
            ]
        })
    ]
}, TDList('CSS Box Model Syntaxes and Components', 'CSS uses different properties to control each component of the box model.', [
    TDE('A. Margin syntax', '', {
        syntaxes: [
            codeSyntax(`.box {\n\tmargin: 10px 20px 30px 40px;\n}`, PositionValue, 'Four-value syntax'),
            codeSyntax(`margin: 10px;`, '', 'All four sides'),
            codeSyntax(`margin: 10px 20px;`, '', 'Top and bottom, left and right'),
            codeSyntax(`margin: 10px 20px 30px;`, '', 'Top, left and right, bottom'),
            codeSyntax(`margin-top: 10px;\nmargin-right: 20px;\nmargin-bottom: 30px;\nmargin-left: 40px;`, '', 'Individual sides'),
        ], explanation: 'CSS allows you to control the external spacing of an element using either shorthand or individual properties.'
    }), TDE('B. Padding syntax', '', {
        syntaxes: [
            codeSyntax(`.box {\n    padding: 10px 20px 30px 40px;\n}`, PositionValue, 'Four-value syntax'),
            codeSyntax(`padding: 10px;`, '', 'All four sides'),
            codeSyntax(`padding: 10px 20px;`, '', 'Top and bottom, left and right'),
            codeSyntax(`padding: 10px 20px 30px;`, '', 'Top, left and right, bottom'),
            codeSyntax(`padding-top: 10px;\npadding-right: 20px;\npadding-bottom: 30px;\npadding-left: 40px;`, '', 'Individual sides'),
        ], explanation: 'Padding controls the internal spacing between the content and the border.'
    }), TDE('C. Border syntax', '', [{
        ...syntax(`selector {\n    border: width style color;\n}`),
        ...codeExample(`.box {\n    border: 3px solid blue;\n}`, 'A blue solid border with a thickness of 3 pixels.'),
        explanation:<><>Border components:<ul>
    <li><strong>Width</strong> (<code>3px</code>): Thickness of border</li>
    <li><strong>Style</strong> (<code>solid</code>): Appearance of border</li>
    <li><strong>Color</strong> (<code>blue</code>): Border color</li>
</ul></>
<>Common border styles:<ul>
    <li><code>solid</code>: Continuous solid line</li>
    <li><code>dashed</code>: Dashed line</li>
    <li><code>dotted</code>: Dotted line</li>
    <li><code>double</code>: Double line</li>
    <li><code>groove</code>: Grooved 3D appearance</li>
    <li><code>ridge</code>: Ridged 3D appearance</li>
    <li><code>inset</code>: Inset 3D appearance</li>
    <li><code>outset</code>: Outset 3D appearance</li>
    <li><code>none</code>: No border</li>
    <li><code>hidden</code>: Hidden border</li></ul></></>}, {
        description: 'Individual border syntax',
        ...codeExample(`.box {\n\tborder-top: 2px solid red;\n\tborder-right: 3px dashed blue;\n\tborder-bottom: 4px dotted green;\n\tborder-left: 5px double black;
}`, 'Each side of an element can have a different border width, style, and color.')
    }])
]), TDList('Box Sizing in CSS', ['The `box-sizing` property determines how the browser calculates an element\'s total width and height.', 'There are two commonly used values:'], [{
    ...TDE('A.&#x20;**`content-box`', 'The default CSS box-sizing value. The specified width and height apply only to the content area. Padding and borders are added outside those dimensions.', {
        ...syntax(`.box {\n    box-sizing: content-box;\n}`),
        codeExamples: [
            code(`<div class="box">\n\tContent inside the box\n</div>`, '', 'HTML'),
            code(ContentBox, '', 'CSS'),
        ], ...outputExample(<C1><div className="box">Content inside the box</div></C1>, 'The content dimensions are 200px by 100px. Padding and border are added to the outside of the content area.')
    }), ...table(['Dimension', 'Calculation', 'Result'], [['Total width', '200 + 40 + 10', '250px'], ['Total height', '100 + 40 + 10', '150px']])}, {
    ...TDE('B.&#x20;**`border-box', 'The `border-box` value includes the content, padding, and border within the specified width and height.', {
        ...syntax(`.box {\n    box-sizing: border-box;\n}`),
        codeExamples: [
            code(`<div class="box">\n\tContent inside the box\n</div>`, '', 'HTML'),
            code(BorderBox, '', 'CSS'),
        ], ...outputExample(<C2><div className="box">Content inside the box</div></C2>, 'The total dimensions remain 200px by 100px. The browser reduces the available content area to accommodate the padding and border.')
    }), ...table(['Dimension', 'Calculation', 'Result'], [['Total width', 'Specified width', '200px'], ['Total height', 'Specified height', '100px'], ['Content width', '200 - 40 - 10', '150px'], ['Content height', '100 - 40 - 10', '50px']])}, {
        title: 'C. Difference between&#x20;**`content-box`**&#x20;and&#x20;**`border-box`', ...table(
        ['Feature', '`content-box`', '`border-box`'],
        [['Default value', 'Yes', 'No'],
        ['Width includes content', 'Yes', 'Yes'],
        ['Width includes padding', 'No', 'Yes'],
        ['Width includes border', 'No', 'Yes'],
        ['Width includes margin', 'No', 'No'],
        ['Total dimensions', 'Larger than specified width when padding and border are added', 'Equal to specified width, excluding margin']])
    }, {examples: [{description: 'Recommended CSS practice',
        ...codeExample(`* {\n    box-sizing: border-box;\n}`, [
            '`*` is the universal selector.',
            '`box-sizing` controls the box-sizing calculation.',
            '`border-box` includes padding and border in the specified dimensions.'
        ], 'Many developers use `border-box` globally to make element sizing more predictable.')
    }, {
        description: 'An alternative that allows components to inherit the sizing rule is',
        ...codeExample(`html {\n\tbox-sizing: border-box;\n}\n\n*, *::before, *::after {\n\tbox-sizing: inherit;\n}`)
    }]}
])]
/*
## **5. CSS Box Model Formula**

The box model uses mathematical calculations to determine an element's total dimensions.

### **A. Total width formula**

For the default `content-box` model:

\\[ \begin{aligned} \text{Total Width} ={}& \text{Content Width}\\\ &+ \text{Left Padding}\\\ &+ \text{Right Padding}\\\ &+ \text{Left Border}\\\ &+ \text{Right Border} \end{aligned} \\]

### **B. Total height formula**

\\[ \begin{aligned} \text{Total Height} ={}& \text{Content Height}\\\ &+ \text{Top Padding}\\\ &+ \text{Bottom Padding}\\\ &+ \text{Top Border}\\\ &+ \text{Bottom Border} \end{aligned} \\]

### **C. Total space occupied, including margins**

To calculate the full horizontal space allocated to an element, add its left and right margins to its border-box width.

\\[ \text{Horizontal Space} = \text{Total Width} + M_L + M_R \\]

For vertical space:

\\[ \text{Vertical Space} = \text{Total Height} + M_T + M_B \\]

Here, \\(M_L\\), \\(M_R\\), \\(M_T\\), and \\(M_B\\) represent the four margins.

**Important:** Margins are not part of the element's border-box dimensions. Also, adjacent vertical margins can collapse in normal block layout, so their combined spacing is not always their sum.

### **D. Sample calculation**

Given the following CSS:

```css
.box {
    width: 300px;
    height: 150px;
    padding: 20px;
    border: 5px solid black;
    margin: 10px;
}
```

**Width calculation:**

\\[ 300 + 20 + 20 + 5 + 5 = 350px \\]

**Height calculation:**

\\[ 150 + 20 + 20 + 5 + 5 = 200px \\]

**Including margins:**

\\[ 350 + 10 + 10 = 370px \\]

\\[ 200 + 10 + 10 = 220px \\]

Final result

| Measurement                        | Result |
| ---------------------------------- | ------ |
| Content width                      | 300px  |
| Content height                     | 150px  |
| Border-box width                   | 350px  |
| Border-box height                  | 200px  |
| Horizontal space including margins | 370px  |
| Vertical space including margins   | 220px  |

**Explanation:** The element's visible rectangular box measures 350px by 200px. Its margins increase the space allocated around it.

## **6. Complete CSS Box Model Example**

**Scenario:** Create a rectangular box containing text and apply content, padding, border, and margin properties.

### **HTML code**

```html
<!DOCTYPE html>
<html>
<head>
    <title>CSS Box Model</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="box">
        <h2>CSS Box Model</h2>
        <p>This is an example of the CSS Box Model.</p>
    </div>

</body>
</html>
```

### **CSS code**

```css
body {
    background-color: lightgray;
}

.box {
    width: 300px;
    height: 150px;
    padding: 20px;
    border: 5px solid blue;
    margin: 30px;
    background-color: lightblue;
}
```

### **Expected output**

**MARGIN — 30px**

**BORDER — 5px blue**

**PADDING — 20px**

## **CSS Box Model**

This is an example of the CSS Box Model.

Illustration of the expected box layout. Not to scale.

### **Output explanation**

1. The body displays a light gray background.
2. The `.box` selector creates a rectangular element.
3. `width: 300px` specifies the content width.
4. `height: 150px` specifies the content height.
5. `padding: 20px` creates internal spacing.
6. `border: 5px solid blue` creates a blue outline.
7. `margin: 30px` creates external spacing.
8. `background-color: lightblue` gives the box a light blue background.

**Final dimensions:**

| Component             | Width | Height |
| --------------------- | ----- | ------ |
| Content               | 300px | 150px  |
| Padding               | 40px  | 40px   |
| Border                | 10px  | 10px   |
| Border box            | 350px | 200px  |
| Margin                | 60px  | 60px   |
| Total allocated space | 410px | 260px  |

The final allocated space includes the margins.

## **7. Other Important CSS Box Model Techniques**

### **A. Centering an element using margin auto**

**Definition:** The `margin: auto` property can automatically distribute available horizontal space around a block element.

**Syntax:**

```css
.box {
    width: 300px;
    margin: 0 auto;
}
```

**Example:**

```html
<div class="box">
    Centered Box
</div>
```

```css
.box {
    width: 300px;
    padding: 20px;
    border: 2px solid black;
    margin: 0 auto;
}
```

**Expected output:**

The box is horizontally centered within its containing block.

**Explanation:**

- `margin: 0` sets the top and bottom margins to zero.
- `auto` distributes the available horizontal space between the left and right margins.
- The element must have an appropriate specified width for this centering behavior.

### **B. Margin collapsing**

**Definition:** Margin collapsing happens when certain adjacent vertical margins in normal block layout combine into a single margin instead of being added together.

**Example:**

```html
<div class="first">First Box</div>
<div class="second">Second Box</div>
```

```css
.first {
    margin-bottom: 30px;
}

.second {
    margin-top: 20px;
}
```

**Expected output:**

The vertical distance between the two boxes is generally 30px, not 50px.

**Explanation:**

The larger of the two adjacent positive vertical margins is used.

Margin collapsing does not apply to every layout situation. For example, flexbox and grid items do not collapse their margins in this way.

### **C. Border radius**

**Definition:** The `border-radius` property rounds the corners of an element's border box.

**Syntax:**

```css
selector {
    border-radius: value;
}
```

**Example:**

```css
.box {
    width: 200px;
    height: 100px;
    border: 2px solid black;
    border-radius: 15px;
}
```

**Expected output:**

A rectangular box with rounded corners.

**Explanation:**

The `15px` value determines the radius used to round the corners.

### **D. Outline versus border**

**Definition:** An outline is a line drawn outside an element's border. Unlike a border, it does not occupy space in the CSS box model or change the element's calculated dimensions.

**Example:**

```css
.box {
    width: 200px;
    padding: 20px;
    border: 2px solid black;
    outline: 3px solid red;
}
```

**Expected output:**

The box has a black border and a red outline outside it.

**Explanation:**

The outline provides additional visual emphasis without increasing the element's border-box dimensions.

## **8. CSS Box Model Cheat Sheet Summary**

This table summarizes the most important properties and their functions.

| CSS property     | Definition / Purpose                       |
| ---------------- | ------------------------------------------ |
| `width`          | Sets the content width by default.         |
| `height`         | Sets the content height by default.        |
| `padding`        | Controls internal spacing.                 |
| `padding-top`    | Controls top internal spacing.             |
| `padding-right`  | Controls right internal spacing.           |
| `padding-bottom` | Controls bottom internal spacing.          |
| `padding-left`   | Controls left internal spacing.            |
| `border`         | Sets the border's width, style, and color. |
| `border-width`   | Controls border thickness.                 |
| `border-style`   | Controls border appearance.                |
| `border-color`   | Controls border color.                     |
| `margin`         | Controls external spacing.                 |
| `margin-top`     | Controls top external spacing.             |
| `margin-right`   | Controls right external spacing.           |
| `margin-bottom`  | Controls bottom external spacing.          |
| `margin-left`    | Controls left external spacing.            |
| `box-sizing`     | Controls width and height calculations.    |
| `border-radius`  | Rounds the corners of an element.          |
| `outline`        | Draws an outline outside the border.       |

## **9. Quick Review: Important Concepts**

| Concept           | Remember this                              |
| ----------------- | ------------------------------------------ |
| Content           | Where the actual content is displayed.     |
| Padding           | Space inside the border.                   |
| Border            | Outline surrounding content and padding.   |
| Margin            | Space outside the border.                  |
| `content-box`     | Width excludes padding and border.         |
| `border-box`      | Width includes padding and border.         |
| `margin: auto`    | Can horizontally center a block element.   |
| Margin collapsing | Certain adjacent vertical margins combine. |
| `border-radius`   | Creates rounded corners.                   |
| `outline`         | Does not affect box dimensions.            |

## **10. References and Further Reading**

The following resources provide additional explanations, technical specifications, and practical examples.

1. [MDN Web Docs – CSS Box Model](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model?utm_source=chatgpt.com) — Main CSS box model documentation.
2. [MDN – The Box Model](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model?trk=public_post_comment-text\&utm_source=chatgpt.com) — Beginner-friendly explanation and examples.
3. [MDN – box-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing?utm_source=chatgpt.com) — Technical reference for `content-box` and `border-box`.
4. [W3C – CSS Box Model Module Level 3](https://www.w3.org/TR/css-box/?utm_source=chatgpt.com) — Official CSS specification.

**Recommended next study topic:** CSS Display Property (`block`, `inline`, `inline-block`, `flex`, and `grid`). It complements the Box Model because display determines how elements behave and interact with other boxes in a webpage layout.
*/