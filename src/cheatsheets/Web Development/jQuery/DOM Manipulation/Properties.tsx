import type { Components } from "../../../../components/Documentation";

export const Properties: Components[] = [
    
    {
        "title": "Properties",
        "definitions": [
            "Property manipulation involves getting, setting, and removing DOM element properties, which represent the current state of an element in the DOM (e.g., `checked`, `disabled`, `value`, `tagName`).",
            "The `.prop()` method is used for properties, and `.removeProp()` removes custom properties. Properties reflect the current state of the element (e.g., whether a checkbox is checked), while attributes reflect the HTML source (e.g., the `checked` attribute).[reference:58]",
            "Think of properties as the 'live' settings of an element. If a checkbox is checked, its `checked` property is `true`. Its `checked` attribute might have been set to `checked` in the HTML, but the property is the one that matters for its current state. `.prop()` lets you read and change this live state."
        ],
        "lists": [
            {
                "title": ".prop()",
                "definitions": [
                    "The `.prop()` method gets the value of a property for the first element in the set of matched elements or sets one or more properties for every matched element.[reference:59]",
                    "Introduced in jQuery 1.6 to differentiate between attributes and properties, `.prop()` is the recommended way to get and set properties like `checked`, `disabled`, `selected`, `tagName`, and `nodeName`.[reference:60]",
                    "`.prop()` is like the 'current state' reader/writer. Use it to check if a checkbox is checked, to disable a button, or to get the tag name of an element."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Getting and Setting a Property",
                            "code": "// HTML: <input type=\"checkbox\" id=\"agree\" checked>\n\n// Get the 'checked' property\nvar isChecked = $('#agree').prop('checked');\nconsole.log(isChecked); // Outputs: true\n\n// Set the 'checked' property to false (uncheck it)\n$('#agree').prop('checked', false);\n// The checkbox is now unchecked.\n\n// Set multiple properties\n$('#agree').prop({\n    checked: true,\n    disabled: false\n});",
                            "explanations": [
                                "`$('#agree').prop('checked')` retrieves the `checked` property, returning `true`.",
                                "`$('#agree').prop('checked', false)` sets the `checked` property to `false`, unchecking the box.",
                                "An object can be used to set multiple properties at once."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Complete Example: Using .prop() to manage a checkbox",
                        "codeExamples": [
                            {
                                "description": "HTML Setup",
                                "code": "<!DOCTYPE html>\n<html>\n<head>\n    <title>.prop() Example</title>\n    <script src=\"https://code.jquery.com/jquery-4.0.0.js\"></script>\n</head>\n<body>\n    <input type=\"checkbox\" id=\"agree\" checked> I agree\n    <button id=\"getPropBtn\">Get Checked</button>\n    <button id=\"setPropBtn\">Uncheck</button>\n    <div id=\"output\"></div>\n\n    <script>\n    $(document).ready(function() {\n        $('#getPropBtn').on('click', function() {\n            var isChecked = $('#agree').prop('checked');\n            $('#output').text('Checked: ' + isChecked);\n        });\n\n        $('#setPropBtn').on('click', function() {\n            $('#agree').prop('checked', false);\n            $('#output').text('Checkbox has been unchecked.');\n        });\n    });\n    </script>\n</body>\n</html>",
                                "explanations": [
                                    "A checkbox with the 'checked' property initially set to `true` (via the `checked` attribute) is on the page.",
                                    "Clicking 'Get Checked' reads the `checked` property and displays its boolean value.",
                                    "Clicking 'Uncheck' uses `.prop('checked', false)` to change the property, which unchecks the checkbox in the UI."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "// Initially:\nChecked: true\n\n// After clicking 'Uncheck':\nCheckbox has been unchecked.\n// The checkbox is now visually unchecked.\n\n// After clicking 'Get Checked' again:\nChecked: false",
                            "explanations": [
                                "The getter reads the live property, reflecting the current state of the checkbox.",
                                "The setter modifies the property, which immediately updates the UI."
                            ]
                        }
                    }
                ],
                "commonCases": [
                    "To check if a checkbox or radio button is selected (`checked`).",
                    "To enable or disable a form field (`disabled`).",
                    "To get the tag name of an element (`tagName`).",
                    "To read the current value of a text input (though `.val()` is more commonly used for this)."
                ]
            },
            {
                "title": ".removeProp()",
                "definitions": [
                    "The `.removeProp()` method removes a property set by the `.prop()` method from the set of matched elements.[reference:67][reference:68]",
                    "`.removeProp()` is intended for removing custom properties that were added to the DOM element via `.prop()`. It should not be used to remove native properties like `checked`, `disabled`, or `selected`.[reference:69][reference:70]",
                    "`.removeProp()` is like a 'custom setting eraser'. If you added a custom property like `myCustomData` to an element with `.prop()`, you can use `.removeProp('myCustomData')` to delete it. But don't use it to remove built-in properties like `checked`—that would break the element."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Removing a Custom Property",
                            "code": "// Add a custom property\n$('#myDiv').prop('customData', 1234);\n\n// Remove the custom property\n$('#myDiv').removeProp('customData');\n\n// After removal, the property no longer exists\nconsole.log($('#myDiv').prop('customData')); // Outputs: undefined",
                            "explanations": [
                                "A custom property `customData` is added with `.prop()`.",
                                "`.removeProp('customData')` removes it.",
                                "Attempting to read it afterwards returns `undefined`."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Complete Example: Using .removeProp() to manage custom data",
                        "codeExamples": [
                            {
                                "description": "HTML Setup",
                                "code": "<!DOCTYPE html>\n<html>\n<head>\n    <title>.removeProp() Example</title>\n    <script src=\"https://code.jquery.com/jquery-4.0.0.js\"></script>\n</head>\n<body>\n    <div id=\"myDiv\">A div</div>\n    <button id=\"addPropBtn\">Add Custom Prop</button>\n    <button id=\"removePropBtn\">Remove Custom Prop</button>\n    <button id=\"getPropBtn\">Get Custom Prop</button>\n    <div id=\"output\"></div>\n\n    <script>\n    $(document).ready(function() {\n        var propName = 'myTimestamp';\n\n        $('#addPropBtn').on('click', function() {\n            $('#myDiv').prop(propName, Date.now());\n            $('#output').text('Custom property set.');\n        });\n\n        $('#removePropBtn').on('click', function() {\n            $('#myDiv').removeProp(propName);\n            $('#output').text('Custom property removed.');\n        });\n\n        $('#getPropBtn').on('click', function() {\n            var val = $('#myDiv').prop(propName);\n            $('#output').text('Property value: ' + (val || 'not set'));\n        });\n    });\n    </script>\n</body>\n</html>",
                                "explanations": [
                                    "A `<div>` is created to hold a custom property.",
                                    "Clicking 'Add Custom Prop' adds a property named `myTimestamp` with the current timestamp.",
                                    "Clicking 'Get Custom Prop' reads and displays the value.",
                                    "Clicking 'Remove Custom Prop' removes the property using `.removeProp()`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "// After clicking 'Add Custom Prop':\nCustom property set.\n\n// After clicking 'Get Custom Prop':\nProperty value: 1699999999999 (example timestamp)\n\n// After clicking 'Remove Custom Prop':\nCustom property removed.\n\n// After clicking 'Get Custom Prop' again:\nProperty value: not set",
                            "explanations": [
                                "The custom property is successfully added and read.",
                                "`.removeProp()` deletes the property, and subsequent reads return `undefined`.",
                                "This demonstrates managing custom data without interfering with native properties."
                            ]
                        }
                    }
                ],
                "commonCases": [
                    "To remove a custom property stored on an element after it's no longer needed.",
                    "To clean up custom properties before removing an element from the DOM to prevent memory leaks (especially important in older IE versions).[reference:75]"
                ]
            },
            {
                "title": "Attributes vs. Properties",
                "definitions": [
                    "The distinction between HTML attributes and DOM properties is a crucial concept in jQuery, especially after version 1.6.[reference:76]",
                    "Attributes are defined in the HTML source (e.g., `<input type=\"text\" value=\"John\">`). Properties are the live, current values of the DOM object (e.g., `input.value`).[reference:77]",
                    "Think of an attribute as the 'initial setting' written in the HTML, and a property as the 'current state' of the element. For example, an input might have `value=\"John\"` as an attribute, but after the user types 'Jane', the `value` property becomes 'Jane' while the `value` attribute remains 'John'. jQuery's `.attr()` reads the initial setting, and `.prop()` reads the current state."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Demonstrating the Difference with a Checkbox",
                            "code": "// HTML: <input type=\"checkbox\" id=\"cb\" checked>\n\n// Get the attribute\nvar attrChecked = $('#cb').attr('checked');\nconsole.log(attrChecked); // Outputs: \"checked\" (or undefined in jQuery 1.6+)\n\n// Get the property\nvar propChecked = $('#cb').prop('checked');\nconsole.log(propChecked); // Outputs: true\n\n// After the user unchecks the checkbox:\n// attr('checked') still returns \"checked\" (or undefined)\n// prop('checked') returns false",
                            "explanations": [
                                "The `checked` attribute is set to `\"checked\"` in the HTML, which is its initial state.",
                                "`.attr('checked')` returns the string `\"checked\"` (or `undefined` if the attribute is not present in jQuery 1.6+).",
                                "`.prop('checked')` returns the boolean `true`, reflecting that the checkbox is currently checked.",
                                "If the user unchecks it, the `checked` property becomes `false`, but the `checked` attribute often remains unchanged in the DOM, demonstrating the distinction.[reference:78]"
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Complete Example: attr() vs prop() for a Checkbox",
                        "codeExamples": [
                            {
                                "description": "HTML Setup",
                                "code": "<!DOCTYPE html>\n<html>\n<head>\n    <title>attr() vs prop()</title>\n    <script src=\"https://code.jquery.com/jquery-4.0.0.js\"></script>\n</head>\n<body>\n    <input type=\"checkbox\" id=\"cb\" checked>\n    <button id=\"checkAttrBtn\">Check attr</button>\n    <button id=\"checkPropBtn\">Check prop</button>\n    <div id=\"output\"></div>\n\n    <script>\n    $(document).ready(function() {\n        $('#checkAttrBtn').on('click', function() {\n            var val = $('#cb').attr('checked');\n            $('#output').text('attr(\"checked\"): ' + val);\n        });\n\n        $('#checkPropBtn').on('click', function() {\n            var val = $('#cb').prop('checked');\n            $('#output').text('prop(\"checked\"): ' + val);\n        });\n    });\n    </script>\n</body>\n</html>",
                                "explanations": [
                                    "A checkbox with the `checked` attribute set.",
                                    "Clicking 'Check attr' reads the `checked` attribute.",
                                    "Clicking 'Check prop' reads the `checked` property.",
                                    "The user can also interact with the checkbox (check/uncheck it) and then click the buttons to see the difference."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "// Initially (checkbox is checked):\nattr(\"checked\"): checked\nprop(\"checked\"): true\n\n// After unchecking the checkbox:\nattr(\"checked\"): checked // (or undefined, depending on the browser/jQuery version)\nprop(\"checked\"): false",
                            "explanations": [
                                "The `attr()` method reads the static HTML attribute, which remains `\"checked\"` even if the user unchecks the box (in some browsers, it may return `undefined` if the attribute was removed).",
                                "The `prop()` method reads the live state of the checkbox, accurately reflecting `true` or `false`."
                            ]
                        }
                    }
                ],
                "commonCases": [
                    "To check the current state of a checkbox or radio button, always use `.prop('checked')`.",
                    "To get the initial value of an input as defined in the HTML, use `.attr('value')`.",
                    "To set the initial state of a form element, use `.attr()`; to change its state at runtime, use `.prop()`."
                ]
            }
        ]
    },
]