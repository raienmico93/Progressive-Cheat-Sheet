const contentProps = {
    name: "Flask",
    color: "#4392d2",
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

export const flaskTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)}, 
            {...Topic("Installation", Intro)}, 
            {...Topic("Setup", Intro)}, 
            {...Topic("Application and Request Context", Intro)}, 
        ]
    }, {
        chapterTitle: `Routing and Request Handling`, topics: [
            {...Topic("Routing", Intro)}, 
            {...Topic("URL Binding", Intro)}, 
            {...Topic("HTTP Methods", Intro)}, 
            {...Topic("Request", Intro)}, 
            {...Topic("Response", Intro)}, 
        ]
    }, {
        chapterTitle: `Presentaion Layer`, topics: [
            {...Topic("Template Basics", Intro)},         // Jinja2 Templating Engine
            {...Topic("Template Inheritance", Intro)}, 
            {...Topic("Includes and Macros", Intro)}, 
            {...Topic("Filters", Intro)}, 
            {...Topic("Global Variables & Context Processors", Intro)}, 
            {...Topic("Sending Form Data to Templates", Intro)}, 
            {...Topic("Static Files", Intro)},         // Static File Management
        ]
    }, {
        chapterTitle: `State Management`, topics: [
            {...Topic("Cookies", Intro)}, 
            {...Topic("Sessions", Intro)}, 
        ]
    }, {
        chapterTitle: `Forms, Files, and Databases`, topics: [
            {...Topic("Form Handling", Intro)},
            {...Topic("Form Validation", Intro)},
            {...Topic("File Uploads", Intro)}, 
            {...Topic("Databases", Intro)},
        ]
    }, {
        chapterTitle: `Advanced Features`, topics: [
            {...Topic("Email Sending", Intro)}, 
            {...Topic("Sijax", Intro)}, 
            {...Topic("Caching", Intro)}, 
            {...Topic("Authentication", Intro)}, 
            {...Topic("API Development", Intro)}, 
            {...Topic("CORS", Intro)}, 
            {...Topic("Admin Interface", Intro)}, 
            {...Topic("Text Coverage", Intro)},
        ]
    }, {
        chapterTitle: `Deployment & Production Hardening`, topics: [
            {...Topic("Deployment", Intro)}, 
            {...Topic("Security Essentials", Intro)}, 
            {...Topic("Performance Optimizations", Intro)}, 
            {...Topic("Logging and Monitoring", Intro)}, 
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './Basics/intro';

function Page (){return <LayoutPage topics={flaskTopics} {...contentProps}/>}
export default Page