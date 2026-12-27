import { type Components } from "../../../../components/Documentation"

export const CSSIntro: Components[] = [
    {
        title: 'What is CSS?',
        definitions: [
            `CSS (Cascading Style Sheets) is a stylesheet language used to define the appearance and presentation of web pages. `,
            `It works alongside HTML to control how elements are displayed, allowing developers to separate content from design.`,
            <>With CSS, you can customize various aspects of a webpage, including:<ul>
                <li>Text colors and typography</li>
                <li>Font styles and sizes</li>
                <li>Spacing between elements</li>
                <li>Page layouts and positioning</li>
                <li>Background colors and images</li>
                <li>Responsive designs for different devices</li>
            </ul></>,
            `A CSS file is typically saved with the ".css" extension and can be linked to one or multiple HTML pages.`,
            <>CSS Styling Example<ul>
                <li>Consider a simple webpage layout containing a header, sidebar, content area, and footer.</li>
                <li>Without CSS, the page appears plain and unformatted.</li>
                <li>By applying CSS styles, you can enhance the visual appearance, improve readability, and create a more engaging user experience.</li>
                <li>CSS enables you to switch between styled and unstyled versions of a webpage without changing the underlying HTML structure.</li>
            </ul></>
        ]
    }, {
        title: 'Why Use CSS?',
        definitions: [
            <><strong>1. Saves Time</strong> - Write CSS rules once and apply them across multiple web pages, reducing repetitive code and improving efficiency.</>,
            <><strong>2. Faster Page Development</strong> - Instead of adding styling attributes to every HTML element, you can define styles in a single CSS file and apply them throughout your website.</>,
            <><strong>3. Easy Maintenance</strong> - A single change in the CSS file can update the appearance of an entire website, making maintenance quick and convenient.</>,
            <><strong>4. Enhanced Design Capabilities</strong> - CSS provides a much broader range of styling options than HTML alone, allowing you to create visually appealing and professional websites.</>,
            <><strong>5. Responsive Design</strong> - CSS makes it possible to adapt web pages to different screen sizes and devices, ensuring a consistent user experience on desktops, tablets, and smartphones.</>,
            <><strong>6. Standards Compliance</strong> - Modern web development follows global standards that separate content (HTML) from presentation (CSS). Many old HTML styling attributes are now deprecated in favor of CSS.</>
        ]
    }, {
        title: 'CSS Syntax',
        definition: 'A CSS rule consists of a selector and a declaration block.',
        example: {
            syntax: {
                codeSyntax: `selector {\n    property: value;\n}`,
                explanations: [
                    <><strong>Selector</strong>: Identifies the HTML element(s) you want to style.</>,
                    <><strong>Property</strong>: Specifies the style attribute you want to modify (e.g., color, font-size, margin).</>,
                    <><strong>Value</strong>: Defines the setting applied to the property.</>,
                    <><strong>Declaration Block</strong>: Contains one or more declarations enclosed within curly braces `{}`.</>
                ]
            },
            codeExample: {
                code: `h1 {\n    color: blue;\n    font-size: 32px;\n}`,
                explanations: [
                    'In this example, all `<h1>` elements will appear in blue with a font size of 32 pixels.',
                    <>Common CSS Selectors<ul>
                        <li><strong>Element Selectors</strong> – Target HTML tags such as `p`, `h1`, or `div`.</li>
                        <li><strong>Class Selectors</strong> – Target elements using a class attribute.</li>
                        <li><strong>ID Selectors</strong> – Target a specific element using its unique ID.</li>
                    </ul></>
                ]
            }
        }
    }, {
        title: 'History and Evolution of CSS', definition: 'CSS has evolved significantly since its introduction, adding powerful features to meet modern web development needs.', lists: [
            {
                title: 'CSS1 (1996)',
                definition: 'CSS Level 1 (CSS1) was released by the World Wide Web Consortium (W3C) in December 1996. It introduced fundamental styling features such as:',
                definitions: [
                    `Font properties`,
                    `Text formatting`,
                    `Colors`,
                    `Basic spacing and layout controls`
                ]
            }, {
                title: 'CSS2 (1998)',
                definition: 'Released in May 1998, CSS2 expanded CSS capabilities by introducing:',
                definitions: [
                    `Media-specific style sheets`,
                    `Element positioning`,
                    `Table styling`,
                    `Downloadable fonts`,
                    `Improved layout options`
                ]
            }, {
                title: 'CSS3 (1999 and Beyond)',
                definition: `CSS3 was developed as a collection of independent modules rather than a single specification.
This modular approach allows new features to be developed and adopted more efficiently.
CSS3 introduced numerous advanced features, including:`,
                definitions: [
                    `Animations`,
                    `Transitions`,
                    `Transformations`,
                    `Flexible layouts`,
                    `Responsive design tools`
                ]
            }, {definition: 'Today, CSS continues to evolve, with new modules and enhancements regularly added to support modern web applications.'}
        ]
    }, {
        title: 'Major CSS3 Modules',
        definition: 'CSS3 consists of several modules that extend and improve previous CSS specifications. Some of the most important modules include:',
        definitions: [
            `Selectors`,
            `Box Model`,
            `Backgrounds and Borders`,
            `Image Values and Replaced Content`,
            `Text Effects`,
            `2D and 3D Transformations`,
            `Animations`,
            `Multiple Column Layout`,
            `User Interface Enhancements`
        ],
        lists: [{definition: 'These modules provide developers with powerful tools to create visually appealing, interactive, and responsive websites.'}]
    }
]

/*

## Conclusion

CSS is an essential technology in web development that controls the visual presentation of HTML content. 
By separating design from structure, CSS makes websites easier to maintain, more efficient to develop, and adaptable to different devices and screen sizes. 
Its continuous evolution ensures that developers can create modern, responsive, and engaging user experiences.
*/