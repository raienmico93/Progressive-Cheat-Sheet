import {type Components} from "../../../../components/Documentation"
import htmlImage from './HTML5.png'

export const HTMLImages: Components[] = [
    {
        title: 'What is HTML Image?',
        definitions: [
            `<img> tag is used to embed images.`,
            `This is an "empty" or self-closing element, meaning it does not have a closing <img> tag.`,
            `Instead of being physically inserted, images are linked to the web page, with the browser creating a holding space for them.`
        ],
        example: {
            description: 'Example using Image',
            codeExample: {code: `<img src="HTML5.png" 
     alt="HTML" 
     width="200" 
     height="200"/>`},
            outputExample: {outputHTML: <img src={htmlImage} alt="HTML5" width={200} height={200}/>}
        }
    }, {
        title: 'Image Attributes',
        table: {
            equalWidth: true,
            th: ["Attributes", "Description"],
            td: [
                ['src', 'Path to the image file (URL or relative path)'],
                ['alt', 'Alternative text for accessibility or if the image can\'t load'],
                ['width', 'Image width (in px or %)'],
                ['height', 'Image height (in px or %)']
            ]
        }
    }, {
        title: 'Absolute vs Relative Paths',
        lists: [
            {
                title: 'Absolute URL: Full path to image',
                example: {
                    codeExample: {code: `<img src="https://example.com/image.jpg" 
     alt="External image"/>`},
                }
            }, {
                title: 'Relative URL: Local project folder',
                example: {
                    codeExample: {code: `<img src="images/image.jpg" alt="External image"/>`}
                }
            }
        ]
    }, {
        title: 'Responsive Image with srcset and sizes',
        example: {
            codeExample: {code: `<img 
    src="small.jpg"
    srcset="medium.jpg 600w, large.jpg 1200w"
    sizes="(max-width: 600px) 480px, 800px"
    alt="Responsive image">`}
        }
    }, {
        title: 'Image as a Link',
        example: {
            codeExample: {code: `<a href="/html">
  <img src="HTML5.png" alt="HTML tutorial" style="width: "42px"; height: 42px"/>
</a>`},                  outputExample: {outputHTML: <img src={htmlImage} alt="HTML tutorial" style={{ width: "42px", height: "42px"}}/>}
        }
    }, {
        title: 'Image Formats',
        table: {
            equalWidth: true,
            th: ["Abbreviation", "Description", 'Extension'],
            td: [
                ['APNG', 'Animated Portable Network Graphics', '.apig'],
                ['AVIF', 'AV1 Image File Format', '.avif'],
                ['GIF', 'Graphics Interchange Format', '.gif'],
                ['ICO', 'Microsoft Icon', '.ico'],
                ['JPEG', 'Joint Photographic Expert Group</td>', '.jpg, .jpeg, .jfif, .pjpeg, .pjp'],
                ['PNG', 'Portable Network Graphics', '.png'],
                ['SVG', 'Scalable Vector Graphics', '.svg'],
                ['WebP', 'Web Picture format', '.webp']
            ]
        }
    }
]