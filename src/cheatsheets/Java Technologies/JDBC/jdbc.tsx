const contentProps = {
    name: "JDBC", 
    color: "#c66"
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

export const JDBCTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)},
            {...Topic("SQL Syntax", Intro)},
            {...Topic("Environment Setup", Intro)},
            {...Topic("Sample Code", Intro)},
            {...Topic("Architecture and Workflow", Intro)},
        ]
    }, {
        chapterTitle: `Core Database Interaction`, topics: [
            {...Topic("Driver Types", Intro)},
            {...Topic("Database Connections", Intro)},
            {...Topic("Statements", Intro)},
            {...Topic("Result Sets", Intro)},
        ]
    }, {
        chapterTitle: "SQL Syntax", topics: [
            {...Topic("SQL Database Operations", Intro)},
            {...Topic("SQL Table Schemas", Intro)},
            {...Topic("SQL Data Types Mining", Intro)},
            {...Topic("SQL DML Operations", Intro)},
            {...Topic("WHERE Clause", Intro)},
            {...Topic("Like Clause", Intro)},
            {...Topic("SORT Clause", Intro)},
            {...Topic("Aggregate Function", Intro)},
            {...Topic("Joins", Intro)},
            {...Topic("Subqueries", Intro)},
        ]
    }, {
        chapterTitle: "Transaction Management", topics: [
            {...Topic("Transactions", Intro)},
            {...Topic("ACID Properties", Intro)},
            {...Topic("Batch Processing", Intro)},
            {...Topic("Stored Procedures", Intro)},
            {...Topic("Streaming Data", Intro)},
            {...Topic("Rowset", Intro)},
        ]
    }, {
        chapterTitle: "Performance and Enterprise Patterns", topics: [
            {...Topic("Connection Pooling", Intro)},
            {...Topic("Exception Handling", Intro)},
            {...Topic("Design Patterns", Intro)},
            {...Topic("Metadata", Intro)},
        ]
    }
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './basics/intro';

function Page (){return <LayoutPage topics={JDBCTopics} {...contentProps}/>}
export default Page
