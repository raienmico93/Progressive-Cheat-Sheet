import type { Components } from "../../../../components/Documentation";

export const Attributes: Components[] = [
    {
        "title": "Attributes",
        "definitions": [
            "Attribute manipulation involves getting, setting, and removing HTML attributes (e.g., `id`, `class`, `src`, `href`) from DOM elements.",
            "The `.attr()` method is the primary tool for reading and writing HTML attributes, while `.removeAttr()` is used to delete them. These methods interact with the attributes as they are defined in the HTML source.",
            "HTML attributes are the settings you put directly in an HTML tag, like `<img src=\"cat.jpg\">`. The `src` is an attribute. jQuery's `.attr()` lets you read or change that `src`, and `.removeAttr()` lets you take it away entirely."
        ],
        "lists": [
            {
                "title": ".attr()",
                "definitions": [
                    "The `.attr()` method gets the value of an attribute for the first element in the set of matched elements or sets one or more attributes for every matched element.[reference:39][reference:40]",
                    "`.attr()` acts as a getter and setter for HTML attributes. As a getter, it returns the attribute value as a string. As a setter, it can accept a key-value pair or an object of key-value pairs to set multiple attributes at once.[reference:41][reference:42]",
                    "`.attr()` is like a label reader and changer. You can use it to see the `src` of an image, change the `href` of a link, or add a `title` to a button."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Getting and Setting an Attribute",
                            "code": "// HTML: <img id=\"myImage\" src=\"old.jpg\" alt=\"Old Image\">\n\n// Get the 'src' attribute\nvar src = $('#myImage').attr('src');\nconsole.log(src); // Outputs: \"old.jpg\"\n\n// Set the 'src' attribute\n$('#myImage').attr('src', 'new.jpg');\n// The img's src is now 'new.jpg'\n\n// Set multiple attributes at once\n$('#myImage').attr({\n    src: 'new.jpg',\n    alt: 'New Image',\n    title: 'A new image'\n});",
                            "explanations": [
                                "`$('#myImage').attr('src')` retrieves the value of the `src` attribute.",
                                "It returns `\"old.jpg\"`.",
                                "`$('#myImage').attr('src', 'new.jpg')` sets the `src` attribute to `'new.jpg'`.",
                                "Passing an object to `.attr()` sets multiple attributes (src, alt, title) in one go."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Complete Example: Using .attr() to manage image sources",
                        "codeExamples": [
                            {
                                "description": "HTML Setup",
                                "code": "<!DOCTYPE html>\n<html>\n<head>\n    <title>.attr() Example</title>\n    <script src=\"https://code.jquery.com/jquery-4.0.0.js\"></script>\n</head>\n<body>\n    <img id=\"myImage\" src=\"image1.jpg\" alt=\"Image 1\">\n    <button id=\"getAttrBtn\">Get src</button>\n    <button id=\"setAttrBtn\">Set src to image2.jpg</button>\n    <div id=\"output\"></div>\n\n    <script>\n    $(document).ready(function() {\n        $('#getAttrBtn').on('click', function() {\n            var src = $('#myImage').attr('src');\n            $('#output').text('Current src: ' + src);\n        });\n\n        $('#setAttrBtn').on('click', function() {\n            $('#myImage').attr('src', 'image2.jpg');\n            $('#output').text('src changed to image2.jpg');\n        });\n    });\n    </script>\n</body>\n</html>",
                                "explanations": [
                                    "A single image with a `src` of 'image1.jpg' is on the page.",
                                    "Clicking 'Get src' uses `.attr('src')` to retrieve and display the current source.",
                                    "Clicking 'Set src' uses `.attr('src', 'image2.jpg')` to change the image source, which updates the image displayed on the page."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "// After clicking 'Get src':\nCurrent src: image1.jpg\n\n// After clicking 'Set src to image2.jpg':\n// The image on the page changes to image2.jpg, and the output shows:\nsrc changed to image2.jpg",
                            "explanations": [
                                "The getter returns the current `src` attribute value.",
                                "The setter modifies the `src` attribute, which causes the browser to load and display the new image."
                            ]
                        }
                    }
                ],
                "commonCases": [
                    "To get the `href` of a link or the `src` of an image for logging or processing.[reference:48]",
                    "To dynamically change the source of an image or the action of a form.",
                    "To add or update `data-*` custom attributes to store extra information."
                ]
            },
            {
                "title": ".removeAttr()",
                "definitions": [
                    "The `.removeAttr()` method removes an attribute from each element in the set of matched elements.[reference:49][reference:50]",
                    "`.removeAttr()` uses the JavaScript `removeAttribute()` function but provides a cross-browser consistent interface.[reference:51][reference:52]",
                    "`.removeAttr()` is like an eraser for HTML attributes. If an element has a `title` attribute, `.removeAttr('title')` will delete it, so the tooltip no longer appears."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Removing a Single and Multiple Attributes",
                            "code": "// HTML: <div id=\"myDiv\" class=\"highlight\" title=\"Hello\" data-info=\"123\">Content</div>\n\n// Remove the 'title' attribute\n$('#myDiv').removeAttr('title');\n// The div's title attribute is removed.\n\n// Remove multiple attributes (class and data-info)\n$('#myDiv').removeAttr('class data-info');\n// The div's class and data-info attributes are removed.",
                            "explanations": [
                                "`$('#myDiv').removeAttr('title')` removes the `title` attribute from the element.",
                                "To remove multiple attributes, separate them with a space: `'class data-info'`.[reference:53][reference:54]",
                                "After removal, the attributes are no longer present on the element."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Complete Example: Using .removeAttr() to clean up elements",
                        "codeExamples": [
                            {
                                "description": "HTML Setup",
                                "code": "<!DOCTYPE html>\n<html>\n<head>\n    <title>.removeAttr() Example</title>\n    <script src=\"https://code.jquery.com/jquery-4.0.0.js\"></script>\n</head>\n<body>\n    <div id=\"myDiv\" class=\"highlight\" title=\"Tooltip\" data-role=\"container\">\n        Some content\n    </div>\n    <button id=\"removeTitleBtn\">Remove Title</button>\n    <button id=\"removeClassBtn\">Remove Class</button>\n    <div id=\"output\"></div>\n\n    <script>\n    $(document).ready(function() {\n        function displayAttributes() {\n            var title = $('#myDiv').attr('title') || 'not set';\n            var cls = $('#myDiv').attr('class') || 'not set';\n            $('#output').text('Title: ' + title + ', Class: ' + cls);\n        }\n\n        displayAttributes(); // Initial display\n\n        $('#removeTitleBtn').on('click', function() {\n            $('#myDiv').removeAttr('title');\n            displayAttributes();\n        });\n\n        $('#removeClassBtn').on('click', function() {\n            $('#myDiv').removeAttr('class');\n            displayAttributes();\n        });\n    });\n    </script>\n</body>\n</html>",
                                "explanations": [
                                    "A `<div>` is created with `class`, `title`, and `data-role` attributes.",
                                    "A helper function `displayAttributes` shows the current state of the `title` and `class` attributes.",
                                    "Clicking 'Remove Title' removes the `title` attribute.",
                                    "Clicking 'Remove Class' removes the `class` attribute.",
                                    "The output updates after each action to reflect the current attributes."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "// Initial state:\nTitle: Tooltip, Class: highlight\n\n// After clicking 'Remove Title':\nTitle: not set, Class: highlight\n\n// After clicking 'Remove Class':\nTitle: not set, Class: not set",
                            "explanations": [
                                "Initially, both attributes are present.",
                                "After `.removeAttr('title')`, the `title` attribute is gone, so `.attr('title')` returns `undefined`, which is handled as 'not set'.",
                                "After `.removeAttr('class')`, the `class` attribute is also removed."
                            ]
                        }
                    }
                ],
                "commonCases": [
                    "To remove a `disabled` attribute from a form field to enable it (though `.prop('disabled', false)` is recommended).",
                    "To remove `data-*` attributes that are no longer needed.",
                    "To strip `style` or `class` attributes from elements to reset their appearance."
                ]
            }
        ]
    },
]