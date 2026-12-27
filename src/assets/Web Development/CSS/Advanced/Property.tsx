import { type Components } from "../../../../components/Documentation"

export const CSSAtProperty: Components[] = [
    {
        title: 'What is @property?', definitions: [
            'Standard CSS custom properties (variables) are incredibly useful, but they have a limitation: the browser treats them strictly as un-typed strings.',
            'This means you cannot animate them or give them default fallback behaviors.',
            <>The `@property` rule (part of the CSS Houdini umbrella) solves this by giving your custom properties a <strong>birth certificate, a specific data type, and strict boundaries</strong>.</>
        ]
    }, {
        title: 'The Core Anatomy', definition: 'A `@property` definition requires three main descriptors (unless `syntax: \'*\'` is used, which makes `initial-value` optional).', 
        lists: [
            {
                title: 'syntax', definition: 'Specifies the allowed data type for the custom property. It tells the browser how to parse the value.', example: {
                    codeExample: {code: `@property --brand-angle {\n    syntax: '<angle>';\n    inherits: false;\n    initial-value: 0deg;\n}`}, 
                    explanations: [
                        'By explicitly defining `<angle>`, the browser knows `--brand-angle` represents a mathematical angle (like `deg`, `rad`, or `turn`).',
                        'Without this, if you tried to animate `--brand-angle` from `0deg` to `360deg`, the browser would fail because it wouldn\'t know how to mathematically interpolate between two "strings."'
                    ]
                }
            }, {
                title: 'inherits', definition: 'A boolean value (`true` or `false`) that determines whether child elements inherit this property from their parent element.', example: {
                    codeExample: {code: `@property --accent-color {\n    syntax: '<color>';\n    inherits: false;\n    initial-value: #ff0000;\n}`}, 
                    explanations: [
                        'If set to `true`, any child element inside the container will look up the tree to find this value.',
                        'If set to `false`, the property stays strictly contained to the element you explicitly apply it to, preventing accidental style bleeding down the DOM tree.'
                    ]
                }
            }, {
                title: 'initial-value', definition: 'The fallback value used if the property is never assigned a value, or if it is assigned a value that violates the defined `syntax`.', example: {
                    codeExample: {
                        code: `@property --card-radius {\n    syntax: '<length>';\n    inherits: true;\n    initial-value: 12px;\n}\n
.card {\n    /* This is invalid because 'blue' is not a <length> /\n    --card-radius: blue; \n    \n    /* The browser safely falls back to 12px /\n    border-radius: var(--card-radius); \n}`
                    }, explanations: [
                        <>Crucial Rule: If you define a specific `syntax` (other than `*`), `initial-value` is <strong>mandatory</strong>.</>,
                        'If you omit it, the entire `@property` rule is ignored by the browser.'
                    ]
                }
            }
        ]
    }, {
        title: 'Power Use Cases (Why We Need It)', lists: [
            {
                title: 'Use Case 1: Animating Smooth Gradients', definition: 'Historically, CSS cannot animate background gradients directly. With `@property`, you can animate the *individual colors* inside the gradient.', example: {
                    codeExample: {
                        code: `@property --gradient-start {\n    syntax: '<color>';\n    inherits: false;\n    initial-value: #ff7e5f;\n}\n
@property --gradient-end {\n    syntax: '<color>';\n    inherits: false;\n    initial-value: #feb47b;\n}\n
.gradient-box {\n    width: 300px;\n    height: 200px;\n    background: linear-gradient(45deg, var(--gradient-start), var(--gradient-end));\n    transition: --gradient-start 0.5s ease, --gradient-end 0.5s ease;\n}\n
/* On hover, the gradient smoothly morphs */\n.gradient-box:hover {\n    --gradient-start: #6a11cb;\n    --gradient-end: #2575fc;\n}`
                    }, 
                    explanations: ['Because the browser knows `--gradient-start` and `--gradient-end` are `<color>` types, it can mathematically calculate the intermediate hex codes during a transition.']
                }
            }, {
                title: 'Use Case 2: Pure CSS Counters / Number Interpolation', definition: 'You can smoothly transition raw numbers, which is perfect for UI elements like loading bars or custom counters.', example: {
                    codeExample: {
                        code: `@property --percentage {\n    syntax: '<integer>';\n    inherits: false;\n    initial-value: 0;\n}\n
.progress-bar {\n    --percentage: 0;\n    transition: --percentage 2s ease-in-out;\n}\n
.progress-bar.loaded {\n    --percentage: 100;\n}\n
/* Using the counter to display the raw animated number in a pseudo-element */\n.progress-bar::after {\n    counter-reset: percent var(--percentage);\n    content: counter(percent) "%";\n}`
                    }, explanations: [
                        'The browser smoothly steps the integer from 0 to 100.',
                        'By binding that value to a CSS counter, you create a functioning text countdown/count-up with zero JavaScript.'
                    ]
                }
            },
        ]
    }, {
        title: 'Supported Syntax Types Reference Table', definition: <>You can combine types using multipliers or combinators:
            <ul>
                <li>`|` (Pipe) allows multiple types: <code>{`"<color> | <image>"`}</code></li>
                <li>`+` (Plus) accepts a space-separated list: <code>{`"<length>+"`}</code></li>
                <li>`#` (Hash) accepts a comma-separated list: <code>{`"<color>#"`}</code></li>
            </ul>
        </>,
        table: {
            th: ['Syntax Term', 'Accepts', 'Example Valid Value'], equalWidth: true, td: [
                ['"<color>"', 'Any valid CSS color', '`#fff`, `rgba(0,0,0,0.5)`, `hsl(200, 50%, 50%)`'],
                ['"<length>"', 'Absolute or relative distances', '`10px`, `4.5rem`, `100vh`, `0`'],
                ['"<percentage>"', 'Percent values', '`50%`, `-12%`'],
                ['"<length-percentage>"', 'Any combination of length or %', '`calc(100% - 20px)`, `15rem`, `10%`'],
                ['"<number>"', 'Real numbers', '`1`, `3.14`, `-0.5`'],
                ['"<integer>"', 'Whole numbers only', '`0`, `42`, `-10`'],
                ['"<angle>"', 'Rotational values', '`45deg`, `1turn`, `0.5rad`'],
                ['"<time>"', 'Duration values', '`300ms`, `2s`'],
                ['"<image>"', 'Images or gradients', '`url(pic.png)`, `linear-gradient(...)`'],
                ['"<transform-list>"', 'Valid CSS transform functions', '`rotate(45deg) scale(1.2)`'],
                ['"*"', 'Any valid CSS token (wildcard)', '`anything you want` (Disables animation engine)']
            ]
        }
    }, {
        title: 'JavaScript Alternative: `CSS.registerProperty`', 
        definition: 'If you prefer to define your custom properties dynamically via JavaScript rather than stylesheet files, you can use the Houdini API directly in your script.', example: {
            description: 'Equivalent to the CSS @property block',
            codeExample: {code: `window.CSS.registerProperty({\n    name: '--js-dynamic-glow',\n    syntax: '<color>',\n    inherits: true,\n    initialValue: '#00ffcc' // Note camelCase in JS\n});`}, 
            explanations: [
                'This achieves the exact same result as the CSS declaration.',
                'It is highly useful if your layout styles depend on a value that is calculated dynamically upon user interaction or application boot up.'
            ]
        }
    }
]
