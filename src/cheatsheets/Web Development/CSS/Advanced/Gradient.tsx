import { type Components } from "../../../../components/Documentation"

export const CSSGradient: Components[] = [
  {
    title: "CSS Gradient",
    definitions: [
      "Core Definition: CSS gradients are images created by the browser that display smooth transitions between two or more specified colors. They are generated using the linear-gradient(), radial-gradient(), and conic-gradient() functions, and can be used anywhere an image is accepted (e.g., background-image, border-image, list-style-image).",
      "Technical Definition: Gradients are defined in the CSS Images Module Level 3 and Level 4 specifications. They are a type of <image> data type generated dynamically by the browser, not static files. A gradient is composed of color stops (points along the gradient line or shape where colors are specified) and color transition areas between them. The functions accept a direction or shape, and a list of color stops with optional positions. Repeating variants tile the gradient infinitely.",
      "Beginner-Friendly Explanation: A CSS gradient is like a smooth blend from one color to another that the browser draws for you. Instead of creating an image file, you can write a simple CSS function like linear-gradient(red, blue) and the browser will create a smooth red-to-blue background. You can set direction, add many colors, and even use radial or conic shapes."
    ],
    lists: [
      {
        title: "Linear Gradient (linear-gradient())",
        definitions: [
          "Core Definition: A linear gradient creates a smooth transition between colors along a straight line, called the gradient line. It can be customized with a direction (angle or keyword) and multiple color stops.",
          "Technical Definition: The linear-gradient() function generates an image with a linear gradient. Its syntax: linear-gradient( [ <angle> | to <side-or-corner> ]? , <color-stop-list> ). The gradient line is defined by the angle or direction; default is to bottom (180deg). Color stops are placed along this line. The gradient is rendered perpendicular to the gradient line.",
          "Beginner-Friendly Explanation: linear-gradient blends colors in a straight line. You can say linear-gradient(red, blue) and the browser draws a vertical blend from red at top to blue at bottom. You can change direction by specifying an angle like 45deg or a keyword like to right."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic linear gradient from top to bottom.",
                  code: "background-image: linear-gradient(red, blue);",
                  explanations: [
                    "Default direction: to bottom.",
                    "First color red at 0%, second blue at 100%.",
                    "Smooth transition from red (top) to blue (bottom)."
                  ]
                },
                {
                  description: "Linear gradient with angle.",
                  code: "background-image: linear-gradient(45deg, #ff0000, #0000ff);",
                  explanations: [
                    "45deg angle: gradient line goes from bottom-left to top-right.",
                    "Colors transition along that line."
                  ]
                },
                {
                  description: "Linear gradient with keyword direction.",
                  code: "background-image: linear-gradient(to right, yellow, green);",
                  explanations: [
                    "Direction 'to right' means from left to right.",
                    "Equivalent to 90deg."
                  ]
                },
                {
                  description: "Multiple color stops with positions.",
                  code: "background-image: linear-gradient(to bottom, red 0%, yellow 50%, blue 100%);",
                  explanations: [
                    "Three stops at explicit positions.",
                    "Red at top, yellow at middle, blue at bottom."
                  ]
                },
                {
                  description: "Hard stops for stripes.",
                  code: "background-image: linear-gradient(to right, red 0%, red 50%, blue 50%, blue 100%);",
                  explanations: [
                    "Red from 0% to 50%, blue from 50% to 100% with no transition.",
                    "Creates a sharp vertical stripe boundary."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Sunset background.",
                codeExample: {
                  code: ".sunset {\n  background-image: linear-gradient(to bottom, #ff9a9e 0%, #fecfef 50%, #fdfbfb 100%);\n}",
                  explanations: [
                    "Creates a pinkish gradient from top to bottom.",
                    "Three colors blend smoothly.",
                    "Used for attractive backgrounds."
                  ]
                },
                outputExample: {
                  outputCode: "A vertical gradient from pinkish at top to light near-white at bottom.",
                  explanations: [
                    "The gradient line is vertical, colors transition along it."
                  ]
                }
              },
              {
                description: "Diagonal stripes using hard stops.",
                codeExample: {
                  code: ".stripes {\n  background-image: linear-gradient(45deg, black 25%, transparent 25%, transparent 50%, black 50%, black 75%, transparent 75%, transparent);\n  background-size: 20px 20px;\n}",
                  explanations: [
                    "Creates diagonal black stripes pattern.",
                    "Hard stops at 25%, 50%, 75% create sharp transitions.",
                    "background-size controls stripe width."
                  ]
                },
                outputExample: {
                  outputCode: "A repeating diagonal stripe pattern with black stripes and transparent gaps.",
                  explanations: [
                    "Combining hard stops and background-size creates a tiled pattern."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create gradient buttons and cards.",
              "To overlay a dark gradient on hero images for text contrast.",
              "To make colorful section dividers or backgrounds.",
              "To simulate material elevation with subtle top-to-bottom light gradients."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Missing comma between direction and color stops.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "background-image: linear-gradient(to right red, blue);",
                    explanation: "There should be a comma after 'to right'. Without it, the entire function is invalid."
                  },
                  {
                    description: "Correct",
                    code: "background-image: linear-gradient(to right, red, blue);",
                    explanation: "Comma separates direction and color list."
                  }
                ]
              },
              {
                description: "Using only one color stop.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "background-image: linear-gradient(red);",
                    explanation: "At least two color stops are required for a gradient; one color produces a solid color but the function may be invalid."
                  },
                  {
                    description: "Correct",
                    code: "background-image: linear-gradient(red, red);",
                    explanation: "Two stops, even if same color, to produce a solid but valid gradient."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - linear-gradient() - https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient",
              "W3C CSS Images Module Level 3 - Linear Gradients - https://www.w3.org/TR/css-images-3/#linear-gradients"
            ]
          }
        ]
      },
      {
        title: "Radial Gradient (radial-gradient())",
        definitions: [
          "Core Definition: A radial gradient creates a smooth transition between colors radiating outward from a central point. It can be circular or elliptical, with control over size, position, and shape.",
          "Technical Definition: The radial-gradient() function generates an image with a radial gradient. Syntax: radial-gradient( [ <ending-shape> || <size> ]? [ at <position> ]? , <color-stop-list> ). The ending shape can be circle or ellipse (default ellipse). Size can be keywords (closest-side, farthest-side, closest-corner, farthest-corner) or lengths. The gradient is drawn from a center point outward.",
          "Beginner-Friendly Explanation: radial-gradient makes colors spread out in circles from a center point, like ripples in water. For example, radial-gradient(yellow, green) creates a yellow center that blends to green at the edges. You can make it circular or oval, and control where the center is."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic radial gradient.",
                  code: "background-image: radial-gradient(red, blue);",
                  explanations: [
                    "Default ellipse, farthest-corner size, center position.",
                    "Red at center, blue at farthest corner.",
                    "Elliptical shape matches container aspect ratio."
                  ]
                },
                {
                  description: "Circular gradient with size keyword.",
                  code: "background-image: radial-gradient(circle, yellow, green);",
                  explanations: [
                    "Shape circle: equal radius in all directions.",
                    "Default size farthest-corner."
                  ]
                },
                {
                  description: "Custom size and position.",
                  code: "background-image: radial-gradient(circle closest-side at 30% 40%, #ff0000, #0000ff);",
                  explanations: [
                    "Circle shape, closest-side size: gradient ends at the nearest side.",
                    "Center at 30% horizontal, 40% vertical.",
                    "Gradient extends only to nearest edge."
                  ]
                },
                {
                  description: "Ellipse with explicit radii.",
                  code: "background-image: radial-gradient(ellipse 50% 30% at center, white, black);",
                  explanations: [
                    "Ellipse with horizontal radius 50% and vertical radius 30% of container.",
                    "Center at center."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Creating a spotlight effect.",
                codeExample: {
                  code: ".spotlight {\n  background-image: radial-gradient(circle at 50% 30%, rgba(255,255,255,0.8) 0%, rgba(0,0,0,0) 70%);\n}",
                  explanations: [
                    "Circle at 50% horizontal, 30% vertical (above center).",
                    "White semi-transparent at center fading to transparent at 70%.",
                    "Creates a soft light overlay."
                  ]
                },
                outputExample: {
                  outputCode: "A bright spot at the top-center that gradually fades to transparent.",
                  explanations: [
                    "Radial gradient with transparent stops is common for overlays."
                  ]
                }
              },
              {
                description: "Concentric rings pattern.",
                codeExample: {
                  code: ".rings {\n  background-image: radial-gradient(circle, black 0%, black 20%, white 20%, white 40%, black 40%, black 60%, white 60%, white 80%, black 80%, black 100%);\n}",
                  explanations: [
                    "Hard stops at each 20% create alternating black and white rings.",
                    "The pattern resembles a target."
                  ]
                },
                outputExample: {
                  outputCode: "A bullseye pattern with alternating black and white concentric circles.",
                  explanations: [
                    "Hard stops in radial gradient produce sharp rings."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create glow effects behind icons or buttons.",
              "To simulate a light source in a scene or hero section.",
              "To make circular badges with depth.",
              "To create radar or target patterns."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Mixing circle with two radii.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "background-image: radial-gradient(circle 50% 30%, red, blue);",
                    explanation: "Circle only accepts one radius; ellipse accepts two. The declaration is invalid."
                  },
                  {
                    description: "Correct",
                    code: "background-image: radial-gradient(circle 50%, red, blue);",
                    explanation: "Use one radius for circle."
                  }
                ]
              },
              {
                description: "Forgetting 'at' before position.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "background-image: radial-gradient(circle 50% 30% center, red, blue);",
                    explanation: "Position should be preceded by 'at' keyword."
                  },
                  {
                    description: "Correct",
                    code: "background-image: radial-gradient(circle 50% at center, red, blue);",
                    explanation: "Use 'at' before position."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - radial-gradient() - https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient",
              "W3C CSS Images Module Level 3 - Radial Gradients - https://www.w3.org/TR/css-images-3/#radial-gradients"
            ]
          }
        ]
      },
      {
        title: "Conic Gradient (conic-gradient())",
        definitions: [
          "Core Definition: A conic gradient creates a smooth transition of colors around a central point, rotating like the hands of a clock or a pie chart. It is defined by an angle and a position.",
          "Technical Definition: The conic-gradient() function generates an image with a conic gradient, where color stops are placed around a center point, and colors transition angularly. Syntax: conic-gradient( [ from <angle> ]? [ at <position> ]? , <color-stop-list> ). The default starting angle is 0deg (pointing upward) and default position is center. Color stops can have angles or percentages relative to the full circle.",
          "Beginner-Friendly Explanation: conic-gradient makes colors blend in a circle around a center point, like a color wheel. You can set where the gradient starts (from angle) and where the center is (at position). It's great for pie charts or circular progress indicators."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic conic gradient.",
                  code: "background-image: conic-gradient(red, blue);",
                  explanations: [
                    "Default from 0deg, center.",
                    "Red at 0deg, blue at 360deg, transitioning around circle."
                  ]
                },
                {
                  description: "With start angle.",
                  code: "background-image: conic-gradient(from 45deg, red, blue);",
                  explanations: [
                    "Starts from 45deg angle.",
                    "Red at 45deg, blue at 45+360deg."
                  ]
                },
                {
                  description: "Pie chart with hard stops.",
                  code: "background-image: conic-gradient(red 0% 25%, yellow 25% 50%, green 50% 75%, blue 75% 100%);",
                  explanations: [
                    "Four sectors with hard stops.",
                    "Each color occupies a quarter of the circle."
                  ]
                },
                {
                  description: "Position center.",
                  code: "background-image: conic-gradient(at 30% 40%, red, blue);",
                  explanations: [
                    "Center at 30% horizontal, 40% vertical."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Simple pie chart.",
                codeExample: {
                  code: ".pie {\n  background-image: conic-gradient(#ff6b6b 0% 30%, #4ecdc4 30% 70%, #ffe66d 70% 100%);\n  border-radius: 50%;\n  width: 200px;\n  height: 200px;\n}",
                  explanations: [
                    "Three sectors with hard stops.",
                    "Red 0-30%, teal 30-70%, yellow 70-100%.",
                    "border-radius makes it a circle."
                  ]
                },
                outputExample: {
                  outputCode: "A circular pie chart with three colored slices.",
                  explanations: [
                    "Conic gradient with hard stops creates distinct sectors."
                  ]
                }
              },
              {
                description: "Conic gradient as background pattern.",
                codeExample: {
                  code: ".starburst {\n  background-image: conic-gradient(from 0deg, red 0deg 30deg, blue 30deg 60deg, green 60deg 90deg, red 90deg 120deg, blue 120deg 150deg, green 150deg 180deg, red 180deg 210deg, blue 210deg 240deg, green 240deg 270deg, red 270deg 300deg, blue 300deg 330deg, green 330deg 360deg);\n}",
                  explanations: [
                    "Repeated three-color pattern around the circle.",
                    "Hard stops at every 30deg create sharp sectors.",
                    "Creates a starburst-like pattern when combined with size."
                  ]
                },
                outputExample: {
                  outputCode: "A colorful radial starburst pattern.",
                  explanations: [
                    "Conic hard stops produce sector-based patterns."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create circular progress indicators or charts.",
              "To design color wheels or pickers.",
              "To make unique background patterns for landing pages.",
              "To build radar or sonar visualizations."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using linear color stops (with percentages) expecting them to work like linear gradient positions; they work but are relative to full circle, not line.",
                codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: "background-image: conic-gradient(red 0%, blue 50%, green 100%);",
                    explanation: "This is actually valid; percentages are relative to 360deg, so blue at 180deg. It may be intended. Not an error, but ensure understanding."
                  }
                ]
              },
              {
                description: "Forgetting that default start angle is 0deg (up), not 90deg (right).",
                codeExamples: [
                  {
                    description: "Incorrect expectation",
                    code: "background-image: conic-gradient(red, blue);",
                    explanation: "Many expect red at top; it is at top (0deg points up). This is correct. But if they want to start from right, they need 'from 90deg'."
                  },
                  {
                    description: "Correct usage",
                    code: "background-image: conic-gradient(from 90deg, red, blue);",
                    explanation: "Specify from angle to change start direction."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - conic-gradient() - https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/conic-gradient",
              "W3C CSS Images Module Level 4 - Conic Gradients - https://www.w3.org/TR/css-images-4/#conic-gradients"
            ]
          }
        ]
      },
      {
        title: "Repeating Gradients (repeating-linear-gradient, repeating-radial-gradient, repeating-conic-gradient)",
        definitions: [
          "Core Definition: Repeating gradient functions create gradients that repeat their color stops infinitely, producing patterns. They are variations of the three gradient types with the 'repeating-' prefix.",
          "Technical Definition: repeating-linear-gradient(), repeating-radial-gradient(), and repeating-conic-gradient() behave like their non-repeating counterparts but repeat the color stop pattern along the gradient axis, ray, or circle. The last color stop's position defines the repeat interval; if the last stop is not at 100% (or 360deg), the pattern repeats to fill the remaining space.",
          "Beginner-Friendly Explanation: Repeating gradients let you create striped, ringed, or sector patterns by repeating a small color segment. For example, repeating-linear-gradient(45deg, black 0px, black 10px, white 10px, white 20px) creates a diagonal stripe pattern."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Repeating linear gradient for stripes.",
                  code: "background-image: repeating-linear-gradient(45deg, #ccc 0px, #ccc 10px, #fff 10px, #fff 20px);",
                  explanations: [
                    "Pattern: 10px gray, 10px white, repeated diagonally.",
                    "The cycle length is 20px.",
                    "Creates diagonal stripes."
                  ]
                },
                {
                  description: "Repeating radial gradient for rings.",
                  code: "background-image: repeating-radial-gradient(circle, black 0px, black 5px, white 5px, white 10px);",
                  explanations: [
                    "Alternating black/white rings every 10px.",
                    "Circle shape ensures concentric rings."
                  ]
                },
                {
                  description: "Repeating conic gradient for starburst.",
                  code: "background-image: repeating-conic-gradient(from 0deg, red 0deg 10deg, yellow 10deg 20deg);",
                  explanations: [
                    "Alternating red/yellow sectors of 10deg each.",
                    "Repeats around full circle."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Diagonal stripe pattern.",
                codeExample: {
                  code: ".striped {\n  background-image: repeating-linear-gradient(45deg, #f0f0f0 0px, #f0f0f0 10px, #e0e0e0 10px, #e0e0e0 20px);\n}",
                  explanations: ["Two shades of gray alternating diagonally.","Each color occupies 10px, cycle 20px.","Creates a subtle texture."]
                },
                outputExample: {
                  outputCode: "A diagonal stripe pattern with two grays.",
                  explanations: ["The pattern repeats infinitely, filling the element."]
                }
              },
              {
                description: "Concentric rings background.",
                codeExample: {
                  code: ".rings {\n  background-image: repeating-radial-gradient(circle at center, #333 0px, #333 10px, #666 10px, #666 20px);\n}",
                  explanations: [
                    "Dark and medium gray rings every 20px.",
                    "Circle at center creates concentric circles."
                  ]
                },
                outputExample: {
                  outputCode: "A target-like pattern with alternating gray rings.",
                  explanations: [
                    "Repeating radial gradient produces rings."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create striped backgrounds for progress bars or loading indicators.",
              "To make decorative patterns for error pages or retro designs.",
              "To simulate ruled paper or graph paper.",
              "To create radar or sonar rings."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting to set positions on color stops, causing uneven or unexpected repetition.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "background-image: repeating-linear-gradient(red, blue);",
                    explanation: "Without positions, the repeat interval may be the entire length, causing a single gradient repeated? Actually it may repeat at equal intervals based on number of stops, but often not the intended stripe pattern."
                  },
                  {
                    description: "Correct",
                    code: "background-image: repeating-linear-gradient(red 0px, red 10px, blue 10px, blue 20px);",
                    explanation: "Specify positions to create a clear repeating pattern."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - repeating-linear-gradient() - https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/repeating-linear-gradient",
              "MDN Web Docs - repeating-radial-gradient() - https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/repeating-radial-gradient",
              "MDN Web Docs - repeating-conic-gradient() - https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/repeating-conic-gradient",
              "W3C CSS Images Module Level 3 - Repeating Gradients - https://www.w3.org/TR/css-images-3/#repeating-gradients"
            ]
          }
        ]
      },
      {
        title: "Color Stops and Color Hints",
        definitions: [
          "Core Definition: Color stops define the colors and their positions along a gradient line, ray, or circle. Color hints (or midpoints) adjust the transition midpoint between two color stops.",
          "Technical Definition: A color stop is a combination of a color and an optional position (length or percentage). The position indicates where the color is exactly that color; between stops, colors are interpolated. A color hint is a position between two stops that specifies where the transition midpoint occurs, allowing asymmetric easing of color transitions. Syntax: <color> [ <percentage> | <length> ]? and hint as a percentage between stops.",
          "Beginner-Friendly Explanation: Color stops are the colors you put in a gradient, and you can also say where each color should be exactly. For example, red 20% means at 20% of the way, the color is pure red. A color hint lets you shift the middle point of the blend between two colors, so one color dominates more."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic color stops with positions.",
                  code: "background-image: linear-gradient(to right, red 0%, yellow 25%, green 100%);",
                  explanations: [
                    "Red at start, yellow at 25%, green at end.",
                    "Transitions: red to yellow in first quarter, yellow to green in remaining."
                  ]
                },
                {
                  description: "Hard stop (sharp transition).",
                  code: "background-image: linear-gradient(to right, red 50%, blue 50%);",
                  explanations: [
                    "At 50%, red ends and blue begins instantly.",
                    "No blending between the two colors."
                  ]
                },
                {
                  description: "Color hint to shift midpoint.",
                  code: "background-image: linear-gradient(to right, red, 30%, blue);",
                  explanations: [
                    "The hint 30% is between red (0%) and blue (100%).",
                    "Midpoint of transition occurs at 30% instead of 50%.",
                    "This makes red dominate more of the gradient."
                  ]
                },
                {
                  description: "Multiple hints and stops.",
                  code: "background-image: linear-gradient(to right, red, 20%, yellow, 80%, blue);",
                  explanations: [
                    "Hint 20% between red and yellow.",
                    "Hint 80% between yellow and blue.",
                    "Allows asymmetric transitions."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Creating a three-color gradient with controlled stops.",
                codeExample: {
                  code: ".flag {\n  background-image: linear-gradient(to bottom, blue 0%, blue 33%, white 33%, white 66%, red 66%, red 100%);\n}",
                  explanations: [
                    "Three equal stripes using hard stops.",
                    "Blue 0-33%, white 33-66%, red 66-100%.",
                    "Mimics a flag pattern."
                  ]
                },
                outputExample: {
                  outputCode: "A vertical tricolor with sharp boundaries.",
                  explanations: [
                    "Hard stops create solid color bands."
                  ]
                }
              },
              {
                description: "Using color hint for a skewed blend.",
                codeExample: {
                  code: ".sky {\n  background-image: linear-gradient(to bottom, #ff9a9e, 20%, #fecfef);\n}",
                  explanations: [
                    "The midpoint of blend occurs at 20% of the gradient line, meaning the first color dominates longer.",
                    "Creates a more dramatic top color."
                  ]
                },
                outputExample: {
                  outputCode: "A pink gradient where the top color extends further down before blending.",
                  explanations: [
                    "Color hint shifts the midpoint."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create precise multi-color bands for flags or charts.",
              "To adjust the feel of a gradient by controlling blend speed.",
              "To simulate light falloff with a hint making the bright area larger.",
              "To build custom progress bars with hard stops."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Placing a color hint outside the range of its surrounding stops.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "linear-gradient(to right, red 0%, 120%, blue 100%)",
                    explanation: "Hint 120% is outside the range 0-100%, invalid; browser may ignore or clamp."
                  },
                  {
                    description: "Correct",
                    code: "linear-gradient(to right, red 0%, 50%, blue 100%)",
                    explanation: "Hint should be between 0% and 100%."
                  }
                ]
              },
              {
                description: "Specifying positions in descending order, causing unexpected reordering.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "linear-gradient(to right, red 80%, blue 20%)",
                    explanation: "Browser will sort stops ascending, so blue at 20% then red at 80%, reversing intended order."
                  },
                  {
                    description: "Correct",
                    code: "linear-gradient(to right, red 20%, blue 80%)",
                    explanation: "Keep positions ascending."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Color stops - https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#color_stops",
              "W3C CSS Images Module Level 3 - Color Stop Syntax - https://www.w3.org/TR/css-images-3/#color-stop-syntax"
            ]
          }
        ]
      },
      {
        title: "Gradient Angles and Directions",
        definitions: [
          "Core Definition: Gradient angles and directions control the orientation of linear and conic gradients, determining the axis along which colors transition.",
          "Technical Definition: For linear gradients, the angle or keyword sets the gradient line direction. Angles are measured clockwise from the positive y-axis (0deg = up, 90deg = right, 180deg = down, 270deg = left). Keywords (to top, to bottom, etc.) map to these angles. For conic gradients, the starting angle is set with 'from <angle>', measured clockwise from 0deg (up).",
          "Beginner-Friendly Explanation: You can tell a gradient which way to go. For linear, 0deg means the gradient goes upward (colors start at bottom and go up). 90deg means it goes to the right. Or you can say 'to right', which is easier. For conic, 'from 90deg' means the first color starts at the right side instead of the top."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Linear gradient with angle.",
                  code: "background-image: linear-gradient(0deg, red, blue);",
                  explanations: [
                    "Gradient line goes upward (0deg means the line points up, so colors transition from bottom to top).",
                    "Red at bottom, blue at top."
                  ]
                },
                {
                  description: "Linear gradient with keyword.",
                  code: "background-image: linear-gradient(to right, red, blue);",
                  explanations: [
                    "Equivalent to 90deg.",
                    "Colors transition from left to right."
                  ]
                },
                {
                  description: "Diagonal keyword.",
                  code: "background-image: linear-gradient(to top right, red, blue);",
                  explanations: [
                    "Direction towards top-right corner.",
                    "Gradient line is from bottom-left to top-right."
                  ]
                },
                {
                  description: "Conic gradient start angle.",
                  code: "background-image: conic-gradient(from 90deg, red, blue);",
                  explanations: [
                    "Start angle 90deg means the first color (red) is at the right side, then blends clockwise."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Diagonal linear gradient using angle.",
                codeExample: {
                  code: ".diagonal {\n  background-image: linear-gradient(135deg, #ff7e5f, #feb47b);\n}",
                  explanations: [
                    "135deg points down-left (since 0 up, 90 right, 180 down, 270 left; 135 is between down and left? Actually 135deg is down-left direction, so gradient line goes from top-right to bottom-left).",
                    "Creates a diagonal blend."
                  ]
                },
                outputExample: {
                  outputCode: "A warm gradient flowing diagonally.",
                  explanations: [
                    "Angle controls the slope."
                  ]
                }
              },
              {
                description: "Using keyword for clarity.",
                codeExample: {
                  code: ".horizontal {\n  background-image: linear-gradient(to left, #00c6ff, #0072ff);\n}",
                  explanations: [
                    "to left: colors transition from right to left.",
                    "More readable than 270deg."
                  ]
                },
                outputExample: {
                  outputCode: "A blue gradient flowing from right to left.",
                  explanations: [
                    "Keyword direction is intuitive."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To align gradient direction with content flow (e.g., left-to-right for LTR languages).",
              "To create angled section separators using diagonal gradients.",
              "To orient conic gradients for clock-like displays by setting start at 0deg (top) or 90deg (right)."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Assuming 0deg means to the right (like math), but it means upward.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "linear-gradient(0deg, red, blue); /* expecting left to right */",
                    explanation: "0deg is upward, so gradient is vertical, not horizontal."
                  },
                  {
                    description: "Correct",
                    code: "linear-gradient(90deg, red, blue);",
                    explanation: "Use 90deg for left-to-right."
                  }
                ]
              },
              {
                description: "Using 'from' in linear gradient.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "linear-gradient(from 45deg, red, blue);",
                    explanation: "'from' is only for conic gradients; linear uses 'to' or angle directly."
                  },
                  {
                    description: "Correct",
                    code: "linear-gradient(45deg, red, blue);",
                    explanation: "Use angle without 'from'."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - linear-gradient() - https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient",
              "MDN Web Docs - conic-gradient() - https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/conic-gradient",
              "W3C CSS Images Module Level 3 - Linear Gradient Directions - https://www.w3.org/TR/css-images-3/#linear-gradients"
            ]
          }
        ]
      },
      {
        title: "Multiple Gradients and Background Layers",
        definitions: [
          "Core Definition: Multiple gradients can be layered in a single background-image declaration by separating them with commas. Each gradient is drawn on top of the previous one, allowing complex layered effects.",
          "Technical Definition: The background-image property accepts a comma-separated list of images, including gradients. The first gradient in the list is on top; subsequent gradients are behind. Each gradient can have its own background-size, background-position, background-repeat, etc., when specified in the corresponding background shorthand or individual properties (which also accept comma-separated lists).",
          "Beginner-Friendly Explanation: You can stack several gradients on top of each other like layers in Photoshop. Just separate them with commas in background-image. The first one is on top. This lets you combine, for example, a diagonal stripe pattern over a soft color gradient."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Two layered gradients.",
                  code: "background-image: \n  linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0)),\n  url('image.jpg');",
                  explanations: [
                    "The first gradient is a dark overlay fading to transparent.",
                    "The second is an image.",
                    "Result: image with a dark overlay at top."
                  ]
                },
                {
                  description: "Pattern over color gradient.",
                  code: "background-image: \n  repeating-linear-gradient(45deg, transparent 0px, transparent 10px, rgba(255,255,255,0.2) 10px, rgba(255,255,255,0.2) 20px),\n  linear-gradient(to bottom, #ff9a9e, #fecfef);",
                  explanations: [
                    "Top layer: diagonal white translucent stripes.",
                    "Bottom layer: pink gradient.",
                    "Creates a textured pink background."
                  ]
                },
                {
                  description: "Multiple with different sizes.",
                  code: "background-image: \n  radial-gradient(circle at 20% 20%, white, transparent),\n  linear-gradient(to right, blue, green);\nbackground-size: 100px 100px, auto;",
                  explanations: [
                    "First gradient sized 100px, second auto.",
                    "The radial gradient repeats? Actually background-repeat default repeat, so the first will tile unless background-repeat set. Here only size specified, so both repeat. Need to set background-repeat: no-repeat for radial if you want single spot."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Overlay gradient on hero image.",
                codeExample: {
                  code: ".hero {\n  background-image: \n    linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0)),\n    url('hero.jpg');\n  background-size: cover;\n}",
                  explanations: [
                    "Dark overlay at top fading to transparent at bottom.",
                    "Underneath is the hero image covering the element.",
                    "Ensures text contrast."
                  ]
                },
                outputExample: {
                  outputCode: "A full-cover hero image with a dark gradient overlay at the top.",
                  explanations: [
                    "Multiple backgrounds combine image and gradient."
                  ]
                }
              },
              {
                description: "Combining two gradients for a complex background.",
                codeExample: {
                  code: ".complex {\n  background-image: \n    radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2) 0%, transparent 70%),\n    linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n}",
                  explanations: [
                    "Top: soft white radial glow.",
                    "Bottom: purple diagonal gradient.",
                    "Creates a layered lighting effect."
                  ]
                },
                outputExample: {
                  outputCode: "A purple gradient with a subtle white glow in the center.",
                  explanations: [
                    "Multiple gradients create depth."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To add a dark overlay for text readability on images.",
              "To combine a pattern with a base gradient for texture.",
              "To create complex lighting or shadow effects without extra elements.",
              "To build dynamic backgrounds that change with CSS variables."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Incorrect ordering: putting opaque gradient on top hides lower layers.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "background-image: linear-gradient(red, blue), linear-gradient(green, yellow);",
                    explanation: "The first gradient is opaque and covers the second entirely; only red-blue visible."
                  },
                  {
                    description: "Correct",
                    code: "background-image: linear-gradient(rgba(255,0,0,0.5), rgba(0,0,255,0.5)), linear-gradient(green, yellow);",
                    explanation: "Use transparency in top layer to show bottom layer."
                  }
                ]
              },
              {
                description: "Mismatched number of values in background-size for multiple layers.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "background-image: url(a), url(b);\nbackground-size: cover; /* applies to both? Actually repeats? It's okay, but if you want different sizes, you need two values */",
                    explanation: "If you want different sizes, provide comma-separated list. Otherwise both use same value, which may be fine."
                  },
                  {
                    description: "Correct",
                    code: "background-image: url(a), url(b);\nbackground-size: cover, contain;",
                    explanation: "Match each layer."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Using multiple backgrounds - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Backgrounds_and_Borders/Using_multiple_backgrounds",
              "MDN Web Docs - background-image - https://developer.mozilla.org/en-US/docs/Web/CSS/background-image"
            ]
          }
        ]
      },
      {
        title: "Gradient Text and Borders (background-clip)",
        definitions: [
          "Core Definition: CSS gradients can be applied to text and borders by using the background-clip property to clip the background to the text or border area, creating gradient-filled text or gradient borders.",
          "Technical Definition: background-clip controls how far a background extends within an element. Values: border-box (default), padding-box, content-box, text (with -webkit- prefix). When set to text, the background (including gradient) is clipped to the shape of the text, and with color: transparent, the text appears filled with the gradient. For borders, border-image can be used or a technique with background-clip on a pseudo-element.",
          "Beginner-Friendly Explanation: You can make text have a gradient color by setting background-clip: text and making the text transparent. The gradient shows only where the text is. For borders, you can use border-image or a background trick to give a border a gradient. It's a popular effect for headings and buttons."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Gradient text.",
                  code: ".gradient-text {\n  background-image: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n}",
                  explanations: [
                    "Sets a colorful gradient background.",
                    "background-clip: text clips background to text.",
                    "color: transparent makes text transparent so gradient shows.",
                    "-webkit- prefix for Safari/Chrome."
                  ]
                },
                {
                  description: "Gradient border using border-image.",
                  code: ".gradient-border {\n  border: 5px solid;\n  border-image: linear-gradient(45deg, purple, orange) 1;\n}",
                  explanations: [
                    "Sets border width and style.",
                    "border-image uses gradient as border image.",
                    "Border radius not supported well with border-image."
                  ]
                },
                {
                  description: "Gradient border with background-clip technique.",
                  code: ".gradient-border2 {\n  border: 5px solid transparent;\n  background-image: linear-gradient(white, white), linear-gradient(45deg, red, blue);\n  background-origin: border-box;\n  background-clip: padding-box, border-box;\n}",
                  explanations: [
                    "Double background: first for inner padding area (white), second for border area gradient.",
                    "border transparent allows gradient to show.",
                    "Supports border-radius."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Instagram-like gradient text.",
                codeExample: {
                  code: ".insta-text {\n  font-size: 2em;\n  font-weight: bold;\n  background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}",
                  explanations: [
                    "Bold large text with Instagram brand gradient.",
                    "Background clipped to text.",
                    "Fallback color transparent but if unsupported, text invisible; consider fallback."
                  ]
                },
                outputExample: {
                  outputCode: "Text appears with a colorful gradient fill.",
                  explanations: [
                    "The gradient is visible only within the text characters."
                  ]
                }
              },
              {
                description: "Gradient border with rounded corners.",
                codeExample: {
                  code: ".btn-gradient {\n  border: 2px solid transparent;\n  background-image: linear-gradient(white, white), linear-gradient(to right, #00c6ff, #0072ff);\n  background-origin: border-box;\n  background-clip: padding-box, border-box;\n  border-radius: 8px;\n}",
                  explanations: [
                    "Inner background white, outer gradient shows as border.",
                    "Rounded corners preserved because no border-image."
                  ]
                },
                outputExample: {
                  outputCode: "A button with a blue gradient border and rounded corners.",
                  explanations: [
                    "The two-layer background technique allows gradient border with border-radius."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create gradient headings or logos.",
              "To add gradient borders to buttons for a premium look.",
              "To highlight selected text or links with gradient underline effect.",
              "To implement dynamic theming with CSS variables in gradient text."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting -webkit- prefix for background-clip: text in Safari/Chrome.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".text { background-clip: text; color: transparent; }",
                    explanation: "In many browsers, background-clip: text only works with -webkit- prefix."
                  },
                  {
                    description: "Correct",
                    code: ".text { -webkit-background-clip: text; background-clip: text; color: transparent; }",
                    explanation: "Include both prefixed and standard."
                  }
                ]
              },
              {
                description: "Using border-image with border-radius.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".box { border: 2px solid; border-image: linear-gradient(red, blue) 1; border-radius: 10px; }",
                    explanation: "border-radius is ignored when border-image is set; corners become square."
                  },
                  {
                    description: "Correct",
                    code: ".box { border: 2px solid transparent; background-image: linear-gradient(white, white), linear-gradient(red, blue); background-clip: padding-box, border-box; border-radius: 10px; }",
                    explanation: "Use background-clip technique for rounded gradient borders."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - background-clip - https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip",
              "MDN Web Docs - border-image - https://developer.mozilla.org/en-US/docs/Web/CSS/border-image",
              "CSS-Tricks - Gradient text - https://css-tricks.com/snippets/css/gradient-text/"
            ]
          }
        ]
      }
    ]
  }
]