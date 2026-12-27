import type { Components } from "../../../../components/Documentation";

export const HideShow: Components[] = [
    {
        title: 'hide()', definitions: [
            'Hides the selected element(s) by setting their inline style to display: none.',
            'If a duration is provided, it animates the width, height, and opacity simultaneously to 0 before hiding.'
        ], example: {
            syntax: {codeSyntax: `.hide([speed], [callback])`, explanations: [
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds. </>,
                <>Possible Values: <ul>
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
            codeExamples: [
                {description: 'Instant hide', code: `$(".alert-box").hide();`},
                {description: 'Animated hide over 500 milliseconds', code: `$(".alert-box").hide(500);`}
            ], explanation: 'Once hidden, the element is removed from the normal document flow and no longer takes up space on the page.'
        }
    }, {
        title: 'show()', definitions: [
            'Restores the visibility of hidden elements.',
            'It remembers the element\'s original display value (e.g., block, inline, flex) and restores it.'
        ], example: {
            syntax: {codeSyntax: `.show([speed], [callback]):`, explanations: [
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds.</>,
                <>Possible Values: <ul>
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
            codeExample: {description: '', code: `$("#hidden-menu").show("slow");`}, 
            explanation: 'When passed a speed parameter ("slow", "fast", or milliseconds), it animates width, height, and opacity from 0 back to their natural dimensions.'
        }
    }, {
        title: 'toggle()', definitions: ['Checks the current visibility state of an element and switches it. If hidden, it runs show(); if visible, it runs hide().',], example: {
            syntax: {codeSyntax: `.toggle([speed], [callback]):`, explanations: [
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds.</>,
                <>Possible Values: <ul>
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
            codeExample: {code: `$("#settings-btn").click(function(){\n    $("#settings-panel").toggle("fast");\n});`}, 
            explanation: 'This is the most efficient way to handle UI elements that open and close via a single button click, eliminating the need to write if/else statements checking visibility.'
        }
    }, 
]
