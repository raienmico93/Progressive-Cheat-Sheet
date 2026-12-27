import { type Components } from "../../../../components/Documentation"

export const HTMLLinks: Components[] = [
    {
        title: 'What is HTML Link?',
        definitions: [
            `HTML links, or hyperlinks, are defined by the <a> (anchor) tag and are used to connect web pages and resources.`,
            `The most essential attribute is href, which specifies the destination URL or file path.`
        ]
    }, {
        title: 'Basic Link Syntax',
        definition: [
            `Used for lists where the order of items does not matter.`,
            `Used for bullet point lists.`
        ],
        example: {
            codeExample: {code: `<a href="https:&#47&#47example.com">\n    Visit Example\n</a>`},
            outputExample: {outputHTML: <a href="https://example.com">Visit Example</a>}
        },
        table: {
            equalWidth: true,
            th: ['Parts', 'Description'],
            td: [
                ['<a>', 'The anchor tag that creates the hyperlink.'],
                ['href', 'The Hypertext Reference attribute, which holds the destination address.'],
                ['\"https://www.example.com\"', 'The URL of the linked page.'],
                ['Visit Example Website', 'The clickable link text visible to users.']
            ]
        }
    }, {
        title: 'href Attribute',
        definition: 'This Attribute Specifies the URL of the Link.',
        lists: [
            {
                title: 'Email Links',
                definition: 'mailto: opens the default email client.',
                example: {
                    codeExample: {
                        code: `<a href="mailto:someone@example.com">\n    Send Email\n</a>`
                    }, 
                }
            }, {
                title: 'Phone Number Links',
                definition: `tel: opens the phone dialer.`,
                example: {
                    codeExample: {
                        code: `<a href="tel:+1234567890">Call Us</a>`
                    }
                }
            }, {
                title: 'Linking to Sections (Anchor Links)',
                definition: `Links to a specific section within the same page using the id attribute of the target element.`,
                example: {
                    codeExample: {
                        code: `<a href="#htmlLinks">Go to Section</a>

<!-- Target Section at the Top -->`
            }, 
            outputExample: {outputHTML: <a href="#htmlLinks">Go to Section</a>}
        }
    }, {
        title: 'Relative URL',
        definition: 'Links to other pages within the same website using relative paths.',
        example: {
            codeExample: {
                code: `<a href="about.html">About Us</a>
<a href="/products/index.html">Our Products</a>`
            }
        }
    }, {
        title: 'Download Path',
        definition: `Links to other pages within the same website using relative paths.`,
        example: {
            codeExample: {
                code: `<a href="files/document.pdf" download>
    Download PDF
</a>

<a href="files/document.pdf" download="new-filename.pdf">
    Download as new-filename.pdf
</a>`
            }
        }
    }, {
        title: 'Media as Links',
        definition: `You can turn any element, such as an image, into a link by wrapping it in the anchor tag.`,
        example: {
            codeExample: {
                code: `<a href="home.html">
  <img src="logo.png" alt="Home">
</a>`
            }
        }
    }, {
        title: 'target Attribute',
        definition: 'The target attribute specifies where to open the linked document.',
        example: {
            codeExample: {
                code: `<a href="https:&#47&#47example.com" 
    target="_blank" 
    rel="noopener noreferrer">
    Open in new tab
</a>`, 
                    },
                    outputExample: {outputHTML: <a href="https://example.com" 
                    target="_blank" 
                    rel="noopener noreferrer">
                    Open in new tab
                </a>}
                }
            }
        ]
    }, {
        title: 'target Values',
        table: {
            equalWidth: true,
            th: ['Value', 'Description'],
            td: [
                ['_blank', 'Opens the linked document in a new window or tab'],
                ['_self', 'Opens the linked document in the same frame as it was clicked (this is default)'],
                ['_parent', 'Opens the linked document in the parent frame'],
                ['_top', 'Opens the linked document in the full body of the window'],
            ]
        }
    }
]