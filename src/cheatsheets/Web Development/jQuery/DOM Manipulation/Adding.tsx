import type { Components } from "../../../../components/Documentation";

export const Adding: Components[] = [
    {
        title: "jQuery Adding Elements",
        definitions: [
            "jQuery adding elements refers to the set of methods that allow developers to dynamically insert new content into the DOM (Document Object Model) using jQuery's simplified API.",
            "In jQuery, adding elements involves methods that create, parse, and insert HTML strings, DOM elements, or jQuery objects into the document at specified positions relative to selected elements, leveraging jQuery's traversal and manipulation capabilities.",
            "jQuery has easy-to-use commands that let you add new stuff (like text, HTML, or elements) to your webpage without reloading it. You just pick a spot (inside, before, after) and tell jQuery what to put there."
        ]
    },
    {
        title: "Adding Elements Methods",
        definitions: [
            "jQuery provides a suite of methods for inserting new content into the DOM at various positions relative to selected elements."
        ],
        lists: [
            {
                title: ".append() and .appendTo()",
                definitions: [
                    "Insert content, specified by the parameter, to the end of each element in the set of matched elements.",
                    ".append() and .appendTo() perform the same task but differ in syntax: .append(content) inserts content inside selected elements; .appendTo(target) appends selected elements to a target.",
                    "These methods add content as the last child inside the selected elements. Think of adding a new item at the bottom of a list."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic .append()",
                            code: `$(selector).append(content);\n// content can be HTML string, DOM element, or jQuery object`,
                            explanations: [
                                "$(selector) selects the target element(s).",
                                ".append() inserts the provided content as the last child inside each selected element.",
                                "content can be a string, element, or jQuery object."
                            ]
                        },
                        {
                            description: "Basic .appendTo()",
                            code: `$(content).appendTo(target);\n// target is a selector, element, or jQuery object`,
                            explanations: [
                                "$(content) creates or selects the content to insert.",
                                ".appendTo(target) appends that content to the end of the target element(s).",
                                "This reverses the order: content first, target second."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Appending a new list item to an unordered list",
                        codeExamples: [
                            {
                                description: "HTML",
                                code: `<ul id="fruits">\n    <li>Apple</li>\n    <li>Banana</li>\n</ul>\n<button id="add">Add Cherry</button>`,
                                explanations: [
                                    "A simple unordered list with two items.",
                                    "A button to trigger the addition."
                                ]
                            },
                            {
                                description: "jQuery",
                                code: `$('#add').click(function() {\n    $('#fruits').append('<li>Cherry</li>');\n});`,
                                explanations: [
                                    "When button is clicked, a new <li> with text 'Cherry' is appended to the end of #fruits.",
                                    "This inserts the item as the last child."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `<ul id="fruits">\n    <li>Apple</li>\n    <li>Banana</li>\n    <li>Cherry</li>\n</ul>`,
                            explanations: [
                                "The new item appears after Banana.",
                                "The original list items remain unchanged."
                            ]
                        },
                        explanations: [
                            "The .append() method adds the new <li> inside the <ul>, after all existing children.",
                            "Event handling is used to trigger the addition dynamically."
                        ]
                    }
                ],
                commonCases: [
                    "Adding new rows to a table.",
                    "Appending messages to a chat window.",
                    "Inserting dynamically loaded content into a container."
                ]
            },
            {
                title: ".prepend() and .prependTo()",
                definitions: [
                    "Insert content, specified by the parameter, to the beginning of each element in the set of matched elements.",
                    ".prepend() and .prependTo() perform the same task but differ in syntax: .prepend(content) inserts content as the first child inside selected elements; .prependTo(target) prepends selected elements to a target.",
                    "These methods add content as the first child inside the selected elements. Think of adding a new item at the top of a list."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic .prepend()",
                            code: `$(selector).prepend(content);\n// content can be HTML string, DOM element, or jQuery object`,
                            explanations: [
                                "$(selector) selects the target element(s).",
                                ".prepend() inserts the provided content as the first child inside each selected element.",
                                "content can be a string, element, or jQuery object."
                            ]
                        },
                        {
                            description: "Basic .prependTo()",
                            code: `$(content).prependTo(target);\n// target is a selector, element, or jQuery object`,
                            explanations: [
                                "$(content) creates or selects the content to insert.",
                                ".prependTo(target) prepends that content to the beginning of the target element(s).",
                                "This reverses the order: content first, target second."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Prepending a new list item to an unordered list",
                        codeExamples: [
                            {
                                description: "HTML",
                                code: `<ul id="fruits">\n    <li>Apple</li>\n    <li>Banana</li>\n</ul>\n<button id="add">Add Avocado</button>`,
                                explanations: [
                                    "A simple unordered list with two items.",
                                    "A button to trigger the addition."
                                ]
                            },
                            {
                                description: "jQuery",
                                code: `$('#add').click(function() {\n    $('#fruits').prepend('<li>Avocado</li>');\n});`,
                                explanations: [
                                    "When button is clicked, a new <li> with text 'Avocado' is prepended to the beginning of #fruits.",
                                    "This inserts the item as the first child."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `<ul id="fruits">\n    <li>Avocado</li>\n    <li>Apple</li>\n    <li>Banana</li>\n</ul>`,
                            explanations: [
                                "The new item appears before Apple.",
                                "The original list items shift down."
                            ]
                        },
                        explanations: [
                            "The .prepend() method adds the new <li> inside the <ul>, before all existing children.",
                            "Useful for adding newest items to the top."
                        ]
                    }
                ],
                commonCases: [
                    "Adding latest news headlines at the top of a feed.",
                    "Inserting a form validation error message at the top of a container.",
                    "Prepending a logo or branding element inside a header."
                ]
            },
            {
                title: ".after() and .insertAfter()",
                definitions: [
                    "Insert content, specified by the parameter, after each element in the set of matched elements.",
                    ".after() and .insertAfter() perform the same task but differ in syntax: .after(content) inserts content after the selected elements; .insertAfter(target) inserts selected content after a target element.",
                    "These methods add content as a sibling immediately after the selected elements. Imagine placing something to the right of an element in a row (or below in a vertical layout)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic .after()",
                            code: `$(selector).after(content);\n// content can be HTML string, DOM element, or jQuery object`,
                            explanations: [
                                "$(selector) selects the element(s) that will have content inserted after them.",
                                ".after() inserts the provided content as a sibling immediately following each selected element.",
                                "content can be a string, element, or jQuery object."
                            ]
                        },
                        {
                            description: "Basic .insertAfter()",
                            code: `$(content).insertAfter(target);\n// target is a selector, element, or jQuery object`,
                            explanations: [
                                "$(content) creates or selects the content to insert.",
                                ".insertAfter(target) inserts that content after the target element(s).",
                                "This reverses the order: content first, target second."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Adding a paragraph after a div",
                        codeExamples: [
                            {
                                description: "HTML",
                                code: `<div id="box">Original content</div>\n<button id="add">Add After</button>`,
                                explanations: [
                                    "A div with some text.",
                                    "A button to trigger the insertion."
                                ]
                            },
                            {
                                description: "jQuery",
                                code: `$('#add').click(function() {\n    $('#box').after('<p>Added after the box</p>');\n});`,
                                explanations: [
                                    "When button is clicked, a new <p> is inserted after the #box div.",
                                    "The new paragraph becomes a sibling immediately following #box."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `<div id="box">Original content</div>\n<p>Added after the box</p>\n<button id="add">Add After</button>`,
                            explanations: [
                                "The new paragraph appears after the #box div but before the button.",
                                "Both #box and the new <p> are siblings under the same parent."
                            ]
                        },
                        explanations: [
                            "The .after() method adds the new element outside and after the selected element.",
                            "Useful for inserting elements between existing siblings."
                        ]
                    }
                ],
                commonCases: [
                    "Adding a clearfix div after floated elements.",
                    "Inserting a new row after a specific row in a table.",
                    "Appending a divider or separator after a section."
                ]
            },
            {
                title: ".before() and .insertBefore()",
                definitions: [
                    "Insert content, specified by the parameter, before each element in the set of matched elements.",
                    ".before() and .insertBefore() perform the same task but differ in syntax: .before(content) inserts content before the selected elements; .insertBefore(target) inserts selected content before a target element.",
                    "These methods add content as a sibling immediately before the selected elements. Think of placing something to the left of an element in a row (or above in a vertical layout)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic .before()",
                            code: `$(selector).before(content);\n// content can be HTML string, DOM element, or jQuery object`,
                            explanations: [
                                "$(selector) selects the element(s) that will have content inserted before them.",
                                ".before() inserts the provided content as a sibling immediately preceding each selected element.",
                                "content can be a string, element, or jQuery object."
                            ]
                        },
                        {
                            description: "Basic .insertBefore()",
                            code: `$(content).insertBefore(target);\n// target is a selector, element, or jQuery object`,
                            explanations: [
                                "$(content) creates or selects the content to insert.",
                                ".insertBefore(target) inserts that content before the target element(s).",
                                "This reverses the order: content first, target second."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Adding a heading before a paragraph",
                        codeExamples: [
                            {
                                description: "HTML",
                                code: `<p id="target">This is the target paragraph.</p>\n<button id="add">Add Heading</button>`,
                                explanations: [
                                    "A paragraph with an id.",
                                    "A button to trigger the insertion."
                                ]
                            },
                            {
                                description: "jQuery",
                                code: `$('#add').click(function() {\n    $('#target').before('<h2>Section Heading</h2>');\n});`,
                                explanations: [
                                    "When button is clicked, a new <h2> is inserted before the #target paragraph.",
                                    "The new heading becomes a sibling immediately preceding #target."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `<h2>Section Heading</h2>\n<p id="target">This is the target paragraph.</p>\n<button id="add">Add Heading</button>`,
                            explanations: [
                                "The new heading appears before the #target paragraph.",
                                "Both are siblings under the same parent."
                            ]
                        },
                        explanations: [
                            "The .before() method adds the new element outside and before the selected element.",
                            "Useful for inserting labels or headings preceding content."
                        ]
                    }
                ],
                commonCases: [
                    "Inserting a label before an input field.",
                    "Adding a title before a list.",
                    "Placing a warning message before a form."
                ]
            },
            {
                title: ".html()",
                definitions: [
                    "Get the HTML contents of the first element in the set of matched elements or set the HTML contents of every matched element.",
                    ".html() when used as a setter replaces the innerHTML of each selected element with the provided HTML string. When used as a getter, it returns the HTML content of the first matched element.",
                    "This method lets you replace all the content inside an element with new HTML. It's like clearing out a box and putting new stuff in."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Setter .html()",
                            code: `$(selector).html(htmlString);\n// htmlString is a string of HTML markup`,
                            explanations: [
                                "$(selector) selects the target element(s).",
                                ".html(htmlString) replaces the content of each selected element with the provided HTML.",
                                "The HTML string can contain tags, text, and nested elements."
                            ]
                        },
                        {
                            description: "Getter .html()",
                            code: `var content = $(selector).html();\n// content is the HTML inside the first matched element`,
                            explanations: [
                                "When called without arguments, .html() returns the HTML content of the first element in the set.",
                                "Useful for reading current content before modification."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Replacing content of a div with new HTML",
                        codeExamples: [
                            {
                                description: "HTML",
                                code: `<div id="container">\n    <p>Old content</p>\n</div>\n<button id="replace">Replace</button>`,
                                explanations: [
                                    "A container div with an old paragraph.",
                                    "A button to trigger replacement."
                                ]
                            },
                            {
                                description: "jQuery",
                                code: `$('#replace').click(function() {\n    $('#container').html('<h3>New Heading</h3><p>New paragraph with <strong>bold</strong> text.</p>');\n});`,
                                explanations: [
                                    "When button is clicked, the entire content of #container is replaced with new HTML.",
                                    "The old <p> is completely removed, and new elements are inserted."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `<div id="container">\n    <h3>New Heading</h3>\n    <p>New paragraph with <strong>bold</strong> text.</p>\n</div>\n<button id="replace">Replace</button>`,
                            explanations: [
                                "The container now holds the new HTML structure.",
                                "Any previous content is gone."
                            ]
                        },
                        explanations: [
                            "The .html() setter replaces inner content entirely.",
                            "It is a powerful method but should be used carefully to avoid losing attached event handlers."
                        ]
                    }
                ],
                commonCases: [
                    "Updating a panel with AJAX-fetched HTML.",
                    "Clearing and rebuilding a list based on new data.",
                    "Injecting a modal dialog's content."
                ]
            },
            {
                title: ".text()",
                definitions: [
                    "Get the combined text contents of each element in the set of matched elements, including their descendants, or set the text contents of the matched elements.",
                    ".text() when used as a setter replaces the text content of each selected element with the provided string, escaping any HTML entities. When used as a getter, it returns the concatenated text of all matched elements.",
                    "This method deals only with plain text, not HTML. It's like pasting text into a document; any HTML tags you include will be displayed literally, not rendered."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Setter .text()",
                            code: `$(selector).text(textString);\n// textString is the plain text to set`,
                            explanations: [
                                "$(selector) selects the target element(s).",
                                ".text(textString) replaces the content of each selected element with the provided text.",
                                "Any HTML in textString will be escaped and displayed as text."
                            ]
                        },
                        {
                            description: "Getter .text()",
                            code: `var text = $(selector).text();\n// text is the combined text content of all matched elements`,
                            explanations: [
                                "When called without arguments, .text() returns the text content of all matched elements concatenated.",
                                "Useful for reading what is displayed to the user."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Setting text content safely",
                        codeExamples: [
                            {
                                description: "HTML",
                                code: `<div id="message">Old message</div>\n<button id="update">Update</button>`,
                                explanations: [
                                    "A div with some old text.",
                                    "A button to update it."
                                ]
                            },
                            {
                                description: "jQuery",
                                code: `$('#update').click(function() {\n    var userInput = '<script>alert("xss")</script>';\n    $('#message').text(userInput);\n});`,
                                explanations: [
                                    "The variable userInput contains HTML-like string.",
                                    ".text() sets it as plain text, so the script tags are displayed as text, not executed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `<div id="message">&lt;script&gt;alert("xss")&lt;/script&gt;</div>\n<button id="update">Update</button>`,
                            explanations: [
                                "The browser displays the literal text '<script>alert(\"xss\")</script>'.",
                                "No script execution occurs because the content is escaped."
                            ]
                        },
                        explanations: [
                            "The .text() method is safe for inserting untrusted content.",
                            "It prevents XSS attacks by escaping HTML characters."
                        ]
                    }
                ],
                commonCases: [
                    "Displaying user comments or messages without rendering HTML.",
                    "Updating the text of a button or label.",
                    "Extracting text content for processing."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using .append() with multiple elements incorrectly",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `$('#list1').append('<li>Item</li>');\n$('#list2').append('<li>Item</li>');`,
                                explanations: [
                                    "This works but is not efficient; it makes two separate DOM manipulations.",
                                    "If you need to append to many lists, consider using a loop or a combined selector."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `$('#list1, #list2').append('<li>Item</li>');`,
                                explanations: [
                                    "Using a comma-separated selector applies .append() to both lists in one call.",
                                    "More efficient and concise."
                                ]
                            }
                        ],
                        explanations: [
                            "The error is not a syntax error but a performance and code efficiency issue.",
                            "Debugging technique: always consider combining selectors to avoid repetitive jQuery calls."
                        ]
                    },
                    {
                        description: "Mixing .text() and .html() incorrectly",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `$('#output').text('<strong>Hello</strong>');\n// Expecting bold text, but seeing literal tags`,
                                explanations: [
                                    "The .text() method treats the string as plain text, so the <strong> tags are displayed as text.",
                                    "The output shows '<strong>Hello</strong>' literally."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `$('#output').html('<strong>Hello</strong>');\n// Now the text is bold`,
                                explanations: [
                                    "Use .html() when you want to insert HTML markup that should be rendered.",
                                    "Ensure the content is safe if it comes from user input."
                                ]
                            }
                        ],
                        explanations: [
                            "The error is a misunderstanding of .text() vs .html().",
                            "Debugging: check what you actually see in the DOM; if tags appear as text, you used .text() instead of .html()."
                        ]
                    },
                    {
                        description: "Losing event handlers after .html()",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `$('#container').html('<button id="btn">Click</button>');\n$('#btn').click(function() { alert('clicked'); });\n// Later, replacing content loses the handler`,
                                explanations: [
                                    "If you later call $('#container').html('<p>new content</p>'), the original button and its click handler are destroyed.",
                                    "The handler is not automatically reattached to the new content."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `$('#container').on('click', '#btn', function() { alert('clicked'); });\n// Use event delegation`,
                                explanations: [
                                    "Event delegation attaches the handler to a parent that remains, and it works for future child elements.",
                                    "This preserves functionality even after .html() replacement."
                                ]
                            }
                        ],
                        explanations: [
                            "The error is losing event bindings when replacing innerHTML.",
                            "Debugging: check if events stop working after DOM updates; use delegated events or reattach handlers after replacement."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "jQuery API Documentation - .append() - https://api.jquery.com/append/",
                    "jQuery API Documentation - .appendTo() - https://api.jquery.com/appendTo/",
                    "jQuery API Documentation - .prepend() - https://api.jquery.com/prepend/",
                    "jQuery API Documentation - .prependTo() - https://api.jquery.com/prependTo/",
                    "jQuery API Documentation - .after() - https://api.jquery.com/after/",
                    "jQuery API Documentation - .insertAfter() - https://api.jquery.com/insertAfter/",
                    "jQuery API Documentation - .before() - https://api.jquery.com/before/",
                    "jQuery API Documentation - .insertBefore() - https://api.jquery.com/insertBefore/",
                    "jQuery API Documentation - .html() - https://api.jquery.com/html/",
                    "jQuery API Documentation - .text() - https://api.jquery.com/text/",
                    "MDN Web Docs - DOM Manipulation - https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Manipulation",
                    "OWASP XSS Prevention Cheat Sheet - https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"
                ]
            }
        ]
    }
]