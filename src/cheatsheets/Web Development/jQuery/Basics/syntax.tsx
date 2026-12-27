import type { Components } from "../../../../components/Documentation";

export const Syntax: Components[] = [
    {
        title: 'Overview', definition: `jQuery makes traversing HTML documents, handling events, animating, and adding Ajax interaction to your web pages much simpler.`,  
    }, {
        title: 'The Core Formula (Basic Syntax)', definition: 'The jQuery syntax is tailor-made for selecting HTML elements and performing some action on them. The basic formula is always:', example: {
            syntax: {codeSyntax: `$(selector).action()`, explanations: [
                <><strong>$</strong>: The sign defines or accesses jQuery. It is an alias for the `jQuery()` function.</>,
                <><strong>(selector)</strong>: "Finds" or selects HTML elements using CSS-like queries.</>,
                <><strong>.action()</strong>: The jQuery method to be performed on the selected element(s).</>
            ]}, codeExample: {code: `$("p").hide();`, explanations: [
                'In this example, the factory function `$` targets all `<p>` (paragraph) elements on the page using the `"p"` selector. ',
                'It then hooks into jQuery\'s built-in `.hide()` method, which instantly alters the elements\' CSS to `display: none`.'
            ]}
        }
    }, {
        title: 'The Document Ready Event', definitions: [
            `To prevent your jQuery code from running before the page finishes loading, you wrap your code in a document ready event.`,
            `If jQuery tries to manipulate an element that doesn't exist in the browser's memory yet, the code will fail silently.`
        ], example: {
            codeExamples: [
                {code: `$(document).ready(function() {\n    // Your jQuery code goes here\n    console.log("The DOM is fully loaded and ready!");\n});`},
                {description: 'Modern, shorter equivalent', code: `$(function() {\n    // Your jQuery code goes here\n});`}
            ], explanations: [
                '`$(document)` selects the entire web page. `.ready(...)` is an event listener that waits until the browser has fully parsed the HTML document structure.',
                'Once that happens, it fires the anonymous callback function passed inside it, safely executing your scripts.'
            ]
        }
    }, {
        title: 'Core Selectors', definitions: [
            `Selectors allow you to manipulate HTML elements precisely.`,
            `jQuery uses CSS selector syntax to target elements by name, ID, class, attributes, or types.`
        ], example: {
            codeExamples: [
                {description: 'Element Selector', code: `$("h1").css("color", "blue");`, 
                    explanation: <><strong>$("h1")</strong>: {'targets every single `<h1>` tag on the page and applies a blue color to them.'}</>},
                {description: 'ID Selector', code: `$("#submit-btn").disable();`, 
                    explanation: <><strong>$("#submit-btn")</strong>: {'uses the `#` prefix to pinpoint a single unique element with the attribute `id="submit-btn"`.'}</>},
                {description: 'Class Selector', code: `$(".highlight").fadeIn();`, 
                    explanation: <><strong>$(".highlight")</strong>: {'uses the `.` prefix to select all elements containing `class="highlight"`, applying a fade-in visual effect to all of them simultaneously.'}</>},
            ]
        }
    }, {
        title: 'Event Handlers', definitions: ['Events are actions that happen on your web page (like a user clicking a button, moving a mouse, or typing in a form).', 
            'jQuery makes it incredibly easy to attach event listeners to elements.'], example: {
                codeExamples: [
                    {description: 'Shortcut method', code: `$("button").click(function() {\n    alert("Button was clicked!");\n});`, 
                        explanation: '`.click()` tells the browser to watch all `<button>` tags. When a click occurs, the popup alert triggers.'},
                    {description: 'The preferred, robust ".on()" method', code: `$("input").on("focus", function() {\n    $(this).css("background-color", "#f0f0f0");\n});`, 
                        explanations: [
                            'It uses `.on()`, which is highly recommended because it can handle multiple events and works beautifully with dynamically added elements.',
                            'It listens for the `focus` event on text fields, and uses `$(this)` a special jQuery keyword that points exactly to the specific input field currently being interacted with—to change its background color.'
                        ]},
                ]
            }
    }, {
        title: 'DOM Manipulation (Get & Set Content)', definition: 'DOM (Document Object Model) manipulation is how you change the text, HTML structure, or form values inside elements on the fly.', example: {
            codeExamples: [
                {description: 'Getting and Setting Text Content', code: `let currentText = $("#title").text();       // Gets the text\n$("#title").text("Welcome to My Website!"); // Sets new text`, 
                    explanation: '`.text()` extracts or overwrites the raw text within an element, ignoring any HTML markup.'},
                {description: 'Getting and Setting HTML Structure', code: `let cleanHtml = $(".container").html();          // Gets HTML content\n$(".container").html("<strong>New Content Loaded!</strong>"); // Overwrites with new HTML`, 
                    explanation: '`.html()` reads or inserts text *along* with HTML tags (like `<strong>`), actively updating the structural rendering of the page.'},
                {description: 'Getting and Setting Form Values', code: `let userEmail = $("#email-input").val();   // Gets what the user typed\n$("#email-input").val("test@example.com"); // Fills the input field`, 
                    explanation: '`.val()` is purpose-built for form elements (inputs, select dropdowns, textareas) to fetch or inject the value string.'},
            ]
        }
    }, {
        title: 'CSS & Class Modification', definition: 'Instead of raw inline styling, jQuery allows you to easily read, write, or toggle CSS styling directly, as well as manage classes configured in your stylesheet.', example: {
            codeExamples: [
                {description: 'Modifying a single CSS property', code: `$("div").css("background-color", "red");`},
                {description: 'Modifying multiple CSS properties using a JavaScript object', code: `$("div").css({\n    "font-size": "16px",\n    "margin-top": "20px"\n});`},
                {description: 'Class Toggling', code: `$("#menu").toggleClass("active");`},
            ], explanations: [
                'The `.css()` method acts as a direct line to inline styling. ',
                'You can pass a single property and value as arguments, or pass an object `{ key: "value" }` to update dozens of properties at once.',
                'Meanwhile, `.toggleClass("active")` checks the `#menu` element: if it doesn\'t have the "active" class, jQuery adds it; if it already has it, jQuery strips it away.',
                'This is perfect for dropdown menus or mobile navigation toggles.'
            ]
        }
    }, {
        title: 'Visual Effects & Animations', definition: 'jQuery includes a suite of built-in animation methods to transition elements in and out of view smoothly without writing complex CSS transitions.', example: {
            codeExamples: [
                {description: 'Fades an element out over 400 milliseconds, then executes a function', code: `$(".alert-box").fadeOut(400, function() {\n    console.log("Animation complete!");\n});`, 
                    explanation: '`.fadeOut()` progressively lowers the opacity of `.alert-box` down to 0, smoothly dropping its CSS display status once finished. You can pass an optional callback function to trigger *only* after the visual animation resolves.'},
                {description: 'Slides a panel up or down depending on its current state', code: `$("#panel-header").click(function() {\n    $("#panel-body").slideToggle("slow");\n});`, 
                    explanation: '`.slideToggle()` automatically calculates whether an element is hidden or visible. If visible, it slides it upward into hiding; if hidden, it drops it downward into view. You can pass strings like `"slow"` or `"fast"` to control the pace.'},
            ]
        }
    }, {
        title: 'DOM Traversing', definition: 'Traversing refers to moving "through" your HTML structure to find related elements based on their hierarchy (parents, children, siblings, etc.).', example: {
            codeExamples: [
                {description: 'Find the immediate parent of an element', code: `$(".child-link").parent().addClass("highlighted-wrapper");`, 
                    explanation: '`.parent()` steps exactly one level up the HTML structural tree from `.child-link` to manipulate its wrapper container.'},
                {description: 'Find specific elements downstream', code: `$("#main-section").find("p.description").css("color", "gray");`, 
                    explanation: '`.find()` searches deep down through all generations of descendants inside `#main-section` to extract only the paragraph `<p>` elements that happen to carry the class `.description`. This is far faster and safer than running global page searches.'},
            ]
        }
    }
]