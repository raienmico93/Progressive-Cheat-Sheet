const contentProps = {
    name: 'TypeScript',
    color: "#3178C6",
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

export const TSTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", TSIntro)}, 
            {...Topic("Ecosystem")}, 
            {...Topic("Setup")}, 
            {...Topic("Syntax")}, 
            {...Topic("Variables")}, 
            {...Topic("Basic Types", TSBasicTypes)}, 
            {...Topic("Type Annotations", TSTypeAnnotations)}, 
            {...Topic("Type Inference", TSTypeInference)}, 
            {...Topic("Special Types")}, 
            {...Topic("Arrays", TSArrays)}, 
            {...Topic("Tuples", TSTuples)}, 
            {...Topic("Enums", TSEnums)}, 
            {...Topic("Functions", TSFunctions)}, 
        ]
    }, {
        chapterTitle: 'OOP', topics: [
            {...Topic("Objects", TSObjects)}, 
            {...Topic("Type Aliases", TSTypeAliases)}, 
            {...Topic("Interfaces", TSInterfaces)}, 
            {...Topic("Classes and Objects", TSClassesAndObjects)},
            {...Topic("Encapsulation")},
            {...Topic("Inheritance")},
            {...Topic("Polymorphism")},
            {...Topic("Abstraction")},
        ]
    }, {
        chapterTitle: 'Intermediate', topics: [
            {...Topic("Union Types", TSUnionTypes)}, 
            {...Topic("Intersection Types", TSIntersectionTypes)},
            {...Topic("Literal Types")}, 
            {...Topic("Narrowing")}, 
            {...Topic("User Defined Type Guards")}, 
            {...Topic("Discriminated Unions")},
            {...Topic("Exhaustiveness Checking")},
        ]
    }, {
        chapterTitle: 'Generics', topics: [
            {...Topic("Generics", TSGenerics)}, 
            {...Topic("Generic Constraints")}, 
            {...Topic("Generic Defaults")},
            {...Topic("Generic Relationships")},
            {...Topic("Advanced Generic Design")},
        ]
    }, {
        chapterTitle: 'Advanced Type Systems', topics: [
            {...Topic("Typeof Type Operator")},
            {...Topic("Keyof Type Operator")},
            {...Topic("Indexed Access Types")},
            {...Topic("Conditional Types")}, 
            {...Topic("Mapped Types")},
            {...Topic("Template Literal Types", TSLiteralTypes)},
            {...Topic("Utility Types", TSUtilityTypes)}, 
            {...Topic("Recursive Types")},
        ]
    }, {
        chapterTitle: 'Miscellaneous', topics: [
            {...Topic("Modules and Code Organization")},
            {...Topic("Configuration")},
            {...Topic("Interopelability")},
            {...Topic("Asynchronous")},
            {...Topic("Error Handling")},
            {...Topic("DOM and Browser Development")},
            {...Topic("with APIs")},
            //{...Topic("")},
            //{...Topic("")},
            //{...Topic("")},
            //{...Topic("")},
            //{...Topic("")},
        ]
    }
]

import LayoutPage from "../../../components/Layout";
import { TSArrays } from './basics/arrays';
import { TSBasicTypes, TSTypeAnnotations, TSTypeInference } from './basics/basic-types';
import { TSEnums } from './basics/enums';
import { TSFunctions } from './basics/functions';
import { TSIntro } from "./basics/intro";
import { TSObjects } from './basics/objects';
import { TSTuples } from './basics/tuples';
import { TSClassesAndObjects } from './oop/classes-and-objects';
import { TSInterfaces } from './basics/interfaces';
import { TSUtilityTypes } from './advanced/utility-types';
import { TSGenerics } from './advanced/generics';
import { TSLiteralTypes } from './advanced/literal-types';
import { TSUnionTypes } from './basics/union-types';
import { TSIntersectionTypes } from './basics/intersection-types';
import { TSTypeAliases } from './basics/type-aliases';

function Page (){return <LayoutPage topics={TSTopics} {...contentProps}/>}
export default Page