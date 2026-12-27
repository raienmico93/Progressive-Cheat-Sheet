import { type Components } from "../../../../components/Documentation"

export const HTMLIntro: Components[] =  [
    {
        title: 'What is HTML?',
        definition: [
            `HTML Stands for Hypertext Markup Language`,
            `HTML is the standard markup language for creating and structuring content on the web.`
        ],
    }, {
        title: 'A Simple HTML Document',
        example: {
            codeExample: {
                code: `<!DOCTYPE html>
<html>
  <head>\n    <title>Page Title</title>\n  </head>
  <body>\n    <h1>My First Heading</h1>\n    <p>My first paragraph.</p>\n  </body>
</html>`
            },
            outputExample: {outputHTML: <><h1 className="text-4xl">My First Heading</h1><p>My first paragraph.</p></>}
        }, 
        table: {
            caption: 'Components:',
            th: ['Parts', "Description"],
            td: [
                ['<!DOCTYPE html>', 'This declaration defines the document type and version (HTML5) and helps browsers display the page correctly.'],
                ['<html>', 'This is the root element that encloses all other HTML elements.'],
                ['<head>', 'This section contains meta-information about the document that is not displayed on the actual webpage.'],
                ['<title>', 'This defines the title of the HTML page, which is shown in the browser\'s title bar or page\'s tab.'],
                ['<body>', 'Contains all the visible content of the webpage, including headings, paragraphs, images, and links.'],
                ['<h1>', 'This defines the most important heading on the page.'],
                ['<p>', 'This defines a paragraph of text.'],
            ]
        }
    }
]