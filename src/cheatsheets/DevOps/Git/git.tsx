const contentProps = {
    name: "Git",
    color: "#F05032",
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

export const GitTopics = [
    {
        chapterTitle: `Overview`, topics: [
            {...Topic("Introduction", Intro)},
            {...Topic("Version Control")},
            {...Topic("Basic Concepts")},
            {...Topic("Terminology")},
            {...Topic("Life Cycle")},
            {...Topic("Installation")},
            {...Topic("Initialization")},
            {...Topic("First Time Setup")},
            {...Topic("Command Line")},
            {...Topic("Getting Help")},
            {...Topic("Tools")},
        ]
    }, /*{
        chapterTitle: `Basics`, topics: [
            {...Topic("Get a Repository", Intro)},
            {...Topic("Init", Intro)},
            {...Topic("Basic Commands", Intro)},
            {...Topic("Add New Files", Intro)},
            {...Topic("Recording Changes", Intro)},
            {...Topic("Commit", Intro)},
            {...Topic("Commit History", Intro)},
            {...Topic("Status", Intro)},
            {...Topic("Diff", Intro)},
            {...Topic("Log", Intro)},
            {...Topic("HEAD", Intro)},
            {...Topic("Revision Selection", Intro)},
            
            {...Topic("Undoing Changes", Intro)},
            {...Topic("Restore Operation", Intro)},
            {...Topic("Checkout", Intro)},
            {...Topic("Switch Operation", Intro)},
            {...Topic("Revert", Intro)},
            {...Topic("Reset", Intro)},
            {...Topic("Rm", Intro)},
            {...Topic("Move or Rename", Intro)},
        ]
    }, {
        chapterTitle: `Branching`, topics: [
            {...Topic("Branches", Intro)},
            {...Topic("Create new Branch", Intro)},
            {...Topic("Switch Branch", Intro)},
            {...Topic("Managing Branch", Intro)},
            {...Topic("Branching and Merging", Intro)},
            {...Topic("Merge Conflicts", Intro)},
            {...Topic("Branching Workflows", Intro)},
        ]
    }, */
]

import LayoutPage from "../../../components/Layout";

import { Intro } from './Basics/Intro';

function Page (){return <LayoutPage topics={GitTopics} {...contentProps}/>}
export default Page