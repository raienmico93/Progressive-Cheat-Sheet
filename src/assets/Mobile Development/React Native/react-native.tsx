const contentProps = {
    name: "React Native",
    color: "#61DBFB"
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

export const ReactNativeTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)},
            {...Topic("Setup", Intro)},
            {...Topic("Running App", Intro)},
            {...Topic("App Structure", Intro)},
            {...Topic("State", Intro)},
            {...Topic("Props", Intro)},
            {...Topic("Styling", Intro)},
            {...Topic("Flexbox", Intro)},
        ]
    }, {
        chapterTitle: `Core Components & APIs`, topics: [
            {...Topic("View", Intro)},
            {...Topic("Text", Intro)},
            {...Topic("Image", Intro)},
            {...Topic("TextInput", Intro)},
            {...Topic("Pressable", Intro)},
            {...Topic("ScrollView", Intro)},
            {...Topic("StyleSheet", Intro)},
            {...Topic("Button", Intro)},
            {...Topic("Switch", Intro)},
            {...Topic("FlatList", Intro)},
            {...Topic("SectionList", Intro)},
            {...Topic("ActivityIndicator", Intro)},
            {...Topic("Alert", Intro)},
            {...Topic("Animated", Intro)},
            {...Topic("Dimensions", Intro)},
            {...Topic("KeyboardAvoidingView", Intro)},
            {...Topic("Linking", Intro)},
            {...Topic("Modal", Intro)},
            {...Topic("PixelRatio", Intro)},
            {...Topic("RefreshControl", Intro)},
            {...Topic("StatusBar", Intro)},
        ]
    }
]

import LayoutPage from "../../../components/Layout";
import { Intro } from "./basics/intro";

function Page (){return <LayoutPage topics={ReactNativeTopics} {...contentProps}/>}
export default Page