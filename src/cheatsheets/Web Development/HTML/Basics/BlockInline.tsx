import { type Components } from "../../../../components/Documentation"

export const HTMLBlockAndInline: Components[] = [
    {
        title: 'Block-level Elements',
        definitions: [
            `A block element always starts on a new line and spans the full width of its parent container (stretching as far left and right as possible).`,
            `It forces any subsequent elements to drop to the next line. `,
            `Block elements can contain both other block elements and inline elements.`
        ]
    }, {
        title: '',
        definitions: [
            ``,
            ``
        ]
    }, 
]

/*
Definition:Examples: <div>, <p>, <h1> to <h6>, <ul>, <li>Example with Explanation:html<p>Hello, I am the first paragraph.</p>
<p>Hello, I am the second paragraph.</p>
Use code with caution.Why this happens: Even though the word "Hello" is short, the first <p> tag takes up the entire width of the screen. As a result, the second <p> tag is forced to start on a new line below it.📌 Inline ElementsDefinition:An inline element does not start on a new line. It flows horizontally alongside other elements, taking up only as much width as its content strictly needs. You cannot place block elements inside inline elements.Examples: <span>, <a>, <strong>, <em>, <img>Example with Explanation:html<p>Click <a href="#">here</a> to read more about our terms.</p>
Use code with caution.Why this happens: The <a> (anchor) tag is an inline element. When placed inside the paragraph <p>, it fits perfectly right next to the word "Click" and "to read more" without breaking the sentence into multiple lines.
*/