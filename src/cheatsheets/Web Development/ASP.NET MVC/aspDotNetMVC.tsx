const contentProps = {
    name: "ASP.NET MVC",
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

export const AspDotNetMVCTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)}, 
            {...Topic("Versions", Intro)}, 
            {...Topic("Setup", Intro)},
            {...Topic("Creating New Project", Intro)},
            {...Topic("Project Structure", Intro)},
            {...Topic("Configuration", Intro)},
            {...Topic("Dependency Management", Intro)}, 
            {...Topic("Middleware", Intro)},
            {...Topic("Exception Handling", Intro)},
            {...Topic("Static Files", Intro)},
        ]
    }, {
        chapterTitle: `Controller`, topics: [
            {...Topic("Controller Fundamentals")}, 
            {...Topic("Controller Actions")},
            {...Topic("Actions Results")},
            {...Topic("Controller-to-View Comm")},
        ]
    }, {
        chapterTitle: `Routing`, topics: [
            {...Topic("Routing Fundamentals")}, 
            {...Topic("Conventional Routing")},
            {...Topic("Attribute Routing")},
            {...Topic("Advanced Routing")},
            //{...Topic("Filters")},
            //{...Topic("Selectors")}
        ]
    }, {
        chapterTitle: `Models and Data Representation`, topics: [
            {...Topic("Model Fundamentals")},
            {...Topic("Model Binding")},
            {...Topic("Data Annotations")},
        ]
    }, {
        chapterTitle: `Views and Razor`, topics: [
            {...Topic("View Fundamentals")},
            {...Topic("Razor View Engine")},
            {...Topic("Layouts")},
            {...Topic("Partial Views")},
            {...Topic("Razor Advanced Features")},
        ]
    },{
        chapterTitle: `HTML Helpers, Forms, and Valdation`, topics: [
            {...Topic("HTML Helpers")},
            {...Topic("Forms and Form Submission")},
            {...Topic("Form Security")},
            {...Topic("Server-Side Valdation")},
            {...Topic("Client-Side Validation")},
            {...Topic("Advanced Validation")},
        ]
    },{
        chapterTitle: `Data Access and Entity Framework`, topics: [
            {...Topic("Database Fundamentals for MVC")},
            {...Topic("Entity Framework Integration")},
            {...Topic("Entity Framework Database Development")},
            {...Topic("CRUD Operations")},
            {...Topic("Advanced Data Access")},
        ]
    },{
        chapterTitle: `Dependency Injection and Services`, topics: [
            {...Topic("Dependency Injection")},
            {...Topic("Service Layer")},
            {...Topic("Dependency Injection Lifetime")},
            {...Topic("Repository and Unit of Work Patterns")},
        ]
    },{
        chapterTitle: `Filters and Cross-Cutting Concerns`, topics: [
            {...Topic("MVC Filters")},
            {...Topic("Custom Filters")},
            {...Topic("Cross-Cutting Concerns")},
        ]
    },{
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
        chapterTitle: ``, topics: [
            {...Topic("")},
            {...Topic("")},
            {...Topic("")},
            {...Topic("")},
            {...Topic("")},
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './basics/intro';

function Page (){return <LayoutPage topics={AspDotNetMVCTopics} {...contentProps}/>}
export default Page