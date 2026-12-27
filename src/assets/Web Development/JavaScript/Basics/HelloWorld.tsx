import { type Components } from "../../../../components/Documentation"
import HTMLReactParser from "html-react-parser/lib/index"

export const JSHelloWorld: Components[] = [
    {
        title: 'console.log()', definitions: [
            'It is used to Writing data into the browser\'s developer console.',
            'This method prints data directly to the browser\'s debugging console.',
            'It is the most common tool used by developers for testing, debugging, and inspecting code behavior without changing what the user sees on the webpage.'
        ],
        exampleForm: {
            inputsForms: [{label: 'Write a message', value: 'Logged In'}],
            example: (e) => ({
                codeExample: {code: `let userStatus = "${e[0].value}";\nconsole.log(userStatus);`},
                outputExample: {outputCode: e[0].value},
                explanations: [
                    `let userStatus = "${e[0].value}"; creates a variable storing a text string.`,
                    `console.log(userStatus); sends that variable's value to the console.`,
                    `To see this output, you must right-click a webpage, select Inspect, and open the Console tab.`,
                    `It does not alter the visible user interface of the website.`
                ]
            })
        }
    }, {
        title: 'document.write()', definitions: [
            'Writing directly into the HTML output stream.',
            'This method writes text or HTML markup directly into the webpage document while the page is loading.',
            'If used after the HTML document has fully loaded (such as inside a button click event), it will completely overwrite and erase the existing page content.'
        ],
        exampleForm: {
            inputsForms: [{label: 'Write a HTML String', value: '<h1>Welcome to My Site</h1>'}],
            example: (e) => ({
                codeExample: {code: `document.write("${e[0].value}");`},
                outputExample: {outputHTML: <>{HTMLReactParser(e[0].value ?? '')}</>},
                explanations: [
                    <><strong>document</strong> refers to the entire web page object model..write(...) injects the provided string directly into the page source.</>,
                    <>The browser parses <strong>{`"<h1>Welcome to My Site</h1>"`}</strong> as real HTML.It renders a large, bold heading on the screen.</>,
                    <><strong>Warning:</strong> Avoid using this in modern production apps, as it can accidentally delete your whole page.</>
                ]
            })
        }
    }, {
        title: 'innerHTML', definitions: [
            'Writing into an existing HTML element.',
            'This property allows JavaScript to access, modify, or replace the content inside a specific HTML element. ',
            'It searches for an element using its unique ID or class and updates its internal text or HTML code dynamically.'
        ],
        exampleForm: {
            inputsForms: [{label: 'Write a HTML String', value: '<b>Task Completed!</b>'}],
            example: (e) => ({
                codeExamples: [
                    {description: 'HTML', code: `<div id="output-box"></div>`}, 
                    {description: 'JavaScript', code: `document.getElementById("output-box").innerHTML = "${e[0].value}";`}
                ],
                outputExample: {outputHTML: <>HTMLReactParser(e[0].value ?? '')</>},
                explanations: [
                    <><strong>document.getElementById("output-box") </strong>targets the empty {`<div>`} using its specific ID.</>,
                    <><strong>.innerHTML = ...</strong> changes the contents inside that specific {`<div>`}.</>,
                    <>The browser reads the {`<b>`} tags and displays the text <strong>"Task Completed!"</strong> in bold letters.</>,
                    `This is the preferred modern method for changing specific parts of a webpage dynamically.`
                ]
            })
        }
    }, {
        title: 'window.alert()', definitions: [
            `Displaying data in a modal pop-up box.`,
            `This method creates a pop-up warning or notification box that appears over the webpage. `,
            `It forces the user to interact by clicking "OK" before they can continue browsing or interacting with the site.`
        ], 
        exampleForm: {
            inputsForms: [{label: 'Write the HTML String', value: 'Your session is about to expire!'}],
            example: (e) => ({
                codeExamples: [
                    {description: 'HTML', code: `<button onclick="myFunction()">Click</button>`},
                    {description: 'JS', code: `function myFunction() {\n    window.alert("${e[0].value}");\n}`}
                ],
                outputExample: {outputHTML: <><button className="bg-gray-200 px-2 py-1 rounded-[3px]" onClick={() => window.alert(e[0].value)}>Click</button></>},
                explanations: [
                    <><strong>window</strong> represents the browser window object (you can also just type alert()).</>,
                    <><strong>.alert(...)</strong> pauses the execution of the script and freezes the browser screen.A dialog box pops up displaying the text message.</>,
                    `The script only resumes running after the user dismisses the box.`
                ]
            })
        }
    }
]