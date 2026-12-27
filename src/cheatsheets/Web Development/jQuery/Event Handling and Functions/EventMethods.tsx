import type { Components } from "../../../../components/Documentation";

export const EventMethods: Components[] = [
    {
        title: "Topic Overview: jQuery Event Methods",
        definitions: [
            `Core Definition: A collection of methods in the jQuery library that allow developers to attach, remove, trigger, and manage event handlers on DOM elements, providing a cross‑browser and simplified interface for event handling.`,
            `Technical Definition: Functions such as .on(), .off(), .trigger(), .triggerHandler(), .ready(), and .hover() that leverage jQuery's internal event system, supporting event delegation, namespaced events, custom events, and the normalisation of event objects across browsers.`,
            `Beginner‑Friendly Explanation: These are tools that let you respond to user actions like clicks, hovers, and key presses, or run code when the page is ready, without worrying about browser differences.`
        ]
    },
    {
        title: ".on()",
        definitions: [
            `Core Definition: A method that attaches one or more event handlers to the selected elements, optionally using event delegation.`,
            `Technical Definition: .on(events [, selector] [, data], handler) registers a callback function to be executed when the specified event(s) occur on the matched elements. If a selector is provided, the handler is executed for events that bubble up from descendants matching that selector (delegation). The method returns the jQuery object for chaining.`,
            `Beginner‑Friendly Explanation: This is the main way to make your page interactive. You tell jQuery: "When this element is clicked (or any other event), run this function." You can also set it up so that a parent element listens for events on its children, which is great for dynamic content.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Basic event binding',
                            code: `$(selector).on('click', function(event) {\n  // handler code\n});`,
                            explanations: [
                                `'click' is the event type.`,
                                `The function is the event handler.`,
                                `Inside the handler, 'this' refers to the DOM element that triggered the event.`
                            ]
                        },
                        {
                            description: 'Event delegation',
                            code: `$(parentSelector).on('click', childSelector, function(event) {\n  // runs when a childSelector element inside parentSelector is clicked\n});`,
                            explanations: [
                                `The second argument is a selector string.`,
                                `The handler only executes if the event target matches that selector.`,
                                `This works for elements added to the DOM after binding.`
                            ]
                        },
                        {
                            description: 'Multiple events with object map',
                            code: `$(selector).on({\n  click: function() { ... },\n  mouseenter: function() { ... },\n  mouseleave: function() { ... }\n});`,
                            explanations: [
                                `An object where keys are event types and values are handler functions.`,
                                `Useful for binding several events at once.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Simple click handler that changes text',
                        codeExample: {
                            code: `$('#myButton').on('click', function() {\n  $(this).text('Clicked!');\n});`,
                            explanations: [
                                `Selects the element with id "myButton".`,
                                `Binds a click handler.`,
                                `Inside the handler, this refers to the button DOM element, and $(this) wraps it in jQuery.`,
                                `The button text changes to 'Clicked!' when clicked.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// No direct output; visual change: the button's text becomes "Clicked!" after a click.`,
                            explanations: [
                                `The handler executes on each click.`,
                                `The DOM is updated, not the console.`
                            ]
                        }
                    },
                    {
                        description: 'Delegated event for dynamically added list items',
                        codeExample: {
                            code: `$('#list').on('click', 'li', function() {\n  console.log('Item clicked:', $(this).text());\n});\n\n// Later, adding new li elements will also trigger the handler.\n$('#list').append('<li>New item</li>');`,
                            explanations: [
                                `The handler is attached to the ul#list.`,
                                `The selector 'li' filters clicks on any list item.`,
                                `Even newly appended li elements are covered because the event bubbles to the parent.`,
                                `The console logs the clicked item's text.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// When clicking any <li>, console shows: "Item clicked: [text]"\n// Example: "Item clicked: New item" for the newly added one.`,
                            explanations: [
                                `Delegation ensures future elements are handled.`,
                                `The event object's target is the actual li.`
                            ]
                        }
                    },
                    {
                        description: 'Passing data to the handler',
                        codeExample: {
                            code: `$('#myElement').on('click', {name: 'Alice'}, function(event) {\n  alert('Hello, ' + event.data.name);\n});`,
                            explanations: [
                                `The second argument is a data object.`,
                                `Inside the handler, event.data contains that object.`,
                                `Alerts "Hello, Alice" when clicked.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// An alert box appears with the message "Hello, Alice".`,
                            explanations: [
                                `The data is passed without modifying the closure.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Binding click handlers to buttons in a web application.`,
                    `Delegating events on a table to handle clicks on dynamically added rows.`,
                    `Using namespaced events to separate plugin handlers from user handlers.`,
                    `Passing configuration data to event handlers for reusable components.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Using deprecated .bind() or .live() instead of .on()',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('button').bind('click', function() { ... });\n$('button').live('click', function() { ... });`,
                                explanation: `.bind() and .live() are deprecated since jQuery 1.7 and removed in 3.0. They lack the full flexibility of .on().`
                            },
                            {
                                description: 'Correct',
                                code: `$('button').on('click', function() { ... });\n// For delegation: $(document).on('click', 'button', function() { ... });`,
                                explanation: `Use .on() for all new code.`
                            }
                        ]
                    },
                    {
                        description: 'Trying to delegate non‑bubbling events like focus or blur',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$(document).on('focus', 'input', function() { ... }); // focus does not bubble`,
                                explanation: `The focus event does not bubble in most browsers, so delegation fails.`
                            },
                            {
                                description: 'Correct',
                                code: `$(document).on('focusin', 'input', function() { ... });\n// or use the capturing phase with native addEventListener`,
                                explanation: `Use focusin/focusout which bubble, or attach directly without delegation.`
                            }
                        ]
                    },
                    {
                        description: 'Forgetting to remove handlers when elements are removed from DOM',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#temp').remove(); // handler bound to #temp still exists in memory if referenced elsewhere`,
                                explanation: `Removing the element does not automatically unbind its handlers, leading to memory leaks.`
                            },
                            {
                                description: 'Correct',
                                code: `$('#temp').off().remove();\n// or use delegation on a parent that remains, so handler is on parent.`,
                                explanation: `Explicitly remove handlers with .off() before removing the element, or use delegation.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery .on() – https://api.jquery.com/on/`,
                    `jQuery Event Basics – https://learn.jquery.com/events/event-basics/`,
                    `MDN Event reference – https://developer.mozilla.org/en-US/docs/Web/Events`
                ]
            }
        ]
    },
    {
        title: ".off()",
        definitions: [
            `Core Definition: A method that removes event handlers previously attached with .on().`,
            `Technical Definition: .off(events [, selector] [, handler]) unbinds one or more event handlers from the selected elements. If called with no arguments, it removes all handlers. The events string can include namespaces. The optional selector filters delegated handlers, and the handler argument removes only that specific function.`,
            `Beginner‑Friendly Explanation: This is the undo for .on(). It lets you stop responding to events, either completely, for certain event types, or for specific functions you added earlier.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Remove all handlers',
                            code: `$(selector).off();`,
                            explanations: [
                                `Removes every event handler attached to the selected elements.`
                            ]
                        },
                        {
                            description: 'Remove handlers for specific event type',
                            code: `$(selector).off('click');`,
                            explanations: [
                                `Removes all click handlers, including namespaced ones? Actually removes all handlers for the "click" event regardless of namespace unless namespace specified.`
                            ]
                        },
                        {
                            description: 'Remove namespaced handlers only',
                            code: `$(selector).off('click.myPlugin');`,
                            explanations: [
                                `Removes only click handlers that were bound with the namespace "myPlugin".`
                            ]
                        },
                        {
                            description: 'Remove a specific handler function',
                            code: `var myHandler = function() { ... };\n$(selector).on('click', myHandler);\n$(selector).off('click', myHandler);`,
                            explanations: [
                                `The same function reference must be used to remove that specific handler.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Remove all click handlers from a button',
                        codeExample: {
                            code: `$('#btn').on('click', function() { console.log('First handler'); });\n$('#btn').on('click', function() { console.log('Second handler'); });\n\n$('#btn').off('click');\n// Now clicking the button does nothing.`,
                            explanations: [
                                `Two click handlers are bound.`,
                                `Calling .off('click') removes both.`,
                                `No console output will occur on subsequent clicks.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// No output after clicking the button.`,
                            explanations: [
                                `Both handlers are removed, so no logging.`
                            ]
                        }
                    },
                    {
                        description: 'Remove only a namespaced handler',
                        codeExample: {
                            code: `$('#btn').on('click.myPlugin', function() { console.log('Plugin click'); });\n$('#btn').on('click', function() { console.log('User click'); });\n\n$('#btn').off('click.myPlugin');\n// Clicking the button now logs only "User click".`,
                            explanations: [
                                `Two handlers: one namespaced, one not.`,
                                `Off with 'click.myPlugin' removes only the namespaced handler.`,
                                `The other click handler remains.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console output on click: "User click" only.`,
                            explanations: [
                                `Namespaced removal is precise.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Removing event handlers before updating the DOM to avoid memory leaks.`,
                    `Disabling a button by removing its click handler temporarily.`,
                    `Cleaning up plugin‑specific handlers when the plugin is destroyed.`,
                    `Avoiding duplicate handlers when re‑initialising a component.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Trying to remove an anonymous function',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#el').on('click', function() { ... });\n$('#el').off('click', function() { ... }); // different function, won't remove`,
                                explanation: `The second anonymous function is a different reference; .off() cannot match it.`
                            },
                            {
                                description: 'Correct',
                                code: `var handler = function() { ... };\n$('#el').on('click', handler);\n$('#el').off('click', handler);`,
                                explanation: `Store the function in a variable and pass the same reference.`
                            }
                        ]
                    },
                    {
                        description: 'Forgetting selector when removing delegated handler',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$(document).on('click', 'button', fn);\n$(document).off('click', fn); // does not remove because selector missing`,
                                explanation: `Delegated handlers are stored with their selector; .off() must include it.`
                            },
                            {
                                description: 'Correct',
                                code: `$(document).off('click', 'button', fn);`,
                                explanation: `Pass the selector to correctly identify the delegated handler.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery .off() – https://api.jquery.com/off/`,
                    `jQuery Event Namespaces – https://api.jquery.com/event.namespace/`
                ]
            }
        ]
    },
    {
        title: ".trigger()",
        definitions: [
            `Core Definition: A method that executes all handlers bound to the selected elements for a given event type, simulating the occurrence of that event.`,
            `Technical Definition: .trigger(eventType [, extraParameters]) invokes all jQuery event handlers attached to the matched elements for the specified event type, in order, and also triggers the default browser behaviour for that event (unless prevented). It does not return the handler return values; instead it returns the jQuery object.`,
            `Beginner‑Friendly Explanation: This lets you programmatically fire an event as if the user did it, like automatically clicking a button or triggering a custom event you defined.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Trigger a click event',
                            code: `$('#myButton').trigger('click');`,
                            explanations: [
                                `Simulates a click on the element with id "myButton".`,
                                `All click handlers bound to that element will execute.`,
                                `The default action (if any) will also occur.`
                            ]
                        },
                        {
                            description: 'Trigger with extra parameters',
                            code: `$('#element').trigger('customEvent', ['param1', 'param2']);\n// Inside handler: function(event, param1, param2) { ... }`,
                            explanations: [
                                `The second argument is an array of extra parameters.`,
                                `They are passed to the handler after the event object.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Trigger a click on a button with a handler',
                        codeExample: {
                            code: `$('#btn').on('click', function() {\n  console.log('Button clicked');\n});\n\n$('#btn').trigger('click');`,
                            explanations: [
                                `A click handler is bound.`,
                                `Calling .trigger('click') immediately executes the handler.`,
                                `The console logs "Button clicked" without user interaction.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console output: "Button clicked"`,
                            explanations: [
                                `The handler runs as if a real click occurred.`
                            ]
                        }
                    },
                    {
                        description: 'Trigger custom event with data',
                        codeExample: {
                            code: `$('#widget').on('update', function(event, data1, data2) {\n  console.log('Received:', data1, data2);\n});\n\n$('#widget').trigger('update', ['Hello', 42]);`,
                            explanations: [
                                `A custom 'update' event handler expects two extra parameters.`,
                                `.trigger('update', ['Hello', 42]) passes those parameters.`,
                                `The handler logs them.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console output: "Received: Hello 42"`,
                            explanations: [
                                `Extra parameters are passed in order after the event object.`
                            ]
                        }
                    },
                    {
                        description: 'Trigger a namespaced event only',
                        codeExample: {
                            code: `$('#el').on('click.myNS', function() { console.log('Namespaced handler'); });\n$('#el').on('click', function() { console.log('Regular handler'); });\n\n$('#el').trigger('click.myNS');`,
                            explanations: [
                                `Two handlers: one namespaced, one not.`,
                                `Triggering 'click.myNS' only calls the namespaced handler.`,
                                `The regular click handler is not executed.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console output: "Namespaced handler" only.`,
                            explanations: [
                                `Namespaced trigger is selective.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Automated testing of user interactions.`,
                    `Triggering custom events to notify other parts of the application.`,
                    `Simulating a click on a hidden button for accessibility.`,
                    `Triggering form submission programmatically after validation.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Triggering an event that causes unintended default behaviour',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('form').trigger('submit'); // actually submits the form to the server`,
                                explanation: `The default action of submit is performed, causing a page reload or network request.`
                            },
                            {
                                description: 'Correct',
                                code: `$('form').triggerHandler('submit'); // only calls handlers, no submission`,
                                explanation: `Use .triggerHandler() when you want to execute handlers without default actions.`
                            }
                        ]
                    },
                    {
                        description: 'Expecting .trigger() to return handler return values',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var result = $('input').trigger('validate'); // result is jQuery object, not validation result`,
                                explanation: `.trigger() returns the jQuery object for chaining, not the return value of handlers.`
                            },
                            {
                                description: 'Correct',
                                code: `var result = $('input').triggerHandler('validate'); // returns the last handler's return value`,
                                explanation: `Use .triggerHandler() to obtain a return value.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery .trigger() – https://api.jquery.com/trigger/`,
                    `jQuery .triggerHandler() – https://api.jquery.com/triggerHandler/`
                ]
            }
        ]
    },
    {
        title: ".triggerHandler()",
        definitions: [
            `Core Definition: A method that executes all handlers bound to the selected elements for a given event type, without triggering the browser's default behaviour and without event bubbling.`,
            `Technical Definition: .triggerHandler(eventType [, extraParameters]) invokes the jQuery event handlers for the specified event type on the first element in the matched set only. It does not trigger the default action, does not bubble, and returns the return value of the last handler executed (or undefined if none).`,
            `Beginner‑Friendly Explanation: Similar to .trigger(), but it only runs your JavaScript functions and doesn't cause the browser to do its normal thing (like submitting a form) or notify parent elements. It also gives you back the return value of the last function.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Trigger handler without default',
                            code: `$('form').triggerHandler('submit');`,
                            explanations: [
                                `Executes submit handlers but does not submit the form.`,
                                `Handlers on only the first matched form are called.`,
                                `Return value is available.`
                            ]
                        },
                        {
                            description: 'Get return value from handler',
                            code: `$('#input').on('validate', function() {\n  return this.value.length > 0;\n});\n\nvar isValid = $('#input').triggerHandler('validate');\nconsole.log(isValid);`,
                            explanations: [
                                `The handler returns true or false.`,
                                `.triggerHandler() returns that value.`,
                                `The result is logged.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Prevent default form submission while running handlers',
                        codeExample: {
                            code: `$('form').on('submit', function() {\n  console.log('Form submit handler');\n});\n\n$('form').triggerHandler('submit');\n// Logs "Form submit handler" but does not submit the form.`,
                            explanations: [
                                `The handler logs a message.`,
                                `.triggerHandler() executes the handler but skips the default submission.`,
                                `The page does not navigate or reload.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console output: "Form submit handler"\n// No page reload or form submission.`,
                            explanations: [
                                `Only the handler runs; default action is suppressed.`
                            ]
                        }
                    },
                    {
                        description: 'Return value from custom event',
                        codeExample: {
                            code: `$('#username').on('check', function() {\n  return $(this).val().length >= 3;\n});\n\nvar valid = $('#username').triggerHandler('check');\nconsole.log('Valid:', valid);`,
                            explanations: [
                                `The check handler returns true if the input has at least 3 characters.`,
                                `.triggerHandler() returns that boolean.`,
                                `The result is printed.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// If input has >=3 chars, console shows "Valid: true"; otherwise "Valid: false".`,
                            explanations: [
                                `The return value is captured and used.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Validating form fields by invoking validation handlers without submitting.`,
                    `Triggering custom events within components to get status or computed values.`,
                    `Running cleanup handlers before destroying a widget without side effects.`,
                    `Testing event handlers in isolation without DOM propagation.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Expecting .triggerHandler() to bubble or trigger default actions',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#child').on('custom', function() { ... });\n$('#parent').on('custom', function() { ... });\n$('#child').triggerHandler('custom'); // parent handler not called`,
                                explanation: `.triggerHandler() does not bubble, so parent handlers are not executed.`
                            },
                            {
                                description: 'Correct',
                                code: `$('#child').trigger('custom'); // bubbles and parent handler runs, but default may occur if native event.`,
                                explanation: `Use .trigger() if bubbling is required.`
                            }
                        ]
                    },
                    {
                        description: 'Using .triggerHandler() on multiple elements expecting all handlers to run',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('input').triggerHandler('focus'); // only first input's handler runs`,
                                explanation: `.triggerHandler() executes only on the first matched element.`
                            },
                            {
                                description: 'Correct',
                                code: `$('input').each(function() { $(this).triggerHandler('focus'); });`,
                                explanation: `Loop over elements manually if you need all to be processed.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery .triggerHandler() – https://api.jquery.com/triggerHandler/`,
                    `jQuery .trigger() – https://api.jquery.com/trigger/`
                ]
            }
        ]
    },
    {
        title: ".ready()",
        definitions: [
            `Core Definition: A method that specifies a function to execute when the DOM is fully loaded and safe to manipulate.`,
            `Technical Definition: $(document).ready(handler) or $(handler) registers a callback to be executed once the DOMContentLoaded event has fired or the document is already in a ready state. Multiple handlers may be registered, and they run in the order they were added. The handler receives no arguments, and this refers to the document element.`,
            `Beginner‑Friendly Explanation: This is where you put all the code that needs to run as soon as the page's structure is available, like setting up click events or hiding elements. It's safe to use before the browser finishes loading images and other resources.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Standard ready handler',
                            code: `$(document).ready(function() {\n  // code to run when DOM is ready\n});`,
                            explanations: [
                                `The callback function is executed once the DOM is ready.`
                            ]
                        },
                        {
                            description: 'Shorthand',
                            code: `$(function() {\n  // code to run when DOM is ready\n});`,
                            explanations: [
                                `Passing a function directly to $() is a shorthand for $(document).ready().`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Basic initialisation',
                        codeExample: {
                            code: `$(document).ready(function() {\n  $('#message').text('DOM is ready!');\n});`,
                            explanations: [
                                `When the DOM is ready, the code inside runs.`,
                                `The element with id "message" has its text set.`,
                                `This ensures the element exists before trying to manipulate it.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// The #message element displays "DOM is ready!" as soon as the DOM is loaded.`,
                            explanations: [
                                `No console output; visual change.`
                            ]
                        }
                    },
                    {
                        description: 'Multiple ready handlers',
                        codeExample: {
                            code: `$(function() {\n  console.log('First ready handler');\n});\n\n$(document).ready(function() {\n  console.log('Second ready handler');\n});`,
                            explanations: [
                                `Both handlers are registered.`,
                                `They execute in order when the DOM is ready.`,
                                `The console logs both messages in sequence.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console output:\n// "First ready handler"\n// "Second ready handler"`,
                            explanations: [
                                `Order of registration is preserved.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Initialising jQuery plugins on page load.`,
                    `Attaching event handlers to elements that exist in the initial HTML.`,
                    `Performing DOM manipulations that must happen before the page is rendered completely.`,
                    `Loading initial data via AJAX once the DOM is ready.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Using window.onload instead of ready for DOM-only tasks',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `window.onload = function() {\n  // Code that only needs DOM, but waits for all images to load\n};`,
                                explanation: `This unnecessarily delays execution until all resources are loaded, which can feel slow.`
                            },
                            {
                                description: 'Correct',
                                code: `$(document).ready(function() {\n  // Code runs as soon as DOM is ready, faster.`,
                                explanation: `Use ready for DOM manipulation, not load.`
                            }
                        ]
                    },
                    {
                        description: 'Placing jQuery code outside ready that tries to access DOM elements',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `<script>\n  $('#myElement').hide(); // element may not exist yet\n</script>`,
                                explanation: `If the script is in the head and the element is in the body, the DOM may not be ready.`
                            },
                            {
                                description: 'Correct',
                                code: `$(document).ready(function() {\n  $('#myElement').hide();\n});`,
                                explanation: `Wrap in ready to ensure the element is available.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery .ready() – https://api.jquery.com/ready/`,
                    `MDN DOMContentLoaded – https://developer.mozilla.org/en-US/docs/Web/Events/DOMContentLoaded`
                ]
            }
        ]
    },
    {
        title: ".hover()",
        definitions: [
            `Core Definition: A shorthand method that binds one or two event handlers to the selected elements for the mouseenter and mouseleave events.`,
            `Technical Definition: .hover(handlerIn, handlerOut) binds the first function to the mouseenter event and the second to mouseleave. If only one function is provided, it is used for both events. This method is a convenience wrapper around .on('mouseenter', fn1).on('mouseleave', fn2).`,
            `Beginner‑Friendly Explanation: A quick way to run code when the mouse enters or leaves an element, like highlighting a menu item on hover. It simplifies the common pattern of using mouseenter and mouseleave instead of mouseover/mouseout.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Two handlers for enter and leave',
                            code: `$(selector).hover(\n  function() { // mouseenter\n    $(this).addClass('hover');\n  },\n  function() { // mouseleave\n    $(this).removeClass('hover');\n  }\n);`,
                            explanations: [
                                `The first function runs when the mouse enters the element.`,
                                `The second function runs when the mouse leaves.`,
                                `This example toggles a CSS class.`
                            ]
                        },
                        {
                            description: 'Single handler for both events',
                            code: `$(selector).hover(function() {\n  $(this).toggleClass('active');\n});`,
                            explanations: [
                                `The same function is called for both mouseenter and mouseleave.`,
                                `It toggles the 'active' class each time.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Change background colour on hover',
                        codeExample: {
                            code: `$('div.box').hover(\n  function() {\n    $(this).css('background-color', 'yellow');\n  },\n  function() {\n    $(this).css('background-color', '');\n  }\n);`,
                            explanations: [
                                `On mouseenter, the background becomes yellow.`,
                                `On mouseleave, the background is cleared.`,
                                `The element returns to its original CSS.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Visual: the div's background turns yellow when hovered, reverts when mouse leaves.`,
                            explanations: [
                                `The CSS is manipulated directly.`
                            ]
                        }
                    },
                    {
                        description: 'Toggle a class with single handler',
                        codeExample: {
                            code: `$('li').hover(function() {\n  $(this).toggleClass('highlight');\n});`,
                            explanations: [
                                `Every time the mouse enters or leaves, the class 'highlight' is toggled.`,
                                `This results in highlighting while hovered.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Visual: list items get the 'highlight' class when hovered and lose it when mouse leaves.`,
                            explanations: [
                                `Toggling works for both enter and leave.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Creating CSS hover effects without writing raw mouseenter/mouseleave.`,
                    `Showing tooltips or dropdown menus on hover.`,
                    `Highlighting table rows or list items.`,
                    `Implementing simple animations that start on hover and reverse on leave.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Trying to remove hover handlers with .off("hover")',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#el').hover(fn1, fn2);\n$('#el').off('hover'); // does not remove anything`,
                                explanation: `'hover' is not a real event type; it's a shorthand for mouseenter/mouseleave.`
                            },
                            {
                                description: 'Correct',
                                code: `$('#el').off('mouseenter', fn1).off('mouseleave', fn2);\n// Or if anonymous, off('mouseenter').off('mouseleave')`,
                                explanation: `Use the underlying event types for removal.`
                            }
                        ]
                    },
                    {
                        description: 'Using mouseover/mouseout instead and experiencing flickering',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#el').on('mouseover', function() { ... }).on('mouseout', function() { ... });`,
                                explanation: `mouseover/mouseout bubble and fire when moving over child elements, causing unwanted triggers.`
                            },
                            {
                                description: 'Correct',
                                code: `$('#el').hover(function() { ... }, function() { ... });`,
                                explanation: `Uses mouseenter/mouseleave which do not bubble, avoiding flicker.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery .hover() – https://api.jquery.com/hover/`,
                    `MDN mouseenter – https://developer.mozilla.org/en-US/docs/Web/Events/mouseenter`,
                    `MDN mouseleave – https://developer.mozilla.org/en-US/docs/Web/Events/mouseleave`
                ]
            }
        ]
    }
]