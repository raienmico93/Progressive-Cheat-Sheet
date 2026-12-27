import{j as e}from"./index-F4iXtE4Y.js";const a=[{title:"What is @property?",definitions:["Standard CSS custom properties (variables) are incredibly useful, but they have a limitation: the browser treats them strictly as un-typed strings.","This means you cannot animate them or give them default fallback behaviors.",e.jsxs(e.Fragment,{children:["The `@property` rule (part of the CSS Houdini umbrella) solves this by giving your custom properties a ",e.jsx("strong",{children:"birth certificate, a specific data type, and strict boundaries"}),"."]})]},{title:"The Core Anatomy",definition:"A `@property` definition requires three main descriptors (unless `syntax: '*'` is used, which makes `initial-value` optional).",lists:[{title:"syntax",definition:"Specifies the allowed data type for the custom property. It tells the browser how to parse the value.",example:{codeExample:{code:`@property --brand-angle {
    syntax: '<angle>';
    inherits: false;
    initial-value: 0deg;
}`},explanations:["By explicitly defining `<angle>`, the browser knows `--brand-angle` represents a mathematical angle (like `deg`, `rad`, or `turn`).",'Without this, if you tried to animate `--brand-angle` from `0deg` to `360deg`, the browser would fail because it wouldn\'t know how to mathematically interpolate between two "strings."']}},{title:"inherits",definition:"A boolean value (`true` or `false`) that determines whether child elements inherit this property from their parent element.",example:{codeExample:{code:`@property --accent-color {
    syntax: '<color>';
    inherits: false;
    initial-value: #ff0000;
}`},explanations:["If set to `true`, any child element inside the container will look up the tree to find this value.","If set to `false`, the property stays strictly contained to the element you explicitly apply it to, preventing accidental style bleeding down the DOM tree."]}},{title:"initial-value",definition:"The fallback value used if the property is never assigned a value, or if it is assigned a value that violates the defined `syntax`.",example:{codeExample:{code:`@property --card-radius {
    syntax: '<length>';
    inherits: true;
    initial-value: 12px;
}

.card {
    /* This is invalid because 'blue' is not a <length> /
    --card-radius: blue; 
    
    /* The browser safely falls back to 12px /
    border-radius: var(--card-radius); 
}`},explanations:[e.jsxs(e.Fragment,{children:["Crucial Rule: If you define a specific `syntax` (other than `*`), `initial-value` is ",e.jsx("strong",{children:"mandatory"}),"."]}),"If you omit it, the entire `@property` rule is ignored by the browser."]}}]},{title:"Power Use Cases (Why We Need It)",lists:[{title:"Use Case 1: Animating Smooth Gradients",definition:"Historically, CSS cannot animate background gradients directly. With `@property`, you can animate the *individual colors* inside the gradient.",example:{codeExample:{code:`@property --gradient-start {
    syntax: '<color>';
    inherits: false;
    initial-value: #ff7e5f;
}

@property --gradient-end {
    syntax: '<color>';
    inherits: false;
    initial-value: #feb47b;
}

.gradient-box {
    width: 300px;
    height: 200px;
    background: linear-gradient(45deg, var(--gradient-start), var(--gradient-end));
    transition: --gradient-start 0.5s ease, --gradient-end 0.5s ease;
}

/* On hover, the gradient smoothly morphs */
.gradient-box:hover {
    --gradient-start: #6a11cb;
    --gradient-end: #2575fc;
}`},explanations:["Because the browser knows `--gradient-start` and `--gradient-end` are `<color>` types, it can mathematically calculate the intermediate hex codes during a transition."]}},{title:"Use Case 2: Pure CSS Counters / Number Interpolation",definition:"You can smoothly transition raw numbers, which is perfect for UI elements like loading bars or custom counters.",example:{codeExample:{code:`@property --percentage {
    syntax: '<integer>';
    inherits: false;
    initial-value: 0;
}

.progress-bar {
    --percentage: 0;
    transition: --percentage 2s ease-in-out;
}

.progress-bar.loaded {
    --percentage: 100;
}

/* Using the counter to display the raw animated number in a pseudo-element */
.progress-bar::after {
    counter-reset: percent var(--percentage);
    content: counter(percent) "%";
}`},explanations:["The browser smoothly steps the integer from 0 to 100.","By binding that value to a CSS counter, you create a functioning text countdown/count-up with zero JavaScript."]}}]},{title:"Supported Syntax Types Reference Table",definition:e.jsxs(e.Fragment,{children:["You can combine types using multipliers or combinators:",e.jsxs("ul",{children:[e.jsxs("li",{children:["`|` (Pipe) allows multiple types: ",e.jsx("code",{children:'"<color> | <image>"'})]}),e.jsxs("li",{children:["`+` (Plus) accepts a space-separated list: ",e.jsx("code",{children:'"<length>+"'})]}),e.jsxs("li",{children:["`#` (Hash) accepts a comma-separated list: ",e.jsx("code",{children:'"<color>#"'})]})]})]}),table:{th:["Syntax Term","Accepts","Example Valid Value"],equalWidth:!0,td:[['"<color>"',"Any valid CSS color","`#fff`, `rgba(0,0,0,0.5)`, `hsl(200, 50%, 50%)`"],['"<length>"',"Absolute or relative distances","`10px`, `4.5rem`, `100vh`, `0`"],['"<percentage>"',"Percent values","`50%`, `-12%`"],['"<length-percentage>"',"Any combination of length or %","`calc(100% - 20px)`, `15rem`, `10%`"],['"<number>"',"Real numbers","`1`, `3.14`, `-0.5`"],['"<integer>"',"Whole numbers only","`0`, `42`, `-10`"],['"<angle>"',"Rotational values","`45deg`, `1turn`, `0.5rad`"],['"<time>"',"Duration values","`300ms`, `2s`"],['"<image>"',"Images or gradients","`url(pic.png)`, `linear-gradient(...)`"],['"<transform-list>"',"Valid CSS transform functions","`rotate(45deg) scale(1.2)`"],['"*"',"Any valid CSS token (wildcard)","`anything you want` (Disables animation engine)"]]}},{title:"JavaScript Alternative: `CSS.registerProperty`",definition:"If you prefer to define your custom properties dynamically via JavaScript rather than stylesheet files, you can use the Houdini API directly in your script.",example:{description:"Equivalent to the CSS @property block",codeExample:{code:`window.CSS.registerProperty({
    name: '--js-dynamic-glow',
    syntax: '<color>',
    inherits: true,
    initialValue: '#00ffcc' // Note camelCase in JS
});`},explanations:["This achieves the exact same result as the CSS declaration.","It is highly useful if your layout styles depend on a value that is calculated dynamically upon user interaction or application boot up."]}}];export{a as CSSAtProperty};
