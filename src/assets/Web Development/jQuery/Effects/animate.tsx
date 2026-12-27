import type { Components } from "../../../../components/Documentation";

export const Animations: Components[] = [
    {
        title: 'animate()', definitions: ['Allows you to create custom animations by changing multiple CSS properties simultaneously over a set duration.',], 
        example: {
            syntax: {codeSyntax: `.animate({styles}, [speed], [easing], [callback]):`, explanations: [
                <><strong>styles (Required)</strong>: Specifies one or more CSS properties/values to animate.</>,
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds. <ul>Possible Values: 
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>easing (Optional)</strong>: Specifies the speed of the element in different points of the animation. Default value is "swing"</>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
        }, lists: [
            {
                title: 'The Core Syntax (Basic Animation)', definition: "The most straightforward way to use `animate()`. It takes an object of camelCased CSS properties, an optional duration (in milliseconds or strings like `'slow'`), an optional easing type, and an optional callback function that fires when the animation finishes.", example: {
                    codeExample: {code: `$('#box').animate({\n    width: '300px',\n    opacity: 0.5,\n    marginTop: '50px'\n}, 1000, 'swing', function() {\n    console.log('Animation complete!');\n});`},
                    explanations: [
                        <><strong>Properties Object</strong>: You can animate multiple properties at once. Note that hyphenated properties must be camelCased (e.g., `margin-top` becomes `marginTop`).</>,
                        <><strong>Duration (`1000`)</strong>: The animation will run for exactly 1,000 milliseconds (1 second).</>,
                        <><strong>Easing (`'swing'`)</strong>: jQuery includes `'swing'` (starts slow, speeds up, slows down at the end) and `'linear'` (constant speed).</>,
                        <><strong>Callback Function</strong>: A function that runs *only* after the animation has completely finished. Excellent for chaining non-animated actions.</>,
                    ]
                }
            }, {
                title: 'Relative Values (`+=` and `-=`)', definition: 'Instead of animating to an absolute destination, relative values instruct the element to adjust its *current* CSS value by a specified offset.', example: {
                    codeExample: {code: `$('.next-btn').on('click', function() {\n    $('#slider').animate({\n        left: '-=200px'\n    }, 400);\n});`},
                    explanations: [
                        <><strong>left: '-=200px'</strong>: If the element's current `left` position is `0px`, this moves it to `-200px`. If you click the button again, it moves from `-200px` to `-400px`.</>,
                        "This saves you from having to manually read the current CSS property using `.css('left')`, parse the integer, subtract 200, and re-apply it."
                    ]
                }
            }, {
                title: 'Magic Keywords (`show`, `hide`, `toggle`)', definition: 'jQuery allows you to pass string keywords instead of numeric values for properties that handle visibility (like `width`, `height`, and `opacity`).', example: {
                    codeExample: {code: `$('.accordion-header').on('click', function() {\n    $(this).next('.accordion-content').animate({\n        height: 'toggle',\n        opacity: 'toggle'\n    }, 'fast');\n});`},
                    explanations: [
                        <><strong>height: 'toggle'</strong>: If the element is currently visible, jQuery will animate its height down to `0` and then automatically set `display: none`. If it is hidden, it will animate its height back up to its original, natural dimensions.</>,
                        "Using keywords prevents \"layout snapping\" because jQuery remembers the element's original dimensions behind the scenes."
                    ]
                }
            }, {
                title: 'Animation Chaining (The Queue)', definitions: [
                    'By default, if you call multiple `animate()` methods on the exact same jQuery element sequentially, jQuery doesn\'t run them all at once.',
                    'Instead, it places them into an internal execution queue and runs them one after the other.'
                ], example: {
                    codeExample: {code: `$('#token')\n  .animate({ top: '-=50px' }, 300)\n  .animate({ left: '+=100px' }, 400)\n  .animate({ top: '+=50px' }, 300);`},
                    explanations: [
                        "This reads like a timeline: the token will hop up, *then* slide right, *then* drop back down.",
                        <><strong>Important</strong>: This queuing behavior only applies to jQuery animation methods. If you try to mix in a non-animated method like `.css('background', 'red')` in the middle of this chain, it will execute immediately when the script runs, not when its turn in the queue arrives.</>,
                    ]
                }
            }, {
                title: 'The Advanced Options Object', definitions: [
                    "For heavy-duty control, `animate()` accepts an options object as its second argument instead of separate duration/easing parameters.",
                    "This unlocks deep hooks like `step` and `progress`."
                ], example: {
                    codeExample: {code: `$('#counter').animate(
    { prop: 100 }, // Dummy property to animate
    {
        duration: 2000,
        step: function(now, fx) {
            // Fires on every single frame of the animation
            $(this).text(Math.ceil(now));
        },
        progress: function(animation, progress, remainingMs) {
            // Useful for UI loading bars
            console.log('Percentage done: ' + (progress * 100) + '%');
        }
    }
);`},
                    explanations: [
                        <><strong>prop: 100</strong>: Because jQuery can animate custom, non-CSS properties on a JavaScript object, we use a dummy property to act as a numeric counter from its current value (usually 0) to 100.</>,
                        <><strong>`step` callback</strong>: Fires on every single frame. The `now` parameter contains the current animated value of that frame. We use it here to update the text layout dynamically, creating a smooth visual number-counter effect.</>,
                        <><strong>`progress` callback</strong>: Fires on every frame and gives you a normalized scale from 0.0 to 1.0 representing how close the animation is to finishing.</>,
                    ]
                }
            }
        ]
    }
]

/*
> ### ⚠️ The Ultimate jQuery Animation Gotcha
> 
> 
> Out of the box, core jQuery **cannot** animate colors (like `backgroundColor` or `color`). If you pass a color hex or RGB value to `.animate()`, it will either fail silently or throw an error.
> To animate colors with JavaScript, you must either include the **jQuery UI** library, add a dedicated color plugin, or handle color changes using native CSS transitions and `.addClass()`.

*/