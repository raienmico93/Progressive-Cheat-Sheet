const contentProps = {
    name: "GitHub",
    color: "#24292E",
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

export const GitHubTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)},
        ]
    }, 
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './Basics/Intro';

function Page (){return <LayoutPage topics={GitHubTopics} {...contentProps}/>}
export default Page