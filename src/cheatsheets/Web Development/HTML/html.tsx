const contentProps = {
    name: "HTML",
    color: "#F06529",
}

import { lazy, Suspense } from 'react';
import { type Components } from "../../../components/Documentation";

const Topic = (topic: string, docList?: Components[]) => {
    const Content = lazy(() => import('../../../components/Content'));
    const NotFound = lazy(() => import('../../../components/NotFound'));

    return {
        topic: topic,
        get element() { return <Suspense fallback={<div>Loading...</div>}>
            {docList ? <Content title={this.topic} {...contentProps} docLists={docList}/> : <NotFound/>}
        </Suspense> }
    }
}

export const HTMLTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", HTMLIntro)}, 
            {...Topic("Editors", HTMLIntro)}, 
            {...Topic("Basic Structure", HTMLStructure)}, 
            {...Topic("Elements", HTMLInputTypes)}, 
            {...Topic("Attributes", HTMLInputTypes)}, 
            {...Topic("Global Attributes", HTMLInputTypes)}, 
            {...Topic("Comments", HTMLComments)}, 
        ]
    }, {
        chapterTitle: "Content and Formatting", topics: [
            {...Topic("Headings", HTMLHeadings)}, 
            {...Topic("Paragraphs", HTMLParagraphs)}, 
            {...Topic("Break and Horizontal", HTMLBreak)}, 
            {...Topic("Inline Formatting", HTMLTextFormatting)}, 
            {...Topic("Quotations", HTMLQuotesAndCites)}, 
            {...Topic("Code Elements", HTMLComputerCode)},
            {...Topic("Symbols & Emojis", HTMLImages)},
            {...Topic("Links", HTMLLinks)},  
            {...Topic("Lists", HTMLLists)}, 
            {...Topic("Images", HTMLImages)},
            {...Topic("Image Maps", HTMLImages)},
            {...Topic("Tables", HTMLTables)}, 
            {...Topic("Frames", HTMLEntities)},
            {...Topic("Iframes", HTMLEntities)},
        ]
    }, {
        chapterTitle: "Forms", topics: [
            {...Topic("Forms", HTMLForms)}, 
            {...Topic("Form Attributes", HTMLFormAttributes)}, 
            {...Topic("Form Control Elements", HTMLFormElements)}, 
            {...Topic("Input Types", HTMLInputTypes)},
            {...Topic("Form Validation", HTMLFormValidation)},
            {...Topic("Form Accesibility", HTMLFormAccessibility)},
            //{...Topic("Form Data Handling", HTMLInputTypes)},
        ]
    }, {
        chapterTitle: "Layouts and Integration", topics: [
            {...Topic("Block and Inline", HTMLBlockAndInline)}, 
            {...Topic("Classes and IDs", HTMLImages)},
            {...Topic("Responsiveness", HTMLFormElements)}, 
            {...Topic("Semantic Elements", HTMLInputTypes)},
            {...Topic("CSS Integration", HTMLForms)}, 
            {...Topic("JS Integration", HTMLFormValidation)},
        ]
    }, {
        chapterTitle: "Media and Graphics", topics: [
            {...Topic("Video", HTMLImages)},     // Media
            {...Topic("Audio", HTMLImages)},
            {...Topic("Embed Multimedia", HTMLImages)},
            {...Topic("SVG", HTMLImages)},       // Graphics
            {...Topic("Canvas", HTMLImages)},
        ]
    }, {
        chapterTitle: "APIs", topics: [
            {...Topic("Geolocation API", HTMLInputTypes)}, 
            {...Topic("Drag and Drop API", HTMLInputTypes)}, 
            {...Topic("Web Workers API", HTMLInputTypes)}, 
            {...Topic("WebSocket", HTMLInputTypes)},
            {...Topic("WebStorage", HTMLInputTypes)},
            {...Topic("Server Sent Events", HTMLInputTypes)},
            {...Topic("IndexDB", HTMLInputTypes)},
            {...Topic("Web CORS", HTMLInputTypes)},
            {...Topic("Web RTC", HTMLInputTypes)},
        ]
    }, {
        chapterTitle: "Advanced Features", topics: [
            {...Topic("Microdata", HTMLInputTypes)}, 
            {...Topic("MathML", HTMLInputTypes)}, 
            {...Topic("Web Messaging", HTMLInputTypes)},
            {...Topic("Custom Data Attributes", HTMLInputTypes)}, 
            {...Topic("WAI-ARIA", HTMLInputTypes)}, 
            {...Topic("Shadow DOM", HTMLInputTypes)},
            {...Topic("Templates", HTMLInputTypes)},
            {...Topic("Custom Elements", HTMLCustomElements)},
        ]
    },
]

import LayoutPage from "../../../components/Layout";

import { HTMLIntro } from './Basics/Intro'
import { HTMLStructure } from './Basics/Structure'
import { HTMLComments } from './Basics/Comments'
import { HTMLHeadings } from './Basics/Headings'
import { HTMLParagraphs } from './Basics/Paragraph'
import { HTMLBreak } from './Basics/BreakElement'
import { HTMLTextFormatting } from './Basics/TextFormatting'
import { HTMLQuotesAndCites } from './Basics/QuotationsCitations'
import { HTMLComputerCode } from './Basics/ComputerCodeElements'
import { HTMLLists } from './Basics/Lists'
import { HTMLLinks } from './Basics/Links'
import { HTMLImages } from './Basics/Images'
import { HTMLTables } from './Basics/Tables'
import { HTMLEntities } from './Basics/Entities'
import { HTMLForms } from './Forms/Forms'
import { HTMLFormAttributes } from './Forms/FormAttributes'
import { HTMLFormElements } from './Forms/FormElements'
import { HTMLInputTypes } from './Forms/InputTypes'
import { HTMLBlockAndInline } from './Basics/BlockInline'
import { HTMLCustomElements } from './Advanced/CustomElements';
import { HTMLFormValidation } from './Forms/FormValidation';
import { HTMLFormAccessibility } from './Forms/FormAccessibility';

function Page (){return <LayoutPage topics={HTMLTopics} {...contentProps}/>}
export default Page