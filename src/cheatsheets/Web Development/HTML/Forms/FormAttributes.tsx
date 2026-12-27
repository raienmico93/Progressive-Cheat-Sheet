import { type Components } from "../../../../components/Documentation"

export const HTMLFormAttributes: Components[] = [
    {
        title: 'Overview',
        definition: `HTML form attributes control how forms behave, where they send data, and how users interact with inputs.`
    }, {
        title: 'action', definitions: [
            `The action attribute in HTML specifies where to send the form data when a user clicks the submit button.`,
            `It points to a server-side script, API endpoint, or email handler responsible for processing the collected information.`
        ],
        examples: [
            {
                description: 'Absolute URL: Directs the form data to an external, fully qualified web address',
                codeExample: {code: `<form action="https://example.com" method="POST">
    <label for="email">Email:</label>
    <input type="email" id="email" name="email">
    <button type="submit">Submit</button>
</form>`},
                explanation: 'Upon submission, the browser sends the user\'s email address over to an external API endpoint (like a third-party server or a forms backend service) to be processed.'
            }, {
                description: 'Relative Path: Directs the form data to a specific file or endpoint located on the same website/server.',
                codeExample: {code: `<form action="/backend/process-form.php" method="POST">
    <label for="username">Username:</label>
    <input type="text" id="username" name="username">
    <button type="submit">Submit</button>
</form>`},
                explanation: 'The browser submits the form data to the process-form.php script located inside the /backend/ folder on the currently hosted domain.'
            }, {
                description: 'Current Page (Empty String / Omitted): Sends the form data to the exact same URL where the form is currently being displayed.',
                codeExample: {code: `<form action="" method="POST">
    <label for="search">Search:</label>
    <input type="text" id="search" name="search">
    <button type="submit">Search</button>
</form>`},
                explanation: 'Leaving the action attribute empty (or removing it entirely) means the same page will refresh and reload, usually utilizing a server-side language (like PHP or Python) on that same page to handle the input.'
            }, {
                description: 'Mailto Link: Opens the user\'s default desktop email client (like Outlook or Apple Mail) to email the form contents.',
                codeExample: {code: `<form action="mailto:contact@example.com" method="POST" enctype="text/plain">
    <label for="message">Message:</label>
    <textarea id="message" name="message"></textarea>
    <button type="submit">Send Email</button>
</form>`},
                explanations: [
                    `When clicked, the browser triggers the mail client and drafts a new email to contact@example.com containing the form input.`,
                    `Note: This is generally unreliable for public websites and is mostly used for debugging or intranet forms.`
                ]
            }, {
                description: 'Dialog Method: Bypasses server submission entirely and closes the dialogue element the form is contained in.',
                codeExample: {code: `<dialog id="myDialog">
    <form action="dialog" method="dialog">
        <p>Are you sure you want to delete this?</p>
        <button type="submit">Confirm</button>
    </form>
</dialog>`},
                explanation: 'When "Confirm" is clicked, the action="dialog" attribute closes the <dialog> element automatically without communicating with any server.'
            },
        ]
    }, {
        title: 'method', definitions: [
            `The HTML method attribute determines how your form data is sent to the server for processing. `,
            `It accepts two primary values such as GET and POST, which dictate whether the data is exposed in the URL or securely enclosed in the request body.`
        ],
        lists: [
            {
                title: 'GET', definitions: [
                    `Appends the form data as URL parameters (name-value pairs) in the web address.`,
                    `It is the default behavior if no method is specified.`
                ],
                example: {
                    codeExample: {
                        code: `<form action="/search-results" method="get">
    <label for="query">Search:</label>
    <input type="text" id="query" name="query">
    <button type="submit">Search</button>
</form>`
                    },
                    explanations: [
                        `When you click "Search" and type "apple", the browser redirects to /search-results?query=apple.`,
                        `Great for bookmarking or sharing searches, but never use this for sensitive data (like passwords) as the information is highly visible and limited to a few thousand characters.`
                    ]
                }
            }, {
                title: 'POST', definitions: [
                    `Sends the form data inside the body of the HTTP request.`,
                    `The data remains hidden from the user's URL bar.`
                ],
                example: {
                    codeExample: {
                        code: `<form action="/login-process" method="post">
    <label for="username">Username:</label>
    <input type="text" id="username" name="username">
    <label for="password">Password:</label>
    <input type="password" id="password" name="password">
    <button type="submit">Log In</button>
</form>`
                    },
                    explanations: [
                        `When submitted, the username and password are sent securely under the hood in the HTTP request payload rather than being added to the end of /login-process.`,
                        `Ideal and secure for sending sensitive information or handling large amounts of data, but the submission cannot be easily bookmarked.`
                    ]
                }
            }
        ]
    }, {
        title: 'autocomplete', 
        definition: `The HTML autocomplete attribute allows you to specify whether a browser should automatically prefill form controls with previously entered values, or provide specific hints to assistive technologies about the kind of data expected.`,
        lists: [
            {
                title: 'on', definition: 'Default. Enables browser autocomplete so that inputs are populated using past history.',
                example: {
                    codeExample: {code: `<input type="text" name="name" autocomplete="on">`},
                    explanation: 'The browser will suggest and autofill names previously used in this field.'
                }
            }, {
                title: 'off', definition: 'Disables the browser\'s internal autocomplete entirely.',
                example: {
                    codeExample: {code: `<input type="password" name="pwd" autocomplete="off">`},
                    explanation: 'Useful for highly sensitive data (like one-time passwords) to force manual entry.'
                }
            }
        ]
    }, {
        title: 'enctype', definitions: [
            `The enctype attribute specifies how form data is encoded before it is sent to the server. It can only be used when method="POST".`,
            `Choosing the correct type ensures the server can properly read and process user inputs, file uploads, or raw text strings.`
        ],
        lists: [
            {
                title: 'application/x-www-form-urlencoded', definitions: [
                    `This is the default encoding type if enctype is not specified. `,
                    `It encodes all characters before sending them, converting spaces to + and special characters into ASCII HEX values.`
                ],
                example: {
                    codeExample: {code: `<form action="/submit-data" method="POST" enctype="application/x-www-form-urlencoded">
    <label for="username">Username:</label>
    <input type="text" id="username" name="username">
    
    <button type="submit">Submit</button>
</form>`},
                    explanations: [
                        `When submitted, the data looks like a standard URL query string (e.g., username=JohnDoe).`,
                        `It is highly efficient for standard text-only data like names, emails, or messages, but cannot handle file uploads.`
                    ]
                }
            }, {
                title: 'multipart/form-data', definitions: [
                    `This encoding type ensures that form data is not encoded into a single string.`,
                    `Instead, it sends the data in multiple parts (chunks), making it the mandatory choice for uploading files.`
                ],
                example: {
                    codeExample: {code: `<form action="/upload-file" method="POST" enctype="multipart/form-data">
    <label for="profile_pic">Upload Picture:</label>
    <input type="file" id="profile_pic" name="profile_pic">
    
    <button type="submit">Upload</button>
</form>`},
                    explanations: [
                        `If a user attaches an image, the browser divides the HTTP request into boundaries for the text data and the raw binary file data.`,
                        `If this attribute is missing, the server will only receive the file name as text, rather than the actual file content.`
                    ]
                }
            }, {
                title: 'text/plain', definitions: [
                    `This sends the form data as plain text with no encoding at all.`,
                    `Spaces are converted to %20 or regular spaces, and special characters are not converted.`
                ],
                example: {
                    codeExample: {code: `<form action="/debug-receiver" method="POST" enctype="text/plain">
    <label for="message">Message:</label>
    <textarea id="message" name="message"></textarea>
    
    <button type="submit">Send</button>
</form>`},
                    explanations: [
                        `This is rarely used in production websites because it is unsafe and unsuited for processing data server-side.`,
                        `It is primarily used for debugging purposes to easily read what a user actually submitted, or to automatically generate human-readable emails.`
                    ]
                }
            }
        ]
    }, {
        title: 'novalidate', definitions: [
            `The HTML novalidate attribute is a boolean attribute that disables the browser's default form validation (e.g., checking for valid email formats or required fields) upon submission.`,
            `When added, it allows the form to send data to the server even if the inputs are incomplete or invalid.`
        ],
        examples: [
            {
                codeExample: {code: `<form action="/save-draft" novalidate>
    <input type="email" name="user_email" required>
    <button type="submit">Save Draft</button>
</form>`},
                explanations: [
                    `Normally, the browser blocks submission if a required email field is empty or malformed.`,
                    `The novalidate attribute bypasses this rule, which is useful when saving incomplete draft forms.`
                ]
            }, 
        ]
    }, {
        title: 'target', definitions: [
            `The HTML <form> target attribute specifies where to display the response received from the server after submitting a form.`,
            `It determines if the result page opens in the same tab, a new tab, or a specific frame.`
        ],
        lists: [
            {
                title: '_self (Default)', definition: 'Loads the form response in the current window, tab, or frame where the form exists.',
                example: {
                    codeExample: {code: `<form action="/submit-profile" method="POST" target="_self">
    <input type="text" name="username">
    <button type="submit">Update Profile</button>
</form>`},
                    explanation: 'When a user clicks "Update Profile", the page reloads, and the success message or updated profile page displays right inside the exact same tab.'
                }
            }, {
                title: '_blank', definition: 'Loads the form response in a brand new browser tab or window.',
                example: {
                    codeExample: {code: `<form action="/download-pdf" method="GET" target="_blank">
    <input type="hidden" name="report_id" value="101">
    <button type="submit">View Full Report</button>
</form>`},
                    explanation: 'Clicking this button keeps the user\'s current page open while spawning a fresh tab to process and display the generated PDF report.'
                }
            }, {
                title: '_parent', definition: 'Loads the response in the immediate parent frame of the current frame (used inside frames or <iframe> elements).',
                example: {
                    codeExample: {code: `<!-- Code placed inside an iframe -->
<form action="/exit-widget" method="POST" target="_parent">
    <button type="submit">Back to Main Dashboard</button>
</form>`},
                    explanation: 'If this form lives inside a small nested widget (<iframe>), submitting it forces the parent page surrounding that iframe to navigate to the new URL.'
                }
            }, {
                title: '_top', definition: 'Breaks out of all nested frames and loads the form response in the full, top-level browser window.',
                example: {
                    codeExample: {code: `<!-- Code placed inside deeply nested frames -->
<form action="/logout" method="POST" target="_top">
    <button type="submit">Log Out</button>
</form>`},
                    explanation: 'It cancels all frame layouts. The login or logged-out home page will take over the entire screen, wiping away any frames or sidebars.'
                }
            }, {
                title: 'custom_name (Named Frame)', definition: 'Loads the response inside a specific, custom-named <iframe> on the same page.',
                example: {
                    codeExample: {code: `<form action="/preview-email" method="POST" target="preview_frame">
    <textarea name="email_body">Hello World</textarea>
    <button type="submit">Run Preview</button>
</form>

<iframe name="preview_frame" src="about:blank" style="width:100%; height:200px;"></iframe>`},
                    explanation: 'Submitting the form will not reload the main page or open a new tab. Instead, the results from /preview-email load directly inside the designated <iframe> box below the form.'
                }
            }, 
        ]
    }, {
        title: 'name', definitions: [
            `The HTML name attribute is an essential form property used to identify form data when it is sent to a server, acting as the "key" in the submitted key-value pairs.`,
            `Without a name attribute, an input field's data will not be submitted to the backend at all.`
        ],
        example: {
            codeExample: {code: `<form name="feedbackForm">\n    <!-- Form elements -->\n</form>`},
            explanation: 'Giving the form a name allows JavaScript to easily target and manipulate this specific form using document.forms["feedbackForm"].'
        }, 
    }, {
        title: 'rel', definitions: [
            `The <form> rel attribute defines the relationship between the current document and the destination URL where the form data is submitted (the action attribute).`,
            `It is primarily used to prevent security vulnerabilities and optimize browsing behavior, especially when the form submission targets a new tab or window (target="_blank")`
        ],
        example: {
            codeExample: {code: `<form action="https://external-site.com" target="_blank" rel="noopener noreferrer">\n    <button type="submit">External Submit</button>\n</form>`},
            explanation: `When paired with target="_blank", noopener noreferrer prevents the newly opened external page from accessing your original page window object, improving security and performance.`
        },
        table: {
            th: ['Value', 'Description'],
            td: [
                ['', ''],
            ]
        }
    }
]

/*
 External Relationships1. externalDefinition: Indicates that the form submission target is not part of the same site as the current document.Example:html<form action="https://external-survey-site.com" rel="external">
  <button type="submit">Take External Survey</button>
</form>
Use code with caution.Explanation: Informational marker for browsers, search engines, and scripts. It flags that submitting this form takes the user outside the current domain.2. noopenerDefinition: Prevents the newly opened page from accessing the window that opened it via window.opener.Example:html<form action="/search" target="_blank" rel="noopener">
  <input type="search" name="q">
  <button type="submit">Search</button>
</form>
Use code with caution.Explanation: Essential security feature when using target="_blank". It stops the new page from maliciously manipulating or redirecting your original page.3. noreferrerDefinition: Prevents the browser from sending the Referer header to the target destination.Example:html<form action="https://partner-deals.com" target="_blank" rel="noreferrer">
  <button type="submit">Buy Now</button>
</form>
Use code with caution.Explanation: Protects user privacy. The destination website will not know which specific page or form URL the user came from. It also implicitly triggers the noopener behavior.Browser and Navigation Instructions4. openerDefinition: Explicitly allows the newly opened page to control and access the opening window via window.opener.Example:html<form action="/dashboard-popout" target="_blank" rel="opener">
  <button type="submit">Open Control Panel</button>
</form>
Use code with caution.Explanation: Used when the new window needs to pass data back to the original form window. Only use this for internal, trusted pages.5. helpDefinition: Indicates that the form submission target provides context-sensitive help or documentation relative to the form.Example:html<form action="/help/troubleshooter" rel="help">
  <button type="submit">Get Help with this Error</button>
</form>
Use code with caution.Explanation: Helps search engines and screen readers understand that submitting this form leads to support assets rather than a data action.Document and Search Engine Relations6. licenseDefinition: Indicates that the target of the form submission contains the copyright license agreements governing the current document.Example:html<form action="/legal/terms-of-service" rel="license">
  <button type="submit">View Terms</button>
</form>
Use code with caution.Explanation: Provides semantic structure for automated web crawlers tracking copyright, open-source compliance, or legal documentation.7. nextDefinition: Indicates that the form submission target represents the next logical step or page in a multi-part sequence.Example:html<form action="/checkout/step-2" rel="next">
  <button type="submit">Continue to Shipping</button>
</form>
Use code with caution.Explanation: Hints to the browser that this form progresses a wizard or multi-page questionnaire. Browsers can pre-fetch resources to speed up load times.8. prevDefinition: Indicates that the form submission target represents the previous step or page in a multi-part sequence.Example:html<form action="/checkout/step-1" rel="prev">
  <button type="submit">Back to Cart</button>
</form>
Use code with caution.Explanation: The counterpart to rel="next". It tells search engines and browsers that this form returns the user to the preceding contextual page.9. searchDefinition: Indicates that the form submission target leads to a dedicated search page or resource for the website.Example:html<form action="/site-search" rel="search">
  <input type="text" name="term">
  <button type="submit">Search Site</button>
</form>
Use code with caution.Explanation: Gives semantic meaning to your main search form. Search engine crawlers look for this to index how your site's search function behaves.Non-Standard / Common Vendor Values10. nofollow (Non-Standard for Forms)Definition: Instructs search engine crawlers not to follow or pass search engine ranking credits (SEO juice) to the target page.Example:html<form action="https://unverified-third-party.com" rel="nofollow">
  <button type="submit">Go to Partner Login</button>
</form>
Use code with caution.Explanation: While formally designed for <a> links, some developers use it on forms to signal to search engines that the form destination should not be crawled or trusted.
*/