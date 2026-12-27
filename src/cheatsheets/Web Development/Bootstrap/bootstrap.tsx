import { Intro } from "./Basics/intro";

const contentProps = {
    name: "Bootstrap",
    color: "#6f42c1",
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

export const BootstrapTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)}, 
            {...Topic("Setup", Intro)}, 
            {...Topic("RTL Support", Intro)}, 
            {...Topic("CSS Variables", Intro)}, 
            {...Topic("Color Modes", Intro)}, 
            {...Topic("Breakpoints", Intro)}, 
            {...Topic("Containers", Intro)},   // Layout System
            {...Topic("Flexbox", Intro)}, 
            {...Topic("Columns", Intro)}, 
            {...Topic("Gutters", Intro)}, 
            {...Topic("Grid", Intro)}, 
            {...Topic("Utilities", Intro)}, 
            {...Topic("Reboot", Intro)},       // Contet Styling
            {...Topic("Typography", Intro)}, 
            {...Topic("Images and Figures", Intro)}, 
            {...Topic("Tables", Intro)},
            {...Topic("Figures", Intro)}, 
        ]
    }, {
        chapterTitle: `Components`, topics: [
            {...Topic("Accordion", Intro)},
            {...Topic("Alerts", Intro)},
            {...Topic("Badges", Intro)},
            {...Topic("Breadcrumb", Intro)},
            {...Topic("Buttons", Intro)},
            {...Topic("Button Group", Intro)},
            {...Topic("Cards", Intro)},
            {...Topic("Carousel", Intro)},
            {...Topic("Close Button", Intro)},
            {...Topic("Collapse", Intro)},
            {...Topic("Dropdowns", Intro)},
            {...Topic("List Group", Intro)},
            {...Topic("Modals", Intro)},
            {...Topic("Navbars", Intro)},
            {...Topic("Navs and Tabs", Intro)},
            {...Topic("Offcanvas", Intro)},
            {...Topic("Pagination", Intro)},
            {...Topic("Placeholders", Intro)},
            {...Topic("Popovers", Intro)},
            {...Topic("Progress", Intro)},
            {...Topic("Scrollspy", Intro)},
            {...Topic("Spinners", Intro)},
            {...Topic("Toast", Intro)},
            {...Topic("Tooltips", Intro)},
        ]
    }, {
        chapterTitle: `Forms`, topics: [
            {...Topic("Form Basics", Intro)},
            {...Topic("Form Control", Intro)},
            {...Topic("Form Select", Intro)},
            {...Topic("Form Checks and Radios", Intro)},
            {...Topic("Form Range", Intro)},
            {...Topic("Form Input Groups", Intro)},
            {...Topic("Form Floating Labels", Intro)},
            {...Topic("Form Layout", Intro)},
            {...Topic("Form Validation", Intro)},
        ]
    }, {
        chapterTitle: `Helpers`, topics: [
            {...Topic("Clearfix", Intro)},
            {...Topic("Color & Background", Intro)},
            {...Topic("Colored Links", Intro)},
            {...Topic("Focus Ring", Intro)},
            {...Topic("Icon Link", Intro)},
            {...Topic("Position", Intro)},
            {...Topic("Ratio", Intro)},
            {...Topic("Stack", Intro)},
            {...Topic("Stretched Link", Intro)},
            {...Topic("Text Truncation", Intro)},
            {...Topic("Vertical Rule", Intro)},
            {...Topic("Vertical Hidden", Intro)},
        ]
    }, {
        chapterTitle: `Utilities Reference`, topics: [
            {...Topic("Backgrounds", Intro)},
            {...Topic("Borders", Intro)},
            {...Topic("Colors", Intro)},
            {...Topic("Display", Intro)},
            {...Topic("Flex", Intro)},
            {...Topic("Floats", Intro)},
            {...Topic("Interactions", Intro)},
            {...Topic("Links", Intro)},
            {...Topic("Object fit", Intro)},
            {...Topic("Opacity", Intro)},
            {...Topic("Overflow", Intro)},
            {...Topic("Position", Intro)},
            {...Topic("Shadows", Intro)},
            {...Topic("Sizing", Intro)},
            {...Topic("Spacing", Intro)},
            {...Topic("Text", Intro)},
            {...Topic("Vertical Align", Intro)},
            {...Topic("Visibility", Intro)},
        ]
    }, {
        chapterTitle: `Miscellaneous`, topics: [
            {...Topic("Sass and Customization", Intro)},
            {...Topic("JavaScript Integration", Intro)},
            {...Topic("Accessibility", Intro)},
            {...Topic("Performance", Intro)},
            {...Topic("Opacity", Intro)},
            {...Topic("Opacity", Intro)},
        ]
    }
]

import LayoutPage from "../../../components/Layout";

function Page (){return <LayoutPage topics={BootstrapTopics} {...contentProps}/>}
export default Page