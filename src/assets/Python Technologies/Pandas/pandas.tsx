const contentProps = {
    name: "Pandas",
    color: "#3b22c6"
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

export const PandasTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", PandasIntro)}, 
            {...Topic("Installation", PandasIntro)}, 
            {...Topic("Import", PandasIntro)}, 
            {...Topic("Data Structures", PandasIntro)}, 
            {...Topic("Reading Data", PandasIntro)}, 
            {...Topic("Data Inspection", PandasIntro)}, 
            {...Topic("Selecting", PandasIntro)}, 
            {...Topic("Indexing", PandasIntro)}, 
            {...Topic("Filtering", PandasIntro)}, 
            {...Topic("Writing Data", PandasIntro)}, 
            {...Topic("Data Inspection", PandasIntro)}, 
            {...Topic("Data Cleaning", PandasIntro)}, 
            {...Topic("Grouping", PandasIntro)}, 
            {...Topic("Aggregation", PandasIntro)}
        ]
    }, {
        chapterTitle: `Series`, topics: [
            {...Topic("Series", PandasIntro)},
            {...Topic("Series Attributes", PandasIntro)},
            {...Topic("Series Methods", PandasIntro)},
            {...Topic("Slicing a Series", PandasIntro)},
            {...Topic("Series Arithmetic Operations", PandasIntro)},
            {...Topic("Boolean Filtering", PandasIntro)},
            {...Topic("Converting Series", PandasIntro)},
            {...Topic("Handling Missing Values in Series", PandasIntro)},
        ]
    }, {
        chapterTitle: `Dataframe`, topics: [
            {...Topic("Dataframe", PandasIntro)},
            {...Topic("Dataframe Attributes", PandasIntro)},
            {...Topic("Dataframe Accessing Data", PandasIntro)},
            {...Topic("Slicing Dataframes", PandasIntro)},
            {...Topic("Modifying Dataframes", PandasIntro)},
            {...Topic("Removing Dataframes", PandasIntro)},
            {...Topic("Dataframe Arithmetic Operations", PandasIntro)},
            {...Topic("Comparing Dataframes", PandasIntro)},
        ]
    }, {
        chapterTitle: `Indexing & Selecting Data`, topics: [
            {...Topic("Index Object", PandasIntro)},
            {...Topic("Reindexing", PandasIntro)},
            {...Topic("Boolean Masking", PandasIntro)},
            {...Topic("Boolean Masking", PandasIntro)},
            {...Topic("fs (File System)", PandasIntro)},
            {...Topic("fs (File System)", PandasIntro)},
        ]
    }, {
        chapterTitle: `MultiIndex`, topics: [
            {...Topic("Creating MultiIndex", PandasIntro)},
            {...Topic("Indexing with MultiIndex", PandasIntro)},
            {...Topic("Cross-Section", PandasIntro)},
            {...Topic("Advanced Reindexing", PandasIntro)},
            {...Topic("Renaming Labels", PandasIntro)},
            {...Topic("Sorting MultiIndex", PandasIntro)},
            {...Topic("Swapping & Reordering Levels", PandasIntro)},
        ]
    }, {
        chapterTitle: `Data Handling`, topics: [
            {...Topic("Sorting", PandasIntro)},
            {...Topic("Iteration", PandasIntro)},
            {...Topic("Concatenation", PandasIntro)},
            {...Topic("Merging and Joining", PandasIntro)},
            {...Topic("Renaming Labels", PandasIntro)},
            {...Topic("Statistical Functions", PandasIntro)},
            {...Topic("Descriptive Statistics", PandasIntro)},
        ]
    }, {
        chapterTitle: `Text Data`, topics: [
            {...Topic(".str", PandasIntro)},
            {...Topic("Text Data Methods", PandasIntro)},
            {...Topic("Handling Missing or Empty Strings", PandasIntro)},
            {...Topic("Categorizing Text", PandasIntro)},
        ]
    }, {
        chapterTitle: `Function Application`, topics: [
            {...Topic("map()", PandasIntro)},
            {...Topic("apply()", PandasIntro)},
            {...Topic("applymap()", PandasIntro)},
            {...Topic("pipe()", PandasIntro)},
        ]
    }, {
        chapterTitle: `Binary Operations & Comparisons`, topics: [
            {...Topic("Binary Comparison Ops", PandasIntro)},
            {...Topic("Arithmetic Binary Ops", PandasIntro)},
            {...Topic("Alignment", PandasIntro)},
            {...Topic("Fill Values", PandasIntro)},
            {...Topic("Boolean Reductions", PandasIntro)},
        ]
    }, {
        chapterTitle: `I/O Tools`, topics: [
            {...Topic("CSV Files", PandasIntro)},
            {...Topic("Excel Files", PandasIntro)},
            {...Topic("JSON Files", PandasIntro)},
            {...Topic("HTML Data", PandasIntro)},
            {...Topic("Clipboard", PandasIntro)},
            {...Topic("HDF5 Files", PandasIntro)},
            {...Topic("Parquet and Feather", PandasIntro)},
            {...Topic("SQL Databases", PandasIntro)},
            {...Topic("Pickle Format", PandasIntro)},
            {...Topic("Comparison with SQL", PandasIntro)},
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { PandasIntro } from './basics/intro';

function Page (){return <LayoutPage topics={PandasTopics} {...contentProps}/>}
export default Page