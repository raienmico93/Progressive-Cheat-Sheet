import { type Components } from "../../../../components/Documentation"
// import styled from "styled-components";

export const CSSResponsive: Components[] = [
    {
        title: "CSS Responsive Web Design",
        definitions: [
            "Responsive Web Design (RWD) is an approach to web design that makes web pages render well on a variety of devices and window or screen sizes by using fluid grids, flexible images, and CSS media queries.",
            "Responsive Web Design is a set of techniques and design patterns that enable a single HTML document to adapt its layout, typography, and media presentation dynamically based on the viewport dimensions, device capabilities, and user preferences, using CSS @media rules, fluid proportional sizing, and modern layout modules such as Flexbox and Grid.",
            "Responsive Web Design means building a website so it automatically looks good and works well on phones, tablets, laptops, and desktops without creating separate versions for each device. You write one page, and it rearranges itself to fit any screen."
        ],
        lists: [
            {
                title: 'Viewport Meta Tag',
                definitions: [
                    "The viewport meta tag is an HTML element that instructs the browser how to control the page's dimensions and scaling on different devices.",
                    "The viewport meta tag is a <meta> element placed in the document <head> with name='viewport'. It sets the layout viewport width to match the device's visual viewport and defines initial zoom, minimum/maximum scale, and whether user scaling is allowed. The most common value is content='width=device-width, initial-scale=1.0'.",
                    "The viewport meta tag is a small line of code you put in the head of your HTML page to tell mobile browsers, 'Please use the device's actual screen width and don't zoom out to show the whole desktop layout.' Without it, phones will pretend the screen is about 980 pixels wide and your responsive design won't work."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of the viewport meta tag",
                                    code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
                                    explanations: [
                                        "name='viewport' identifies the meta tag as controlling the viewport.",
                                        "content contains a comma-separated list of properties: width, initial-scale, minimum-scale, maximum-scale, user-scalable.",
                                        "width=device-width sets the layout viewport width to the device's CSS pixel width.",
                                        "initial-scale=1.0 sets the initial zoom factor to 1 (no zoom)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Basic responsive page with viewport meta tag and a media query",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <!-- This viewport meta tag is essential for responsive design -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Viewport Example</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Responsive Heading</h1>
    <p>This text will be larger on bigger screens.</p>
</body>
</html>`,
                                        explanations: [
                                            "The viewport meta tag tells the mobile browser to use the actual device width.",
                                            "The CSS file will contain a media query that changes font size at 600px."
                                        ]
                                    },
                                    {
                                        description: "CSS",
                                        code: `/* Base styles for all screens */
body {
    font-family: sans-serif;
    padding: 1rem;
}

/* Media query activates when viewport width is at least 600px */
@media (min-width: 600px) {
    h1 {
        font-size: 2.5rem;
    }
    p {
        font-size: 1.25rem;
    }
}`,
                                        explanations: [
                                            "Without the viewport meta tag, many phones would render this at a 980px width and the media query might activate incorrectly.",
                                            "With the meta tag, the phone's actual width (e.g., 375px) is used, so the mobile styles apply first."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `On a phone (width < 600px): h1 uses default size, p uses default size.
On a tablet or desktop (width >= 600px): h1 font-size becomes 2.5rem, p becomes 1.25rem.`,
                                    explanations: [
                                        "The media query triggers only when the viewport is at least 600px wide.",
                                        "The viewport meta tag ensures that the phone reports its true width, so the query works correctly."
                                    ]
                                },
                                explanations: [
                                    "This example shows the minimal setup needed for a responsive page.",
                                    "The viewport meta tag must be included before any CSS media queries can work reliably on mobile."
                                ]
                            },
                            {
                                description: "Viewport tag with accessibility-friendly properties",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0">`,
                                        explanations: [
                                            "minimum-scale=1.0 prevents the page from being initially zoomed out below 100% but still allows user zooming.",
                                            "This is acceptable, though not usually necessary if initial-scale is set."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Page loads at 100% zoom and user can zoom in if needed.`,
                                    explanations: [
                                        "The page remains accessible because zooming is not disabled."
                                    ]
                                },
                                explanations: [
                                    "Avoid maximum-scale=1.0 or user-scalable=no because they harm users with low vision."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Every modern responsive website includes <meta name='viewport' content='width=device-width, initial-scale=1.0'>.",
                            "E-commerce sites use the viewport meta tag so product grids and navigation adapt to phone widths.",
                            "News websites rely on it to prevent text from appearing too small on mobile devices."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "Missing viewport meta tag",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<head>
    <meta charset="UTF-8">
    <title>No Viewport</title>
</head>`,
                                        explanations: [
                                            "Mobile browsers will default to a layout width around 980px, causing the page to be zoomed out and unreadable.",
                                            "Media queries using max-width will not match the true device width."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>With Viewport</title>
</head>`,
                                        explanations: [
                                            "Adding the viewport meta tag fixes the layout width and zoom level."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always test on a real mobile device or use browser device emulation to see the difference."
                                ]
                            },
                            {
                                description: "Disabling user scaling",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">`,
                                        explanations: [
                                            "This prevents users from zooming, which is a WCAG failure and poor accessibility practice."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
                                        explanations: [
                                            "Omit maximum-scale and user-scalable to allow zooming."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Accessibility guidelines require that users be able to resize text or zoom the page."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs - Viewport meta tag - https://developer.mozilla.org/en-US/docs/Web/HTML/Viewport_meta_tag",
                            "W3C CSS Device Adaptation (obsolete) - https://www.w3.org/TR/css-device-adapt-1/",
                            "Google Web Fundamentals - Responsive Web Design Basics - https://web.dev/responsive-web-design-basics/"
                        ]
                    }
                ]
            },
            {
                title: 'Media Queries',
                definitions: [
                    "CSS Media Queries are conditional rules that apply styles only when certain conditions about the device or viewport are met, such as width, height, orientation, or resolution.",
                    "A media query is a logical expression consisting of an optional media type (e.g., screen, print) and one or more media features (e.g., min-width, max-width, orientation) combined with logical operators (and, not, only). The @media at-rule encloses a block of CSS that is applied only when the expression evaluates to true.",
                    "Media queries are like 'if statements' for CSS. You write a condition, like 'if the screen is wider than 600 pixels', and then put styles inside curly braces. Those styles will only be used when that condition is true."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of a media query",
                                    code: `@media [media-type] [and (media-feature)] {
    /* CSS rules */
}`,
                                    explanations: [
                                        "@media is the at-rule that begins a media query.",
                                        "media-type (optional) can be screen, print, speech, or all.",
                                        "media-feature is a condition like (min-width: 600px) or (orientation: landscape).",
                                        "Multiple features can be combined with 'and'.",
                                        "The CSS block inside curly braces is applied only if the query is true."
                                    ]
                                },
                                {
                                    description: "Common media query examples",
                                    code: `/* Mobile-first: applies when viewport width is at least 768px */
@media (min-width: 768px) {
    .container {
        max-width: 720px;
    }
}

/* Desktop-first: applies when viewport width is at most 600px */
@media (max-width: 600px) {
    .sidebar {
        display: none;
    }
}

/* Combined with orientation */
@media (min-width: 600px) and (orientation: landscape) {
    .gallery {
        grid-template-columns: repeat(3, 1fr);
    }
}`,
                                    explanations: [
                                        "min-width queries add styles as the viewport grows.",
                                        "max-width queries add styles as the viewport shrinks.",
                                        "Combining features with 'and' requires both to be true."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Mobile-first responsive layout with three breakpoints",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<div class="container">
    <header class="header">Header</header>
    <main class="content">Content</main>
    <aside class="sidebar">Sidebar</aside>
    <footer class="footer">Footer</footer>
</div>`,
                                        explanations: [
                                            "A simple grid-like layout with header, main content, sidebar, and footer."
                                        ]
                                    },
                                    {
                                        description: "CSS",
                                        code: `/* Base styles for mobile */
.container {
    display: flex;
    flex-direction: column;
}
.header, .footer {
    background: #333;
    color: white;
    padding: 1rem;
    text-align: center;
}
.content {
    padding: 1rem;
}
.sidebar {
    background: #f0f0f0;
    padding: 1rem;
}

/* Tablet: 768px and up */
@media (min-width: 768px) {
    .container {
        flex-direction: row;
        flex-wrap: wrap;
    }
    .header, .footer {
        flex: 1 0 100%;
    }
    .content {
        flex: 2;
    }
    .sidebar {
        flex: 1;
    }
}

/* Desktop: 1024px and up */
@media (min-width: 1024px) {
    .container {
        max-width: 1200px;
        margin: 0 auto;
    }
    .content {
        flex: 3;
    }
}`,
                                        explanations: [
                                            "Base styles stack all sections vertically for mobile.",
                                            "At 768px, flex-direction changes to row and sections wrap; header/footer take full width.",
                                            "At 1024px, container is centered and content gets more space."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `On a phone (<768px): Header, Content, Sidebar, Footer stacked vertically.
On a tablet (768px–1023px): Header full width, Content and Sidebar side by side, Footer full width.
On a desktop (>=1024px): Same as tablet but container is centered with max-width and content is wider.`,
                                    explanations: [
                                        "The min-width queries progressively enhance the layout.",
                                        "Each breakpoint only adjusts properties that need changing, keeping CSS DRY."
                                    ]
                                },
                                explanations: [
                                    "This mobile-first approach starts with a simple stacked layout and adds complexity for larger screens.",
                                    "Breakpoints are chosen based on content, not specific device sizes."
                                ]
                            },
                            {
                                description: "Using orientation and resolution queries",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<div class="banner">
    <h1>Welcome</h1>
</div>`,
                                        explanations: [
                                            "A simple banner element."
                                        ]
                                    },
                                    {
                                        description: "CSS",
                                        code: `/* Landscape orientation */
@media (orientation: landscape) {
    .banner {
        background: linear-gradient(to right, #1e90ff, #00bfff);
    }
}

/* High-resolution screens (e.g., Retina) */
@media (min-resolution: 2dppx) {
    .banner h1 {
        text-shadow: 0 0 5px rgba(0,0,0,0.3);
    }
}`,
                                        explanations: [
                                            "Orientation query targets landscape mode.",
                                            "Resolution query targets high-DPI displays, often used for hi-res images but here for subtle styling."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `In landscape mode, the banner shows a blue gradient.
On Retina or high-DPI screens, the heading has a subtle text shadow.`,
                                    explanations: [
                                        "Orientation and resolution are independent of width and height.",
                                        "These queries demonstrate media features beyond width."
                                    ]
                                },
                                explanations: [
                                    "Media queries can test many device capabilities.",
                                    "Use resolution queries primarily to serve high-resolution images, not for styling text."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Every responsive navigation bar uses media queries to switch between a horizontal menu and a hamburger menu.",
                            "Grid galleries use media queries to change the number of columns from 1 to 2 to 3 as the viewport widens.",
                            "E-commerce product pages hide sidebar filters behind a collapsible panel on mobile using max-width queries.",
                            "Print stylesheets use @media print to hide navigation and advertisements."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "Missing parentheses around media feature",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `@media min-width: 600px {
    .box { display: none; }
}`,
                                        explanations: [
                                            "Media features must be wrapped in parentheses. This will cause a CSS parse error."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `@media (min-width: 600px) {
    .box { display: none; }
}`,
                                        explanations: [
                                            "Parentheses are required around the feature and its value."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always validate CSS syntax with browser dev tools or a linter."
                                ]
                            },
                            {
                                description: "Using min-width and max-width together incorrectly",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `@media (min-width: 600px) and (max-width: 600px) {
    .element { color: red; }
}`,
                                        explanations: [
                                            "This query can never be true because the viewport width cannot be both >=600px and <=600px unless exactly 600px, and even then both inclusive but min-width:600px and max-width:600px would match only exactly 600px but most devices have fractional widths.",
                                            "The condition is logically impossible for a single viewport except at exactly 600.0px which rarely occurs."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `@media (min-width: 600px) and (max-width: 1200px) {
    .element { color: red; }
}`,
                                        explanations: [
                                            "This range is valid: width between 600px and 1200px inclusive."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure ranges do not overlap incorrectly or become impossible."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs - Using media queries - https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries/Using_media_queries",
                            "W3C Media Queries Level 4 - https://www.w3.org/TR/mediaqueries-4/",
                            "W3C Media Queries Level 5 - https://www.w3.org/TR/mediaqueries-5/"
                        ]
                    }
                ]
            },
            {
                title: 'Fluid Layouts with Flexbox',
                definitions: [
                    "Flexbox is a one-dimensional CSS layout model that distributes space along a single axis (row or column) and allows items to grow, shrink, and align responsively.",
                    "Flexbox, or the Flexible Box Layout Module, defines a flex container and flex items. The container controls direction (flex-direction), wrapping (flex-wrap), alignment (justify-content, align-items), and item sizing (flex-grow, flex-shrink, flex-basis). It solves many classic layout problems without floats or positioning.",
                    "Flexbox is a set of CSS rules that makes it easy to arrange boxes in a row or column and let them automatically adjust their size and position when the screen changes. You turn a parent element into a 'flex container', and its children become 'flex items' that can stretch, shrink, or wrap."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for a flex container and item",
                                    code: `.container {
    display: flex;
    flex-direction: row; /* row | row-reverse | column | column-reverse */
    flex-wrap: wrap;     /* nowrap | wrap | wrap-reverse */
    justify-content: flex-start; /* flex-start | flex-end | center | space-between | space-around | space-evenly */
    align-items: stretch; /* stretch | flex-start | flex-end | center | baseline */
}

.item {
    flex: 1 1 auto; /* grow shrink basis */
}`,
                                    explanations: [
                                        "display: flex makes the element a flex container.",
                                        "flex-direction sets the main axis direction.",
                                        "flex-wrap allows items to wrap onto multiple lines.",
                                        "justify-content aligns items along the main axis.",
                                        "align-items aligns items along the cross axis.",
                                        "The flex shorthand sets grow, shrink, and basis in one declaration."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Responsive navigation bar using flexbox",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<nav class="navbar">
    <div class="logo">Logo</div>
    <ul class="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
    </ul>
</nav>`,
                                        explanations: [
                                            "A typical navigation bar with a logo and a list of links."
                                        ]
                                    },
                                    {
                                        description: "CSS",
                                        code: `/* Base styles */
.navbar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background: #222;
}
.logo {
    color: white;
    font-size: 1.5rem;
}
.nav-links {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin: 0;
    padding: 0;
}
.nav-links a {
    color: white;
    text-decoration: none;
    padding: 0.5rem;
    display: block;
}

/* On small screens, stack vertically */
@media (max-width: 600px) {
    .navbar {
        flex-direction: column;
        align-items: stretch;
    }
    .nav-links {
        flex-direction: column;
        align-items: center;
    }
}`,
                                        explanations: [
                                            "The navbar is a flex container with space-between to push logo left and links right.",
                                            "flex-wrap: wrap allows items to wrap on smaller screens.",
                                            "At max-width 600px, flex-direction changes to column and links stack vertically."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `On desktop: Logo on left, navigation links on right in a row.
On mobile (<600px): Logo on top, links stacked vertically centered.`,
                                    explanations: [
                                        "Flexbox enables both horizontal and vertical alignment without floats.",
                                        "The media query changes the flex-direction to adapt to narrow widths."
                                    ]
                                },
                                explanations: [
                                    "This is a common responsive navigation pattern.",
                                    "Using flex-wrap and media query ensures usability on all devices."
                                ]
                            },
                            {
                                description: "Card layout with equal heights and wrapping",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<div class="card-container">
    <div class="card">Card 1</div>
    <div class="card">Card 2 with longer text that will wrap and affect height.</div>
    <div class="card">Card 3</div>
</div>`,
                                        explanations: [
                                            "Three card elements with varying content lengths."
                                        ]
                                    },
                                    {
                                        description: "CSS",
                                        code: `.card-container {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
}
.card {
    flex: 1 1 200px; /* grow, shrink, basis */
    background: #f5f5f5;
    padding: 1rem;
    border: 1px solid #ddd;
    border-radius: 8px;
}`,
                                        explanations: [
                                            "display: flex and flex-wrap: wrap create a responsive grid of cards.",
                                            "flex: 1 1 200px means each card starts at 200px, can grow to fill space, and can shrink below 200px if needed.",
                                            "gap adds consistent spacing between cards."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `On a wide screen, all three cards appear in one row with equal widths.
On a narrower screen, cards wrap onto multiple rows.
All cards in the same row have equal height regardless of content.`,
                                    explanations: [
                                        "Flex items stretch to match the height of the tallest item in the row by default (align-items: stretch).",
                                        "flex-basis 200px determines when wrapping occurs: if the container can't fit another 200px card, it wraps."
                                    ]
                                },
                                explanations: [
                                    "This pattern is ideal for product listings, articles, or any content cards.",
                                    "Equal heights improve visual alignment."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Navigation bars and menus that switch between horizontal and vertical layouts.",
                            "Card grids and product listings with equal heights.",
                            "Form layouts where labels and inputs align responsively.",
                            "Footer columns that stack on mobile and spread horizontally on desktop.",
                            "Centering content both vertically and horizontally with minimal code."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "Forgetting to set display: flex on the parent",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `.container {
    justify-content: center;
}
.item {
    flex: 1;
}`,
                                        explanations: [
                                            "Without display: flex, the container is not a flex container, so justify-content and flex properties on items have no effect."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `.container {
    display: flex;
    justify-content: center;
}
.item {
    flex: 1;
}`,
                                        explanations: [
                                            "Add display: flex to the parent to activate flexbox."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Flex properties only apply within a flex formatting context."
                                ]
                            },
                            {
                                description: "Using flex-basis without understanding flex-shrink",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `.item {
    flex-basis: 200px;
}`,
                                        explanations: [
                                            "By default, flex-shrink is 1, so items can shrink below 200px if container space is insufficient. This may break intended sizes."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `.item {
    flex: 0 0 200px; /* no grow, no shrink, basis 200px */
}`,
                                        explanations: [
                                            "Setting flex-shrink to 0 prevents the item from shrinking below its basis, if that is the intended behavior."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand the default values: flex-grow:0, flex-shrink:1, flex-basis:auto."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs - CSS Flexible Box Layout - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout",
                            "W3C CSS Flexible Box Layout Module Level 1 - https://www.w3.org/TR/css-flexbox-1/",
                            "CSS-Tricks - A Complete Guide to Flexbox - https://css-tricks.com/snippets/css/a-guide-to-flexbox/"
                        ]
                    }
                ]
            },
            {
                title: 'Responsive Images and Media',
                definitions: [
                    "Responsive images are techniques that allow images and other media to adapt their size, resolution, or source file based on the viewport and device capabilities.",
                    "Responsive images use HTML attributes such as srcset, sizes, and the <picture> element to provide multiple image sources with different resolutions or crops. CSS properties like max-width: 100%; height: auto; and object-fit control how the image fits within its container. The browser selects the most appropriate source based on viewport width, device pixel ratio, and other factors.",
                    "Responsive images mean your pictures automatically resize and choose the best file to load so they don't look blurry on phones or waste data on huge downloads. You provide a few versions of an image, and the browser picks the right one."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic responsive image with srcset and sizes",
                                    code: `<img src="small.jpg"
     srcset="small.jpg 400w,
             medium.jpg 800w,
             large.jpg 1600w"
     sizes="(max-width: 600px) 100vw,
            (max-width: 1200px) 50vw,
            33vw"
     alt="A responsive example">`,
                                    explanations: [
                                        "srcset provides three image files with their intrinsic widths (400w, 800w, 1600w).",
                                        "sizes tells the browser how wide the image will be displayed at different viewport widths: full viewport width up to 600px, half up to 1200px, one-third beyond.",
                                        "The browser calculates which image is most appropriate based on current viewport and device pixel ratio.",
                                        "src is a fallback for browsers that don't support srcset."
                                    ]
                                },
                                {
                                    description: "Using <picture> for art direction",
                                    code: `<picture>
    <source media="(max-width: 600px)" srcset="mobile-crop.jpg">
    <source media="(min-width: 601px)" srcset="desktop-crop.jpg">
    <img src="fallback.jpg" alt="Art directed image">
</picture>`,
                                    explanations: [
                                        "The first <source> with media max-width 600px applies to small screens.",
                                        "The second source applies to larger screens.",
                                        "The <img> is required as fallback and provides alt text."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Fluid image that scales with its container",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<div class="image-container">
    <img src="photo.jpg" alt="A scenic landscape" class="responsive-img">
</div>`,
                                        explanations: [
                                            "A container div holding an image."
                                        ]
                                    },
                                    {
                                        description: "CSS",
                                        code: `.image-container {
    max-width: 600px;
    margin: 0 auto;
}
.responsive-img {
    max-width: 100%;
    height: auto;
    display: block;
}`,
                                        explanations: [
                                            "max-width: 100% ensures the image never exceeds the container width.",
                                            "height: auto maintains aspect ratio.",
                                            "display: block removes inline gap below image."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `If the container is 600px wide, the image displays at its natural width (if <=600px) or scales down to 600px.
On a smaller viewport, the image shrinks proportionally.`,
                                    explanations: [
                                        "The image scales down but never upscales beyond intrinsic size.",
                                        "The aspect ratio remains intact."
                                    ]
                                },
                                explanations: [
                                    "This is the most basic responsive image technique and works for all media (video, iframes, etc.)."
                                ]
                            },
                            {
                                description: "Resolution switching with srcset and sizes",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<img src="image-400.jpg"
     srcset="image-400.jpg 400w,
             image-800.jpg 800w,
             image-1200.jpg 1200w"
     sizes="(max-width: 600px) 100vw,
            (max-width: 1000px) 50vw,
            33vw"
     alt="Responsive resolution image">`,
                                        explanations: [
                                            "Three versions of the same image at different resolutions.",
                                            "sizes declares the image will occupy full viewport width up to 600px, half up to 1000px, one-third beyond."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `On a phone with viewport 375px and DPR 2, the browser likely chooses image-800.jpg (needs 375*2=750px width).
On a desktop with viewport 1200px, the image width is 33vw = 400px, DPR 1, so browser chooses image-400.jpg.`,
                                    explanations: [
                                        "The browser calculates the required pixel width based on sizes and DPR, then selects the smallest srcset candidate that satisfies it.",
                                        "This optimizes download size while maintaining sharpness."
                                    ]
                                },
                                explanations: [
                                    "Resolution switching is ideal for photographs where the same image composition works across devices."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "E-commerce product images use srcset to serve different resolutions based on screen size.",
                            "News articles use <picture> to show a tight crop on mobile and a wide shot on desktop.",
                            "Background images in CSS use media queries to change image files for performance.",
                            "Video elements can be made responsive with max-width: 100% and aspect-ratio."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "Missing height: auto leading to distorted images",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `.responsive-img {
    max-width: 100%;
    /* missing height: auto */
}`,
                                        explanations: [
                                            "Without height: auto, the browser may keep the original height attribute value, causing vertical distortion or extra space."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `.responsive-img {
    max-width: 100%;
    height: auto;
}`,
                                        explanations: [
                                            "height: auto preserves the aspect ratio when width changes."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always pair max-width: 100% with height: auto for images."
                                ]
                            },
                            {
                                description: "Incorrect sizes attribute causes wrong image selection",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<img src="small.jpg"
     srcset="small.jpg 400w, large.jpg 1600w"
     sizes="100vw">`,
                                        explanations: [
                                            "sizes='100vw' tells the browser the image is full viewport width on all screens, even if it's actually only 50vw in the layout.",
                                            "The browser may download a much larger image than necessary."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `<img src="small.jpg"
     srcset="small.jpg 400w, large.jpg 1600w"
     sizes="(max-width: 600px) 100vw, 50vw">`,
                                        explanations: [
                                            "sizes accurately reflects the image's displayed width at different breakpoints."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The sizes attribute must match the CSS layout; use exact viewport units."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs - Responsive images - https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images",
                            "W3C HTML Specification - srcset and sizes - https://html.spec.whatwg.org/multipage/images.html#srcset-attributes",
                            "web.dev - Serve responsive images - https://web.dev/serve-responsive-images/"
                        ]
                    }
                ]
            },
            {
                title: 'CSS Grid Layout',
                definitions: [
                    "CSS Grid Layout is a two-dimensional layout system that allows precise control over rows and columns, enabling complex responsive designs without hacks.",
                    "CSS Grid Layout defines a grid container and grid items. The container uses display: grid to establish a grid formatting context. Rows and columns are defined with grid-template-rows, grid-template-columns, and grid-template-areas. Items are placed into grid cells and can span multiple rows or columns. Functions like repeat(), minmax(), and fr units create flexible tracks that adapt to available space.",
                    "CSS Grid is like a table layout but much more powerful. You define rows and columns on a parent, and its children automatically arrange themselves into cells. You can make cells span multiple rows or columns, and you can change the entire layout at different screen sizes with media queries."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for a grid container",
                                    code: `.grid-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: auto;
    gap: 1rem;
}`,
                                    explanations: [
                                        "display: grid establishes the grid container.",
                                        "grid-template-columns defines three equal columns using repeat(3, 1fr).",
                                        "grid-template-rows: auto means row height is determined by content.",
                                        "gap sets both row and column gaps."
                                    ]
                                },
                                {
                                    description: "Using grid-template-areas for layout",
                                    code: `.grid-container {
    display: grid;
    grid-template-areas:
        "header header header"
        "sidebar content content"
        "footer footer footer";
    grid-template-columns: 200px 1fr;
    grid-template-rows: auto 1fr auto;
}`,
                                    explanations: [
                                        "Each string represents a row; each word is a named area.",
                                        "Multiple cells with the same name create a spanned area.",
                                        "grid-template-columns and rows can be specified alongside areas."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Responsive photo gallery using auto-fit and minmax",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<div class="gallery">
    <img src="photo1.jpg" alt="Photo 1">
    <img src="photo2.jpg" alt="Photo 2">
    <img src="photo3.jpg" alt="Photo 3">
    <img src="photo4.jpg" alt="Photo 4">
    <img src="photo5.jpg" alt="Photo 5">
    <img src="photo6.jpg" alt="Photo 6">
</div>`,
                                        explanations: [
                                            "A container with six images."
                                        ]
                                    },
                                    {
                                        description: "CSS",
                                        code: `.gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 10px;
}
.gallery img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}`,
                                        explanations: [
                                            "grid-template-columns uses auto-fit and minmax(150px, 1fr).",
                                            "auto-fit creates as many columns as fit, each at least 150px and at most 1fr of remaining space.",
                                            "object-fit: cover ensures images fill their cells without distortion."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `On a wide screen, the gallery may show 6 columns; on a tablet 3-4 columns; on a phone 1-2 columns.
All columns are equal width and responsive.`,
                                    explanations: [
                                        "auto-fit automatically calculates the number of columns based on container width and minmax.",
                                        "No media queries are needed for this fluid pattern."
                                    ]
                                },
                                explanations: [
                                    "The auto-fit/minmax pattern is a modern, concise way to create responsive grids."
                                ]
                            },
                            {
                                description: "Page layout with grid-template-areas and media query",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<div class="page">
    <header class="header">Header</header>
    <nav class="sidebar">Sidebar</nav>
    <main class="content">Main Content</main>
    <footer class="footer">Footer</footer>
</div>`,
                                        explanations: [
                                            "A typical page structure with header, sidebar, main content, and footer."
                                        ]
                                    },
                                    {
                                        description: "CSS",
                                        code: `.page {
    display: grid;
    grid-template-areas:
        "header header"
        "sidebar content"
        "footer footer";
    grid-template-columns: 200px 1fr;
    grid-template-rows: auto 1fr auto;
    min-height: 100vh;
}
.header { grid-area: header; background: #333; color: white; padding: 1rem; }
.sidebar { grid-area: sidebar; background: #f0f0f0; padding: 1rem; }
.content { grid-area: content; padding: 1rem; }
.footer { grid-area: footer; background: #333; color: white; padding: 1rem; text-align: center; }

/* Mobile layout */
@media (max-width: 600px) {
    .page {
        grid-template-areas:
            "header"
            "content"
            "sidebar"
            "footer";
        grid-template-columns: 1fr;
        grid-template-rows: auto;
    }
}`,
                                        explanations: [
                                            "The desktop layout uses a two-column grid with header and footer spanning both.",
                                            "The media query redefines grid-template-areas to stack all sections vertically on small screens.",
                                            "Each item is assigned to an area using grid-area."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `On desktop: header at top full width, sidebar left, content right, footer bottom.
On mobile: header, content, sidebar, footer stacked in one column.`,
                                    explanations: [
                                        "Grid-template-areas makes layout changes at breakpoints extremely readable.",
                                        "No need to change HTML order."
                                    ]
                                },
                                explanations: [
                                    "This pattern is ideal for application shells and admin dashboards."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Dashboard layouts with fixed sidebar and flexible main content.",
                            "Image galleries that automatically fill available space.",
                            "Complex magazine-style layouts with overlapping elements.",
                            "Form layouts with aligned labels and inputs.",
                            "Responsive card grids replacing older float-based grids."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "Using grid properties on a flex container",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `.container {
    display: flex;
    grid-template-columns: 1fr 1fr;
}`,
                                        explanations: [
                                            "grid-template-columns has no effect because display is flex, not grid.",
                                            "CSS properties are ignored."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `.container {
    display: grid;
    grid-template-columns: 1fr 1fr;
}`,
                                        explanations: [
                                            "Change display to grid to use grid template properties."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure the container has display: grid before using grid properties."
                                ]
                            },
                            {
                                description: "Confusion between auto-fit and auto-fill",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
}`,
                                        explanations: [
                                            "auto-fill creates empty tracks even if there are not enough items, leaving extra space at the end.",
                                            "This may not be desired if you want items to stretch to fill the row."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
}`,
                                        explanations: [
                                            "auto-fit collapses empty tracks and stretches existing items to fill the container."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Use auto-fit when you want items to expand; auto-fill when you want fixed track count based on space."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs - CSS Grid Layout - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout",
                            "W3C CSS Grid Layout Module Level 1 - https://www.w3.org/TR/css-grid-1/",
                            "CSS-Tricks - A Complete Guide to Grid - https://css-tricks.com/snippets/css/complete-guide-grid/"
                        ]
                    }
                ]
            },
            {
                title: 'Responsive Typography and Spacing',
                definitions: [
                    "Responsive typography and spacing involve using relative CSS units and viewport-based sizing to ensure text and spacing scale appropriately across different screen sizes.",
                    "Responsive typography uses units like rem, em, vw, vh, and percentages instead of fixed pixels. The root font-size is often set as a percentage or using clamp() to create fluid scaling. Spacing (padding, margin, gap) also uses relative units so proportions are maintained. Media queries may adjust root font-size at breakpoints.",
                    "Responsive typography means making text and the space around it bigger on large screens and smaller on phones, automatically. You use units that are relative to something else, like the screen width or the root font size, so everything scales together."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for fluid font size with clamp()",
                                    code: `html {
    font-size: 100%; /* browser default 16px */
}
h1 {
    font-size: clamp(1.5rem, 1rem + 2vw, 3rem);
}`,
                                    explanations: [
                                        "clamp() takes a minimum value, a preferred value, and a maximum value.",
                                        "The preferred value '1rem + 2vw' allows the font size to grow with viewport width.",
                                        "The result is clamped between 1.5rem (24px) and 3rem (48px)."
                                    ]
                                },
                                {
                                    description: "Using viewport units for spacing",
                                    code: `.section {
    padding: 5vh 5vw;
    margin-bottom: 3rem;
}`,
                                    explanations: [
                                        "5vh and 5vw create padding proportional to viewport height and width.",
                                        "Using vh/vw for spacing can be problematic on extreme aspect ratios; prefer rem or percentages for most cases."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Fluid typography with clamp() and no media queries",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<h1>Fluid Heading</h1>
<p>This paragraph has a fluid font size that adjusts smoothly between a minimum and maximum.</p>`,
                                        explanations: [
                                            "Simple content to demonstrate fluid scaling."
                                        ]
                                    },
                                    {
                                        description: "CSS",
                                        code: `h1 {
    font-size: clamp(2rem, 1rem + 3vw, 4rem);
    line-height: 1.2;
}
p {
    font-size: clamp(1rem, 0.8rem + 0.5vw, 1.25rem);
}`,
                                        explanations: [
                                            "The h1 font size grows with viewport width but never below 2rem or above 4rem.",
                                            "The paragraph scales similarly with a smaller range.",
                                            "No media queries are needed; the clamp function handles all widths."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `On a phone (375px viewport): h1 ~ 2.3rem, p ~ 0.99rem.
On a desktop (1440px viewport): h1 ~ 3.6rem, p ~ 1.2rem.`,
                                    explanations: [
                                        "The preferred value includes vw so font size increases as viewport width increases.",
                                        "Clamp ensures the text never becomes too small or too large."
                                    ]
                                },
                                explanations: [
                                    "This is a modern, elegant solution for responsive typography without breakpoints."
                                ]
                            },
                            {
                                description: "Responsive spacing with rem and media query",
                                codeExamples: [
                                    {
                                        description: "HTML",
                                        code: `<section class="card">
    <h2>Card Title</h2>
    <p>Some card content.</p>
</section>`,
                                        explanations: [
                                            "A card component."
                                        ]
                                    },
                                    {
                                        description: "CSS",
                                        code: `:root {
    --space-unit: 1rem;
}
.card {
    padding: var(--space-unit);
    margin-bottom: var(--space-unit);
}
@media (min-width: 768px) {
    :root {
        --space-unit: 1.5rem;
    }
}
@media (min-width: 1200px) {
    :root {
        --space-unit: 2rem;
    }
}`,
                                        explanations: [
                                            "Define a custom property --space-unit as the base spacing.",
                                            "The card uses this variable for padding and margin.",
                                            "Media queries increase --space-unit at larger breakpoints, scaling all spacing consistently."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `On mobile: padding and margin = 1rem (16px).
On tablet: 1.5rem (24px).
On desktop: 2rem (32px).`,
                                    explanations: [
                                        "Changing a single variable scales all related spacing uniformly.",
                                        "Using rem ensures user font settings are respected."
                                    ]
                                },
                                explanations: [
                                    "Custom properties combined with media queries offer powerful, maintainable responsive design."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Blog articles use fluid typography so reading line lengths remain optimal on all devices.",
                            "E-commerce product cards adjust padding and gaps using rem-based custom properties.",
                            "Landing pages use clamp() for large hero headings to look balanced from phone to widescreen.",
                            "Design systems define spacing scales in rem units for consistent responsive behavior."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "Using vw for body text without a minimum",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `p {\n    font-size: 2vw;\n}`,
                                        explanations: ["On a small phone (320px), 2vw = 6.4px, which is unreadable.","No minimum size protection."]
                                    },
                                    {
                                        description: "Correct",
                                        code: `p {\n    font-size: clamp(1rem, 1rem + 1vw, 1.5rem);\n}`,
                                        explanations: ["Clamp ensures the font never drops below 1rem (16px)."]
                                    }
                                ],
                                explanations: ["Always ensure text remains readable at the smallest expected viewport."]
                            },
                            {
                                description: "Misunderstanding em vs rem",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `.parent {
    font-size: 20px;
}
.child {
    font-size: 2em; /* 40px */
    padding: 1em; /* 40px because em refers to current font-size */
}`,
                                        explanations: [
                                            "Padding using em is relative to the element's own font-size, which may be larger than expected.",
                                            "This can cause inconsistent spacing if font-size changes."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `.parent {
    font-size: 20px;
}
.child {
    font-size: 2rem; /* 32px if root is 16px */
    padding: 1rem;   /* 16px */
}`,
                                        explanations: [
                                            "Using rem for both font-size and padding decouples them from parent font-size and ensures consistent spacing."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Use rem for global sizing and spacing; use em for component-relative scaling."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs - CSS values and units - https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Values_and_units",
                            "MDN Web Docs - clamp() - https://developer.mozilla.org/en-US/docs/Web/CSS/clamp",
                            "web.dev - Responsive typography with clamp() - https://web.dev/fluid-typography/"
                        ]
                    }
                ]
            }
        ]
    }
]