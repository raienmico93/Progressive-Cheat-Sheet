const contentProps = {
    name: "NumPy",
    color: "#4DABCF"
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

export const NumpyTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", NumpyIntro)}, 
            {...Topic("Setup", Setup)},
            {...Topic("Import", Setup)},
            {...Topic("The Ndarray Object", Ndarray)},
            {...Topic("Data Types (dtypes)", Setup)},
        ]
    }, {
        chapterTitle: `Arrays`, topics: [
            {...Topic("Array Creation", ArrayCreation)}, 
            {...Topic("Array Data Types", ArrayDataTypes)}, 
            {...Topic("Array Inspection", ArrayInspection)}, 
            {...Topic("Array Slicing", ArraySlicing)}, 
            {...Topic("Array Indexing", ArrayIndexing), subtopics: [
                {...Topic("Advanced (Fancy) Indexing", ArraySlicing)}, 
                {...Topic("Boolean (Mask) Indexing", ArraySlicing)}, 
                {...Topic("Field Access", ArraySlicing)}, 
                {...Topic("Mixed Indexing", ArraySlicing)}, 
                {...Topic("Views vs. Copies in Indexing", ArraySlicing)}, 
            ]}, 
            {...Topic("Array Iterating", ArrayCreation)}, 
            {...Topic("Array Manipulation", ArrayManipulation), subtopics: [
                {...Topic("Array Reshaping", ArraySlicing)}, 
                {...Topic("Array Flattening", ArraySlicing)}, 
                {...Topic("Array Transposing", ArraySlicing)}, 
                {...Topic("Adding/Removing Axes", ArraySlicing)}, 
                {...Topic("Array Stacking", ArraySlicing)}, 
                {...Topic("Array Splitting", ArraySlicing)}, 
                {...Topic("Array Concatenating", ArraySlicing)}, 
                {...Topic("Array Appending & Inserting", ArraySlicing)}, 
            ]}, 
            {...Topic("Array Operations", ArrayCreation)}, 
            {...Topic("Array Sorting", ArrayCreation)}, 
            {...Topic("Array Searching", ArrayCreation)}, 
            {...Topic("Array Logic", ArrayCreation)},
            {...Topic("Broadcasting", ArrayCreation)},
            {...Topic("Vectorization", ArrayCreation)},
        ]
    }, {
        chapterTitle: 'Statistics', topics: [
            {...Topic('Statistics', Statistics)},
            {...Topic("Central Tendency", ArrayCreation)}, 
            {...Topic("Order statistics", ArrayCreation)}, 
            {...Topic("Correlating", ArrayCreation)}, 
            {...Topic("Histograms", ArrayCreation)},
        ]
    }, {
        chapterTitle: 'Linear Algebra', topics: [
            {...Topic("Matrix", ArrayCreation)}, 
            {...Topic("Vector Products", ArrayCreation)}, 
            {...Topic("Matrix Operations", ArrayCreation)}, 
            {...Topic("Matrix Decompositions", ArrayCreation)}, 
            {...Topic("Matrix Eigenvalues", ArrayCreation)}, 
            {...Topic("Norms and other numbers", ArrayCreation)}, 
            {...Topic("Solving Systems", ArrayCreation)}, 
            {...Topic("Inverting Matrices", ArrayCreation)}, 
            {...Topic("Matrix Powers", ArrayCreation)}, 
            {...Topic("Condition Number", ArrayCreation)}, 
        ]
    }, {
        chapterTitle: 'Random Number Generation', topics: [
            {...Topic("Random Generators", ArrayCreation)}, 
            {...Topic("Basic Distributions", ArrayCreation)},
            {...Topic("Discrete Distributions", ArrayCreation)}, 
            {...Topic("Continuous Distributions", ArrayCreation)},
            {...Topic("Permutations and Shuffling", ArrayCreation)},
            {...Topic("Seeding and Reproducibility", ArrayCreation)},
            {...Topic("Visualizing Distributions", ArrayCreation)},
        ]
    }, {
        chapterTitle: 'I/O', topics: [
            {...Topic("Binary Files", ArrayCreation)}, 
            {...Topic("Text Files", ArrayCreation)}, 
            {...Topic("Raw Binary Files", ArrayCreation)}, 
            {...Topic("String Formatting", ArrayCreation)}, 
            {...Topic("Memory Mapping Files", ArrayCreation)},
            {...Topic("Text Formatting Options", ArrayCreation)}, 
            {...Topic("Base-n Representations", ArrayCreation)},  
            {...Topic("Data Sources", ArrayCreation)}, 
        ]
    }
]

import LayoutPage from "../../../components/Layout";
import { ArrayCreation } from './arrays/array-creation';
import { ArrayDataTypes } from './arrays/array-data-types';
import { ArrayIndexing } from './arrays/array-indexing';
import { ArrayInspection } from './arrays/array-inspection';
import { ArrayManipulation } from './arrays/array-manipulation';
import { ArraySlicing } from './arrays/array-slicing';
import { Ndarray } from './arrays/ndarray';
import { NumpyIntro } from './basics/intro';
import { Setup } from './basics/setup';
import { Statistics } from './Statistics/Statisitcs';

function Page (){return <LayoutPage topics={NumpyTopics} {...contentProps}/>}
export default Page