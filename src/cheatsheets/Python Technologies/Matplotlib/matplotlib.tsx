const contentProps = {
    name: "Matplotlib",
    color: "#1f77b4"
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

export const MatplotlibTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", MatplotlibIntro)}, 
            {...Topic("Setup", MatplotlibIntro)}, 
            {...Topic("Basic Plots", MatplotlibIntro)}, 
            {...Topic("Basic Plot Types", MatplotlibIntro)}, 
            {...Topic("Customization", MatplotlibIntro)}, 
        ]
    }, {
        chapterTitle: `Figures and Subplots`, topics: [
            {...Topic("Figure Management", MatplotlibIntro)}, 
            {...Topic("Subplots and Layouts", MatplotlibIntro)}, 
            {...Topic("Subplot Customization", MatplotlibIntro)}, 
        ]
    }, {
        chapterTitle: `Basic Plotting`, topics: [
            {...Topic("Line Plots", MatplotlibIntro)},
            {...Topic("Scatter Plots", MatplotlibIntro)}, 
            {...Topic("Bar Charts", MatplotlibIntro)}, 
            {...Topic("Histograms", MatplotlibIntro)}, 
            {...Topic("Pie Charts", MatplotlibIntro)}, 
            {...Topic("Box Plots", MatplotlibIntro)}, 
        ]
    }, {
        chapterTitle: `Advanced Plot Types`, topics: [
            {...Topic("Contour and Surface Plots", MatplotlibIntro)},
            {...Topic("3D Plotting", MatplotlibIntro)}, 
            {...Topic("Statistical Plots", MatplotlibIntro)}, 
            {...Topic("Specialized Plots", MatplotlibIntro)}, 
            {...Topic("Time Series and Signal Plots", MatplotlibIntro)}, 
        ]
    }, {
        chapterTitle: `Plot Customization`, topics: [
            {...Topic("Colors and Colormaps", MatplotlibIntro)},
            {...Topic("Text and Annotations", MatplotlibIntro)}, 
            {...Topic("Legends", MatplotlibIntro)}, 
            {...Topic("Ticks and Tick Labels", MatplotlibIntro)}, 
            {...Topic("Axes and Scales", MatplotlibIntro)}, 
        ]
    }, {
        chapterTitle: `Styling and Themes`, topics: [
            {...Topic("Plot Styles", MatplotlibIntro)},
            {...Topic("Colors and Hatching", MatplotlibIntro)}, 
            {...Topic("Background and Figure Style", MatplotlibIntro)}, 
        ]
    }, {
        chapterTitle: `Animations`, topics: [
            {...Topic("Basic Animations", MatplotlibIntro)},
            {...Topic("Advanced Animation", MatplotlibIntro)}, 
        ]
    }, {
        chapterTitle: `Event Handling and Interactivity`, topics: [
            {...Topic("Event Basics", MatplotlibIntro)},
            {...Topic("Mouse Basics", MatplotlibIntro)}, 
            {...Topic("Keyboard Events", MatplotlibIntro)}, 
            {...Topic("Widgets", MatplotlibIntro)}, 
        ]
    }, {
        chapterTitle: `Advanced`, topics: [
            {...Topic("Transforms", MatplotlibIntro)},
            {...Topic("Paths and Path Effects", MatplotlibIntro)}, 
            {...Topic("Artists", MatplotlibIntro)}, 
            {...Topic("Image Processing", MatplotlibIntro)}, 
            {...Topic("Mathematical Expressions and LaTeX", MatplotlibIntro)}, 
        ]
    }, {
        chapterTitle: `Output and Export`, topics: [
            {...Topic("Saving Figures", MatplotlibIntro)},
            {...Topic("Interactive Backends", MatplotlibIntro)}, 
            {...Topic("Printing and Embedding", MatplotlibIntro)},
        ]
    }, {
        chapterTitle: `Toolkits and Extensions`, topics: [
            {...Topic("mpl_toolkits", MatplotlibIntro)},
            {...Topic("Integration with Other Libraries", MatplotlibIntro)}, 
            {...Topic("Extensions and Wrappers", MatplotlibIntro)}, 
        ]
    }, {
        chapterTitle: `Data Handling`, topics: [
            {...Topic("Working with Different Data Sources", MatplotlibIntro)},
            {...Topic("Data Processing for Plotting", MatplotlibIntro)}, 
            {...Topic("Unit Handling", MatplotlibIntro)}, 
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { MatplotlibIntro } from './basics/intro';

function Page (){return <LayoutPage topics={MatplotlibTopics} {...contentProps}/>}
export default Page