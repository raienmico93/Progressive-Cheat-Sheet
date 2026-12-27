import { type Components } from "../../../../components/Documentation"

export const CSSIconFonts: Components[] = [
    {
        title: "What is Icon Fonts?",
        nestedDefinitions: [{
            name: `Icon fonts are fonts made of symbols/icons instead of letters. Each icon is mapped to a Unicode character and styled using CSS like text.`,
        },{
            name: `Popular libraries:`,
            list: [{name: `Font Awesome`}, {name: `Material Icons`}, {name: `Bootstrap Icons`}]
        }]
    }, {
        title: `Using Font Awesome Icons`,
        nestedDefinitions: [
            {name: `Font Awesome provides a huge library of scalable icons.`,},
            {
                name: `Common Font Awesome Classes:`,
                list: [{name: `fa-solid → Solid icons`}, {name: `fa-regular → Regular icons`}, 
                       {name: `fa-light → Light icons`}, {name: `fa-brands → Brand logos`}]
            }
        ],
        examples: [
            {
                description: `Step 1: Add Font Awesome CDN in <head>`,
                codeExample: {code: `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">`}
            }, {
                description: `Step 2: Use icons in HTML:`,
                codeExample: {code: `<i class="fa-solid fa-user"></i>  <!-- User icon -->
<i class="fa-brands fa-facebook"></i>  <!-- Facebook icon -->
<i class="fa-solid fa-heart"></i>  <!-- Heart icon -->`},
            }, {
                description: `Step 3: Style with CSS:`,
                codeExample: {code: `i {\n    color: red;\n    font-size: 24px;\n    margin: 10px;\n}`}
                            },
                        ]
                    }, {
        title: `Using Google Material Icons`,
        definition: `Google provides a library of Material Icons.`,
        examples: [
            {
                description: `Step 1: Add Google Icons CDN in <head>`,
                codeExample: {code: `<link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">`}
            }, {
                description: `Step 2: Use icons in HTML:`,
                codeExample: {code: `<i class="material-icons">home</i>  <!-- Home icon -->
<i class="material-icons">favorite</i>  <!-- Heart icon -->
<i class="material-icons">email</i>  <!-- Email icon -->`},
            }, {
                description: `Step 3: Style with CSS:`,
                codeExample: {code: `.material-icons {\n    font-size: 36px;\n    color: blue;\n}`}
            },
        ]
    }, {
        title: `Why Use Icon Fonts?`,
        definitions: [`Scalable (no pixelation)`, `Style with CSS (color, size, shadows)`, `Lightweight vs images`, `Limited compared to SVG (less flexible)`]
    }
]