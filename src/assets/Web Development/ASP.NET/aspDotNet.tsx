const contentProps = {
    name: "ASP.NET",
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

export const AspDotNetTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)}, 
            {...Topic("Versions", Intro)}, 
            {...Topic("Setup", Intro)},
            {...Topic("Application Lifecycle", Intro), subtopics: [
                {...Topic("Application Events", Intro)},
                {...Topic("Request Processing Pipeline", Intro)},
                {...Topic("Page Lifecycle", Intro)},
                {...Topic("Session Events", Intro)},
                {...Topic("Global.asax File", Intro)},
                {...Topic("Application State", Intro)},
            ]},
            {...Topic("Page Structure", Intro), subtopics: [
                {...Topic("Page Directives", Intro)},
                {...Topic("Code-behind Model", Intro)},
                {...Topic("Page Class", Intro)},
                {...Topic("HTML Rendering", Intro)},
                {...Topic("ViewState", Intro)},
                {...Topic("Control Tree", Intro)},
                {...Topic("Page Methods", Intro)},
            ]},
            {...Topic("Event Handling", Intro), subtopics: [
                {...Topic("Types of Events", Intro)},
                {...Topic("Event Delegates", Intro)},
                {...Topic("Event Arguments", Intro)},
                {...Topic("Control Events", Intro)},
                {...Topic("AutoPostBack", Intro)},
                {...Topic("Event Bubbling", Intro)},
                {...Topic("Event Wiring", Intro)},
                {...Topic("AJAX Events", Intro)},
                {...Topic("Custom Events", Intro)},
            ]},
            {...Topic("Server Controls", Intro), subtopics: [
                {...Topic("HTML Server Controls", Intro)},
                {...Topic("Web Server Controls", Intro)},
                {...Topic("User Controls", Intro)},
                {...Topic("Custom Controls", Intro)},
                {...Topic("Validation Controls", Intro)},
                {...Topic("Navigation Controls", Intro)},
                {...Topic("Login Controls", Intro)},
                {...Topic("Data Controls", Intro)},
            ]},
            {...Topic("Directives", Intro)},
            {...Topic("State Management", Intro)},
            {...Topic("Validation Controls", Intro)},
            {...Topic("Database Access", Intro)},
            {...Topic("Data Binding", Intro)},
            {...Topic("File Uploading", Intro)},
            {...Topic("Data Binding", Intro)}
        ]
    }, {
        chapterTitle: `Web API`, topics: [
            {...Topic("fs (File System)", Intro)},
        ]
    }, {
        chapterTitle: `MVC`, topics: [
            {...Topic("MVC Intro", Intro)},
            {...Topic("Life Cycle", Intro)},
            {...Topic("Routing", Intro)},
            {...Topic("Controllers", Intro)},
            {...Topic("Actions", Intro)},
            {...Topic("Filters", Intro)},
            {...Topic("Selectors", Intro)},
            {...Topic("Views", Intro)},
        ]
    }, {
        chapterTitle: `Razor Pages`, topics: [
            {...Topic("fs (File System)", Intro)},
        ]
    }, {
        chapterTitle: `Blazor`, topics: [
            {...Topic("fs (File System)", Intro)},
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './basics/intro';

function Page (){return <LayoutPage topics={AspDotNetTopics} {...contentProps}/>}
export default Page