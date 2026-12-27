const contentProps = {
    name: "jQuery",
    color: "#0868AC",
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

export const JQueryTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)}, 
            {...Topic("Setup", Intro)}, 
            {...Topic("Basics", Intro)}, 
            {...Topic("Syntax", Syntax)}, 
            {...Topic("Document Ready", Intro)},
            {...Topic("Selectors", Selectors)}, 
        ]
    }, {
        chapterTitle: 'Traversing', topics: [
            {...Topic("Ancestors", Ancestors)}, 
            {...Topic("Descendants", Descendants)}, 
            {...Topic("Siblings", Siblings)}, 
            {...Topic("Filtering", Filtering)}
        ]
    }, {
        chapterTitle: `DOM Manipulation`, topics: [
            {...Topic("DOM Manipulation", DOMManipulation)}, 
            {...Topic("DOM Inserting Elements", Adding)}, 
            {...Topic("DOM Attributes", Attributes)},
            {...Topic("DOM Properties", Properties)},
        ]
    }, {
        chapterTitle: 'CSS & Styling', topics: [
            // {...Topic("CSS Classes", DOMClasses)}, 
            // {...Topic("CSS Manipulation", DOMStyling)}, 
            {...Topic("Dimensions", Events)}, 
        ]
    }, {
        chapterTitle: 'Events Handling and Functions', topics: [
            {...Topic("Event", Events)}, 
            {...Topic("Binding Events", Events)}, 
            {...Topic("Common Events", Events), subtopics: [
                {...Topic("Mouse Events")}, 
                {...Topic("Keyboard Events")}, 
                {...Topic("Form and Input Events")}, 
                {...Topic("Focus Events")}, 
                {...Topic("Window Events")}, 
            ]}, 
            //{...Topic("Event Methods", EventMethods)}, 
            //{...Topic("Shortcut Event Methods", Events)}, 
            {...Topic("Event Object", EventObjects)}, 
            {...Topic("Event Delegation")},
            {...Topic("Custom Events")},
            {...Topic("Event Management")}, 
            {...Topic("Callback Functions", CallbackFunctions)},
            {...Topic("Chaining Functions", ChainingFunctions)}
        ]
    }, {
        chapterTitle: "Effects and Animations", topics: [
            {...Topic("Effects",Effects)},
            {...Topic("Basic Events", HideShow)}, 
            {...Topic("Fading", Fading)}, 
            {...Topic("Sliding", Sliding)}, 
            {...Topic("Custom Animation", Animations)}, 
            {...Topic("Animation Control")}, 
            //{...Topic("Queue and Execution Control", QueueAndExecution)}, 
            //{...Topic("Effect Settings", QueueAndExecution)}, 
        ]
    }, {
        chapterTitle: "AJAX", topics: [
            {...Topic("AJAX Intro", AJAXIntro)}, 
            {...Topic("AJAX Method", AJAXLoad)},
            {...Topic("AJAX Shorthand Methods", AJAXLoad), subtopics: [
                {...Topic("AJAX .get()", AJAXGet)}, 
                {...Topic("AJAX .post()", AJAXPost)}, 
                {...Topic("AJAX .getJSON()", AJAXGetJSON)}, 
                {...Topic("AJAX .getScript()", AJAXLoad)}, 
                {...Topic("AJAX .load()", AJAXLoad)}, 
            ]},  
            {...Topic("Global AJAX Events", AJAXLoad)}, 
            {...Topic("JSON Handling", AJAXLoad)}, 
        ]
    }, {
        chapterTitle: "Utilities and Miscellaneous", topics: [
            {...Topic("Utilities", jQueryUtilities)},
            {...Topic("$.each()", HideShow)}, 
            {...Topic("$.extend()", Fading)}, 
            {...Topic("$.grep()", Sliding)}, 
            {...Topic("$.map()", Animations)}, 
            {...Topic("$.inArray()", Animations)}, 
            {...Topic("$.isArray()", Animations)}, 
            {...Topic("$.isFunction()", Animations)}, 
            {...Topic("$.type()", Animations)}, 
        ]
    }, {
        chapterTitle: "UI and Plugins", topics: [
            {...Topic("UI Intro", HideShow)}, 
            {...Topic("UI Interactions", Fading)}, 
            {...Topic("UI Widgets", Sliding)}, 
            {...Topic("UI Effects", Animations)}, 
            {...Topic("Plugins", Animations)}, 
        ]
    }, {
        chapterTitle: "Reference", topics: [
            {...Topic("Selectors Reference", HideShow)}, 
            {...Topic("Events Reference", Fading)}, 
            {...Topic("Effects Reference", Sliding)}, 
            {...Topic("HTML and CSS Reference", Animations)}, 
            {...Topic("Traversing Reference", Animations)}, 
            {...Topic("Miscellaneous Reference", Animations)}, 
            {...Topic("Properties Reference", Animations)}, 
            {...Topic("Utilities Reference", Animations)}, 
        ]
    }, 
]

import LayoutPage from "../../../components/Layout";
import { AJAXGet, AJAXGetJSON } from './AJAX/get';
import { AJAXIntro } from './AJAX/intro';
import { AJAXLoad } from './AJAX/load';
import { AJAXPost } from './AJAX/post';
import { DOMManipulation } from './Basics/dom-manipulation';
import { Events } from './Basics/events';
import { Intro } from './Basics/intro';
import { Selectors } from './Basics/selectors';
import { Syntax } from './Basics/syntax';
import { Ancestors, Descendants, Filtering, Siblings } from './Basics/traversing';
import { Adding } from './DOM Manipulation/Adding';
import { Attributes } from './DOM Manipulation/Attributes';
import { Properties } from './DOM Manipulation/Properties';
import { Animations } from './Effects/animate';
import { Effects } from './Effects/Effects';
import { Fading } from './Effects/fading';
import { HideShow } from './Effects/hide-show';
//import { QueueAndExecution } from './Effects/queue-and-execution';
import { Sliding } from './Effects/sliding';
import { CallbackFunctions } from './Event Handling and Functions/CallbackFunctions';
import { ChainingFunctions } from './Event Handling and Functions/ChainingFunctions';
//import { EventMethods } from './Event Handling and Functions/EventMethods';
import { EventObjects } from './Event Handling and Functions/EventObjects';
import { jQueryUtilities } from './Utilities/Utilities';

function Page (){return <LayoutPage topics={JQueryTopics} {...contentProps}/>}
export default Page