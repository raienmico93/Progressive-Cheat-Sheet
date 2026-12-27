import type { Components } from "../../../../components/Documentation";

export const CallbackFunctions: Components[] = [
    {
        title: "Topic Overview: jQuery Callback Function",
        definitions: [
            `Core Definition: A callback function is a function passed as an argument to another function, which is then invoked (called back) at a specific point in the outer function's execution, often after an asynchronous operation completes or for each element in a collection.`,
            `Technical Definition: In jQuery, a callback is a function object supplied as a parameter to methods such as $.each(), $.map(), $.grep(), animation methods, event handlers, or AJAX requests. jQuery invokes this function with pre‑defined arguments (like index, value, or an event object) and a specific this context. The callback's return value may control iteration, filter results, map data, or be ignored.`,
            `Beginner‑Friendly Explanation: A callback is like giving instructions to a method: "When you are done with each item, do this." For example, you tell jQuery's animation method: "When the animation finishes, run this function." Or for each list item, you say: "For every item, run this code."`
        ]
    },
    {
        title: "Basic Callback Syntax and Usage in jQuery Methods",
        definitions: [
            `Core Definition: The fundamental pattern of passing a function as an argument to a jQuery method so that it can be invoked later, either synchronously for each item or asynchronously after an operation.`,
            `Technical Definition: A callback in jQuery is a function object provided as an argument to methods like $.each(array, callback), $(selector).each(callback), animation methods (e.g., .fadeIn(duration, callback)), or event binding methods (.on('click', callback)). The callback is executed by jQuery according to the method's internal logic, with arguments defined by that method.`,
            `Beginner‑Friendly Explanation: You write a separate block of code (a function) and hand it to a jQuery method. That method will run your code at the right time—for example, after an animation finishes, or for each item in a list.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Anonymous callback in $.each()',
                            code: `$.each([1, 2, 3], function(index, value) {\n  console.log(index, value);\n});`,
                            explanations: [
                                `The first argument is the array to iterate.`,
                                `The second argument is an anonymous function (callback).`,
                                `jQuery calls this callback for each array element, passing index and value.`
                            ]
                        },
                        {
                            description: 'Named callback reference',
                            code: `function logItem(index, value) {\n  console.log(index, value);\n}\n$.each(['a', 'b'], logItem);`,
                            explanations: [
                                `The function logItem is defined separately.`,
                                `It is passed by reference (no parentheses) as the callback.`,
                                `This is useful for reuse and easier removal.`
                            ]
                        },
                        {
                            description: 'Callback in animation method',
                            code: `$('#box').fadeOut(1000, function() {\n  console.log('Animation complete');\n});`,
                            explanations: [
                                `The fadeOut method accepts a duration (1000ms) and a callback.`,
                                `The callback executes after the animation finishes.`,
                                `Inside the callback, this refers to the DOM element being animated.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Using a callback to modify each element in a jQuery collection',
                        codeExample: {
                            code: `$('li').each(function(index, element) {\n  // 'this' also refers to the element\n  $(this).text('Item ' + index);\n});`,
                            explanations: [
                                `$('li') selects all list items.`,
                                `\`.each()\` iterates over the jQuery collection.`,
                                `The callback receives index and the DOM element.`,
                                `The text of each list item is set to include its index.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Visual: each <li> now displays "Item 0", "Item 1", etc.`,
                            explanations: [
                                `The callback runs once for each list item.`,
                                `The DOM is updated accordingly.`
                            ]
                        }
                    },
                    {
                        description: 'Asynchronous callback after animation',
                        codeExample: {
                            code: `$('#loading').fadeIn(500, function() {\n  console.log('Element is now visible');\n});\nconsole.log('Animation started');`,
                            explanations: [
                                `The fadeIn animation starts.`,
                                `The console logs "Animation started" immediately.`,
                                `After 500ms, the animation finishes and the callback logs the completion message.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console output:\n// "Animation started"\n// "Element is now visible" (after ~500ms)`,
                            explanations: [
                                `The asynchronous nature means the second log appears later.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Iterating over a list of DOM elements to attach event handlers or update styles.`,
                    `Running a function after an image has been loaded or an animation completes.`,
                    `Processing each item returned from an AJAX request.`,
                    `Initialising a plugin on each matched element.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Passing a function call instead of a function reference',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$.each(arr, myCallback()); // myCallback is executed immediately, and its return value is passed`,
                                explanation: `Parentheses call the function and pass its result. $.each expects a function object.`
                            },
                            {
                                description: 'Correct',
                                code: `$.each(arr, myCallback); // pass the function itself`,
                                explanation: `Remove the parentheses to pass a reference.`
                            }
                        ]
                    },
                    {
                        description: 'Using this incorrectly inside an arrow function',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('li').each(() => {\n  console.log(this.textContent); // this is not the element; it's the outer context\n});`,
                                explanation: `Arrow functions do not have their own this; they capture the outer this.`
                            },
                            {
                                description: 'Correct',
                                code: `$('li').each(function() {\n  console.log(this.textContent); // this is the current element\n});`,
                                explanation: `Use a regular function to get jQuery's this binding.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.each() – https://api.jquery.com/jquery.each/`,
                    `jQuery .each() – https://api.jquery.com/each/`,
                    `jQuery .fadeIn() – https://api.jquery.com/fadein/`,
                    `jQuery Callbacks – https://learn.jquery.com/events/event-basics/`
                ]
            }
        ]
    },
    {
        title: "Callback Context (this) and Parameters",
        definitions: [
            `Core Definition: The value of this inside a jQuery callback is often set to the current element being processed, and the callback receives predefined arguments such as index, value, or an event object.`,
            `Technical Definition: jQuery typically binds this to the DOM element (or the item) for callbacks passed to methods like .each(), event handlers, and animations. The arguments passed to the callback are defined by the method: $.each() passes (index, value); .each() passes (index, element); event handlers pass the jQuery.Event object; AJAX callbacks pass data, textStatus, jqXHR.`,
            `Beginner‑Friendly Explanation: Inside a callback, this usually means "the current thing I'm working on." For example, in a click handler, this is the element that was clicked. The callback also gets extra information, like which index it is in a list or details about the event.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Using this in .each()',
                            code: `$('p').each(function(index) {\n  $(this).addClass('paragraph-' + index);\n});`,
                            explanations: [
                                `this is the current <p> element.`,
                                `$(this) wraps it to use jQuery methods.`,
                                `The callback receives index (0,1,2,...).`
                            ]
                        },
                        {
                            description: 'Event handler receives event object',
                            code: `$('#btn').on('click', function(event) {\n  console.log(event.type); // 'click'\n  console.log(this.id);    // 'btn'\n  event.preventDefault(); // if needed\n});`,
                            explanations: [
                                `The first argument is the jQuery.Event object.`,
                                `this is the element the handler is bound to (or the delegate target).`,
                                `The event object has methods like preventDefault() and properties like target, currentTarget.`
                            ]
                        },
                        {
                            description: 'AJAX success callback parameters',
                            code: `$.ajax({\n  url: 'data.json',\n  success: function(data, textStatus, jqXHR) {\n    console.log(data);\n    console.log(textStatus);\n  }\n});`,
                            explanations: [
                                `The success callback receives the response data, a status string, and the jqXHR object.`,
                                `this inside the callback refers to the settings object passed to $.ajax (unless overridden).`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Using this and index in .each() to style alternating rows',
                        codeExample: {
                            code: `$('tr').each(function(index) {\n  if (index % 2 === 0) {\n    $(this).css('background-color', '#f2f2f2');\n  }\n});`,
                            explanations: [
                                `this is each table row.`,
                                `index is used to determine even rows.`,
                                `The background is set for even rows.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Visual: even rows (0,2,4,...) have a light gray background.`,
                            explanations: [
                                `The index parameter allows conditional logic.`
                            ]
                        }
                    },
                    {
                        description: 'Accessing event properties in a click handler',
                        codeExample: {
                            code: `$('a').on('click', function(event) {\n  console.log('Clicked link to: ' + $(this).attr('href'));\n  event.preventDefault(); // stop navigation\n});`,
                            explanations: [
                                `this is the anchor element.`,
                                `event is the jQuery.Event object.`,
                                `preventDefault stops the default link navigation.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console logs the href of the clicked link, and navigation is prevented.`,
                            explanations: [
                                `The event object provides control over the browser's default action.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Highlighting the clicked table row in a data grid.`,
                    `Preventing form submission when a validation fails.`,
                    `Adjusting styles based on the index of an element.`,
                    `Using the event object to stop propagation in complex nested structures.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Forgetting to wrap this with $()',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('div').each(function() {\n  this.hide(); // TypeError: this.hide is not a function\n});`,
                                explanation: `this is a DOM element, not a jQuery object.`
                            },
                            {
                                description: 'Correct',
                                code: `$('div').each(function() {\n  $(this).hide();\n});`,
                                explanation: `Wrap this with $() to access jQuery methods.`
                            }
                        ]
                    },
                    {
                        description: 'Using arrow function and expecting jQuery this',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('li').each(() => {\n  console.log(this.textContent); // this is not the li element\n});`,
                                explanation: `Arrow functions capture this from the enclosing scope.`
                            },
                            {
                                description: 'Correct',
                                code: `$('li').each(function() {\n  console.log(this.textContent);\n});`,
                                explanation: `Use a regular function.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery .each() – https://api.jquery.com/each/`,
                    `jQuery .on() – https://api.jquery.com/on/`,
                    `jQuery .ajax() – https://api.jquery.com/jquery.ajax/`
                ]
            }
        ]
    },
    {
        title: "Return Values and Flow Control in Callbacks",
        definitions: [
            `Core Definition: The value returned by a callback can influence the behaviour of the jQuery method that invoked it, such as stopping iteration, filtering elements, or mapping values.`,
            `Technical Definition: In jQuery methods like $.each(), returning false from the callback breaks the loop entirely; returning any other value (including undefined) continues. In $.grep(), the boolean return value determines whether an element is kept. In $.map(), the return value can be a single item or an array to be flattened. In event handlers, returning false is equivalent to calling event.preventDefault() and event.stopPropagation().`,
            `Beginner‑Friendly Explanation: Sometimes your callback can send a message back to jQuery. For example, if you return false, jQuery might stop looping. In filtering, returning true means "keep this item." It's like giving instructions on what to do next.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Stopping iteration with return false',
                            code: `$.each([1, 2, 3, 4, 5], function(index, value) {\n  if (value === 3) {\n    console.log('Found 3, stopping');\n    return false;\n  }\n  console.log(value);\n});`,
                            explanations: [
                                `The loop iterates until value is 3.`,
                                `When value === 3, it logs and returns false, stopping further iterations.`,
                                `Only values 1 and 2 are logged before stopping.`
                            ]
                        },
                        {
                            description: 'Filtering with $.grep()',
                            code: `var numbers = [1, 2, 3, 4, 5];\nvar evens = $.grep(numbers, function(value) {\n  return value % 2 === 0;\n});\nconsole.log(evens); // [2,4]`,
                            explanations: [
                                `The callback returns true for even numbers.`,
                                `$.grep() includes only those elements.`
                            ]
                        },
                        {
                            description: 'Mapping with $.map() and flattening',
                            code: `var words = ['hello', 'world'];\nvar letters = $.map(words, function(word) {\n  return word.split(''); // returns an array of characters\n});\nconsole.log(letters); // ['h','e','l','l','o','w','o','r','l','d']`,
                            explanations: [
                                `Each callback returns an array.`,
                                `$.map() flattens these arrays into a single result array.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Using return false in $.each to break early',
                        codeExample: {
                            code: `var data = [10, 20, 30, 40, 50];\nvar sum = 0;\n$.each(data, function(i, val) {\n  sum += val;\n  if (sum > 60) {\n    console.log('Sum exceeded 60 at index ' + i);\n    return false;\n  }\n});\nconsole.log('Final sum:', sum);`,
                            explanations: [
                                `The loop adds values until sum > 60.`,
                                `After adding 10+20+30=60, the next value 40 makes sum 100 > 60, so it logs and returns false.`,
                                `The iteration stops; final sum is 100.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console:\n// Sum exceeded 60 at index 3\n// Final sum: 100`,
                            explanations: [
                                `Index 3 corresponds to value 40, which caused the break.`
                            ]
                        }
                    },
                    {
                        description: 'Returning false in an event handler to prevent default and stop propagation',
                        codeExample: {
                            code: `$('a').on('click', function(event) {\n  // Do some custom logic\n  console.log('Link clicked');\n  return false; // prevents navigation and stops bubbling\n});`,
                            explanations: [
                                `The handler logs a message.`,
                                `Returning false prevents the browser from following the link and stops event bubbling.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console: "Link clicked"; the page does not navigate.`,
                            explanations: [
                                `Both preventDefault and stopPropagation are applied.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Breaking out of a loop when a search condition is met.`,
                    `Filtering a list of objects based on a property using $.grep.`,
                    `Flattening an array of arrays with $.map.`,
                    `Preventing form submission when validation fails.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Returning false in $.map() expecting to stop mapping',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var arr = [1,2,3];\nvar result = $.map(arr, function(v) {\n  if (v === 2) return false; // false is not null/undefined, so it gets included!\n  return v;\n});\n// result includes false: [1, false, 3]`,
                                explanation: `$.map() only skips null/undefined; false is a valid value and will be included.`
                            },
                            {
                                description: 'Correct',
                                code: `var result = $.map(arr, function(v) {\n  if (v === 2) return null;\n  return v;\n});\n// result: [1,3]`,
                                explanation: `Return null to skip an element.`
                            }
                        ]
                    },
                    {
                        description: 'Using return false in $.grep() expecting it to stop iteration',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var nums = [1,2,3,4];\nvar result = $.grep(nums, function(v) {\n  if (v === 3) return false; // this just excludes 3, but continues loop\n  return true;\n});\n// result: [1,2,4] (loop not stopped)`,
                                explanation: `$.grep() uses return value for filtering; it does not support breaking.`
                            },
                            {
                                description: 'Correct',
                                code: `// If you need to stop, use $.each and break manually, then filter afterwards.`,
                                explanation: `There is no break in $.grep; consider a different approach.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.each() – https://api.jquery.com/jquery.each/`,
                    `jQuery.grep() – https://api.jquery.com/jquery.grep/`,
                    `jQuery.map() – https://api.jquery.com/jquery.map/`,
                    `jQuery Event Object – https://api.jquery.com/category/events/event-object/`
                ]
            }
        ]
    },
    {
        title: "Asynchronous Callbacks and Deferred/Promise",
        definitions: [
            `Core Definition: Asynchronous callbacks are functions executed after an asynchronous operation (like AJAX or animation) completes, allowing non‑blocking code execution and handling of results.`,
            `Technical Definition: jQuery provides asynchronous methods (e.g., $.ajax(), .fadeIn(), .animate()) that accept callback functions as success, error, complete, or step callbacks. These callbacks are invoked once the operation finishes, either successfully or with an error. jQuery also implements the Deferred/Promise pattern, allowing chaining with .done(), .fail(), .always(), and .then(), providing a more flexible way to manage asynchronous flows.`,
            `Beginner‑Friendly Explanation: Some things take time, like loading data from a server or animating an element. Instead of freezing the page, jQuery lets you say: "Go do that, and when you're done, run this function." That's an asynchronous callback. jQuery's Deferred/Promise makes it easier to chain multiple steps.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Basic AJAX with success callback',
                            code: `$.ajax({\n  url: 'api/data',\n  method: 'GET',\n  success: function(data) {\n    console.log('Data received:', data);\n  },\n  error: function(jqXHR, textStatus, errorThrown) {\n    console.error('Request failed:', textStatus);\n  }\n});`,
                            explanations: [
                                `The success function is called when the request succeeds.`,
                                `The error function handles failures.`,
                                `Both are asynchronous callbacks.`
                            ]
                        },
                        {
                            description: 'Using Deferred/Promise with .done() and .fail()',
                            code: `var request = $.ajax('api/data');\nrequest.done(function(data) {\n  console.log('Success:', data);\n});\nrequest.fail(function(jqXHR, textStatus) {\n  console.error('Error:', textStatus);\n});`,
                            explanations: [
                                `$.ajax returns a jqXHR object that implements the Promise interface.`,
                                `.done() registers a success callback.`,
                                `.fail() registers an error callback.`,
                                `Multiple .done() callbacks can be attached.`
                            ]
                        },
                        {
                            description: 'Chaining with .then()',
                            code: `$.ajax('step1')\n  .then(function(result1) {\n    return $.ajax('step2', { data: result1 });\n  })\n  .then(function(result2) {\n    console.log('Final result:', result2);\n  })\n  .catch(function(error) {\n    console.error('Something failed:', error);\n  });`,
                            explanations: [
                                `The first .then() transforms the result by returning a new Promise.`,
                                `The second .then() receives the result of the second AJAX.`,
                                `.catch() handles any error in the chain.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Loading data and updating UI with AJAX',
                        codeExample: {
                            code: `$('#loadBtn').on('click', function() {\n  $(this).prop('disabled', true);\n  $.ajax('https://api.example.com/users')\n    .done(function(users) {\n      $('#userList').empty();\n      $.each(users, function(i, user) {\n        $('#userList').append('<li>' + user.name + '</li>');\n      });\n    })\n    .fail(function() {\n      alert('Failed to load users');\n    })\n    .always(function() {\n      $('#loadBtn').prop('disabled', false);\n    });\n});`,
                            explanations: [
                                `On button click, disable button and start AJAX.`,
                                `\`.done()\` populates the list on success.`,
                                `\`.fail()\` shows an alert on error.`,
                                `\`.always()\` re‑enables the button regardless of outcome.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Visual: The list is populated with user names if request succeeds; an alert appears if it fails. The button is re‑enabled after completion.`,
                            explanations: [
                                `The UI updates asynchronously without blocking.`
                            ]
                        }
                    },
                    {
                        description: 'Sequential animations using .then()',
                        codeExample: {
                            code: `$('#box').fadeOut(500).promise().then(function() {\n  console.log('Fade out complete');\n  return $('#box').fadeIn(500).promise();\n}).then(function() {\n  console.log('Fade in complete');\n});`,
                            explanations: [
                                `\`.fadeOut(500)\` starts an animation.`,
                                `\`.promise()\` returns a Promise that resolves when the animation queue is empty.`,
                                `The first .then() runs after fade out, then starts fade in and returns its promise.`,
                                `The second .then() runs after fade in completes.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console:\n// "Fade out complete" (after 500ms)\n// "Fade in complete" (after another 500ms)`,
                            explanations: [
                                `Chaining ensures sequential execution.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Fetching data from a REST API and displaying it.`,
                    `Submitting a form via AJAX and showing a success/error message.`,
                    `Running a sequence of animations with precise timing.`,
                    `Loading multiple resources and performing an action when all are complete.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Trying to use the result of an asynchronous call immediately',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var data;\n$.ajax('data').done(function(response) { data = response; });\nconsole.log(data); // undefined because AJAX is async`,
                                explanation: `The console.log runs before the response arrives.`
                            },
                            {
                                description: 'Correct',
                                code: `$.ajax('data').done(function(response) {\n  console.log(response);\n});`,
                                explanation: `Access data inside the callback.`
                            }
                        ]
                    },
                    {
                        description: 'Forgetting to return a Promise in .then() for chaining',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$.ajax('step1').then(function(result) {\n  $.ajax('step2'); // not returned\n}).then(function() {\n  // This may run before step2 finishes\n});`,
                                explanation: `Not returning the second Promise breaks the chain.`
                            },
                            {
                                description: 'Correct',
                                code: `$.ajax('step1').then(function(result) {\n  return $.ajax('step2');\n}).then(function() {\n  // Runs after step2\n});`,
                                explanation: `Return the Promise to chain properly.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.ajax() – https://api.jquery.com/jquery.ajax/`,
                    `jQuery Deferred – https://api.jquery.com/category/deferred-object/`,
                    `jQuery Promise – https://api.jquery.com/promise/`,
                    `MDN Using Promises – https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises`
                ]
            }
        ]
    },
    {
        title: "Error Handling in Callbacks",
        definitions: [
            `Core Definition: Error handling in callbacks refers to the mechanisms for catching, reporting, and recovering from errors that occur inside callback functions, especially in asynchronous operations like AJAX.`,
            `Technical Definition: jQuery provides error callbacks for AJAX (error: function(jqXHR, textStatus, errorThrown)), .fail() for Promises, and .catch() for chained Deferreds. Inside synchronous callbacks, standard JavaScript try/catch can be used to handle exceptions. jQuery also normalises error information in the jqXHR object, including status, statusText, and responseText.`,
            `Beginner‑Friendly Explanation: Sometimes things go wrong—like a server error or a bug in your code. You need a way to catch those problems and handle them gracefully, maybe showing an error message. jQuery gives you special callbacks for errors in AJAX, and you can also use try/catch for regular code.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Using try/catch inside a synchronous callback',
                            code: `$.each(data, function(index, item) {\n  try {\n    // code that might throw an error\n    riskyOperation(item);\n  } catch (e) {\n    console.error('Error processing item ' + index, e);\n  }\n});`,
                            explanations: [
                                `Wrap the risky code in try/catch.`,
                                `If an error occurs, it is caught and logged.`,
                                `The loop continues to the next item.`
                            ]
                        },
                        {
                            description: 'Handling AJAX errors with error callback',
                            code: `$.ajax({\n  url: 'api/data',\n  success: function(data) { ... },\n  error: function(jqXHR, textStatus, errorThrown) {\n    console.error('Status:', jqXHR.status);\n    console.error('Status text:', jqXHR.statusText);\n    console.error('Error thrown:', errorThrown);\n  }\n});`,
                            explanations: [
                                `The error callback is invoked on failure.`,
                                `It receives details about the error.`
                            ]
                        },
                        {
                            description: 'Using .fail() with Promises',
                            code: `$.ajax('api/data')\n  .done(function(data) { console.log('Success', data); })\n  .fail(function(jqXHR, textStatus) {\n    alert('Request failed: ' + textStatus);\n  });`,
                            explanations: [
                                `\`.fail()\` registers an error handler.`,
                                `It can be chained with .done() and .always().`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Handling a failed AJAX request with user feedback',
                        codeExample: {
                            code: `$('#submit').on('click', function() {\n  $.ajax({\n    url: 'submit.php',\n    method: 'POST',\n    data: $('#form').serialize()\n  })\n  .done(function(response) {\n    $('#message').text('Submitted successfully');\n  })\n  .fail(function(jqXHR) {\n    if (jqXHR.status === 404) {\n      $('#message').text('Endpoint not found');\n    } else {\n      $('#message').text('An error occurred: ' + jqXHR.statusText);\n    }\n  });\n});`,
                            explanations: [
                                `On click, submits form via AJAX.`,
                                `\`.done()\` shows success message.`,
                                `\`.fail()\` checks the HTTP status code and displays an appropriate message.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Visual: #message displays success or specific error based on the AJAX outcome.`,
                            explanations: [
                                `Error handling is user‑friendly and informative.`
                            ]
                        }
                    },
                    {
                        description: 'Catching an exception inside a synchronous callback',
                        codeExample: {
                            code: `var data = [1, 2, 'invalid', 4];\n$.each(data, function(i, val) {\n  try {\n    var result = val * 2; // will throw for string\n    console.log(result);\n  } catch (e) {\n    console.error('Error at index ' + i + ':', e.message);\n  }\n});`,
                            explanations: [
                                `The code attempts to multiply each value.`,
                                `When val is 'invalid', an error is thrown.`,
                                `The catch block logs the error and continues to next item.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console:\n// 2\n// 4\n// Error at index 2: val * 2 is not a function (or similar)\n// 8`,
                            explanations: [
                                `The loop continues despite the error.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Showing a "Network error" message when an AJAX request fails.`,
                    `Validating user input and catching type errors.`,
                    `Logging errors to a remote server for diagnostics.`,
                    `Implementing retry logic for transient failures.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Not handling AJAX errors at all',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$.ajax('data').done(function(data) { ... }); // no .fail() or error callback`,
                                explanation: `If the request fails, the error is silently ignored; the user sees nothing.`
                            },
                            {
                                description: 'Correct',
                                code: `$.ajax('data').done(...).fail(function(jqXHR) {\n  alert('Error: ' + jqXHR.statusText);\n});`,
                                explanation: `Always attach a .fail() handler.`
                            }
                        ]
                    },
                    {
                        description: 'Trying to catch asynchronous errors with try/catch outside the callback',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `try {\n  $.ajax('data').done(function() { throw new Error('Inside callback'); });\n} catch (e) {\n  console.log('Caught', e); // never runs\n}`,
                                explanation: `The error occurs asynchronously inside the callback, outside the try/catch scope.`
                            },
                            {
                                description: 'Correct',
                                code: `$.ajax('data').done(function() {\n  try {\n    throw new Error('Inside callback');\n  } catch (e) {\n    console.log('Caught', e);\n  }\n});`,
                                explanation: `Place try/catch inside the callback.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.ajaxError() – https://api.jquery.com/ajaxerror/`,
                    `jQuery .fail() – https://api.jquery.com/deferred.fail/`,
                    `jQuery .catch() – https://api.jquery.com/deferred.catch/`,
                    `MDN try...catch – https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch`
                ]
            }
        ]
    },
    {
        title: "Common Patterns and Best Practices for jQuery Callbacks",
        definitions: [
            `Core Definition: Established patterns and guidelines for writing effective, maintainable, and efficient jQuery callback functions, avoiding common pitfalls and improving code quality.`,
            `Technical Definition: Best practices include using named function expressions for reusability, leveraging event delegation, minimising DOM access inside loops, using Deferred/Promise for complex asynchronous flows, and avoiding excessive nesting. Patterns like the module pattern, callback queues, and using $.Callbacks() for managing lists of callbacks are also relevant.`,
            `Beginner‑Friendly Explanation: Over time, developers have figured out smart ways to write callback functions so that code is easy to read, doesn't have bugs, and runs fast. These are the tips and tricks you should follow.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Named function reference for event handler',
                            code: `function handleClick(event) {\n  console.log('Clicked', this.id);\n}\n$('#btn').on('click', handleClick);\n// Later, remove it:\n$('#btn').off('click', handleClick);`,
                            explanations: [
                                `The function is defined separately and passed by reference.`,
                                `It can be removed later with .off().`
                            ]
                        },
                        {
                            description: 'Caching jQuery object in loop',
                            code: `var $items = $('.item');\n$.each($items, function(index, item) {\n  // Use $items.eq(index) or $(item) but cache outside if possible\n  $(item).addClass('processed');\n});\n// Better: $items.addClass('processed');`,
                            explanations: [
                                `Avoid repeated $() wrapping in loop; use cached collection or batch operation.`
                            ]
                        },
                        {
                            description: 'Using $.Callbacks() to manage callbacks',
                            code: `var callbacks = $.Callbacks();\ncallbacks.add(function(msg) { console.log('First:', msg); });\ncallbacks.add(function(msg) { console.log('Second:', msg); });\ncallbacks.fire('Hello');\n// Output: "First: Hello", "Second: Hello"`,
                            explanations: [
                                `$.Callbacks() creates a list of functions that can be added and fired.`,
                                `Useful for event emitter patterns.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Event delegation on a table for dynamic rows',
                        codeExample: {
                            code: `$('#dataTable').on('click', 'tr', function() {\n  $(this).toggleClass('selected');\n});\n// New rows added later will also respond to clicks.`,
                            explanations: [
                                `The handler is on the table, not each row.`,
                                `The 'tr' selector filters clicks on rows.`,
                                `Dynamically added rows are automatically handled.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Clicking any row (existing or new) toggles the 'selected' class.`,
                            explanations: [
                                `Delegation reduces the number of handlers.`
                            ]
                        }
                    },
                    {
                        description: 'Using Promises to avoid callback nesting',
                        codeExample: {
                            code: `function fetchUser(id) {\n  return $.ajax('user/' + id);\n}\nfetchUser(1)\n  .then(function(user) {\n    return fetchUser(user.managerId);\n  })\n  .then(function(manager) {\n    console.log('Manager:', manager.name);\n  })\n  .catch(function(error) {\n    console.error('Failed:', error);\n  });`,
                            explanations: [
                                `Each fetchUser returns a Promise.`,
                                `.then() chains the requests.`,
                                `.catch() handles errors in any step.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Console logs the manager's name if all requests succeed; otherwise logs error.`,
                            explanations: [
                                `Promises keep the code flat and readable.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Building a dynamic table with row click handlers using delegation.`,
                    `Fetching dependent data from an API with Promise chaining.`,
                    `Creating a simple event emitter using $.Callbacks().`,
                    `Optimising a list rendering by batching DOM updates.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Creating a new jQuery object inside a loop repeatedly',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('div').each(function() {\n  $('div').addClass('foo'); // re‑queries all divs each iteration\n});`,
                                explanation: `This causes unnecessary DOM queries and may lead to performance issues.`
                            },
                            {
                                description: 'Correct',
                                code: `var $divs = $('div');\n$divs.each(function() {\n  $(this).addClass('foo');\n});\n// Or simply $divs.addClass('foo') if no per‑element logic.`,
                                explanation: `Cache the collection or apply the operation at once.`
                            }
                        ]
                    },
                    {
                        description: 'Binding a handler inside a loop causing multiple bindings',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('button').each(function() {\n  $(this).on('click', function() { ... });\n});`,
                                explanation: `This works but is less efficient than delegation for many elements.`
                            },
                            {
                                description: 'Better',
                                code: `$(document).on('click', 'button', function() { ... });`,
                                explanation: `Use delegation to attach a single handler.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery Performance Tips – https://learn.jquery.com/performance/`,
                    `jQuery .on() delegation – https://api.jquery.com/on/#direct-and-delegated-events`,
                    `jQuery Deferred – https://api.jquery.com/category/deferred-object/`,
                    `jQuery Callbacks – https://api.jquery.com/jQuery.Callbacks/`
                ]
            }
        ]
    }
]