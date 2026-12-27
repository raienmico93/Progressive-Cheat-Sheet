const contentProps = {
    name: "SciPy",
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

export const SciPyTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)},
            {...Topic("Setup", Intro)},
            {...Topic("Import", Intro)},
            {...Topic("Working with NumPy Arrays", Intro)},
        ]
    }, {
        chapterTitle: `Scientific Computing`, topics: [
            {...Topic("Clusters", Intro), subtopics: [
                {...Topic("Hierarchical Clustering", Intro)},
                {...Topic("K-means Clustering", Intro)},
                {...Topic("Distance Metrics", Intro)},
            ]},
            {...Topic("Constants", Intro), subtopics: [
                {...Topic("Mathematical Constants", Intro)},
                {...Topic("Physical Constants", Intro)},
                {...Topic("Unit Conversion", Intro)},
                {...Topic("Astronomical Constants", Intro)},
            ]},
            {...Topic("Fourier Transforms", Intro), subtopics: [
                {...Topic("FFTPack", Intro)},
                {...Topic("Discrete Fourier Transform", Intro)},
                {...Topic("Fast Fourier Transform", Intro)},
            ]},
            {...Topic("Integration", Intro), subtopics: [
                {...Topic("Single Integration", Intro)},
                {...Topic("Double Integration", Intro)},
                {...Topic("Triple Integration", Intro)},
                {...Topic("Multiple Integration", Intro)},
                {...Topic("Special Integrals", Intro)},
            ]},
            {...Topic("Differential Equations", Intro), subtopics: [
                {...Topic("Ordinary Differential Equations", Intro)},
                {...Topic("Discontinuous Functions", Intro)},
                {...Topic("Oscillatory Functions", Intro)},
                {...Topic("Partial Differential Equations", Intro)},
                {...Topic("Stochastic Differential Equations", Intro)},
                {...Topic("fs", Intro)},
            ]},
            {...Topic("Interpolation", Intro), subtopics: [
                {...Topic("1D Interpolation", Intro)},
                {...Topic("Multi-Dimensional Interpolation", Intro)},
                {...Topic("Unstructured/Scattered Data Interpolation", Intro)},
                {...Topic("Spline Interpolation", Intro)},
                {...Topic("Multivariate Splines on Rectilinear Grids", Intro)},
            ]},
            {...Topic("Curve Fitting", Intro), subtopics: [
                {...Topic("Linear Curve Fitting", Intro)},
                {...Topic("Non-Linear Curve Fitting", Intro)},
                {...Topic("Advanced Fitting", Intro)},
            ]},
            {...Topic("Input and Output", Intro), subtopics: [
                {...Topic("Reading & Writing Files", Intro)},
                {...Topic("Working with Different File Formats", Intro)},
                {...Topic("Efficient Data Storage", Intro)},
                {...Topic("Data Loading/Saving", Intro)}
            ]},
            {...Topic("Linear Algebra", Intro), subtopics: [
                {...Topic("Matrix Operations", Intro)},
                {...Topic("Decompositions", Intro)},
                {...Topic("Linear Systems", Intro)},
                {...Topic("Eigenvalues & Eigenvectors", Intro)},
                {...Topic("", Intro)},
            ]},
            {...Topic("Image Processing", Intro), subtopics: [
                {...Topic("Image I/O and Basics", Intro)},
                {...Topic("Image Transformations", Intro)},
                {...Topic("Filtering and Edge Detection", Intro)},
                {...Topic("Morphological Operations", Intro)},
                {...Topic("Image Segmentation", Intro)},
            ]},
            {...Topic("Optimization", Intro), subtopics: [
                {...Topic("Matrices and Norms", Intro)},
                {...Topic("Unconstrained Optimization", Intro)},
                {...Topic("Constrained Optimization", Intro)},
                {...Topic("Root Finding", Intro)},
                {...Topic("Least Squares", Intro)},
            ]},
            {...Topic("Signal Processing", Intro), subtopics: [
                {...Topic("Signal Filtering & Smoothing", Intro)},
                {...Topic("Time-Frequency Analysis", Intro)},
                {...Topic("Advanced Signal Processing", Intro)},
                {...Topic("Filter Design", Intro)}
            ]},
            {...Topic("Statistics", Intro), subtopics: [
                {...Topic("Descriptive Statistics", Intro)},
                {...Topic("Probability Distributions", Intro)},
                {...Topic("Statistical Tests", Intro)},
                {...Topic("Statistical Modeling", Intro)},
                {...Topic("Advanced Statistics", Intro)},
            ]},
            {...Topic("Spatial Data", Intro), subtopics: [
                {...Topic("Spatial Data Structures", Intro)},
                {...Topic("Spatial Computations", Intro)}
            ]},
            {...Topic("Special Functions", Intro), subtopics: [
                {...Topic("Mathematical Special Functions", Intro)},
                {...Topic("Special Math Functions", Intro)}
            ]},

        ]
    }, {
        chapterTitle: `s`, topics: [
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
            {...Topic("fs", Intro)},
        ]
    }, 
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './basics/intro';

function Page (){return <LayoutPage topics={SciPyTopics} {...contentProps}/>}
export default Page