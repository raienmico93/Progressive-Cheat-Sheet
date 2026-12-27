const contentProps = {
    name: "Node.js",
    color: "#3d0",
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

export const NodeJSTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)},
            {...Topic("Environmental Setup", NJSSetup)},
            {...Topic("JS Prerequisites")},
            {...Topic("Runtime Model")},
            {...Topic("Running Programs")},
            {...Topic("Module System", NJSModuleSystem)},
            
            {...Topic("Event Loop", NJSEventLoop)},
            {...Topic("V8 Engine", NJSV8Engine)}, 
        ]
    }, {
        chapterTitle: `Built-in Modules`, topics: [
            {...Topic("fs", NJSFileSystem)}, 
            {...Topic("path", NJSPath)}, 
            {...Topic("os", NJSOs)}, 
            {...Topic("url", NJSUrl)}, 
            {...Topic("util")},
            {...Topic("crypto")},
            {...Topic("http & https", NJSHttp)}, 
            {...Topic("stream")},
            {...Topic("buffer")},
            {...Topic("timer")},
            {...Topic("events", NJSEvent)},
        ]
    }, {
        chapterTitle: `Asynchronous`, topics: [
            {...Topic("Asynchronous")},
            {...Topic("Callbacks")},
            {...Topic("Promises")},
            {...Topic("Async Await")},
            {...Topic("Error Handling with Async")},
        ]
    },{
        chapterTitle: `MySQL`, topics: [
            {...Topic("MySQL Get Started", NJSMySQL)}, 
        ]
    }, {
        chapterTitle: `MongoDB`, topics: [
            {...Topic("MongoDB Get Started", NJSMongoDB)}, 
            {...Topic("MongoDB Mongoose", NJSMDBMongoose)}, 
            {...Topic("MongoDB Database", NJSMDBDatabase)}, 
            {...Topic("MongoDB Collections", NJSMDBCollections)}, 
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { NJSEventLoop } from "./basics/event-loop";
import { Intro } from "./basics/intro";
import { NJSModuleSystem } from "./basics/module-system";
import { NJSSetup } from "./basics/setup";
import { NJSV8Engine } from "./basics/v8-engine";
import { NJSEvent } from "./modules/event";
import { NJSFileSystem } from "./modules/fs";
import { NJSHttp } from "./modules/http";
import { NJSOs } from "./modules/os";
import { NJSPath } from "./modules/path";
import { NJSUrl } from "./modules/url";
import { NJSMDBCollections } from './mongodb/collections';
import { NJSMDBDatabase } from './mongodb/database';
import { NJSMongoDB } from './mongodb/get-started';
import { NJSMDBMongoose } from './mongodb/mongoose';
import { NJSMySQL } from './mysql/get-started';

function Page (){return <LayoutPage topics={NodeJSTopics} {...contentProps}/>}
export default Page