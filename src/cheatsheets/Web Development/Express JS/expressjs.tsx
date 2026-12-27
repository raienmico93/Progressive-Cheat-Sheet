const contentProps = {
    name: "Express.js",
    color: "#888",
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

export const ExpressJSTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", ExjsIntro)}, 
            {...Topic("Environmental Setup", ExjsSetup)}, 
            {...Topic("First Application", ExjsPrint)},
            {...Topic("Application Object")}, 
            {...Topic("Routing", ExjsRouting), subtopics: [
                {...Topic("Routing Parameters")}, 
                {...Topic("Query Strings")}, 
            ]}, 
            {...Topic("Request", ExjsRequest)}, 
            {...Topic("Response", ExjsResponse)}, 
            {...Topic("Middleware", ExjsMiddleware)}, 
            {...Topic("Request Body Handling")}, 
            {...Topic("Static Files", ExjsStaticFiles)}, 
            {...Topic("Router")}, 
            {...Topic("Controller Architecture")},
            {...Topic("RESTful API Dev")},  
            {...Topic("CRUD Operations")}, 
            {...Topic("HTTP Status Codes")}, 
            {...Topic("Error Handling")}, 
            {...Topic("Asynchronous")}, 
            {...Topic("Templating", ExjsTemplating), subtopics: [
                {...Topic("Embedded JS", ExjsTemplatingEJS)}, 
                {...Topic("PUG", ExjsTemplatingPUG)}, 
                {...Topic("Handlebars", ExjsTemplatingHBS)}]}, 
            {...Topic("Cookies", ExjsCookies)}, 
            {...Topic("Sessions", ExjsSessions)},
            {...Topic("Authentication")}, 
            {...Topic("Authorization")}, 
            {...Topic("Validation and Sanitization")}, 
            {...Topic("Security")}, 
            {...Topic("File Uploads")}, 
            {...Topic("Database", ExjsDatabase)}, 
        ]
    }, {
        chapterTitle: `Built-in Modules`, topics: [
            {...Topic("fs (File System)", ExjsIntro)}, 
            {...Topic("path", ExjsIntro)}, 
        ]
    },
]

import { ExjsIntro } from "./basics/intro";
import LayoutPage from "../../../components/Layout";
import { ExjsSetup } from "./basics/setup";
import { ExjsPrint } from "./basics/print";
import { ExjsRouting } from "./basics/routing";
import { ExjsMiddleware } from "./basics/middleware";
import { ExjsRequest } from "./basics/request";
import { ExjsResponse } from "./basics/response";
import { ExjsTemplating, ExjsTemplatingEJS, ExjsTemplatingHBS, ExjsTemplatingPUG } from "./basics/templating";
import { ExjsDatabase } from "./basics/database";
import { ExjsCookies } from './basics/cookies';
import { ExjsSessions } from './basics/sessions';
import { ExjsStaticFiles } from './basics/static-files';

function Page (){return <LayoutPage topics={ExpressJSTopics} {...contentProps}/>}
export default Page