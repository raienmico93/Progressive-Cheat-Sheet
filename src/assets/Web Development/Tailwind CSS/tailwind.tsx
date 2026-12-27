const contentProps = {
    name: "Tailwind CSS",
    color: "#5af",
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

export const TailwindCSSTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", TCSSIntro)}, 
            {...Topic("Installation", TCSSSetup)}, 
            {...Topic("Setup", TCSSSetup)}, 
            {...Topic("Utility-First", TCSSUtilityFirst)}, 
            {...Topic("Hover, Focus, and Other States", TCSSResponsive)}, // Core Concepts
            {...Topic("Responsive Design", TCSSResponsive)}, 
            {...Topic("Dark Mode", TCSSIntro)}, 
            {...Topic("Reusing Styles", TCSSIntro)}, 
            {...Topic("Adding Custom Styles", TCSSIntro)}, 
            {...Topic("Functions and Directives", TCSSFaD)}
        ]
    }, {
        chapterTitle: `Basic Classes`, topics: [
            {...Topic("Backgrounds", TCSSIntro)}, 
            {...Topic("Borders", TCSSIntro)}, 
            {...Topic("Spacing", TCSSIntro), subtopics: [
                {...Topic("Width", TCSSIntro)}, 
                {...Topic("Height", TCSSIntro)}, 
                {...Topic("Space Between", TCSSIntro)}, 
            ]}, 
            {...Topic("Typography", TCSSIntro), subtopics: [
                {...Topic("Font Styles", TCSSIntro)}, 
                {...Topic("Text Layout", TCSSIntro)}, 
                {...Topic("Text Spacing", TCSSIntro)}, 
                {...Topic("Text Decorations and Color", TCSSIntro)}, 
                {...Topic("Text Overflow and Wrapping", TCSSIntro)},
                {...Topic("Advanced Text and Lists", TCSSIntro)},
            ]}, 
        ]
    }, {
        chapterTitle: `Layout Classes`, topics: [
            {...Topic("Aspect Ratio", TCSSIntro)}, 
            {...Topic("Containers", TCSSIntro)}, 
            {...Topic("Columns", TCSSIntro)}, 
            {...Topic("Break After", TCSSIntro)}, 
            {...Topic("Break Before", TCSSIntro)}, 
            {...Topic("Break Inside", TCSSIntro)}, 
            {...Topic("Box Decoration Break", TCSSIntro)}, 
            {...Topic("Box Sizing", TCSSIntro)}, 
            {...Topic("Display", TCSSIntro)}, 
            {...Topic("Floats", TCSSIntro)}, 
            {...Topic("Isolation", TCSSIntro)}, 
            {...Topic("Object Fit", TCSSIntro)}, 
            {...Topic("Object Position", TCSSIntro)}, 
            {...Topic("Overflow", TCSSIntro)}, 
            {...Topic("Overscroll Behavior", TCSSIntro)}, 
            {...Topic("Position", TCSSIntro)}, 
            {...Topic("TRBL", TCSSIntro)}, 
            {...Topic("Visibility", TCSSIntro)}, 
            {...Topic("Z-index", TCSSIntro)}, 
        ]
    }, {
        chapterTitle: `Flexbox & Grid Classes`, topics: [
            {...Topic("Flexbox", TCSSIntro), subtopics: [
                {...Topic("Flex Direction", TCSSIntro)},
                {...Topic("Flex Wrap", TCSSIntro)},
                {...Topic("Flex (Item)", TCSSIntro)},
                {...Topic("Flex Grow", TCSSIntro)},
                {...Topic("Flex Shrink", TCSSIntro)},
                {...Topic("Order", TCSSIntro)},
            ]}, 
            {...Topic("Grid", TCSSIntro), subtopics: [
                {...Topic("Grid Template Columns", TCSSIntro)},
                {...Topic("Grid Column Start and End", TCSSIntro)},
                {...Topic("Grid Template Rows", TCSSIntro)},
                {...Topic("Grid Row Start and End", TCSSIntro)},
                {...Topic("Grid Auto Flow", TCSSIntro)},
                {...Topic("Grid Auto Columns", TCSSIntro)},
                {...Topic("Grid Auto Rows", TCSSIntro)},
            ]}, 
            {...Topic("Gaps", TCSSIntro)}, 
            {...Topic("Alignments", TCSSIntro)}, 
            {...Topic("Justify Content", TCSSIntro)}, 
            {...Topic("Justify Items", TCSSIntro)}, 
            {...Topic("Justify Self", TCSSIntro)}, 
            {...Topic("Alignment Content", TCSSIntro)}, 
            {...Topic("Alignment Items", TCSSIntro)},
            {...Topic("Alignment Self", TCSSIntro)},
            {...Topic("Place Content", TCSSIntro)},
            {...Topic("Place Items", TCSSIntro)},
            {...Topic("Place Self", TCSSIntro)},
        ]
    }, {
        chapterTitle: `Advanced Other Classes`, topics: [
            {...Topic("Effects", TCSSIntro)}, 
            {...Topic("Filters", TCSSIntro)}, 
            {...Topic("Tables", TCSSIntro)}, 
            {...Topic("Transitions", TCSSIntro)}, 
            {...Topic("Animations", TCSSIntro)}, 
            {...Topic("Transforms", TCSSIntro)}, 
            {...Topic("Interactivity", TCSSIntro)}, 
            {...Topic("SVG", TCSSIntro)}, 
        ]
    }, {
        chapterTitle: `Customization`, topics: [
            {...Topic("Configuration", TCSSIntro)}, 
            {...Topic("Content Configuration", TCSSIntro)}, 
            {...Topic("Theme Configuration", TCSSIntro)}, 
            {...Topic("Customizing Screens", TCSSIntro)}, 
            {...Topic("Customizing Colors", TCSSIntro)}, 
            {...Topic("Customizing Spacing", TCSSIntro)}, 
            {...Topic("Plugins", TCSSIntro)}, 
            {...Topic("Presets", TCSSIntro)}, 
        ]
    }
]

import LayoutPage from "../../../components/Layout";
import { TCSSFaD } from './basics/functions-and-directives';
import { TCSSIntro } from "./basics/intro";
import { TCSSResponsive } from './basics/responsive';
import { TCSSSetup } from './basics/setup';
import { TCSSUtilityFirst } from './basics/utility-first';

function Page (){return <LayoutPage topics={TailwindCSSTopics} {...contentProps}/>}
export default Page