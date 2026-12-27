import { type Components } from "../../../../components/Documentation"

export const CSSOpacity: Components[] = [
    // Core Concept 4: Opacity and Transparency
            {
                title: 'Opacity and Transparency',
                definitions: [
                    "Opacity refers to the degree of transparency of an element. CSS provides the 'opacity' property and alpha channels in color functions like rgba() and hsla() to control transparency.",
                    "The 'opacity' property applies to the entire element (including its children) and accepts values from 0 (fully transparent) to 1 (fully opaque). Alpha channels in color values only make the color semi-transparent, without affecting child elements.",
                    "Opacity is like making an entire element see-through, while alpha in colors is like using semi-transparent paint on just that part."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Opacity property',
                                    code: `opacity: <number>;`,
                                    explanations: [
                                        "<number> between 0 and 1, inclusive."
                                    ]
                                },
                                {
                                    description: 'Alpha in rgba',
                                    code: `background-color: rgba(0, 0, 0, 0.5);`,
                                    explanations: [
                                        "Alpha of 0.5 makes the black background 50% transparent."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Using opacity on an element',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="fade">Fading element</div>`,
                                        explanation: 'A div with text.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.fade {
    opacity: 0.5;
    background-color: blue;
    color: white;
    padding: 20px;
}`,
                                        explanation: 'The entire div including text becomes 50% transparent.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="opacity:0.5;background-color:blue;color:white;padding:20px;">Fading element</div>`,
                                    explanations: [
                                        "Both the blue background and white text are semi-transparent; whatever is behind shows through.",
                                        "The text readability decreases because it is also transparent."
                                    ]
                                }
                            },
                            {
                                description: 'Using rgba for semi-transparent background only',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="semi-bg">Text stays opaque</div>`,
                                        explanation: 'A div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.semi-bg {
    background-color: rgba(0, 0, 255, 0.5);
    color: white;
    padding: 20px;
}`,
                                        explanation: 'Only the background is semi-transparent; text remains fully opaque.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="background-color:rgba(0,0,255,0.5);color:white;padding:20px;">Text stays opaque</div>`,
                                    explanations: [
                                        "The background is 50% transparent blue, but the text is fully opaque white, maintaining readability."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating modal overlays with semi-transparent backgrounds.",
                            "Fading out inactive items in a carousel.",
                            "Using rgba for translucent navigation bars."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Trying to make children opaque inside a parent with opacity',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.parent { opacity: 0.5; }
.child { opacity: 1; }`,
                                        explanation: 'Child cannot become fully opaque because parent opacity applies to the whole subtree; effective opacity of child remains 0.5 * 1 = 0.5.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.parent { /* use rgba for background instead */ }
.child { /* no opacity issue */ }`,
                                        explanation: 'Use semi-transparent background on parent with rgba, leaving children fully opaque.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: opacity - https://developer.mozilla.org/en-US/docs/Web/CSS/opacity",
                            "MDN: rgba() - https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/rgba",
                            "W3C CSS Color Module: Transparency - https://www.w3.org/TR/css-color-4/#transparency"
                        ]
                    }
                ]
            },
]