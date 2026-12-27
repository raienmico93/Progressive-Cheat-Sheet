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

export const AspDotNetCoreTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)}, 
            {...Topic("Versions", Intro)}, 
            {...Topic("Setup", Intro)},
            {...Topic("Creating New Project", Intro)},
            {...Topic("Project Structure", Intro)},
            {...Topic("Configuration", Intro)},
            {...Topic("Middleware", Intro)},
            {...Topic("Exception Handling", Intro)},
            {...Topic("Static Files", Intro)},
        ]
    }, {
        chapterTitle: `MVC and Routing Engine`, topics: [
            {...Topic("MVC Intro", Intro)},
            {...Topic("Life Cycle", Intro)},
            {...Topic("Routing", Intro)},
            {...Topic("Controllers", Intro)},
            {...Topic("Actions Results", Intro)},
            {...Topic("Filters", Intro)},
            {...Topic("Selectors", Intro)}
        ]
    }, {
        chapterTitle: `Razor Views & Pages`, topics: [
            {...Topic("Razor Views", Intro)},
            {...Topic("Razor Syntax Basics", Intro)}, 
            {...Topic("Razor Directives", Intro)},
            {...Topic("Razor Code Blocks", Intro)},
            {...Topic("Razor Expressions", Intro)},
            {...Topic("Razor HTML Encoding", Intro)},
            {...Topic("Razor Implicit and Explicit Expressions", Intro)},
            {...Topic("Razor Partial Views", Intro)},
            {...Topic("Razor View Components", Intro)},
            {...Topic("Razor Layout Views", Intro)},
            {...Topic("Razor ViewStart", Intro)},
            {...Topic("Razor ViewImports", Intro)},
            {...Topic("Razor Tag Helpers", Intro)},
            {...Topic("Razor Edit Forms", Intro)}
        ]
    }, {
        chapterTitle: `Data Access with EF Core`, topics: [
            {...Topic("Entity Framework Core", Intro)},
            {...Topic("Installing EF Core", Intro)},
            {...Topic("DbContext", Intro)},
            {...Topic("Database Providers", Intro)},
            {...Topic("Connection Strings", Intro)},
            {...Topic("Entity Classes", Intro)},
            {...Topic("Relationships", Intro)},
            {...Topic("Migrations", Intro)},
            {...Topic("CRUD Operations", Intro)},
            {...Topic("Querying Data", Intro)},
            {...Topic("Change Tracking", Intro)},
            {...Topic("Concurrency", Intro)},
            {...Topic("Transactions", Intro)},
            {...Topic("Performance Optimization", Intro)},
            {...Topic("Logging", Intro)},
            {...Topic("Data Seeding", Intro)},
            {...Topic("Store Procedures", Intro)},
        ]
    }, {
        chapterTitle: `Core Identity`, topics: [
            {...Topic("", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './basics/intro';

function Page (){return <LayoutPage topics={AspDotNetCoreTopics} {...contentProps}/>}
export default Page