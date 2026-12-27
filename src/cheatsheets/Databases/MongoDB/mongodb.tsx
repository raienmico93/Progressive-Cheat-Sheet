const contentProps = {
    name: "MongoDB",
    color: "#080",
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

export const MongoDBTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", MDBIntro)}, 
            {...Topic("Environmental Setup", MDBSetup)}, 
            {...Topic("Document Model", MDBDocumentModel)}, 
            {...Topic("Data Types", MDBDataTypes)}, 
            {...Topic("Show Databases", MDBShowDatabase)}, 
            {...Topic("Create Database", MDBCreateDatabase)}, 
            {...Topic("Drop Database", MDBDropDatabase)}, 
            {...Topic("Create Collection", MDBCreateCollections)}, 
            {...Topic("Drop Collection", MDBDropCollections)}, 
        ]
    }, {
        chapterTitle: `CRUD Operations`, topics: [
            {...Topic("Create", MDBCreate)}, 
            {...Topic("Read", MDBRead), subtopics: [
                {...Topic("Comparison Operators", MDBComparison)}, 
                {...Topic("Logical Operators", MDBLogical)}, 
                {...Topic("Array and Embbeded Document Operators", MDBArrayEmbeddedDocument)}, 
                {...Topic("Cursor Modifiers", MDBCursorModifiers)}]}, 
            {...Topic("Update", MDBUpdate), subtopics: [
                {...Topic("Update Operators", MDBUpdateOperators)},]}, 
            {...Topic("Delete", MDBDelete)}, 
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { MDBCreateCollections, MDBDropCollections } from './basics/collections';
import { MDBDataTypes } from './basics/data-types';
import { MDBCreateDatabase, MDBDropDatabase, MDBShowDatabase } from './basics/database';
import { MDBDocumentModel } from './basics/document-model';
import { MDBIntro } from  "./basics/intro";
import { MDBSetup } from  './basics/setup';
import { MDBCreate } from './crud/create';
import { MDBDelete } from './crud/delete';
import { MDBArrayEmbeddedDocument, MDBComparison, MDBCursorModifiers, MDBLogical, MDBRead } from './crud/read';
import { MDBUpdate, MDBUpdateOperators } from './crud/update';

function Page (){return <LayoutPage topics={MongoDBTopics} {...contentProps}/>}
export default Page