import type { Components } from "../../../../components/Documentation";

export const QueueAndExecution: Components[] = [
    {
        title: 'delay()', definition: 'Inserts a timed pause between queued animations.', example: {
            codeExample: {
                description: 'Fades out, waits 2 seconds, then slides up',
                code: `$("#error").fadeOut().delay(2000).slideUp();`
            }, explanations: [
                'Much cleaner than using JavaScript\'s native setTimeout().',
                'It only pauses animations in the queue, not subsequent lines of regular JavaScript code.'
            ]
        }
    }, {
        title: 'stop()', definition: 'Halts the currently running animation on an element immediately.', example: {
            codeExample: {
                description: 'Stops current animation, clears queue, jumps to end state',
                code: `$("#slider").stop(true, true).slideDown();`
            }, explanations: ['Frequently used to fix "animation buildup" where a user hovers over an element repeatedly, causing it to bounce up and down long after the mouse leaves.',]
        }
    }, {
        title: 'finish()', definition: 'Stops the current animation, clears the queue, and instantly forces the element to the final CSS state of all queued animations.', example: {
            codeExample: {code: `$(".menu-item").finish();`}, 
            explanations: ['Similar to stop(true, true), but finish() instantly applies the final CSS values of all animations that were in the queue, rather than just the one currently running.',]
        }
    }, {
        title: 'queue() and dequeue()', definitions: [
            <><strong>queue()</strong>: Allows you to inspect the array of functions waiting to run on an element, or add your own custom function into the animation timeline.</>,
            <><strong>dequeue()</strong>: Tells the queue to execute the next function in line.</>
        ], 
        example: {
            codeExample: {code: `$("#box").slideDown().queue(function() {\n    $(this).css("background-color", "red");\n    $(this).dequeue();     // Must call dequeue to continue\n}).slideUp();`}, 
            explanations: [
                'CSS changes happen instantly. If you want a CSS change (like a background color swap) to wait until a slideDown is finished, you must insert it into the queue().',
                'When you add a custom function via queue(), the animation timeline pauses.',
                'You must explicitly call dequeue() at the end of your custom function to tell jQuery to resume the remaining animations.'
            ]
        }
    }, {
        title: 'clearQueue()', definition: 'Empties the queue of all animations that have not yet started.', example: {
            codeExample: {code: `$("#target").clearQueue();`}, 
            explanations: ['Unlike stop(), which halts the current animation, clearQueue() lets the current animation finish but cancels everything scheduled to happen after it.',]
        }
    }
]
