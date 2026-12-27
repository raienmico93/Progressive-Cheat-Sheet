const contentProps = {
    name: "React",
    color: "#61DBFB",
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

export const ReactTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", ReactIntro)}, 
            {...Topic("Installation", ReactInstallation)}, 
            {...Topic("Application Structure", ReactAppStructure)}, 
            {...Topic("JSX", ReactJSX)}, 
            {...Topic("Components", ReactComponents)}, 
            {...Topic("Props", ReactProps)}, 
            {...Topic("Conditional Rendering", ReactConditionals)}, 
            {...Topic("Lists and Keys", ReactLists)},
            {...Topic("State", ReactState)}, 
            {...Topic("Event Handling", ReactEventHandling)},
            {...Topic("Forms")},
            {...Topic("Styling", ReactCSS), subtopics: [
                {...Topic("Styled Components", ReactStyledComponents)},
                {...Topic("Inline Style")},
                {...Topic("Bootstrap")},
                {...Topic("Tailwind CSS")},
                {...Topic("Material UI")},
                {...Topic("Icons")},
            ]},
            {...Topic("Images")},
            {...Topic("Tables")},
            {...Topic("Map")},
            {...Topic("Static Type Checking", ReactLists)},
        ]
    }, {
        chapterTitle: `Hooks`, topics: [
            {...Topic("useState", ReactUseState)}, 
            {...Topic("useEffect", ReactUseEffect)}, 
            {...Topic("useContext", ReactUseContext)}, 
            {...Topic("useRef", ReactUseRef)}, 
            {...Topic("useReducer", ReactUseReducer)}, 
            {...Topic("useCallback", ReactUseCallback)}, 
            {...Topic("useMemo", ReactUseMemo)},
            {...Topic("Custom Hooks", ReactCustomHooks)}
        ]
    }, {
        chapterTitle: `Effects and External Systems`, topics: [
            {...Topic("Side Effect Management")}, 
            {...Topic("Effect Design")}, 
            {...Topic("Async Rendering Concerns")}, 
        ]
    }, {
        chapterTitle: `Component Communication`, topics: [
            {...Topic("Parent to Child Communication")}, 
            {...Topic("Child to Parent Communication")}, 
            {...Topic("Sibling Communication")}, 
            {...Topic("Deep Component Communication")}
        ]
    }, {
        chapterTitle: "Routing", topics: [
            Topic("Router", ReactRouter),
            Topic("BrowserRouter"),
            Topic("Routes"),
            Topic("Route Parameters"),
            Topic("Nested Routes"),
            Topic("Navigate"),
            Topic("Protected Routes"),
            Topic("404 Pages"),
        ]
    }, {
        chapterTitle: "Working with Data", topics: [
            Topic("Fetching API Data", ReactFetchingAPI),
            Topic("Async/Await"),
            Topic("Axios"),
            Topic("Loading States"),
            Topic("Error Handling"),
            Topic("CRUD Operations"),
            Topic("REST API"),
            Topic("JSON Server"),
        ]
    },{
        chapterTitle: "Advanced", topics: [
            {...Topic("Higher-Order Components", ReactHOC)}, 
            {...Topic("Code Splitting", ReactCodeSplitting)},
            {...Topic("Render Props")},
            {...Topic("Forwarding Refs")},
            {...Topic("Error Boundaries")},
        ]
    }, /*{
        chapterTitle: `Form Management`, topics: [
            {...Topic("Form Handling", ReactEventHandling)}, 
            {...Topic("Forms", ReactCSS)},
            {...Topic("Controlled Components", ReactEventHandling)}, 
            {...Topic("Uncontrolled Components", ReactEventHandling)}, 
            {...Topic("Form Components", ReactEventHandling)}, 
        ]
    },*/
]

import LayoutPage from "../../../components/Layout";
import { ReactHOC } from "./Advanced/HOC";
import { ReactRouter } from "./Advanced/Router";
import { ReactComponents } from "./Basics/Components";
import { ReactConditionals } from "./Basics/Conditionals";
import { ReactCSS } from "./Basics/Styling";
import { ReactEventHandling } from "./Basics/EventHandling";
import { ReactInstallation } from "./Basics/Installation";
import { ReactIntro } from "./Basics/Introduction";
import { ReactJSX } from "./Basics/JSX";
import { ReactLists } from "./Basics/Lists";
import { ReactProps } from "./Basics/Props";
import { ReactState } from "./Basics/State";
import { ReactUseContext } from "./Hooks/UseContext";
import { ReactUseEffect } from "./Hooks/UseEffect";
import { ReactUseReducer } from "./Hooks/UseReducer";
import { ReactUseRef } from "./Hooks/UseRef";
import { ReactUseState } from "./Hooks/UseState";
import { ReactUseCallback } from './Hooks/UseCallback';
import { ReactUseMemo } from './Hooks/UseMemo';
import { ReactStyledComponents } from './Basics/Styling/StyledComponents';
import { ReactCustomHooks } from './Hooks/CustomHooks';
import { ReactFetchingAPI } from './Working with Data/Fetching';
import { ReactAppStructure } from './Basics/ApplicationStructure';
import { ReactCodeSplitting } from './Advanced/CodeSplitting';

function Page (){return <LayoutPage topics={ReactTopics} {...contentProps}/>}
export default Page