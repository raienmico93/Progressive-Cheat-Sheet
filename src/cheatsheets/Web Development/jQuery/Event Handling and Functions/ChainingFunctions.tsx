import type { Components } from "../../../../components/Documentation";

export const ChainingFunctions: Components[] = [
    {
        title: "Topic Overview: jQuery Chaining Function",
        definitions: [
            `Core Definition: Method chaining in jQuery is a programming technique that allows multiple jQuery methods to be called sequentially on the same set of elements in a single statement, where each method returns the jQuery object (or a new jQuery object) to enable the next call.`,
            `Technical Definition: jQuery methods, when called on a selection, typically return the same jQuery object (or a new jQuery object containing a different set of elements) rather than a primitive value. This design enables the concatenation of method calls using the dot operator, forming a chain. The chain is evaluated left‑to‑right, with each method operating on the result of the previous call. Methods that return a new selection (e.g., .find(), .children()) alter the context for subsequent calls; .end() can revert to the previous selection.`,
            `Beginner‑Friendly Explanation: Instead of writing the same selector over and over, you can string multiple actions together like a pipeline. For example, you can select an element, add a class, and then fade it in—all in one line. It makes your code shorter and easier to read.`
        ],
    },
    {
        title: "Basic Chaining Syntax and Returning jQuery Object",
        definitions: [
            `Core Definition: The fundamental pattern of calling multiple jQuery methods in sequence on the same selection, relying on each method returning a jQuery object.`,
            `Technical Definition: In jQuery, methods like .css(), .addClass(), .fadeIn() return the jQuery object that they were called on (or a new jQuery object for traversal methods). This allows chaining by simply placing a dot after the method call and invoking another method. The initial selection is made with $() or a traversal method, and subsequent methods operate on that same set unless a traversal method changes the set.`,
            `Beginner‑Friendly Explanation: You start by selecting something with jQuery, then you can add a dot and call another method, then another, without re‑selecting. It's like giving a series of commands to the same object.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Basic chain of manipulation methods',
                            code: `$('#myDiv')\n  .addClass('highlight')\n  .css('color', 'red')\n  .fadeIn(500);`,
                            explanations: [
                                `$('#myDiv') selects the element with id "myDiv".`,
                                `.addClass('highlight') adds a CSS class and returns the same jQuery object.`,
                                `.css('color', 'red') sets the text color and returns the same jQuery object.`,
                                `.fadeIn(500) animates the element and returns the same jQuery object (though typically not chained further).`
                            ]
                        },
                        {
                            description: 'Chain with traversal method',
                            code: `$('ul')\n  .find('li')\n  .addClass('item')\n  .end()\n  .addClass('list');`,
                            explanations: [
                                `$('ul') selects all <ul> elements.`,
                                `.find('li') returns a new jQuery object containing all <li> inside those <ul>.`,
                                `.addClass('item') operates on the <li> elements.`,
                                `.end() reverts back to the previous selection (the <ul> elements).`,
                                `.addClass('list') then operates on the <ul> elements.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Chaining multiple DOM manipulations',
                        codeExample: {
                            code: `$('#box')\n  .css('width', '200px')\n  .css('height', '200px')\n  .html('Hello')\n  .addClass('bordered');`,
                            explanations: [
                                `Selects the element with id "box".`,
                                `Sets width to 200px and returns the same object.`,
                                `Sets height to 200px and returns the same object.`,
                                `Sets the HTML content to "Hello" and returns the same object.`,
                                `Adds the class "bordered".`
                            ]
                        },
                        outputExample: {
                            outputCode: `// The #box element now has inline styles width:200px; height:200px; its HTML content is "Hello", and it has the class "bordered".`,
                            explanations: [
                                `Each method modifies the element and returns the jQuery object, allowing the next call.`
                            ]
                        }
                    },
                    {
                        description: 'Chaining with traversal and .end()',
                        codeExample: {
                            code: `$('ul')\n  .find('li')\n  .eq(1)\n  .text('Selected')\n  .end()\n  .end()\n  .addClass('processed');`,
                            explanations: [
                                `$('ul') selects all <ul>.`,
                                `\`.find('li')\` gets all <li> elements.`,
                                `\`.eq(1)\` selects the second <li> (index 1).`,
                                `\`.text('Selected')\` changes its text.`,
                                `\`.end()\` reverts to the previous selection (all <li>).`,
                                `\`.end()\` again reverts to the <ul> selection.`,
                                `\`.addClass('processed')\` adds class to all <ul>.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// The second <li> in each <ul> now has text "Selected"; all <ul> elements have the class "processed".`,
                            explanations: [
                                `The chain navigates down, performs action, then navigates back up using .end() to modify the original selection.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Applying a series of style changes to a set of elements in one go.`,
                    `Navigating from a container to its children, modifying them, and returning to the container.`,
                    `Building a DOM element with attributes and content in a single chain.`,
                    `Creating complex animations where each step is chained.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Trying to chain after a getter method',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#div').css('color', 'red').css('color').addClass('x'); // .css('color') returns a string, not jQuery`,
                                explanation: `The second .css('color') is a getter and returns the color value (a string). Calling .addClass on a string causes a TypeError.`
                            },
                            {
                                description: 'Correct',
                                code: `$('#div').css('color', 'red').addClass('x'); // remove the getter or store the value separately`,
                                explanation: `Use setters only if you want to continue chaining; getters break the chain.`
                            }
                        ]
                    },
                    {
                        description: 'Assuming traversal methods return the same selection',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('ul').find('li').css('color', 'red').addClass('list'); // .addClass applies to <li>, not <ul>`,
                                explanation: `After .find('li'), the selection is the <li> elements, so .addClass applies to them, not the <ul>.`
                            },
                            {
                                description: 'Correct',
                                code: `$('ul').find('li').css('color', 'red').end().addClass('list');`,
                                explanation: `Use .end() to revert to the <ul> selection before applying .addClass.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery Chaining – https://www.w3schools.com/jquery/jquery_chaining.asp`,
                    `jQuery .end() – https://api.jquery.com/end/`,
                    `jQuery Traversal Methods – https://api.jquery.com/category/traversing/`
                ]
            }
        ]
    },
    {
        title: "Using .end() to Revert to Previous Selection",
        definitions: [
            `Core Definition: A method that terminates the most recent filtering or traversal operation in the current chain and restores the matched elements to their previous state.`,
            `Technical Definition: .end() returns the jQuery object representing the set of elements before the last destructive method was applied. It is typically used after methods like .find(), .filter(), .children(), .eq(), etc., which reduce or change the selection. Calling .end() steps back one level in the chain's history; multiple .end() calls can step back multiple levels.`,
            `Beginner‑Friendly Explanation: Think of .end() as an "undo" for your selection. If you drill down into child elements, .end() takes you back up to the parent selection so you can continue working on the original elements.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Using .end() after .find()',
                            code: `$('div')\n  .find('p')\n  .addClass('paragraph')\n  .end()\n  .addClass('container');`,
                            explanations: [
                                `Select all <div> elements.`,
                                `.find('p')\` selects all <p> inside those divs.`,
                                `.addClass('paragraph')\` operates on the <p> elements.`,
                                `.end()\` reverts back to the <div> selection.`,
                                `.addClass('container')\` then operates on the <div> elements.`
                            ]
                        },
                        {
                            description: 'Multiple .end() calls',
                            code: `$('ul')\n  .find('li')\n  .filter('.active')\n  .addClass('highlight')\n  .end()\n  .end()\n  .addClass('list');`,
                            explanations: [
                                `Select all <ul>.`,
                                `\`.find('li')\` selects all <li>.`,
                                `\`.filter('.active')\` narrows to only active <li>.`,
                                `\`.addClass('highlight')\` affects active <li>.`,
                                `\`.end()\` returns to all <li>.`,
                                `\`.end()\` returns to all <ul>.`,
                                `\`.addClass('list')\` affects the <ul> elements.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Applying styles to children and parent in one chain',
                        codeExample: {
                            code: `$('.card')\n  .find('.title')\n  .css('font-weight', 'bold')\n  .end()\n  .css('border', '1px solid gray');`,
                            explanations: [
                                `Select all elements with class "card".`,
                                `Find .title inside each card.`,
                                `Make the title bold.`,
                                `Use .end() to return to the card elements.`,
                                `Apply a border to the cards.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Each .title inside a .card is now bold; each .card has a gray border.`,
                            explanations: [
                                `\`.end()\` allows two different style applications in one chain.`
                            ]
                        }
                    },
                    {
                        description: 'Navigating multiple levels and returning to root',
                        codeExample: {
                            code: `$('#root')\n  .find('.child')\n  .find('.grandchild')\n  .addClass('deep')\n  .end()\n  .end()\n  .addClass('root-styled');`,
                            explanations: [
                                `Select #root.`,
                                `\`.find('.child')\` selects child elements.`,
                                `\`.find('.grandchild')\` selects grandchildren.`,
                                `\`.addClass('deep')\` applies to grandchildren.`,
                                `\`.end()\` returns to child elements.`,
                                `\`.end()\` returns to #root.`,
                                `\`.addClass('root-styled')\` applies to #root.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// Grandchildren get "deep"; #root gets "root-styled".`,
                            explanations: [
                                `Each .end() steps back one level in the traversal.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Modifying both a list and its items in one chain.`,
                    `Applying styles to a container and then to specific children.`,
                    `Building a chain that goes deep into DOM and returns to the top for final modifications.`,
                    `Avoiding temporary variables in complex UI updates.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Using .end() after a non‑traversal method expecting a change',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('div').addClass('a').end().css('color', 'red'); // .end() has no effect because .addClass does not change selection`,
                                explanation: `.addClass() returns the same selection, so .end() steps back to the previous selection which is the same set; no change.`
                            },
                            {
                                description: 'Correct',
                                code: `$('div').addClass('a').css('color', 'red'); // no need for .end()`,
                                explanation: `Only use .end() after methods that alter the selection.`
                            }
                        ]
                    },
                    {
                        description: 'Forgetting to call .end() when needed',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('ul').find('li').addClass('item').addClass('list'); // .addClass('list') applied to <li>, not <ul>`,
                                explanation: `After .find('li'), the selection is <li>, so subsequent methods affect <li>; .end() is needed to return to <ul>.`
                            },
                            {
                                description: 'Correct',
                                code: `$('ul').find('li').addClass('item').end().addClass('list');`,
                                explanation: `Insert .end() to revert to the <ul> selection.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery .end() – https://api.jquery.com/end/`,
                    `jQuery Traversing – https://api.jquery.com/category/traversing/`
                ]
            }
        ]
    },
    {
        title: "Chaining with Traversal Methods",
        definitions: [
            `Core Definition: The practice of combining traversal methods like .find(), .children(), .parent(), .siblings(), .next(), .prev(), etc., in a chain to navigate the DOM tree and operate on different sets of elements.`,
            `Technical Definition: Traversal methods in jQuery return a new jQuery object containing elements relative to the original set. When chained, each traversal method changes the current set to the new set, and subsequent methods operate on that new set. The .end() method can be used to backtrack. Traversal methods are essential for DOM navigation without re‑selecting from scratch.`,
            `Beginner‑Friendly Explanation: You can move around the page—down to children, up to parents, sideways to siblings—all in one chain. This lets you do things like "find the parent of the clicked button and add a class to it" in a single line.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Find children and style them',
                            code: `$('.container')\n  .find('p')\n  .addClass('text')\n  .end()\n  .find('a')\n  .addClass('link');`,
                            explanations: [
                                `Start with .container elements.`,
                                `\`.find('p')\` gets all paragraphs inside them.`,
                                `\`.addClass('text')\` applies to paragraphs.`,
                                `\`.end()\` returns to .container.`,
                                `\`.find('a')\` gets all anchors inside.`,
                                `\`.addClass('link')\` applies to anchors.`
                            ]
                        },
                        {
                            description: 'Using .closest() to go up',
                            code: `$('button')\n  .closest('form')\n  .addClass('form-highlight')\n  .find('input')\n  .addClass('input-highlight');`,
                            explanations: [
                                `Select all buttons.`,
                                `.closest('form') finds the nearest ancestor form.`,
                                `.addClass('form-highlight') applies to forms.`,
                                `.find('input') selects all inputs within those forms.`,
                                `.addClass('input-highlight') applies to inputs.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Navigate from a link to its list item and style it',
                        codeExample: {
                            code: `$('a.active')\n  .closest('li')\n  .addClass('current')\n  .siblings()\n  .removeClass('current');`,
                            explanations: [
                                `Select anchors with class "active".`,
                                `\`.closest('li')\` finds the parent list item.`,
                                `\`.addClass('current')\` marks it as current.`,
                                `\`.siblings()\` selects all sibling list items.`,
                                `\`.removeClass('current')\` removes the class from siblings.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// The list item containing an active link gets "current"; its siblings lose "current".`,
                            explanations: [
                                `The chain navigates up, then sideways, performing actions.`
                            ]
                        }
                    },
                    {
                        description: 'Chain multiple traversals to reach a target',
                        codeExample: {
                            code: `$('#main')\n  .find('.sidebar')\n  .find('.widget')\n  .first()\n  .addClass('first-widget')\n  .end()\n  .end()\n  .find('.content')\n  .addClass('main-content');`,
                            explanations: [
                                `Select #main.`,
                                `\`.find('.sidebar')\` gets sidebar elements.`,
                                `\`.find('.widget')\` gets widgets inside sidebar.`,
                                `\`.first()\` narrows to the first widget.`,
                                `\`.addClass('first-widget')\` applies to that widget.`,
                                `\`.end()\` returns to all widgets.`,
                                `\`.end()\` returns to #main.`,
                                `\`.find('.content')\` gets content elements inside #main.`,
                                `\`.addClass('main-content')\` applies to content.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// The first widget in the sidebar has class "first-widget"; content elements in #main have class "main-content".`,
                            explanations: [
                                `Multiple .end() calls step back through the chain.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Highlighting the parent menu item of the current page link.`,
                    `Finding and styling all form inputs within a specific section.`,
                    `Removing a class from siblings when one element is selected.`,
                    `Navigating from an event target to a related container.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Misunderstanding the new context after traversal',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('div').children('p').addClass('p').addClass('div'); // second addClass applies to <p>, not <div>`,
                                explanation: `After .children('p'), the selection is the <p> elements, so subsequent methods affect them.`
                            },
                            {
                                description: 'Correct',
                                code: `$('div').children('p').addClass('p').end().addClass('div');`,
                                explanation: `Use .end() to return to the <div> selection.`
                            }
                        ]
                    },
                    {
                        description: 'Using .parent() instead of .closest() and getting unexpected results',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('a').parent().addClass('x'); // only immediate parent, not any ancestor`,
                                explanation: `\`.parent()\` only selects the immediate parent; if the desired ancestor is higher, it fails.`
                            },
                            {
                                description: 'Correct',
                                code: `$('a').closest('.container').addClass('x');`,
                                explanation: `Use .closest() to find the nearest ancestor matching a selector.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery Traversing Methods – https://api.jquery.com/category/traversing/`,
                    `jQuery .find() – https://api.jquery.com/find/`,
                    `jQuery .closest() – https://api.jquery.com/closest/`
                ]
            }
        ]
    },
    {
        title: "Chaining with Manipulation Methods",
        definitions: [
            `Core Definition: The use of method chaining to apply multiple DOM manipulation operations—such as adding classes, setting attributes, changing HTML, or altering styles—to the same set of elements in a single sequence.`,
            `Technical Definition: Manipulation methods (e.g., .addClass(), .removeClass(), .attr(), .css(), .html(), .text(), .append()) are setters that return the jQuery object, allowing consecutive modifications to be applied to the selected elements. This is the most common use of chaining, as it groups related changes together and reduces redundant selections.`,
            `Beginner‑Friendly Explanation: You can change an element's class, text, and style all at once. It's like giving a series of instructions without repeating the element's name.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Set multiple attributes and classes',
                            code: `$('#link')\n  .attr('href', 'https://example.com')\n  .attr('target', '_blank')\n  .addClass('external')\n  .text('Visit Example');`,
                            explanations: [
                                `Select the element with id "link".`,
                                `\`.attr('href', ...)\` sets the href attribute and returns the same object.`,
                                `\`.attr('target', ...)\` sets target.`,
                                `\`.addClass('external')\` adds a class.`,
                                `\`.text('Visit Example')\` sets the text content.`
                            ]
                        },
                        {
                            description: 'Use object syntax to set multiple CSS properties',
                            code: `$('#box')\n  .css({\n    'background-color': 'blue',\n    'width': '200px',\n    'height': '200px'\n  })\n  .addClass('active');`,
                            explanations: [
                                `The .css() method accepts an object to set multiple properties at once.`,
                                `It returns the same jQuery object.`,
                                `.addClass('active') is then chained.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Build a styled element in one chain',
                        codeExample: {
                            code: `$('<div></div>')\n  .addClass('card')\n  .attr('id', 'card1')\n  .css('border', '1px solid gray')\n  .html('<p>Hello</p>')\n  .appendTo('body');`,
                            explanations: [
                                `Create a new div element.`,
                                `Add class "card".`,
                                `Set id attribute.`,
                                `Apply border style.`,
                                `Set inner HTML.`,
                                `Append to body.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// A new div with class "card", id "card1", border style, containing a paragraph with text "Hello", is added to the document body.`,
                            explanations: [
                                `The chain performs all setup steps and finally inserts the element.`
                            ]
                        }
                    },
                    {
                        description: 'Update a form input with multiple changes',
                        codeExample: {
                            code: `$('#username')\n  .val('JohnDoe')\n  .prop('disabled', false)\n  .removeClass('error')\n  .addClass('valid');`,
                            explanations: [
                                `Select #username input.`,
                                `\`.val('JohnDoe')\` sets the value.`,
                                `\`.prop('disabled', false)\` enables the input.`,
                                `\`.removeClass('error')\` removes error class.`,
                                `\`.addClass('valid')\` adds valid class.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// The input now has value "JohnDoe", is enabled, and has class "valid" instead of "error".`,
                            explanations: [
                                `Each method modifies the element in place.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Dynamically creating and configuring DOM elements.`,
                    `Resetting form fields to a default state with multiple changes.`,
                    `Applying a set of styles to a component before insertion.`,
                    `Updating UI elements in response to data changes.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Inserting a getter method in the middle of a chain',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#el').css('color', 'red').css('color').addClass('x'); // .css('color') returns "red", not jQuery`,
                                explanation: `The second .css('color') is a getter; it returns a string, breaking the chain.`
                            },
                            {
                                description: 'Correct',
                                code: `$('#el').css('color', 'red').addClass('x');`,
                                explanation: `Remove the getter or store its value separately.`
                            }
                        ]
                    },
                    {
                        description: 'Assuming .append() returns the new content',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#list').append('<li>Item</li>').css('color', 'red'); // .css applies to #list, not the new <li>`,
                                explanation: `\`.append()\` returns the original set (#list), not the appended content.`
                            },
                            {
                                description: 'Correct',
                                code: `$('<li>Item</li>').appendTo('#list').css('color', 'red');`,
                                explanation: `Create the new element, append it, then style it directly.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery Manipulation Methods – https://api.jquery.com/category/manipulation/`,
                    `jQuery .css() – https://api.jquery.com/css/`,
                    `jQuery .attr() – https://api.jquery.com/attr/`
                ]
            }
        ]
    },
    {
        title: "Chaining with Event Methods",
        definitions: [
            `Core Definition: The practice of chaining event binding methods (like .on(), .click(), .hover()) with other jQuery methods to set up event handlers and perform subsequent operations on the same set of elements.`,
            `Technical Definition: Event methods such as .on(), .click(), .hover(), .focus(), etc., return the jQuery object, allowing them to be chained with other methods. This is useful for binding multiple events or for setting up an element and attaching handlers in a single chain. However, note that event handlers themselves are asynchronous callbacks and not part of the chain's synchronous execution.`,
            `Beginner‑Friendly Explanation: You can attach a click handler and then immediately change the element's style, all in one line. The handler is stored for later, but the style change happens right away.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Bind click and hover in one chain',
                            code: `$('#btn')\n  .addClass('button')\n  .on('click', function() { alert('Clicked'); })\n  .hover(\n    function() { $(this).addClass('hover'); },\n    function() { $(this).removeClass('hover'); }\n  );`,
                            explanations: [
                                `Select #btn.`,
                                `\`.addClass('button')\` adds a class.`,
                                `\`.on('click', ...)\` binds a click handler and returns the same object.`,
                                `\`.hover(...)\` binds mouseenter/mouseleave handlers.`
                            ]
                        },
                        {
                            description: 'Use .on() with multiple events object',
                            code: `$('input')\n  .on({\n    focus: function() { $(this).addClass('focused'); },\n    blur: function() { $(this).removeClass('focused'); }\n  })\n  .css('padding', '5px');`,
                            explanations: [
                                `Select all inputs.`,
                                `\`.on({...})\` binds focus and blur handlers.`,
                                `\`.css('padding', '5px')\` is chained after.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Initialise a button with class and click handler',
                        codeExample: {
                            code: `$('<button>Click me</button>')\n  .addClass('btn')\n  .on('click', function() {\n    console.log('Button clicked');\n  })\n  .appendTo('body');`,
                            explanations: [
                                `Create a new button element.`,
                                `Add class "btn".`,
                                `Attach a click handler.`,
                                `Append to body.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// A new button appears in the body, styled with class "btn". Clicking it logs "Button clicked" to the console.`,
                            explanations: [
                                `Event binding is part of the initialisation chain.`
                            ]
                        }
                    },
                    {
                        description: 'Bind multiple events using .on() object and chain style',
                        codeExample: {
                            code: `$('#field')\n  .on({\n    'keyup': function() { console.log('Key up'); },\n    'keydown': function() { console.log('Key down'); }\n  })\n  .addClass('keyboard-input');`,
                            explanations: [
                                `Select #field.`,
                                `\`.on({...})\` binds keyup and keydown handlers.`,
                                `\`.addClass('keyboard-input')\` adds a class.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// #field now logs on key events and has the class "keyboard-input".`,
                            explanations: [`Both event types are bound and class added.`]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Setting up a widget that needs both styling and interaction handlers.`,
                    `Binding multiple events to the same element in a compact way.`,
                    `Creating dynamic elements with event handlers before inserting into the DOM.`,
                    `Combining event delegation with other setup tasks.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Expecting the event handler to execute during chaining',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#el').on('click', function() { console.log('clicked'); }).addClass('x'); // logs only on future click, not immediately`,
                                explanation: `The handler is not called during the chain; it only registers for future events.`
                            },
                            {
                                description: 'Correct understanding',
                                code: `// The chain executes synchronously; handler runs later.`,
                                explanation: `Event binding is asynchronous in nature; don't expect side effects immediately.`
                            }
                        ]
                    },
                    {
                        description: 'Using a non‑chainable method after event binding',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#el').on('click', handler).length; // .length returns a number, not chainable`,
                                explanation: `Accessing .length breaks the chain because it returns a number.`
                            },
                            {
                                description: 'Correct',
                                code: `$('#el').on('click', handler).addClass('x');`,
                                explanation: `Keep using chainable methods.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery .on() – https://api.jquery.com/on/`,
                    `jQuery Event Basics – https://learn.jquery.com/events/event-basics/`
                ]
            }
        ]
    },
    {
        title: "Breaking the Chain and Performance Considerations",
        definitions: [
            `Core Definition: The deliberate interruption of a method chain to store intermediate results, improve readability, or handle cases where a method returns a non‑jQuery value, as well as performance considerations when chaining many DOM operations.`,
            `Technical Definition: Breaking the chain means assigning the result of a chain to a variable or terminating it because a getter method (e.g., .css('property'), .html(), .val()) returns a primitive value. Performance considerations include the fact that chaining can reduce selector overhead because the selection is reused, but excessive chaining of style changes may cause multiple reflows. Caching selections and using classes can mitigate performance issues.`,
            `Beginner‑Friendly Explanation: Sometimes you can't keep chaining because a method gives you a value (like text or a number) instead of the jQuery object. Other times, you might stop chaining to save the selection for later or to make your code clearer.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Breaking chain to retrieve a value',
                            code: `var color = $('#el').css('color'); // returns color string; chain ends\nconsole.log(color);`,
                            explanations: [
                                `The .css('color') getter returns a string.`,
                                `Assign it to a variable; no further chaining possible.`
                            ]
                        },
                        {
                            description: 'Storing a selection for later use',
                            code: `var $items = $('li').addClass('item');\n// Later:\n$items.on('click', function() { ... });`,
                            explanations: [
                                `The initial chain selects li elements and adds a class.`,
                                `The result is stored in $items.`,
                                `$items can be used later to bind events without re‑querying.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Getting a value and then continuing with a new chain',
                        codeExample: {
                            code: `var text = $('#message').text();\n$('#message').text(text + '!');`,
                            explanations: [
                                `The first line retrieves the text (breaks chain).`,
                                `The second line starts a new chain to update the text.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// The #message element's text now has an exclamation mark appended.`,
                            explanations: [
                                `The chain was broken to retrieve the value; then a new chain was started.`
                            ]
                        }
                    },
                    {
                        description: 'Caching selection for performance',
                        codeExample: {
                            code: `var $rows = $('table tr');\n$rows.addClass('row');\n// later in a loop\n$rows.each(function() { ... });`,
                            explanations: [
                                `$rows caches the selection once.`,
                                `Subsequent operations use the cached object, avoiding re‑querying the DOM.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// All rows have class "row"; the cached selection is used efficiently.`,
                            explanations: [
                                `Performance improves by reducing DOM queries.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Reading a form value and then using it in a calculation or validation.`,
                    `Caching a frequently used selection to improve script performance.`,
                    `Breaking complex chains into smaller, testable steps.`,
                    `Avoiding layout thrashing by batching DOM changes.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Trying to chain after a getter without realising it breaks',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$('#el').css('color', 'red').css('color').addClass('x'); // TypeError`,
                                explanation: `The second .css('color') returns a string; cannot call .addClass on a string.`
                            },
                            {
                                description: 'Correct',
                                code: `$('#el').css('color', 'red').addClass('x');`,
                                explanation: `Avoid the getter if you want to continue chaining.`
                            }
                        ]
                    },
                    {
                        description: 'Not caching selection causing repeated DOM queries',
                        codeExamples: [
                            {
                                description: 'Inefficient',
                                code: `for (var i=0; i<100; i++) { $('div').eq(i).addClass('foo'); }`,
                                explanation: `$('div') is executed 100 times, each causing a DOM query.`
                            },
                            {
                                description: 'Efficient',
                                code: `var $divs = $('div');\nfor (var i=0; i<$divs.length; i++) { $divs.eq(i).addClass('foo'); }`,
                                explanation: `Cache the selection once outside the loop.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery Performance Tips – https://learn.jquery.com/performance/`,
                    `jQuery Getters and Setters – https://learn.jquery.com/using-jquery-core/faq/how-do-i-get-the-text-value-of-an-element/`
                ]
            }
        ]
    }
]