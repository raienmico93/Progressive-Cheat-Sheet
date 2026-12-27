const contentProps = {
    name: "PyGame",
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

export const PyGameTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)},
            {...Topic("Setup", Intro)},
            {...Topic("Import", Intro)},
            {...Topic("Hello World", Intro)},
            {...Topic("Game Loop Structure", Intro)},
            {...Topic("Initialization", Intro)},
            {...Topic("Locals Module", Intro)},
        ]
    }, {
        chapterTitle: `Display and Window Management`, topics: [
            {...Topic("Display Modes", Intro)},
            {...Topic("Fullscreen and Resizable Modes", Intro)},
            {...Topic("Color Object", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    }, {
        chapterTitle: `Event Handling`, topics: [
            {...Topic("Event Objects", Intro)},
            {...Topic("Keyboard Events", Intro)},
            {...Topic("Mouse Events", Intro)},
            {...Topic("Joystick Events", Intro)},
            {...Topic("Custom Events", Intro)},
        ]
    }, {
        chapterTitle: `Drawings and Graphics`, topics: [
            {...Topic("Drawing Primitives", Intro)},
            {...Topic("Working with Images", Intro)}
        ]
    }, {
        chapterTitle: `Text and Fonts`, topics: [
            {...Topic("Displaying Text", Intro)},
            {...Topic("Font Objects", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    }, {
        chapterTitle: `s`, topics: [
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    }, {
        chapterTitle: `Animation and Movement`, topics: [
            {...Topic("Basic Animation", Intro)},
            {...Topic("Advanced Animation", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    }, {
        chapterTitle: `Sprite`, topics: [
            {...Topic("Basic Animation", Intro)},
            {...Topic("Advanced Animation", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    }, {
        chapterTitle: `Audio and Sound`, topics: [
            {...Topic("Basic Animation", Intro)},
            {...Topic("Advanced Animation", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    }, {
        chapterTitle: `Video and Camera`, topics: [
            {...Topic("Basic Animation", Intro)},
            {...Topic("Advanced Animation", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    }, {
        chapterTitle: `Mouse and Cursor`, topics: [
            {...Topic("Basic Animation", Intro)},
            {...Topic("Advanced Animation", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    }, {
        chapterTitle: `CDROM and Scrap`, topics: [
            {...Topic("Basic Animation", Intro)},
            {...Topic("Advanced Animation", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    }, 
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './basics/intro';

function Page (){return <LayoutPage topics={PyGameTopics} {...contentProps}/>}
export default Page