import { type Components } from "../../../../components/Documentation"

export const CSSInclusionMethods: Components[] = [
    {
        title: 'Inline CSS', definitions: [
            'Styling applied directly to a single HTML element using the `style` attribute.',
            'This method has the highest specificity (it overrides other styles) but is generally avoided in large projects because it mixes content (HTML) with presentation (CSS), making updates difficult.'
        ], example: {
            codeExample: {
                code: `<p style="color: navy; font-size: 18px; font-weight: bold;">\n    This is Text Paragraph.\n</p>`
            },
            outputExample: {
                outputHTML: <p style={{color: "navy", fontSize: "18px", fontWeight: 'bold'}}>This is Text Paragraph.</p>
            }, explanations: [
                '`style="..."`: This HTML attribute tells the browser that the string inside contains CSS rules.',
                '`color: navy;`: Sets the text color of this specific paragraph to navy blue.',
                '`font-size: 18px;`: Sets the text size to 18 pixels.',
                '`font-weight: bold;`: Makes the text bold.',
                '**Note:** These styles will **only** apply to this exact `<p>` tag, no others on the page.'
            ]
        } 
    }, {
        title: 'Internal (Embedded) CSS', definitions: [
            'CSS rules placed inside a `<style>` element, which is nested within the `<head>` section of an HTML document.',
            'This is ideal for single-page websites or overriding global styles for one specific page.'
        ], example: {
            codeExample: {
                code: `<!DOCTYPE html>\n<html>\n<head>\n    <style>
        body {\n            background-color: #f4f4f9;\n        }\n        h1 {\n            color: #333333;\n            text-align: center;\n        }
    </style>\n</head>\n<body>\n    <h1>Welcome to My Website</h1>\n</body>\n</html>`
            },
            outputExample: {
                outputHTML: <div style={{backgroundColor: "#f4f4f9"}}><h1 style={{color: "#333333", textAlign: "center"}}>Welcome to My Website</h1></div>
            }, explanations: [
                "`<style>`: The HTML tag that acts as a container for CSS code.",
                "`body { ... }`: A CSS selector targeting the `<body>` element. It changes the background color of the entire page to a light gray (`#f4f4f9`).",
                "`h1 { ... }`: A CSS selector targeting all `<h1>` elements on this specific HTML page, coloring them dark gray and centering the text."
            ]
        } 
    }, {
        title: 'External CSS (The Best Practice)', definitions: [
            'Connecting a completely separate `.css` file to your HTML document using the `<link>` tag.',
            'This is the industry standard because it allows you to style multiple HTML pages from a single CSS file, keeping your code clean and cached by the browser for faster load times.'
        ], example: {
            codeExamples: [
                {description: "index.html", code: `<head>\n    <link rel="stylesheet" href="styles.css">\n</head>
<body>\n    <button class="primary-btn">Click Me</button>\n</body>`},
                {description: "styles.css", code: `.primary-btn {
    background-color: blue;
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
}`}
            ],
            outputExample: {
                outputHTML: <button style={{backgroundColor: "blue", color: "white", padding: "10px 20px", borderRadius: "5px"}}>Click Me</button>
            }, explanations: [
                '`<link>`: An HTML tag placed in the `<head>` used to link external resources.',
                '`rel="stylesheet"`: Tells the browser the relationship of the linked file (it\'s a stylesheet).',
                '`href="styles.css"`: The path to the external CSS file.',
                '`.primary-btn { ... }`: Inside the CSS file, this class selector styles any HTML element with `class="primary-btn"`, giving it a blue background, white text, padding, and rounded corners.'
            ]
        } 
    }, {
        title: "The `@import` Rule", definitions: [
            'A CSS mechanism used to import one stylesheet into another.',
            'It can be used inside an internal `<style>` tag or at the very top of an external `.css` file.',
            'It is useful for breaking massive CSS files into smaller, modular files (like fonts, layout, and colors).'
        ], example: {
            codeExample: {
                description: 'styles.css',
                code: `@import url("https:&#47&#47fonts.googleapis.com/css2?family=Roboto&display=swap");\n@import "buttons.css";\n\nbody {\n    font-family: 'Roboto', sans-serif;\n}`
            }, explanations: [
                '`@import url(...)`: Fetches an external CSS file from the web (in this case, the Roboto font from Google Fonts).',
                '`@import "buttons.css";`: Imports a local CSS file containing button styles into the current stylesheet.',
                '**Crucial Rule:** `@import` statements **must** be placed at the very top of the stylesheet, before any other CSS rules.'
            ]
        }
    }
]

/*
## Cheat Sheet Summary Table

| Method | Where is it written? | Scope | Best Used For |
| --- | --- | --- | --- |
| **Inline** | Inside HTML tags via `style` | Single Element | Quick testing, dynamic styles via JavaScript, or HTML emails. |
| **Internal** | In the `<head>` via `<style>` | Single Page | Single-page sites or page-specific overrides. |
| **External** | In a `.css` file via `<link>` | Entire Website | Standard web development, styling multiple pages globally. |
| **@import** | Top of a `.css` file or `<style>` | Varies | Importing Google fonts or splitting large CSS files into modules. |
*/