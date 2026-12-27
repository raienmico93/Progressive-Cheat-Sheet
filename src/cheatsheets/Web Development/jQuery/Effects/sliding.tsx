import type { Components } from "../../../../components/Documentation";

export const Sliding: Components[] = [
    {
        title: 'slideDown()', definition: 'Unrolls a hidden element downwards by animating its height from 0 to its natural height.', example: {
            syntax: {codeSyntax: `.slideDown([speed], [easing], [callback]):`, explanations: [
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds. <ul>Possible Values: 
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>easing (Optional)</strong>: Specifies the speed of the element in different points of the animation. Default value is "swing"</>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
            codeExamples: [{code: `$(".accordion-content").slideDown("slow");`}], 
            explanation: 'The element must be hidden (display: none) for this to work. It creates a "drop-down" visual effect.'
        }
    }, {
        title: 'slideUp()', definition: 'Hides a visible element by animating its height to 0, pulling it upwards before setting display: none.', example: {
            syntax: {codeSyntax: `.slideUp([speed], [easing], [callback]):`, explanations: [
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds. <ul>Possible Values: 
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>easing (Optional)</strong>: Specifies the speed of the element in different points of the animation. Default value is "swing"</>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
            codeExamples: [{code: `$(".notification-banner").slideUp(300);`}], 
            explanation: 'Commonly used for dismissing alerts or collapsing menus without a jarring visual jump.'
        }
    }, {
        title: 'slideToggle()', definition: 'Toggles between slideUp() and slideDown().', example: {
            syntax: {codeSyntax: `.slideToggle([speed], [easing], [callback]):`, explanations: [
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds. <ul>Possible Values: 
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>easing (Optional)</strong>: Specifies the speed of the element in different points of the animation. Default value is "swing"</>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
            codeExamples: [{code: `$(".dropdown-trigger").click(function(){\n    $(".dropdown-menu").slideToggle();\n});`}], 
            explanation: 'The industry standard method for building collapsible accordion menus and dropdowns.'
        }
    }, 
]
