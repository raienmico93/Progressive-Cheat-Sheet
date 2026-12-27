const contentProps = {
    name: "Laravel",
    color: "#ff473e",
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

export const LaravelTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", LaravelIntro)},
            {...Topic("Versions", LaravelVersions)},
            {...Topic("Setup", LaravelSetup)},
            {...Topic("Structure", LaravelStructure)},
            {...Topic("Service Providers", LaravelStructure)},
            {...Topic("Request Lifecycle", LaravelStructure)},
        ]
    }, {
        chapterTitle: `Routing and Navigation`, topics: [
            {...Topic("Routing", LaravelRouting)},
            {...Topic("Controller", LaravelController)},
            {...Topic("Middleware", LaravelMiddleware)},
            {...Topic("Namespaces", LaravelNamespaces)},
            {...Topic("Action URL", LaravelMiddleware)},
        ]
    }, {
        chapterTitle: `Request and Response Handling`, topics: [
            {...Topic("Request", LaravelRequest)},
            {...Topic("Response", LaravelResponse)},
            {...Topic("Redirections", LaravelRedirection)},
            {...Topic("Cookies", LaravelMiddleware)},
        ]
    }, {
        chapterTitle: `Views & Templating`, topics: [
            {...Topic("Views", LaravelViews)},
            {...Topic("Blade Templates", LaravelBladeTemplates), subtopics: [
                {...Topic("Template Inheritance", LaravelBladeLayouts)},
                {...Topic("Components and Slots", LaravelBladeComponents)},
                {...Topic("Blade Directives", LaravelBladeDirectives)},
                {...Topic("Service Injection", LaravelSubViews)},
                {...Topic("Stacked Push", LaravelSubViews)},
                {...Topic("Raw PHP in Blade", LaravelSubViews)},
                {...Topic("Escape HTML", LaravelSubViews)},
                {...Topic("Custom Directives", LaravelSubViews)},
            ]},
        ]
    }, {
        chapterTitle: `Database and ORM`, topics: [
            {...Topic("Database Configuration", LaravelDatabaseConfig)},
            {...Topic("Database Migration", LaravelMigration), subtopics: [
                {...Topic("Migration Tables", LaravelTables)}, 
                {...Topic("Migration Columns", LaravelColumns)},
            ]},
            {...Topic("Database Seeding", LaravelSeeding)},
            {...Topic("Database Factories", LaravelFactory)},
            {...Topic("Eloquent ORM", LaravelEloquentORM), subtopics: [
                {...Topic("Model Definition", LaravelModel)},
                {...Topic("Model Conventions", LaravelModelConventions)},
                {...Topic("CRUD Queries", LaravelCRUD)},
                {...Topic("Mass Assignment")},
                {...Topic("Query Builder")},
                {...Topic("Eloquent Relationships", LaravelEloquentRelationships)},
                {...Topic("Eager Loading", LaravelModel)},
                {...Topic("Eloquent Collections", LaravelModel)},
                //{...Topic("Attribute Casting", LaravelModel)},
                {...Topic("Accessors and Mutators", LaravelAccessorsAndMutators)},
                {...Topic("Model Events")},
                {...Topic("Soft Deletes")},
            ]},
            {...Topic("Query Builder", LaravelQueryBuilder)},
            {...Topic("Raw DB", LaravelRawDB)},
            {...Topic("Pagination", LaravelRawDB)},
        ]
    }, {
        chapterTitle: `Security and Authentication`, topics: [
            {...Topic("Authentication", LaravelAuthentication), subtopics: [
                {...Topic("API Authorization")},
            ]},
            {...Topic("Authorization", LaravelAuthorization)},
            {...Topic("CSRF Protection", LaravelCSRF)},
            {...Topic("Encryption")},
            {...Topic("Hashing")},
            {...Topic("XSS Prevention", LaravelModel)},
        ]
    }, {
        chapterTitle: `Form and Validation`, topics: [
            {...Topic("Form", LaravelForm)},
            {...Topic("Validation", LaravelValidation), subtopics: [
                {...Topic("Validation Rules", LaravelValidationRules)},
            ]},
            {...Topic("File Uploading")},
        ]
    }, {
        chapterTitle: `Testing, Debugging & Development Tools`, topics: [
            {...Topic("Artisan Console", LaravelArtisanConsole)},
            {...Topic("Artisan Commands")},
            {...Topic("Errors and Logging")},
            {...Topic("Error Handling")},
            {...Topic("Debugging")},
            {...Topic("Testing")},
            {...Topic("Localization")},
        ]
    }, {
        chapterTitle: `Advanced Features`, topics: [
            {...Topic("Queues")},
            {...Topic("Events and Listeners")},
            {...Topic("Sending Emails")},
            {...Topic("Notification")},
            {...Topic("Task Scheduling")},
            
            {...Topic("Service Container")},
            {...Topic("Facades")},
            {...Topic("Contracts")},
            {...Topic("Events and Broadcasting")},
            {...Topic("File Uploading and Storage")},
        ]
    }, /*{
        chapterTitle: `Performance and Optimization`, topics: [
            {...Topic("Caches", LaravelAuthentication)},
            //{...Topic("Queues", LaravelAuthorization)},
            {...Topic("Dump Server", LaravelAPIAuthentication)},
        ]
    }, {
        chapterTitle: `API Integration and Testing`, topics: [
            {...Topic("AJAX", LaravelAuthentication)},
            {...Topic("Packages", LaravelAuthorization)},
        ]
    }*/
]

import LayoutPage from "../../../components/Layout";
import { LaravelBladeDirectives, LaravelBladeTemplates, LaravelSubViews } from "./Basics/BladeTemplating";
import { LaravelController } from "./Routing and Navigation/Controller";
import { LaravelIntro } from "./Basics/Intro";
import { LaravelMiddleware } from "./Routing and Navigation/Middleware";
import { LaravelRouting } from "./Routing and Navigation/Routing";
import { LaravelSetup } from "./Basics/Setup";
import { LaravelStructure } from "./Basics/Structure";
import { LaravelViews } from "./Basics/Views";
import { LaravelFactory } from "./Database/laravel-factory";
import { LaravelSeeding } from "./Database/laravel-seeding";
import { LaravelColumns, LaravelMigration, LaravelTables } from "./Database/laravel-migration";
import { LaravelQueryBuilder } from "./Database/laravel-query-builder";
import { LaravelRawDB } from "./Database/laravel-raw-db";
import { LaravelAuthentication } from "./Forms/laravel-authentication";
import { LaravelAuthorization } from "./Forms/laravel-authorization";
import { LaravelVersions } from "./Basics/Versions";
import { LaravelDatabaseConfig } from './Database/DatabaseConfig';
import { LaravelValidation, LaravelValidationRules } from './Forms/laravel-validation';
import { LaravelRequest } from './Basics/Request';
import { LaravelResponse } from './Basics/Response';
import { LaravelCSRF } from './Forms/laravel-csrf';
import { LaravelEloquentORM } from './Database/EloquentORM';
import { LaravelModel } from './Database/Model';
import { LaravelRedirection } from './Basics/Redirection';
import { LaravelForm } from './Forms/Form';
import { LaravelArtisanConsole } from './Advanced/ArtisanConsole';
import { LaravelNamespaces } from './Routing and Navigation/Namespaces';
import { LaravelBladeComponents } from './View and Templating/BladeComponents';
import { LaravelCRUD } from './Database/CRUD';
import { LaravelEloquentRelationships } from './Database/EloquentRelationship';
import { LaravelBladeLayouts } from './View and Templating/BladeLayouts';
import { LaravelModelConventions } from './Database/ModelConventions';
import { LaravelAccessorsAndMutators } from './Database/AccessorsAndMutators';

function Page (){return <LayoutPage topics={LaravelTopics} {...contentProps}/>}
export default Page