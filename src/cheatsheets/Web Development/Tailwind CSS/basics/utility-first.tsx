import { type Components } from "../../../../components/Documentation"

export const TCSSUtilityFirst: Components[] = [
    {
        title: 'Overview',
        definitions: [
            `Tailwind CSS is a utility-first CSS framework.`,
            `It provides low-level utility classes to build custom designs directly in your markup, rather than using pre-designed components.`
        ]
    }, {
        title: 'Content', lists: [ 
            {
                title: 'Box Sizing', definition: 'Controls how the total width and height of an element is calculated.',
                example: {
                    description: 'The total width remains exactly 32rem (w-128) including padding and border',
                    codeExample: {code: `<div class="box-border h-32 w-128 p-4 border-4">\n    Box Border Content\n</div>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['box-border', 'Includes borders and padding in the element\'s total width and height.', 'box-sizing: border-box;'],
                        ['box-content', 'Excludes borders and padding from the element\'s total width and height.', 'box-sizing: content-box;'],
                    ]
                }
            }, {
                title: 'Display', definition: 'Controls the display box type of an element.',
                example: {
                    description: 'Items line up horizontally with space between them',
                    codeExample: {
                        code: `<div class="flex justify-between">\n    <div>Item 1</div>\n    <div>Item 2</div>\n</div>`
                    }
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['block', 'Displays an element as a block-level element.', 'display: block;'],
                        ['inline-block', 'Displays an element as an inline-level block container.', 'display: inline-block;'],
                        ['inline', 'Displays an element as an inline element.', 'display: inline;'],
                        ['flex', 'Displays an element as a block-level flex container.', 'display: flex;'],
                        ['grid', 'Displays an element as a block-level grid container.', 'display: grid;'],
                        ['hidden', 'Hides the element completely.', 'display: none;']
                    ]
                }
            }, {
                title: 'Position', definition: 'Controls how an element is positioned in the DOM.',
                example: {
                    description: 'The inner div pinches exactly to the top-right corner of the parent wrapper',
                    codeExample: {code: `<div class="relative h-32 w-32 bg-gray-200">\n    <div class="absolute top-0 right-0 h-4 w-4 bg-red-500"></div>\n</div>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['static', 'Positions the element according to the normal flow of the document.', 'position: static;'],
                        ['fixed', 'Positions the element relative to the browser window.', 'position: fixed;'],
                        ['absolute', 'Positions the element relative to its nearest positioned ancestor.', 'position: absolute;'],
                        ['relative', 'Positions the element according to the normal flow, acting as an anchor for absolute items.', 'position: relative;'],
                        ['sticky', 'Positions the element as relative until it crosses a specified threshold, then treats it as fixed.', 'position: sticky;'],
                    ]
                }
            }
        ]
    }, {
        title: 'Flexbox and Grid', lists: [
            {
                title: 'Flex Direction', definition: 'Controls the direction of flex items.flex-row: Positions flex items horizontally.',
                example: {
                    description: 'Stacks children vertically instead of horizontally',
                    codeExample: {code: `<div class="flex flex-col">\n    <button>Button 1</button>\n    <button>Button 2</button>\n</div>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['flex-row', 'Positions flex items horizontally.', 'flex-direction: row'],
                        ['flex-row-reverse', 'Positions flex items horizontally in reverse.', 'flex-direction: row-reverse'],
                        ['flex-col', 'Positions flex items vertically.', 'flex-direction: column'],
                        ['flex-col-reverse', 'Positions flex items vertically in reverse.', 'flex-direction: column-revernse'],
                    ]
                }
            }, {
                title: 'Justify Content', definition: 'Controls how flex items are aligned along the main axis.',
                example: {
                    description: 'Centers the button horizontally inside the container',
                    codeExample: {code: `<div class="flex justify-center">\n    <button class="bg-blue-500 text-white p-2">Submit</button>\n</div>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['justify-start', 'Aligns items to the start of the main axis.', ''],
                        ['justify-end', 'Aligns items to the end of the main axis.', ''],
                        ['justify-center', 'Aligns items to the center of the main axis.', ''],
                        ['justify-between', 'Distributes items evenly; first item at the start, last item at the end.', ''],
                    ]
                }
            }, {
                title: 'Align Items', definition: 'Controls how flex items are aligned along the cross axis.',
                example: {
                    description: 'Vertically centers the text next to the larger icon',
                    codeExample: {code: `<div class="flex items-center">\n    <svg class="h-12 w-12"></svg>\n    <span>Icon Label</span>\n</div>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['items-start', 'Aligns items to the start of the cross axis.', ''],
                        ['items-end', 'Aligns items to the end of the cross axis.', ''],
                        ['items-center', 'Aligns items to the center of the cross axis.', ''],
                        ['items-stretch', 'Stretches items to fill the cross axis.', ''],
                    ]
                }
            }, {
                title: 'Grid Template Columns', definition: 'Controls the column sizing of a grid layout.',
                example: {
                    description: 'Creates a 3-column layout where each item takes up equal space',
                    codeExample: {code: `<div class="grid grid-cols-3 gap-4">\n    <div>Column 1</div>\n    <div>Column 2</div>\n    <div>Column 3</div>\n</div>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['grid-cols-1', 'Creates a 1-column grid.', ''],
                        ['grid-cols-2', 'Creates a 2-column grid.', ''],
                        ['grid-cols-3', 'Creates a 3-column grid.', ''],
                        ['grid-cols-4', 'Creates a 4-column grid.', ''],
                    ]
                }
            }, 
        ]
    }, {
        title: 'Spacing', lists: [
            {
                title: 'Padding', definition: 'Controls the inner space between the element\'s content and its border.',
                example: {
                    description: 'Creates 1rem (16px) of top/bottom padding and 2rem (32px) of left/right padding',
                    codeExample: {code: `<button class="py-4 px-8 bg-black text-white">\n    Click Me\n</button>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['p-{size}', 'Sets padding on all sides.', ''],
                        ['px-{size}', 'Sets padding on the left and right sides.', ''],
                        ['py-{size}', 'Sets padding on the top and bottom sides.', ''],
                        ['pt-{size}, pr-{size}, pb-{size}, pl-{size}', 'Sets padding on specific sides.', ''],
                    ]
                }
            }, {
                title: 'Margin', definition: 'Controls the outer space around an element.',
                example: {
                    description: 'Pushes the second card exactly 2.5rem (40px) down away from the first element',
                    codeExample: {code: `<div class="card-one">Content</div>\n<div class="card-two mt-10">Content</div>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['m-{size}', 'Sets margin on all sides.', ''],
                        ['mx-{size}', 'Sets margin on the left and right sides.', ''],
                        ['my-{size}', 'Sets margin on the top and bottom sides.', ''],
                        ['mt-{size}, mr-{size}, mb-{size}, ml-{size}', 'Sets margin on specific sides.', ''],
                        ['mx-auto', 'Centers a block element horizontally.', ''],
                    ]
                }
            }, 
        ]
    }, {
        title: 'Sizing', lists: [
            {
                title: 'Width & Height', definition: 'Controls the horizontal and vertical dimensions of an element.',
                example: {
                    description: 'Creates a square container that spans exactly half the width of its parent',
                    codeExample: {code: `<div class="w-1/2 h-48 bg-blue-200">\n    Sized Box\n</div>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['w-{size}, h-{size}', 'Sets fixed dimensions based on the Tailwind spacing scale.', ''],
                        ['w-full, h-full', 'Sets width or height to 100%.', ''],
                        ['w-screen, h-screen', 'Sets width or height to 100vw or 100vh.', ''],
                        ['w-auto, h-auto', 'Lets the browser automatically determine dimensions.', ''],
                    ]
                }
            }, 
        ]
    }, {
        title: 'Typography', lists: [
            {
                title: 'Font Size', definition: 'Controls the size of the text.',
                example: {
                    description: 'Makes heading text extra-large (1.875rem / 30px)',
                    codeExample: {code: `<h1 class="text-3xl">Main Article Title</h1>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['text-xs', '0.75rem (12px)', ''],
                        ['text-sm', '0.875rem (14px)', ''],
                        ['text-base', '1rem (16px)', ''],
                        ['text-lg', '1.125rem (18px)', ''],
                        ['text-xl', '1.25rem (20px)', ''],
                        ['text-2xl to text-9xl', 'Larger scaled sizes.', '']
                    ]
                }
            }, {
                title: 'Font Weight', definition: 'Controls the thickness of the text characters.',
                example: {
                    description: 'Gives emphasis to important structural warnings or headers',
                    codeExample: {code: `<p class="font-bold">Warning: This action is permanent.</p>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['font-light', 'Font weight 300', ''],
                        ['font-normal', 'Font weight 400', ''],
                        ['font-medium', 'Font weight 500', ''],
                        ['font-semibold', 'Font weight 600', ''],
                        ['font-bold', 'Font weight 700', ''],
                    ]
                }
            }, {
                title: 'Text Alignment', definition: 'Controls the alignment of text within its container.',
                example: {
                    description: 'Centers text block elements inside footers or headers',
                    codeExample: {code: `<footer class="text-center text-sm text-gray-500">\n    © 2026 Company Inc.\n</footer>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['text-left', 'Aligns text to the left.', ''],
                        ['text-center', 'Aligns text to the center.', ''],
                        ['text-right', 'Aligns text to the right.', ''],
                        ['text-justify', 'Justifies the text.', ''],
                    ]
                }
            }, 
        ]
    }, {
        title: 'Backgrounds', lists: [
            {
                title: 'Background Color', definition: 'Controls the background color of an element.',
                example: {
                    description: 'Creates a light blue alert banner styling background color',
                    codeExample: {code: `<div class="bg-blue-100 p-4">\n    Notification message.\n</div>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['bg-transparent', 'Sets background to transparent.', ''],
                        ['bg-current', 'Sets background to the current text color value.', ''],
                        ['bg-{color}-{weight}', 'Sets background to a specific color palette tint (weights range from 50 to 950).', ''],
                    ]
                }
            }, 
        ]
    }, {
        title: 'Borders', lists: [
            {
                title: 'Border Width', definition: 'Controls the thickness of an element\'s borders.',
                example: {
                    description: 'Adds a distinct gray separator line underneath a navigation header element',
                    codeExample: {code: `<header class="border-b-2 border-gray-300">\n    Navigation Content\n</header>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['border', 'Sets border width to 1px.', ''],
                        ['border-0', 'Removes all borders.', ''],
                        ['border-2', 'Sets border width to 2px.', ''],
                        ['border-4', 'Sets border width to 4px.', ''],
                        ['border-8', 'Sets border width to 8px.', ''],
                    ]
                }
            }, {
                title: 'Border Radius', definition: 'Controls the roundness of an element\'s corners.',
                example: {
                    description: 'Transforms a standard square block image element into a perfect circular profile avatar',
                    codeExample: {code: `<img class="h-12 w-12 rounded-full" src="avatar.jpg" alt="Profile">`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['rounded-none', 'Square corners.', ''],
                        ['rounded-sm', 'Small border radius (0.125rem).', ''],
                        ['rounded', 'Base border radius (0.25rem).', ''],
                        ['rounded-md', 'Medium border radius (0.375rem).', ''],
                        ['rounded-lg', 'Large border radius (0.5rem).', ''],
                        ['rounded-full', 'Fully rounded pill or circle corners.', '']
                    ]
                }
            }, 
        ]
    }, {
        title: 'Effects', lists: [
            {
                title: 'Box Shadow', definition: 'Controls the outer shadow depth of an element.',
                example: {
                    description: 'Gives interactive interface components a realistic raised card look and feel',
                    codeExample: {code: `<div class="p-6 bg-white rounded-lg shadow-md">\n    Card UI Content\n</div>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['shadow-sm', 'Subtle outer shadow.', ''],
                        ['shadow', 'Standard baseline shadow depth.', ''],
                        ['shadow-md', 'Medium element shadow depth.', ''],
                        ['shadow-lg', 'Deep card element shadow depth.', ''],
                        ['shadow-xl to shadow-2xl', 'Extra deep depth effects.', ''],
                        ['shadow-none', 'Removes all outer element shadows.', '']
                    ]
                }
            }, 
        ]
    }, {
        title: 'Transitions & Animation', lists: [
            {
                title: 'Transition Property', definition: 'Controls which CSS properties animate smoothly when values change.',
                example: {
                    description: 'Animates background changes over 300ms using an ease-in-out movement curve',
                    codeExample: {code: `<button class="bg-blue-500 hover:bg-blue-700 text-white p-2 transition duration-300 ease-in-out">\n    Hover Me\n</button>`}
                },
                table: {
                    equalWidth: true,
                    th: ['Tailwind CSS', 'Description', 'CSS'],
                    td: [
                        ['transition-none', 'No transition property tracking.', ''],
                        ['transition-all', 'Monitors and transition-animates all shifting property values.', ''],
                        ['transition', 'Animates colors, opacity, shadows, and transform properties.', ''],
                        ['transition-colors', 'Limits transition tracking to background, border, and text colors.', ''],
                    ]
                }
            }, 
        ]
    }
]
