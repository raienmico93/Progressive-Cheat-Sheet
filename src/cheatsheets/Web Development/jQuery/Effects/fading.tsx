import type { Components } from "../../../../components/Documentation";

export const Fading: Components[] = [
    {
        title: 'fadeIn()', definition: 'Gradually changes the opacity of a hidden element from 0 to 1 (or its natural opacity), making it visible.', 
        example: {
            syntax: {codeSyntax: `.fadeIn([speed], [easing], [callback]):`, explanations: [
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds. <ul>Possible Values: 
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>easing (Optional)</strong>: Specifies the speed of the element in different points of the animation. Default value is "swing"</>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
            codeExamples: [{code: `$("#success-message").fadeIn(1000);`}], 
            explanation: 'Unlike show(), fadeIn() only animates the opacity. The dimensions of the element remain constant as it appears.'
        }
    }, {
        title: 'fadeOut()', definition: 'Gradually changes the opacity of a visible element to 0, then sets display: none.', example: {
            syntax: {codeSyntax: `.fadeOut([speed], [easing], [callback]):`, explanations: [
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds. <ul>Possible Values: 
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>easing (Optional)</strong>: Specifies the speed of the element in different points of the animation. Default value is "swing"</>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
            codeExamples: [{code: `$("#loading-spinner").fadeOut();`}], 
            explanation: 'The element fades into the background. Only after the animation is 100% complete is it removed from the document flow.'
        }
    }, {
        title: 'fadeTo()', definition: 'Animates the opacity of an element to a specific, defined value (between 0 and 1).', example: {
            syntax: {codeSyntax: `.fadeTo(speed, opacity, [easing], [callback]):`, explanations: [
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds. <ul>Possible Values: 
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>opacity (Required)</strong>: Specifies the opacity to fade to. Must be a number between 0.00 and 1.00</>,
                <><strong>easing (Optional)</strong>: Specifies the speed of the element in different points of the animation. Default value is "swing"</>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
            codeExamples: [{description: 'Dims an image to 50% opacity over 400ms', code: `$("img.thumbnail").fadeTo(400, 0.5);`}], 
            explanations: [
                'Unlike other fade methods, fadeTo() requires a duration parameter and a target opacity.',
                'It does not hide the element (display: none) even if you fade it to 0; it just makes it fully transparent.'
            ]
        }
    }, {
        title: 'fadeToggle()', definition: 'Toggles between fadeIn() and fadeOut() based on the element\'s current opacity and display state.', example: {
            syntax: {codeSyntax: `.fadeToggle([speed], [easing], [callback]):`, explanations: [
                <><strong>speed (Optional)</strong>: Specifies the speed of the fading effect. Default value is 400 milliseconds. <ul>Possible Values: 
                    <li>milliseconds</li><li>"slow"</li><li>"fast"</li>
                </ul></>,
                <><strong>easing (Optional)</strong>: Specifies the speed of the element in different points of the animation. Default value is "swing"</>,
                <><strong>callback (Optional)</strong>:  function to be executed after this method is completed</>
            ]},
            codeExamples: [{code: `$(".modal-overlay").fadeToggle();`}], 
            explanation: 'Perfect for creating smooth modal or lightbox popups that fade in and out with a single trigger.'
        }
    }, 
]