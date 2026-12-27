import { type Components } from "../../../../components/Documentation"
/*import styled from "styled-components";

const htmlTextInput: React.ReactElement = <p>My first paragraph that adds border color, background color, and text color</p>;

const color2: string = `p { 
    border-width: 5px;

    border-color: #ff0000; 
    background-color: #0f0;
    color: #0000ff88; /* Shorthand #00f8 /
}`;
const C2 = styled.div`${color2}`;

const color3: string = `p { 
    border-width: 5px;

    border-color: rgb(255, 0, 0); 
    color: rgba(0, 0, 255, 0.5); /* Shorthand #00f8 /
}`;
const C3 = styled.div`${color3}`;

const color4: string = `p { 
    border-width: 5px;

    border-color: hsl(0, 100%, 50%); 
    background-color: hsl(120, 50%, 50%);
    color: hsla(240, 100%, 50%, 50%)
}`;
const C4 = styled.div`${color4}`;

let colors: string[] = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'black', 'white']*/

export const CSSColor: Components[] = [
    {
        title: "CSS Colors",
        definitions: [
            "CSS Colors are used to specify the color of text, backgrounds, borders, and other visual elements on a web page.",
            "In CSS, colors are represented as values assigned to properties like 'color', 'background-color', 'border-color', etc. They can be expressed through various notations: keywords (red, blue), hexadecimal (#ff0000), RGB/RGBA (rgb(255,0,0)), HSL/HSLA (hsl(0,100%,50%)), and modern functions like HWB, Lab, LCH, and color().",
            "Colors in CSS are the paints you use to style your webpage. You can choose from named colors, mix red-green-blue values, or use more advanced methods like hue-saturation-lightness."
        ],
        lists: [
            // Core Concept 1: Color Value Formats
            {
                title: 'Color Value Formats',
                definitions: [
                    "CSS colors can be specified using multiple syntaxes: named colors, hexadecimal, RGB/RGBA, HSL/HSLA, and modern color functions.",
                    "Each format represents a color in a specific color space. Hex and RGB use the sRGB color space; HSL is a cylindrical representation of sRGB; modern functions like Lab, LCH, and color() allow specifying colors in different color spaces, including wide-gamut ones.",
                    "Think of color formats as different languages to describe the same color. Some are more intuitive (like 'red'), others give more control (like hsl()). You can pick whichever is easiest for you."
                ],
                sublists: [
                    {
                        header: 'Syntax', syntax: {
                            description: 'General syntax examples', codeExamples: [
                                {description: 'Named color', code: `color: red;`, explanation: 'Named colors are predefined.'},
                                {description: 'Hex', code: `color: #ff0000;\ncolor: #f00; /* shorthand */`, explanation: 'Hex uses RRGGBB in hexadecimal.'},
                                {description: 'RGB / RGBA', code: `color: rgb(255, 0, 0);\ncolor: rgba(255, 0, 0, 0.5);`, explanation: 'RGB/RGBA specify red, green, blue channels.'},
                                {description: 'HSL / HSLA', code: `color: hsl(0, 100%, 50%);\ncolor: hsla(0, 100%, 50%, 0.5);`, explanation: 'HSL/HSLA specify hue, saturation, lightness.'},
                                {description: 'Modern: HWB', code: `color: hwb(0 0% 0%);`, explanation: 'HWB specifies hue, whiteness, blackness.'},
                                {description: 'Modern: LAB and LCH', code: `color: lab(50% 40 30);\ncolor: lch(50% 40 30);`, explanation: 'Lab and LCH use perceptual color spaces.'},
                                {description: 'Modern: Color Function', code: `color: color(display-p3 1 0 0);`, explanation: 'color() allows specifying a color space.'},
                                {description: 'Keywords', code: `color: transparent;\ncolor: currentColor;`, explanation: 'transparent makes fully transparent; currentColor inherits text color.'},
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Using different color formats to set text color',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<p class="hex">Hex Color</p>\n<p class="rgb">RGB Color</p>\n<p class="hsl">HSL Color</p>\n<p class="named">Named Color</p>`,
                                        explanation: 'Paragraphs with different classes.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.hex { color: #3498db; }\n.rgb { color: rgb(52, 152, 219); }\n.hsl { color: hsl(204, 70%, 53%); }\n.named { color: steelblue; }`,
                                        explanation: 'Each paragraph has the same color but expressed differently (approximately).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <><p style={{color:"#3498db;"}}>Hex Color</p><p style={{color:"rgb(52,152,219);"}}>RGB Color</p><p style={{color:"hsl(204,70%,53%);"}}>HSL Color</p><p style={{color:"steelblue"}}>Named Color</p></>,
                                    explanations: [
                                        "All four paragraphs appear with the same blue color, demonstrating that different formats can represent the same color.",
                                        "The values are equivalent representations of #3498db."
                                    ]
                                }
                            },
                            {
                                description: 'Using alpha transparency',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box semi-transparent">Semi-transparent</div>`,
                                        explanation: 'A div with background color using alpha.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {\n    width: 200px;\n    padding: 20px;\n    background-color: rgba(255, 0, 0, 0.3);\n    color: #333;\n}`,
                                        explanation: 'Background is red with 30% opacity, so it appears light pink over white.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:'200px',padding:'20px',backgroundColor:'rgba(255,0,0,0.3)',color:'#333'}}>Semi-transparent</div>,
                                    explanations: [
                                        "The background is semi-transparent red, allowing whatever is behind to show through partially.",
                                        "Alpha of 0.3 means 30% opaque."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Using hex for consistent brand colors.",
                            "Using rgba for overlay effects and shadows.",
                            "Using hsl for creating color palettes by adjusting hue.",
                            "Using modern color functions for wide-gamut displays."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Forgetting the # in hex',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.error { color: ff0000; }`,
                                        explanation: 'Missing #; the value is invalid and will be ignored, falling back to inherited or initial color.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.error { color: #ff0000; }`,
                                        explanation: 'Include # before the hex digits.'
                                    }
                                ]
                            },
                            {
                                description: 'Using commas in modern space-separated functions',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.box { background-color: rgb(255 0 0 / 50%); } /* space syntax is valid in modern but not old */`,
                                        explanation: 'Actually this syntax is valid in modern browsers for rgb/hsl, but may not work in old ones. However, hwb/lab/lch use spaces, not commas. Using commas in hwb is incorrect.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.box { background-color: rgb(255, 0, 0, 0.5); } /* comma syntax universally supported */`,
                                        explanation: 'For maximum compatibility, use comma syntax for rgb/hsl; for modern functions, use space syntax.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: color - https://developer.mozilla.org/en-US/docs/Web/CSS/color_value",
                            "W3C CSS Color Module Level 4 - https://www.w3.org/TR/css-color-4/",
                            "CSS-Tricks: Color Values - https://css-tricks.com/almanac/properties/c/color/"
                        ]
                    }
                ]
            },
            // Core Concept 1: Named Colors
            {
                title: 'Named Colors',
                definitions: [
                    "Named colors are predefined color keywords in CSS that map to specific RGB values (e.g., 'red', 'blue', 'lightseagreen').",
                    "CSS defines a list of 148 color keywords (including 7 deprecated) based on the X11 color set. Each keyword is case-insensitive and represents a specific sRGB color value. Example: 'red' equals rgb(255, 0, 0).",
                    "Named colors are like using color names from a crayon box. You can just say 'color: tomato;' and the browser knows exactly which shade to use."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Using named colors',
                                    code: `color: red;
background-color: lightblue;
border: 2px solid darkseagreen;`,
                                    explanations: [
                                        "The property color sets text color to red.",
                                        "background-color sets background to lightblue.",
                                        "border shorthand includes a color value darkseagreen."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',examples: [
                            {
                                description: 'Applying basic named colors',codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<p class="red-text">This text is red.</p>\n<p class="blue-bg">This paragraph has a lightblue background.</p>`,
                                        explanation: 'Two paragraphs with classes.'
                                    }, {
                                        description: 'CSS',
                                        code: `.red-text {\n    color: red;\n}\n\n.blue-bg {\n    background-color: lightblue;\n    padding: 10px;\n}`,
                                        explanation: 'First paragraph text is red; second has lightblue background and padding.'
                                    }
                                ],outputExample: {
                                    outputHTML: <><p style={{color:"red"}}>This text is red.</p><p style={{backgroundColor:'lightblue',padding:'10px'}}>This paragraph has a lightblue background.</p></>,
                                    explanations: ["The first paragraph's text appears red.", "The second paragraph's background is light blue, with padding around the text."]
                                }
                            }, {
                                description: 'Using less common named colors',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">RebeccaPurple Box</div>\n<div class="box2">PapayaWhip Box</div>`,
                                        explanation: 'Two divs with different colors.'
                                    }, {
                                        description: 'CSS',
                                        code: `.box {\n    background-color: rebeccapurple;\n    color: white;\n    padding: 20px;\n}\n\n.box2 {\n    background-color: papayawhip;\n    color: #333;\n    padding: 20px;\n}`,
                                        explanation: 'Uses rebeccapurple (a famous CSS color) and papayawhip.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <><div style={{backgroundColor:'rebeccapurple',color:'white',padding:'20px'}}>RebeccaPurple Box</div><div style={{backgroundColor:'papayawhip',color:'#333',padding:'20px'}}>PapayaWhip Box</div></>,
                                    explanations: ["First div has a purple background with white text.", "Second div has a pale orange background with dark gray text."]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',definitions: [
                            "Quick prototyping where specific color exactness is not critical.",
                            "Using 'white', 'black', 'red' for simple demonstrations or teaching.",
                            "Applying 'transparent' (which is actually a keyword but separate) and 'currentColor' in complex components.",
                            "Using named colors for accessibility when they meet contrast requirements (e.g., 'darkblue' on white)."
                        ]
                    },
                    {
                        header: 'Common Errors',examples: [
                            {
                                description: 'Misspelling a color name',
                                codeExamples: [
                                    {description: 'Incorrect',code: `color: liteblue; /* misspelled */`,explanation: 'Invalid name; the declaration is ignored, and the color remains inherited or default.'},
                                    {description: 'Correct',code: `color: lightblue;`,explanation: 'Correct spelling.'}
                                ]
                            },{
                                description: 'Using a named color with alpha (not possible)',
                                codeExamples: [
                                    {description: 'Incorrect',code: `color: red 0.5; /* invalid */`,explanation: 'Named colors do not support alpha; this syntax is invalid.'},
                                    {description: 'Correct',code: `color: rgba(255, 0, 0, 0.5);`,explanation: 'Use RGBA or HSLA for transparency.'}
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: <named-color> - https://developer.mozilla.org/en-US/docs/Web/CSS/named-color",
                            "W3C CSS Color Module Level 4: Named Colors - https://www.w3.org/TR/css-color-4/#named-colors",
                            "CSS Color Module Level 3: Color keywords - https://www.w3.org/TR/css-color-3/#colorunits"
                        ]
                    }
                ]
            },

            // Core Concept 2: Hexadecimal Colors
            {
                title: 'Hexadecimal Colors',
                definitions: [
                    "Hexadecimal colors are color values represented in base-16 notation, commonly prefixed with '#', using digits 0-9 and letters A-F (case-insensitive).",
                    "Hex colors are a compact representation of RGB values: #RRGGBB where RR, GG, BB are two-digit hex numbers for red, green, blue (00 to FF). Short form #RGB is equivalent to #RRGGBB by duplicating each digit. Alpha can be added as #RRGGBBAA or #RGBA.",
                    "Hex colors are like a shorthand code for RGB. Instead of writing rgb(255, 0, 0), you write #ff0000. Each pair of characters represents the intensity of red, green, and blue."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Hex color syntax forms',
                                    code: `#ff0000    /* red, 6-digit */
#f00       /* red, 3-digit shorthand */
#ff000080  /* red with 50% alpha, 8-digit */
#f008      /* red with 50% alpha, 4-digit shorthand */
#abc       /* expands to #aabbcc */
#abcd      /* expands to #aabbccdd */`,
                                    explanations: [
                                        "6-digit: full red, green, blue.",
                                        "3-digit: each digit duplicated.",
                                        "8-digit: includes alpha as last two digits.",
                                        "4-digit: shorthand with alpha."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Using hex colors for text and background',
                                codeExamples: [
                                    {
                                        description: 'HTML',code: `<p class="text">Hex colored text</p>\n<div class="bg">Hex background</div>`,
                                        explanation: 'A paragraph and div.'
                                    },
                                    {
                                        description: 'CSS',code: `.text {\n    color: #1a2b3c; /* dark blue-gray */\n}\n\n.bg {\n    background-color: #f0e68c; /* khaki */\n    padding: 10px;\n}`,
                                        explanation: 'Text uses a 6-digit hex; background uses khaki.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <><p style={{color:"#1a2b3c"}}>Hex colored text</p><div style={{backgroundColor:"#f0e68c",padding:"10px"}}>Hex background</div></>,
                                    explanations: ["The paragraph text is a dark blue-gray.","The div background is a khaki color with padding."]
                                }
                            },
                            {
                                description: 'Using shorthand and alpha hex',
                                codeExamples: [
                                    {
                                        description: 'HTML',code: `<div class="box">Semi-transparent red box</div>`,
                                    },
                                    {
                                        description: 'CSS',code: `.box {\n    background-color: #f005; /* red with alpha ~33% (0x55) -> #ff000055 */\n    width: 200px;\n    height: 100px;\n    border: 1px solid #000;\n}`,
                                        explanation: 'Uses 4-digit hex with alpha. #f005 expands to #ff000055 (red with 55/255 ≈ 21.6% alpha). Note: #f005 is red 0xff, green 0x00, blue 0x00, alpha 0x55. In some browsers, #RGBA is #RRGGBBAA, so #f005 -> #ff000055.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{backgroundColor:'#f005',width:'200px',height:'100px',border:"1px solid #000"}}>Semi-transparent red box</div>,
                                    explanations: ["The box background is a semi-transparent red (alpha about 33%), allowing the background behind it to show through.","The border is black, making the box's edges visible."]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Using hex codes from design tools for exact brand colors.",
                            "Specifying opacity via 8-digit hex for overlays.",
                            "Using 3-digit shorthand for common colors like #000 or #fff.",
                            "Storing hex values in CSS custom properties for a design system."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Missing # prefix',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `color: ff0000; /* invalid */`,
                                        explanation: 'Without #, the value is not recognized as a color and is ignored.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `color: #ff0000;`,
                                        explanation: 'Include #.'
                                    }
                                ]
                            },
                            {
                                description: 'Incorrect length (e.g., 5 digits)',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `color: #ff000; /* invalid length */`,
                                        explanation: 'Hex colors must be 3, 4, 6, or 8 digits. 5 is invalid.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `color: #f00; /* shorthand */`,
                                        explanation: 'Use 3-digit or 6-digit.'
                                    }
                                ]
                            },
                            {
                                description: 'Using 8-digit hex in older browsers',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `color: #ff000080; /* alpha may not work in IE11 */`,
                                        explanation: 'Older browsers may not support 8-digit hex; they may ignore the whole value or treat it as invalid.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `color: #ff0000; /* opaque */`,
                                        explanation: 'Use 6-digit hex for broad compatibility, or provide fallback.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: <hex-color> - https://developer.mozilla.org/en-US/docs/Web/CSS/hex-color",
                            "W3C CSS Color Module Level 4: Hex colors - https://www.w3.org/TR/css-color-4/#hex-notation",
                            "CSS Color Module Level 3: RGB color model - https://www.w3.org/TR/css-color-3/#rgb-color"
                        ]
                    }
                ]
            },

            // Core Concept 3: RGB and RGBA
            {
                title: 'RGB and RGBA',
                definitions: [
                    "RGB and RGBA are color values specified using functional notation: rgb(red, green, blue) and rgba(red, green, blue, alpha). Red, green, and blue are integers 0-255 or percentages; alpha is a number 0-1.",
                    "RGB stands for Red, Green, Blue additive color model. In CSS, the rgb() function defines an opaque color, while rgba() adds an alpha channel for transparency. Modern syntax also allows rgb() with alpha separated by slash.",
                    "RGB is like mixing colored lights: red, green, and blue. Each value goes from 0 (off) to 255 (full). Alpha is the opacity: 0 is invisible, 1 is fully opaque."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'RGB/RGBA syntax forms',
                                    code: `/* Legacy comma-separated */
rgb(255, 0, 0)           /* red */
rgba(255, 0, 0, 0.5)     /* red with 50% alpha */
rgb(100%, 0%, 0%)        /* red using percentages */
rgba(100%, 0%, 0%, 0.5)  /* red with alpha */

/* Modern space-separated (CSS Color 4) */
rgb(255 0 0)             /* red */
rgb(255 0 0 / 0.5)       /* red with alpha */
rgb(100% 0% 0% / 50%)    /* percentages and alpha percentage */
rgb(255 0 0 / 50%)       /* mixed number and percentage? Actually allowed? The spec says number and percentage can be mixed in space-separated syntax, but commas cannot. We'll state it's possible but check compatibility. */`,
                                    explanations: [
                                        "Legacy syntax uses commas and is widely supported.",
                                        "Modern syntax uses spaces and slash for alpha.",
                                        "Percentages map 0% = 0, 100% = 255."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Basic RGB colors',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<p class="red">Red text</p>\n<p class="mixed">Custom color</p>`,
                                        explanation: 'Two paragraphs.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.red {\n    color: rgb(255, 0, 0);\n}\n\n.mixed {\n    color: rgb(128, 64, 200);\n}`,
                                        explanation: 'Red uses full red, no green/blue. Mixed uses 128 red, 64 green, 200 blue (purple-ish).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <><p style={{color:"rgb(255, 0, 0);"}}>Red text</p><p style={{color:"rgb(128, 64, 200);"}}>Custom color</p></>,
                                    explanations: ["First text is pure red.","Second text is a purple/violet color."]
                                }
                            },
                            {
                                description: 'Using RGBA for transparency',
                                codeExamples: [
                                    {
                                        description: 'HTML',code: `<div class="overlay">Semi-transparent overlay</div>`,explanation: 'A div that will be semi-transparent.'
                                    },
                                    {
                                        description: 'CSS',code: `.overlay {\n    background-color: rgba(0, 0, 0, 0.5); /* 50% black */\n    color: white;\n    padding: 20px;\n}`,
                                        explanation: 'Background is black with 0.5 alpha, so content behind shows through partially.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{backgroundColor:"rgba(0, 0, 0, 0.5)", color:'white', padding:'20px'}}>Semi-transparent overlay</div>,
                                    explanations: [
                                        "The background is a semi-transparent black; if placed over an image, the image would be partially visible.",
                                        "Text remains opaque white because alpha only affects the background."
                                    ]
                                }
                            },
                            {
                                description: 'Modern space-separated syntax',
                                codeExamples: [
                                    {
                                        description: 'HTML',code: `<p class="modern">Modern syntax</p>`,
                                    },
                                    {
                                        description: 'CSS',code: `.modern {\n    color: rgb(0 128 0 / 50%);\n}`,explanation: 'Green with 50% alpha using modern syntax. Note: percentage for alpha may not be supported everywhere; number is safer.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <p style={{color:"rgb(0 128 0 / 50%)"}}>Modern syntax</p>,
                                    explanations: ["Text appears as semi-transparent green; the exact rendering depends on browser support for the modern syntax."]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating color overlays on images using rgba background.",
                            "Defining brand colors in RGB for use with JavaScript color manipulation.",
                            "Using percentages for easier mental mapping (e.g., rgb(0%, 0%, 100%) = blue).",
                            "Implementing dynamic theming by changing RGB components via CSS variables."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Values out of range',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `color: rgb(300, 0, 0); /* 300 is out of range */`,
                                        explanation: 'Values >255 are clamped to 255, but some browsers may ignore the declaration. Better to use valid range.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `color: rgb(255, 0, 0);`,
                                        explanation: 'Use values between 0 and 255.'
                                    }
                                ]
                            },
                            {
                                description: 'Mixing number and percentage in comma syntax',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `color: rgb(255, 0%, 0%); /* invalid in comma syntax */`,
                                        explanation: 'Comma syntax requires all values to be either numbers or percentages, not mixed.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `color: rgb(255, 0, 0); /* all numbers */`,
                                        explanation: 'Use consistent types.'
                                    }
                                ]
                            },
                            {
                                description: 'Alpha > 1',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `color: rgba(0, 0, 0, 1.5); /* invalid */`,
                                        explanation: 'Alpha must be between 0 and 1; 1.5 is invalid and may cause the color to be ignored.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `color: rgba(0, 0, 0, 0.5);`,
                                        explanation: 'Use alpha between 0 and 1.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: rgb() - https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/rgb()",
                            "W3C CSS Color Module Level 4: RGB functions - https://www.w3.org/TR/css-color-4/#rgb-functions",
                            "CSS Color Module Level 3: RGB color values - https://www.w3.org/TR/css-color-3/#rgb-color"
                        ]
                    }
                ]
            },

            // Core Concept 4: HSL and HSLA
            {
                title: 'HSL and HSLA',
                definitions: [
                    "HSL stands for Hue, Saturation, Lightness, a cylindrical-coordinate representation of colors. In CSS, hsl() and hsla() functions allow specifying colors by these three components plus optional alpha.",
                    "HSL: hue is an angle on the color wheel (0-360 degrees), saturation is a percentage (0% = grayscale, 100% = full color), lightness is a percentage (0% = black, 50% = normal, 100% = white). HSLA adds alpha channel (0-1 or percentage).",
                    "HSL is like choosing a color from an artist's palette: first pick the base color (hue), then adjust how vibrant it is (saturation), and finally how light or dark it is (lightness). It's often easier for humans to adjust than RGB."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'HSL/HSLA syntax forms',
                                    code: `/* Legacy comma-separated */
hsl(0, 100%, 50%)           /* red */
hsla(0, 100%, 50%, 0.5)     /* red with 50% alpha */
hsl(120, 100%, 25%)         /* dark green */

/* Modern space-separated */
hsl(0 100% 50%)             /* red */
hsl(0 100% 50% / 0.5)         /* red with alpha */
hsl(120deg 100% 50%)          /* with deg unit for hue */
hsl(120 100% 50% / 50%)       /* alpha as percentage */`,
                                    explanations: [
                                        "Hue can be a number (interpreted as degrees) or with deg unit.",
                                        "Saturation and lightness are percentages.",
                                        "Alpha as number or percentage."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Basic HSL colors',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="red">Red (hue 0)</div>\n<div class="green">Green (hue 120)</div>\n<div class="blue">Blue (hue 240)</div>`,
                                        explanation: 'Three divs with different hues.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.red {\n    background-color: hsl(0, 100%, 50%);\n    padding: 10px;\n}\n\n.green {\n    background-color: hsl(120, 100%, 50%);\n    padding: 10px;\n}\n\n.blue {\n    background-color: hsl(240, 100%, 50%);\n    padding: 10px;\n}`,
                                        explanation: 'Each div uses HSL with full saturation and 50% lightness, but different hues.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <><div style={{backgroundColor:"hsl(0,100%,50%)", padding:"10px"}}>Red (hue 0)</div>
                                    <div style={{backgroundColor:"hsl(120,100%,50%)", padding:"10px"}}>Green (hue 120)</div>
                                    <div style={{backgroundColor:"hsl(240,100%,50%)", padding:"10px"}}>Blue (hue 240)</div></>,
                                    explanations: [
                                        "Three colored boxes: red, green, blue corresponding to hue angles 0, 120, 240.",
                                        "All have full saturation and medium lightness, so they are vivid and not too dark or light."
                                    ]
                                }
                            },
                            {
                                description: 'Adjusting lightness for shades and tints',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="dark">Dark blue</div>\n<div class="normal">Normal blue</div>\n<div class="light">Light blue</div>`,
                                        explanation: 'Three divs with same hue and saturation but different lightness.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `div {\n    padding: 10px;\n}\n                              
.dark {\n    background-color: hsl(240, 100%, 20%);\n}\n
.normal {\n    background-color: hsl(240, 100%, 50%);\n}\n
.light {\n    background-color: hsl(240, 100%, 80%);\n}`,
                                        explanation: 'Hue 240 (blue), 100% saturation, but lightness 20%, 50%, 80%.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <>
                                    <div style={{backgroundColor:"hsl(240,100%,20%)", padding:"10px"}}>Dark blue</div>
                                    <div style={{backgroundColor:"hsl(240,100%,50%)", padding:"10px"}}>Normal blue</div>
                                    <div style={{backgroundColor:"hsl(240,100%,80%)", padding:"10px"}}>Light blue</div></>,
                                    explanations: ["The three boxes show dark blue, pure blue, and light blue.","Changing lightness from 50% to 20% makes it darker; to 80% makes it lighter."]
                                }
                            },
                            {
                                description: 'Using HSLA for transparency',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="overlay">Semi-transparent overlay</div>`,
                                        explanation: 'A div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.overlay {\n    background-color: hsla(120, 100%, 25%, 0.7); /* semi-transparent dark green */\n    color: white;\n    padding: 20px;\n}`,
                                        explanation: 'Dark green with 70% opacity.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{backgroundColor:"hsla(120,100%,25%,0.7)", color:"white", padding:"20px"}}>Semi-transparent overlay</div>,
                                    explanations: [
                                        "The background is a semi-transparent dark green; the text remains white and opaque.",
                                        "Alpha 0.7 means 70% opaque."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating a color scheme by rotating hue and keeping saturation/lightness constant.",
                            "Generating hover states by adjusting lightness (e.g., darken on hover).",
                            "Using HSL in design systems because it aligns with how designers think.",
                            "Building accessible color palettes by ensuring sufficient lightness contrast."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Missing % on saturation/lightness',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `color: hsl(120, 100, 50); /* invalid in strict mode */`,
                                        explanation: 'Saturation and lightness require % sign; without it, the value may be ignored.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `color: hsl(120, 100%, 50%);`,
                                        explanation: 'Include % for saturation and lightness.'
                                    }
                                ]
                            },
                            {
                                description: 'Hue out of range? Actually any number works, but typical is 0-360',
                                codeExamples: [
                                    {
                                        description: 'Incorrect (misconception)',
                                        code: `color: hsl(400, 100%, 50%); /* 400 is outside 0-360, but valid (normalized to 40) */`,
                                        explanation: 'Hue values are normalized, so 400 is equivalent to 40. Not an error, but might be unexpected.'
                                    },
                                    {
                                        description: 'Correct (if intentional)',
                                        code: `color: hsl(40, 100%, 50%);`,
                                        explanation: 'Use values within 0-360 for clarity.'
                                    }
                                ]
                            },
                            {
                                description: 'Using commas in modern syntax with slash',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `color: hsl(120, 100%, 50%, 0.5); /* invalid mix */`,
                                        explanation: 'This mixes comma and slash syntax; either use commas with hsla() or space-separated with slash.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `color: hsla(120, 100%, 50%, 0.5); /* legacy */`,
                                        explanation: 'Use hsla with commas, or modern hsl(120 100% 50% / 0.5).'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: hsl() - https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/hsl()",
                            "W3C CSS Color Module Level 4: HSL functions - https://www.w3.org/TR/css-color-4/#the-hsl-notation",
                            "CSS Color Module Level 3: HSL color values - https://www.w3.org/TR/css-color-3/#hsl-color"
                        ]
                    }
                ]
            },

            // Core Concept 5: Useful Color Keywords
            {
                title: 'Useful Color Keywords',
                definitions: [
                    "In addition to named colors, CSS provides several special color keywords that have dynamic or contextual meaning: currentColor, transparent, inherit, initial, unset, revert, revert-layer.",
                    "These keywords do not resolve to a static RGB value; instead, they represent computed values from other sources or control inheritance and resetting. For example, currentColor uses the computed value of the 'color' property; transparent is rgba(0,0,0,0); inherit takes the parent's computed value.",
                    "These are special commands rather than specific colors. They let you reference the current text color, make something invisible, or control how colors are inherited and reset."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Using special color keywords',
                                    code: `color: currentColor; /* self-referencing but usually used elsewhere */
border: 2px solid currentColor; /* border uses text color */
background-color: transparent;
color: inherit;
color: initial;
color: unset;
color: revert;
color: revert-layer;`,
                                    explanations: [
                                        "currentColor is typically used in properties other than color (since color: currentColor is self).",
                                        "transparent makes background invisible.",
                                        "inherit forces parent's color.",
                                        "initial resets to UA default.",
                                        "unset inherits if inherited property, else initial.",
                                        "revert restores user-agent style.",
                                        "revert-layer rolls back to previous cascade layer."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Using currentColor for consistent borders',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<button class="btn">Click me</button>`,
                                        explanation: 'A button.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.btn {
    color: blue;
    border: 2px solid currentColor; /* border will be blue */
    background-color: white;
    padding: 10px 20px;
    font-size: 16px;
}`,
                                        explanation: 'The border color automatically matches the text color (blue).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<button style="color:blue;border:2px solid currentColor;background-color:white;padding:10px 20px;font-size:16px;">Click me</button>`,
                                    explanations: [
                                        "The button text is blue, and the border is also blue because currentColor resolves to the text color.",
                                        "If you later change the color, the border will update automatically."
                                    ]
                                }
                            },
                            {
                                description: 'Using transparent for overlays',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="transparent-bg">This div has a transparent background.</div>
</div>`,
                                        explanation: 'A container with a child div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    background-image: linear-gradient(45deg, #ccc, #999);
    padding: 20px;
}
.transparent-bg {
    background-color: transparent;
    border: 1px solid #000;
    padding: 10px;
}`,
                                        explanation: 'The child has a transparent background, so the parent\'s gradient shows through.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="background-image:linear-gradient(45deg,#ccc,#999);padding:20px;"><div style="background-color:transparent;border:1px solid #000;padding:10px;">This div has a transparent background.</div></div>`,
                                    explanations: [
                                        "The outer div has a gradient background.",
                                        "The inner div's background is transparent, allowing the gradient to be visible behind it.",
                                        "The border is black, outlining the transparent area."
                                    ]
                                }
                            },
                            {
                                description: 'Using inherit to force parent color',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div style="color: red;">
    <p class="inherit-color">This text inherits red.</p>
    <p class="override">This text has its own color.</p>
</div>`,
                                        explanation: 'Parent div with red color.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.inherit-color {
    color: inherit; /* takes red from parent */
}
.override {
    color: blue;
}`,
                                        explanation: 'First paragraph inherits red, second overrides to blue.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="color:red;"><p class="inherit-color" style="color:inherit;">This text inherits red.</p><p class="override" style="color:blue;">This text has its own color.</p></div>`,
                                    explanations: [
                                        "The first paragraph uses inherit, so its color is the same as parent (red).",
                                        "The second paragraph has color: blue, overriding inheritance."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Using currentColor to keep icon colors in sync with text.",
                            "Setting background-color: transparent to create see-through elements.",
                            "Using inherit to ensure child elements match parent theme colors.",
                            "Using revert or revert-layer in component libraries to allow overrides."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using currentColor without setting color',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    border-color: currentColor; /* if color not set, defaults to black */
}`,
                                        explanation: 'If the color property is not explicitly set, currentColor uses the default text color (usually black), which may not be intended.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    color: blue;
    border-color: currentColor;
}`,
                                        explanation: 'Set the color first so currentColor picks it up.'
                                    }
                                ]
                            },
                            {
                                description: 'Using transparent expecting it to be a named color with alpha',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    background-color: transparent 0.5; /* invalid */
}`,
                                        explanation: 'transparent is a keyword, not a function; it cannot take an alpha parameter.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    background-color: rgba(0,0,0,0.5); /* if semi-transparent needed */
}`,
                                        explanation: 'Use rgba/hsla for alpha transparency.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: color value keywords - https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#keywords",
                            "W3C CSS Color Module Level 4: System Colors and keywords - https://www.w3.org/TR/css-color-4/#color-keywords",
                            "MDN: currentColor - https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#currentcolor_keyword",
                            "MDN: inherit - https://developer.mozilla.org/en-US/docs/Web/CSS/inherit"
                        ]
                    }
                ]
            }, 

            // Core Concept 5: Modern Color Functions (HWB, Lab, LCH, color())
            {
                title: 'Modern Color Functions (HWB, Lab, LCH, color())',
                definitions: [
                    "Modern CSS color functions provide more intuitive and powerful ways to define colors, including perceptual color spaces and wide-gamut support.",
                    "HWB (Hue, Whiteness, Blackness) is a cylindrical color model similar to HSL but easier to work with. Lab and LCH are perceptually uniform color spaces. color() allows specifying colors in any predefined color space, like display-p3.",
                    "These are advanced color tools that give you finer control over how colors appear, especially for accessibility and wide-gamut screens."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Modern color functions syntax',
                                    code: `/* HWB */
color: hwb(0 0% 0%); /* red */
color: hwb(120 20% 30%);

/* Lab */
color: lab(50% 40 30);

/* LCH */
color: lch(50% 40 30);

/* color() */
color: color(display-p3 1 0 0);
color: color(rec2020 0.5 0.2 0.1);`,
                                    explanations: [
                                        "HWB uses space-separated values: hue, whiteness, blackness.",
                                        "Lab: lightness, a, b.",
                                        "LCH: lightness, chroma, hue.",
                                        "color() specifies a color space identifier followed by channel values."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Using HWB for easy pastel colors',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="pastel">Pastel background</div>`,
                                        explanation: 'A div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.pastel {
    background-color: hwb(200 80% 0%);
    padding: 20px;
}`,
                                        explanation: 'HWB with hue 200, whiteness 80%, blackness 0% gives a light blue pastel.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="background-color:hwb(200 80% 0%);padding:20px;">Pastel background</div>`,
                                    explanations: [
                                        "The background appears as a light blue pastel because of high whiteness.",
                                        "This syntax is supported in modern browsers; fallback may show default background."
                                    ]
                                }
                            },
                            {
                                description: 'Using color(display-p3) for wide gamut',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="vivid">Vivid red</div>`,
                                        explanation: 'A div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.vivid {
    background-color: color(display-p3 1 0 0);
    padding: 20px;
}`,
                                        explanation: 'Uses the display-p3 color space for a more saturated red than sRGB.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="background-color:color(display-p3 1 0 0);padding:20px;">Vivid red</div>`,
                                    explanations: [
                                        "On displays that support P3, the red appears more vivid; on others, it falls back to the closest sRGB red."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating precise brand colors in wide-gamut spaces.",
                            "Using LCH for perceptually uniform color scales in data visualization.",
                            "Simplifying pastel generation with HWB."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using commas in space-separated functions',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.box { color: hwb(0, 0%, 0%); }`,
                                        explanation: 'HWB uses spaces, not commas. The comma-separated version is invalid.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.box { color: hwb(0 0% 0%); }`,
                                        explanation: 'Use spaces between values.'
                                    }
                                ]
                            },
                            {
                                description: 'Missing fallback for unsupported function',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.box { background-color: lch(50% 40 30); }`,
                                        explanation: 'If browser does not support LCH, this rule is ignored and the background remains default.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.box {
    background-color: #8a2be2; /* fallback */
    background-color: lch(50% 40 30);
}`,
                                        explanation: 'Provide a fallback color first, then the modern function.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: color_value - https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#hwb()",
                            "W3C CSS Color Module Level 4: Color Spaces - https://www.w3.org/TR/css-color-4/#color-spaces",
                            "Can I Use: CSS color functions - https://caniuse.com/css-color-function"
                        ]
                    }
                ]
            },

            // Core Concept 7: Color Contrast and Accessibility
            {
                title: 'Color Contrast and Accessibility',definitions: [
                    "Color contrast refers to the difference in luminance between foreground (text) and background colors, ensuring readability for all users, especially those with visual impairments.",
                    "The Web Content Accessibility Guidelines (WCAG) define minimum contrast ratios: 4.5:1 for normal text, 3:1 for large text (18pt+ or 14pt+ bold). Contrast is calculated based on relative luminance of the colors in the sRGB color space.",
                    "Making sure there's enough difference between text and background so everyone can read it easily, including people with low vision or color blindness."
                ],sublists: [
                    {
                        header: 'Syntax', syntax: {
                            codeExamples: [
                                {
                                    description: 'No direct CSS syntax; it is a design guideline',
                                    code: `/* Example of good and bad contrast */\n.good {\n    color: #333333;\n    background-color: #ffffff; /* contrast ~12:1 */\n}\n\n.bad {\n    color: #999999;\n    background-color: #ffffff; /* contrast ~2.8:1 */\n}`,
                                    explanations: [
                                        "The good example passes WCAG AA for normal text.",
                                        "The bad example fails; text may be hard to read."
                                    ]
                                }
                            ]
                        }
                    },{
                        header: 'Examples',examples: [
                            {
                                description: 'Checking contrast with a tool',codeExamples: [
                                    {
                                        description: 'HTML', code: `<p class="example">Sample text</p>`,
                                    }, {
                                        description: 'CSS', code: `.example {\n    color: #767676;\n    background-color: #ffffff;\n}`,
                                        explanation: 'This combination has a contrast ratio of about 4.54:1, just above AA for normal text.'
                                    }
                                ],outputExample: {
                                    outputHTML: <p style={{color:'#767676',backgroundColor:'#ffffff'}}>Sample text</p>,
                                    explanations: ["This text is readable but barely passes WCAG AA (4.5:1). Using a darker gray would improve readability."]
                                }
                            }
                        ]
                    },{
                        header: 'Real-World Cases',
                        definitions: [
                            "Choosing brand colors that meet accessibility standards.",
                            "Evaluating text on colored buttons.",
                            "Ensuring form labels and error messages are readable."
                        ]
                    },{
                        header: 'Common Errors',examples: [
                            {
                                description: 'Using low-contrast gray text on white background',codeExamples: [
                                    {
                                        description: 'Incorrect',code: `.text { color: #ccc; background-color: #fff; }`,
                                        explanation: 'Contrast ratio is about 1.6:1, far below accessibility requirements.',
                                    },{
                                        description: 'Correct',code: `.text { color: #666; background-color: #fff; }`,
                                        explanation: 'Contrast ratio about 5.7:1, passing AA.'
                                    }
                                ]
                            }
                        ]
                    },{
                        header: 'References',references: [
                            "WCAG 2.1 Contrast (Minimum) - https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html",
                            "WebAIM Contrast Checker - https://webaim.org/resources/contrastchecker/",
                            "MDN: Color contrast - https://developer.mozilla.org/en-US/docs/Web/Accessibility/Understanding_WCAG/Perceivable/Color_contrast"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: "What is CSS Color?", definitions: [
            'CSS allows you to specify colors in several different formats, including names, RGB, HSL, hex codes, and with alpha (opacity).',
            'Each format gives you flexibility for different needs like transparency, theme control, or accessibility.'
        ],
        exampleForm: {
            inputsForms: [
                {label: 'Choose color for background', selectValues: {
                    values: colors,
                    selected: 'red'
                }},
                {label: 'Choose color for text', selectValues: {
                    values: colors,
                    selected: 'yellow'
                }},
            ],
            example: (e) => ({
                codeExamples: [
                    {description: "HTML", code: `<div>My first paragraph that adds background color, and text color</div>`},
                    {description: "CSS", code: `div {\n    background-color: ${e[0].selectValues?.selected};\n    color: ${e[1].selectValues?.selected};\n}`,}
                ],
                outputExample: {outputHTML: <div style={{height: "100px", backgroundColor: e[0].selectValues?.selected, color: e[1].selectValues?.selected}}>
                    My first paragraph that adds background color, and text color
                </div>},
            })
        }
    }, {
        title: "Color Names", nestedDefinition: {
            name: <span>147+ predefined color names in CSS. Full List: &nbsp;
                        <a href="https://www.w3.org/wiki/CSS/Properties/color/keywords" 
                           style={{ color: "blue" }} target="_blank">
                            W3C Color Keywords
                        </a>
                  </span>,
            list: [
                {name: "white"},{name: "black"},{name: "red"},{name: "orange"},{name: "yellow"},
                {name: "green"},{name: "blue"},{name: "purple"},{name: "violet"},
            ]
        }
    }, {
        title: "Hexadecimal Colors", nestedDefinition: {
            name: <span>A <strong>hexadecimal code</strong> represents <strong>Red, Green, and Blue (RGB)</strong> in often 6 or 3 digits.</span>,
            list: [
                {name: <span>3-digit shorthand = #rgb → expands to #rrggbb</span>},
                {name: <span>Supports <strong>#RRGGBBAA</strong> in modern browsers (e.g., #ff000080)</span>}
            ]
        },
        example: {
            codeExample: {description: "CSS", code: color2},
            outputExample: {outputHTML: <C2>{htmlTextInput}</C2>}
        },
        table: {
            caption: "nestedExplanation: ",
            th: ["Value", "Description"],
            td: [["#ff0000", "Full Red, the rest zero"],["#0f0", "Short for #00ff00 (Green)"],["#0000ff88", "Blue with 50% of alpha (CSS4)"]]
        }
    }, {
        title: "RGB & RGBA", definition: [
            'Defines colors using Red (R), Green (G), and Blue (B) values between 0-255.',
            'rgba() adds an alpha channel (0 = fully transparent, 1 = fully opaque).'
        ],
        example: {
            codeExample: {description: "CSS",code: color3},
            outputExample: {outputHTML: <C3>{htmlTextInput}</C3>}
        },
    }, {
        title: "HSL & HSLA", nestedDefinition: {
            name: "HSL stands for Hue, Saturation, Lightness.",
            list: [
                {name: <span><strong>Hue (H)</strong> = 0-360 (degrees on a color wheel)</span>},
                {name: <span><strong>Saturation (S)</strong> = 0% (gray) to 100% (full color or intensity)</span>},
                {name: <span><strong>Lightness (L)</strong> = 0% (black) to 100% (white or brightness)</span>},
                {name: <span><strong>Alpha (A) = 0 </strong> = fully transparent, 1 = fully opaque</span>}
            ]
        },
        example: {
            codeExample: {description: "CSS", code: color4},
            outputExample: {outputHTML: <C4>{htmlTextInput}</C4>}
        },
    }, {
        title: "Useful Color Keywords", table: {
            th: ['Keyword', 'Description'],
            td: [
                ['transparent', 'Fully transparent (same as rgba(0,0,0,0))'],
                ['currentcolor', 'Refers to Inherits the the current color value (Matches text color).']
            ]
        }
    }, {
        title: "Comparison Table", table: {
            th: ['Format', 'Supports Alpha', 'Description', 'Example'],
            td: [
                ['Named Colors', 'No', 'Simple and Readable', 'blue'],
                ['Hex', 'Yes', 'Precise legacy format', '#00f'],
                ['RGB', 'No', 'Uses 0–255 values', 'rgb(0, 0, 255)'],
                ['RGBA', 'Yes', 'Transparency supported', 'rgba(0, 0, 255, 1)'],
                ['HSL', 'No', 'Intuitive for theming', 'hsl(240, 50%, 100%'],
                ['HSLA', 'Yes', 'Intuitive + opacity', 'hsla(240, 50%, 100%, 100%'],
            ]
        }
    }
]*/