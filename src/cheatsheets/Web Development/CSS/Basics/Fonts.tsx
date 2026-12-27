import styled from "styled-components";
import { type Components } from "../../../../components/Documentation"

const p1: React.ReactNode = <>
    <p id="p1">This is Paragraph 1</p>
    <p id="p2">This is Paragraph 2</p>
    <p id="p3">This is Paragraph 3</p>
    <p id="p4">This is Paragraph 4</p>
    <p id="p5">This is Paragraph 5</p>
</>

const ffam: string = `#p1 { font-family: "TImes New Roman", serif }
#p2 { font-family: Arial, sans-serif }
#p3 { font-family: "Courier New", monospace }
#p4 { font-family: "Comic Sans MS", cursive }
#p5 { font-family: 'Brush Script MT', fantasy }`
const FF1 = styled.div`${ffam}`

const fsize: string = `#p1 { font-size: 16px }
#p2 { font-size: 1.5em }
#p3 { font-size: 120% }
#p4 { font-size: larger }
#p5 { font-size: smaller }`
const FF2 = styled.div`${fsize}`

const p2: React.ReactNode = <>
    <p id="p1">This is Paragraph 1 (font-style: normal)</p>
    <p id="p2">This is Paragraph 2 (font-style: italic)</p>
    <p id="p3">This is Paragraph 3 (font-style: oblique)</p>
</>

const fstyle: string = `#p1 { font-style: normal;  /* Default */ }
#p2 { font-style: italic;  /* Italic text */ }
#p3 { font-style: oblique; /* Slanted text */ }`
const FF3 = styled.div`${fstyle}`

const p3: React.ReactNode = <>
    <p id="p1">This is Paragraph 1 (font-weight: normal)</p>
    <p id="p2">This is Paragraph 2 (font-weight: bold)</p>
    <p id="p3">This is Paragraph 3 (font-weight: lighter)</p>
    <p id="p4">This is Paragraph 4 (font-weight: 100)</p>
    <p id="p5">This is Paragraph 5 (font-weight: 200)</p>
    <p id="p6">This is Paragraph 6 (font-weight: 300)</p>
    <p id="p7">This is Paragraph 7 (font-weight: 400)</p>
    <p id="p8">This is Paragraph 8 (font-weight: 500)</p>
    <p id="p9">This is Paragraph 9 (font-weight: 600)</p>
    <p id="p10">This is Paragraph 10 (font-weight: 700)</p>
    <p id="p11">This is Paragraph 11 (font-weight: 800)</p>
    <p id="p12">This is Paragprah 12 (font-weight: 900)</p>
</>

const fweight: string = `#p1 { font-weight: normal}
#p2 { font-weight: bold }
#p3 { font-weight: lighter }
#p4 { font-weight: 100 }
#p5 { font-weight: 200 }
#p6 { font-weight: 300 }
#p7 { font-weight: 400 }
#p8 { font-weight: 500 }
#p9 { font-weight: 600 }
#p10 { font-weight: 700 }
#p11 { font-weight: 800 }
#p12 { font-weight: 900 }`
const FF4 = styled.div`${fweight}`



export const CSSFonts: Components[] = [
    {
        title: "What is CSS Fonts?",
        definition: `It Provides several properties to control the appearance of text, with the font-family, font-size, and font-weight properties being most common.`
    }
]

export const CSSFontFamily: Components[] = [
    {
        title: 'font-family',
        definition: `Defines the typeface of text. You can specify multiple fonts (fallbacks) in case the first one is not available.`,
        example: {
            codeExamples: [
                {
                    description: 'HTML',
                    code: `<p id="p1">This is Paragraph 1</p>
<p id="p2">This is Paragraph 2</p>
<p id="p3">This is Paragraph 3</p>
<p id="p4">This is Paragraph 4</p>
<p id="p5">This is Paragraph 5</p>`
                }, {
                    description: 'CSS',
                    code: ffam
                }
            ],
            outputExample: {outputHTML: <FF1>{p1}</FF1>}
        },
        table: {
            th: ['Font Family', 'Example'],
            td: [
                ['Serif', 'Times New Roman, Georgia'],
                ['Sans-serif', 'Arial, Helvetica'],
                ['Monospace', 'Courier New, Consolas'],
                ['Cursive', 'Brush Script MT'],
                ['Fantasy', 'Papyrus, Impact'],
            ]
        }
    }
]

export const CSSFontSize: Components[] = [
    {
        title: 'font-size',
        definition: `Defines the size of the font. Can be set in pixels (px), em, rem, percentage (%), etc.`,
        example: {
            codeExamples: [
                {
                    description: 'HTML',
                    code: `<p id="p1">This is Paragraph 1</p>
<p id="p2">This is Paragraph 2</p>
<p id="p3">This is Paragraph 3</p>
<p id="p4">This is Paragraph 4</p>
<p id="p5">This is Paragraph 5</p>`
                }, 
                {description: 'CSS', code: fsize}
            ],
            outputExample: {outputHTML: <FF2>{p1}</FF2>}
        },
    }
]


export const CSSFontStyle: Components[] = [
    {
        title: 'font-style',
        definition: `Defines whether the text is normal, italic, or oblique.`,
        example: {
            codeExamples: [
                {description: 'HTML', code: `<p id="p1">This is Paragraph 1</p>\n<p id="p2">This is Paragraph 2</p>\n<p id="p3">This is Paragraph 3</p>`}, 
                {description: 'CSS', code: fstyle}
            ], 
            outputExample: {outputHTML: <FF3>{p2}</FF3>}
        }
    }
]


export const CSSFontWeight: Components[] = [
    {
        title: 'font-weight',
        definition: `Controls the thickness of text.`,
        example: {
            codeExamples: [{description: 'CSS', code: fweight}], 
            outputExample: {outputHTML: <FF4>{p3}</FF4>}
        }
    }
]


export const CSSFontVariant: Components[] = [
    {
        title: 'font-variant',
        definition: `Used for small caps and other font variations.`,
        example: {
            codeExample: {description: 'CSS', code: `#p1 { font-variant: normal }\n#p2 { font-variant: small-caps }`},
            outputExample: {
                outputHTML: <>
                    <p style={{fontVariant: "normal"}}>This is paragraph 1 (font-variant: normal)</p>
                    <p style={{fontVariant: "small-caps"}}>This is paragraph 2 (font-variant: small-caps)</p>
                </>
            }
        }
    }
]


export const CSSFontShorthand: Components[] = [
    {
        title: 'Font Shorthand',
        definition: `You can combine multiple font properties in one line.`,
        nestedDefinition: {
            name: `Order of shorthand properties:`,
            list: [
                {name: `font-style`}, {name: `font-variant`}, {name: `font-weight`}, {name: `font-size / line-height`}, {name: `font-family`}
            ]
        },
        example: {
            codeExample: {code: `font: italic small-caps bold 16px/1.5 "Arial", sans-serif;`},
        },
    }
]
