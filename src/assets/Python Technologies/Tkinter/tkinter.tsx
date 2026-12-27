const contentProps = {
    name: "Tkinter",
    color: "#4392d2",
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

export const TkinterTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)},
        ]
    }, {
        chapterTitle: `Layout`, topics: [
            {...Topic("fs", Intro)},
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './basics/intro';

function Page (){return <LayoutPage topics={TkinterTopics} {...contentProps}/>}
export default Page