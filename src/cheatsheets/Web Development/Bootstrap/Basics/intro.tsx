import type { Components } from "../../../../components/Documentation";

export const Intro: Components[] = [
    {
        title: 'What is Bootstrap?',
        definitions: [
            `Bootstrap is a popular open-source front-end framework used for developing responsive, mobile-first websites and web applications.`,
            `It provides a collection of pre-designed CSS and JavaScript components that help developers create modern, visually appealing, and user-friendly interfaces with minimal effort.`,
            <>Bootstrap includes ready-to-use components such as:<ul>
                <li>Grid systems</li>
                <li>Forms</li>
                <li>Buttons</li>
                <li>Navigation bars</li>
                <li>Cards</li>
                <li>Modals</li>
                <li>Alerts</li>
                <li>Carousels</li>
                <li>Tables</li>
            </ul></>,
            `By using Bootstrap, developers can significantly reduce development time while maintaining consistency and responsiveness across different devices and screen sizes.`
        ]
    }, {
        title: 'History of Bootstrap',
        definitions: [
            `Bootstrap was originally developed by Mark Otto and Jacob Thornton while working at Twitter (now X).`,
            `It was released as an open-source project on GitHub in August 2011 and quickly became one of the most widely used front-end frameworks in the world.`
        ]
    }, {
        title: 'Key Features of Bootstrap 5', definition: 'Bootstrap 5 introduced several improvements and modernizations compared to previous versions.',
        nestedDefinitions: [
            {name: <><strong>1. Smaller and Faster</strong> - This makes Bootstrap applications more lightweight and efficient. 
            Bootstrap 5 removed its dependency on jQuery and now uses Vanilla JavaScript, resulting in:</>, list: [
                {name: 'Reduced file size'},
                {name: 'Faster page loading'},
                {name: 'Better performance'},
                {name: 'Fewer external dependencies'}
            ]}, 
            {name: <><strong>2. Enhanced Grid System</strong> - The Bootstrap grid system has become more flexible and powerful. These enhancements simplify the creation of complex page structures that include:</>, list: [
                {name: 'Better responsive layouts'},
                {name: 'New gap utility classes'},
                {name: 'Improved gutter control'},
                {name: 'No reliance on float-based layouts'}
            ]}, 
            {name: <><strong>Modern Color System and Theming</strong> - This helps developers create modern-looking interfaces with less effort. It introduces:</>, list: [
                {name: 'Updated color palettes'},
                {name: 'Improved customization options'},
                {name: 'Better theme support'},
                {name: 'More visually appealing default styles'}
            ]}, 
            {name: <><strong>4. Improved Form Controls</strong> - Form elements have been redesigned and enhanced with:</>, list: [
                {name: 'Better styling'},
                {name: 'Improved custom select menus'},
                {name: 'Enhanced checkboxes and radio buttons'},
                {name: 'More consistent user experience'}
            ]}, 
            {name: <><strong>5. New Utility Classes</strong> - Bootstrap 5 adds numerous helper and utility classes, These utilities reduce the need for custom CSS including:</>, list: [
                {name: 'Vertical centering utilities'},
                {name: 'Stretched links'},
                {name: 'Enhanced spacing utilities'},
                {name: 'Display and positioning helpers'}
            ]}, 
            {name: <><strong>6. Better Accessibility</strong> - Accessibility has become a major focus in Bootstrap 5 through:</>, list: [
                {name: 'Improved ARIA support'},
                {name: 'Enhanced keyboard navigation'},
                {name: 'Better screen reader compatibility'},
                {name: 'Compliance with modern accessibility standards'}
            ]}, 
            {name: <><strong>7. Improved Documentation</strong> - Bootstrap's documentation has been updated to provide:</>, list: [
                {name: 'Clearer examples'},
                {name: 'Better explanations'},
                {name: 'Easier navigation'},
                {name: 'More comprehensive guides'}
            ]}, 
        ]
    }, {
        title: 'Advantages of Bootstrap',
        definitions: [
            <><strong>Responsive Design</strong> - Bootstrap follows a mobile-first approach, ensuring websites and applications adapt seamlessly to various screen sizes, including smartphones, tablets, and desktops.</>,
            <><strong>Faster Development</strong> - Developers can use pre-built components instead of creating everything from scratch, significantly reducing development time.</>,
            <><strong>Consistent User Interface</strong> - Bootstrap provides a uniform design language that ensures consistency throughout the application.</>,
            <><strong>Cross-Browser Compatibility</strong> - Applications built with Bootstrap work reliably across major browsers such as: <ul>
                <li>Chrome</li>
                <li>Firefox</li>
                <li>Safari</li>
                <li>Edge</li>
            </ul></>,
            <><strong>Strong Community Support</strong> - Bootstrap has a large global community that contributes tutorials, plugins, themes, and solutions to common problems.</>,
            <><strong>Accessibility Compliance</strong> - Bootstrap incorporates modern accessibility best practices, making applications usable by a wider audience.</>,
            <><strong>Regular Updates</strong> - The framework is actively maintained and continuously improved with new features, security patches, and performance optimizations.</>,
        ]
    }, {
        title: 'Important Global Settings in Bootstrap', definition: 'Bootstrap relies on several global settings that help standardize rendering across browsers and devices.', lists: [
            {
                title: '1. HTML5 Doctype', definition: 'Using the HTML5 doctype is essential for proper Bootstrap functionality.',
                example: {
                    codeExamples: [
                        {description: 'Left-to-Right (LTR)', code: `<!DOCTYPE html>\n<html lang="en">\n</html>`},
                        {description: 'Right-to-Left (RTL)', code: `<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n</html>`}
                    ],
                    explanation: 'RTL support is one of the major enhancements introduced in Bootstrap 5.'
                }
            }, {
                title: '2. Viewport Meta Tag', definitions: [
                    `Bootstrap uses a mobile-first development strategy. `,
                    `To ensure proper responsiveness and touch zooming, add the following meta tag inside the \`<head>\` section:`
                ],
                example: {
                    codeExample: {code: `<meta name="viewport" content="width=device-width, initial-scale=1">`},
                    explanation: 'This enables proper rendering on all screen sizes.'
                }
            }, {
                title: '3. Box-Sizing', definition: 'Bootstrap changes the default CSS box-sizing model from `content-box` to `border-box`. Benefits include:',
                definitions: [
                    `Predictable element sizing`,
                    `Easier layout management`,
                    `Padding does not affect total width calculations`
                ],
                example: {
                    codeExample: {code: `.selector-for-some-widget {\n    box-sizing: content-box;\n}`},
                    explanation: 'All nested elements, including `::before` and `::after`, inherit the specified box-sizing value.'
                }
            }, {
                title: '4. Reboot CSS', 
                definition: 'Bootstrap includes a feature called **Reboot**, which provides a consistent baseline across browsers. Reboot helps by:',
                definitions: [
                    `Normalizing browser styles`,
                    `Improving typography`,
                    `Fixing browser inconsistencies`,
                    `Creating a clean foundation for development`
                ]
            }
        ]
    }, {
        title: 'Bootstrap CDN', lists: [
            {
                title: 'What is a CDN?',
                definition: 'A Content Delivery Network (CDN) is a distributed network of servers that delivers website resources quickly by serving files from the server nearest to the user. Benefits include:',
                definitions: [
                    `Faster loading times`,
                    `Reduced server load`,
                    `Better user experience`,
                    `Improved performance worldwide`
                ]
            }
        ]
    }, {
        title: 'How to Use Bootstrap CDN', lists: [
            {
                title: 'Step 1: Create an HTML File', definition: 'Create a new HTML file using any code editor.',
            }, {
                title: 'Step 2: Add Bootstrap CDN Links', definition: 'Include Bootstrap CSS and JavaScript CDN links in your project.',
                example: {
                    codeExample: {code: `<head>\n    <link href="bootstrap.css" rel="stylesheet">\n</head>\n\n<body>\n    <script src="bootstrap.bundle.min.js"></script>\n</body>`},
                    explanation: 'The JavaScript bundle includes the necessary dependencies for Bootstrap components.'
                }
            }, {
                title: 'Step 3: Save and Run', definition: 'Save the file with the `.html` extension and open it in a browser to begin using Bootstrap components.',
            }
        ]
    }
]

/*
# Conclusion

Bootstrap is one of the most powerful and widely adopted front-end frameworks for modern web development. Its responsive grid system, rich collection of reusable components, cross-browser compatibility, accessibility features, and extensive documentation make it an excellent choice for building professional websites and web applications. With Bootstrap 5's shift to Vanilla JavaScript and improved performance, developers can create faster, more maintainable, and highly responsive user interfaces with greater efficiency.

*/