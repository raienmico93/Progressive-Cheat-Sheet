import Content from '../../../components/Content';

const contentProps = {
    name: "XML",
    color: "#F06529",
    mainPath: 'xml'
}

export const XMLTopics = [
    {
        chapterTitle: `Basics`,
        topics: [
            {
                topic: `Introduction`,
                path: "introduction",
                get element() { return <Content title={this.topic} {...contentProps} docLists={Intro} />}
            },
        ]
    }, {
        chapterTitle: `AJAX`,
        topics: [
            {
                topic: `fs (File System)`,
                path: 'fs',
            }, {
                topic: `path`, 
                path: 'path',
            }, {
                topic: `http & https`,
                path: 'http-https',
            },
        ]
    }, {
        chapterTitle: `DOM`,
        topics: [
            {
                topic: `fs (File System)`,
                path: 'fs',
            }, {
                topic: `path`, 
                path: 'path',
            }, {
                topic: `http & https`,
                path: 'http-https',
            },
        ]
    }, {
        chapterTitle: `XPath`,
        topics: [
            {
                topic: `fs (File System)`,
                path: 'fs',
            }, {
                topic: `path`, 
                path: 'path',
            }, {
                topic: `http & https`,
                path: 'http-https',
            },
        ]
    },{
        chapterTitle: `XSLT`,
        topics: [
            {
                topic: `fs (File System)`,
                path: 'fs',
            }, {
                topic: `path`, 
                path: 'path',
            }, {
                topic: `http & https`,
                path: 'http-https',
            },
        ]
    },{
        chapterTitle: `XQuery`,
        topics: [
            {
                topic: `fs (File System)`,
                path: 'fs',
            }, {
                topic: `path`, 
                path: 'path',
            }, {
                topic: `http & https`,
                path: 'http-https',
            },
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './basics/intro';

function Page (){return <LayoutPage topics={XMLTopics} {...contentProps}/>}
export default Page