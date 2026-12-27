const contentProps = {
    name: "DSA",
    color: "#5af"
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

export const DSATopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)},
            {...Topic("Algorithm Basics", Intro)},
            {...Topic("Asymptotic Analysis", Asymptotic)},
        ]
    }, {
        chapterTitle: `Linear Data Structures`, topics: [
            {...Topic("Arrays", Intro)}, 
            {...Topic("Strings", Intro)},
            {...Topic("Skip List", Intro)},
            {...Topic("Linked Lists", DSALinkedLists), subtopics: [
                {...Topic("Singly Linked Lists", Intro)},
                {...Topic("Doubly Linked Lists", Intro)},
                {...Topic("Circular Linked Lists", Intro)},
            ]}, 
            {...Topic("Stack", DSAStack)}, 
            {...Topic("Queues", DSAQueue)},
            {...Topic("Dequeue", Intro)},
            {...Topic("Hash Tables or Maps", Intro)},
        ]
    }, {
        chapterTitle: `Sorting Algorithms`, topics: [
            {...Topic("Searching Algorithms", DSASearch), topics: [
                {...Topic("Searching Algorithms", DSASearch)}, 
                {...Topic("Linear Search", Intro)}, 
                {...Topic("Binary Search", Intro)}, 
                {...Topic("Ternary Search", Intro)},
                {...Topic("Interpolation Search", Intro)}, 
                {...Topic("Jump Search", Intro)}, 
                {...Topic("Exponential Search", Intro)}, 
                {...Topic("Fibonacci Search", Intro)}, 
                {...Topic("Sublist Search", Intro)}, 
            ]},
            {...Topic("Sorting Algorithms", DSASort), subtopics: [
                {...Topic("Sorting Algorithms", DSASort)}, 
                {...Topic("Bubble Sort", Intro)}, 
                {...Topic("Selection Sort", Intro)}, 
                {...Topic("Insertion Sort", Intro)}, 
                {...Topic("Merge Sort", Intro)},
                {...Topic("Shell Sort", Intro)}, 
                {...Topic("Bucket Sort", Intro)},
                {...Topic("Counting Sort", Intro)},
                {...Topic("Quick Sort", Intro)},
                {...Topic("Radix Sort", Intro)},        
                {...Topic("Heap Sort", Intro)},
            ]}, 
            {...Topic("Prefix Sums", DSASort)}, 
            {...Topic("Difference Arrays", DSASort)}, 
            {...Topic("Two Pointers", DSASort)}, 
            {...Topic("Sliding Show", DSASort)}, 
            {...Topic("Binary Search Patterns", DSASort)}, 
        ]
    }, {
        chapterTitle: `Non-Linear Data Structures`, topics: [
            {...Topic("Trees", DSATrees), subtopics: [
                {...Topic("Tree Traversal", Intro)},
                {...Topic("Binary Search Tree", Intro)},
                {...Topic("AVL Trees", Intro)},
            ]},
            {...Topic("Graphs", DSAGraphs), subtopics: [
                {...Topic("Depth First Traversal", Intro)},
                {...Topic("Breadth First Traversal", Intro)},
                {...Topic("Spanning Tree", Intro)},
            ]},
            {...Topic("Heaps", Intro)},
            {...Topic("Tries", Intro)},
        ]
    }, 
]

import LayoutPage from "../../../components/Layout";
import { Asymptotic } from './basics/Asymptotic';
import { Intro } from './basics/intro';
import { DSAQueue } from './basics/Queue';
import { DSAStack } from './basics/Stack';
import { DSALinkedLists } from './Linked Lists/LinkedLists';
import { DSAGraphs } from './Non-Linear/Graphs';
import { DSATrees } from './Non-Linear/Trees';
import { DSASearch } from './Searching/Searching';
import { DSASort } from './Sorting/Bubble';

function Page (){return <LayoutPage topics={DSATopics} {...contentProps}/>}
export default Page