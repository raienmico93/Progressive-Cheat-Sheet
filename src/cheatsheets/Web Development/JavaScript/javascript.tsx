const contentProps = {
    name: 'JavaScript',
    color: "#F0DB4F",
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

export const JSTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", JSIntro)},
            {...Topic("Setting up")}, 
            {...Topic("First Program", JSHelloWorld)}, 
            {...Topic("Basic Syntax")}, 
            {...Topic("Comments", JSComments)}, 

            {...Topic("Variables", JSVariables)}, 
            {...Topic("Data Types", JSDataTypes)}, 
            {...Topic("Type Checking", JSTypeChecking)}, 
            {...Topic("Type Conversions", JSTypeConversion)}, 
            // {...Topic("use strict")}, 

            {...Topic("Operators", JSOperators), subtopics: [
                {...Topic("Arithmetic Operators", JSArithmetic)}, 
                {...Topic("Comparison Operators", JSComparison)}, 
                {...Topic("Logical Operators", JSLogical)}, 
                {...Topic("Bitwise Operators", JSBitwise)}, 
                {...Topic("Assignment Operators", JSAssignment)}, 
                {...Topic("Special Operators", JSOtherOperators)},
                {...Topic("Operator Precedence", JSOtherOperators)},
            ]}, 
            {...Topic("Conditionals", JSConditional)}, 
            {...Topic("Loopings", JSLoop)}, 
            {...Topic("Iteration Protocols", JSIterationProtocols)}, 
            {...Topic("Function", JSFunction)},
            {...Topic("Scope and Execution")}, 
            {...Topic("Object", JSObjects)}, 
            {...Topic("Prototypes", JSObjects)},
            {...Topic("JSON", JSJson)},
        ]
    }, {
        chapterTitle: "Built-in Objects", topics: [
            {...Topic("Array", JSArray), subtopics: [
                {...Topic("Array Properties", JSArrayPropertes)}, 
                {...Topic("Array Methods", JSArrayMethods)}, 
            ]}, 
            {...Topic("Strings", JSStrings)}, 
            {...Topic("RegEx", JSRegEx)}, 
            {...Topic("Number", JSNumber)},
            {...Topic("BigInt")},
            {...Topic("Math", JSMath)},
            {...Topic("Boolean", JSBoolean)}, 
            {...Topic("Date and Time")},
            {...Topic("Set", JSSet)}, 
            {...Topic("WeakSet", JSWeakSet)}, 
            {...Topic("Map", JSMap)}, 
            {...Topic("WeakMap", JSWeakMap)},

            {...Topic("Symbol", JSSymbol)}, 
             
            {...Topic("DataView")}, 
            {...Topic("TypedArray")}, 
             
            {...Topic("Reflect")}, 
            {...Topic("Handler")}, 
            {...Topic("Blob")}, 
        ]
    }, {
        chapterTitle: "Error Handling and Debugging", topics: [
            {...Topic("Errors")}, 
            {...Topic("Exception Handling")},
            {...Topic("Debugging")},
        ]
    }, {
        chapterTitle: "ES6 Features", topics: [
            {...Topic("ES6 Intro", ES6.JSES6)}
        ]
    }, {
        chapterTitle: "OOP", topics: [
            {...Topic("OOP", JSOOP)}, 
            {...Topic("Classes", JSClasses)}, 
            {...Topic("Constructors", JSConstructor)}, 
            {...Topic("this keyword", JSThis)}, 
            {...Topic("Encapsulation", JSEncapsulation)}, 
            {...Topic("Inheritance", JSInheritance)}, 
            {...Topic("Polymorphism", JSPolymorphism)}, 
            {...Topic("Abstraction", JSAbstraction)}, 
            {...Topic("super keyword", JSSuper)},
            {...Topic("Accessors and Decorators", JSSuper)},
        ]
    }, {
        chapterTitle: "Asynchronous", topics: [
            {...Topic("Asynchronous", JSAsynchronous)},
            {...Topic("Callbacks", JSCallbacks)}, 
            {...Topic("Promises", JSPromises)}, 
            {...Topic("Async and Await", JSAsyncAwait)}, 
            {...Topic("Async Iteration", JSAsyncAwait)}, 
            {...Topic("Generators", JSAsyncAwait)}, 
        ]
    }, {
        chapterTitle: "HTML DOM & Browser APIs", topics: [
            {...Topic("DOM", HTMLDOMIntro)}, 
            {...Topic("DOM Tree")}, 
            {...Topic("DOM Selecting Elements", HTMLDOMSelectingElements)}, 
            {...Topic("DOM Text Properties", HTMLDOMText)}, 
            {...Topic("DOM Creating Elements", HTMLDOMCreatingElements)}, 
            {...Topic("DOM Removing Elements", HTMLDOMRemovingElements)}, 
            {...Topic("DOM Element Attributes", HTMLDOMAttributes)}, 
            {...Topic("DOM CSS Classes", HTMLDOMClasses)},
            {...Topic("DOM Dimensions", HTMLDOMDimensions)},

            {...Topic("DOM Properties", HTMLDOMProperties)}, 
            
            /*{...Topic("DOM Navigation")},
            {...Topic("Browser Object Model")},
            {...Topic("Modern DOM API")},*/
        ]
    }, {
        chapterTitle: "Events and Event Handling", topics: [
            {...Topic("Events", Event.DOMEvents)}, 
            {...Topic("Event Objects", EventObj.EventObjects), subtopics: [
                {...Topic("Common Event Properties", EventObj.EventObjectCommonTypes)}, 
                {...Topic("Mouse Event Properties", EventObj.EventObjectMouseTypes)}, 
                {...Topic("Keyboard Event Properties", EventObj.EventObjectKeyboardTypes)}, 
                {...Topic("Other Event Properties", EventObj.EventObjectOtherTypes)},
                {...Topic("Event Control Methods", EventObj.EventControlMethods)},  
            ]}, 
            {...Topic("Event Types", EventType.EventTypes), subtopics: [
                {...Topic("Mouse Events", EventType.MouseEvents)}, 
                {...Topic("Keyboard Events", EventType.KeyboardEvents)}, 
                {...Topic("Form Events", EventType.FormEvents)}, 
                {...Topic("Window or Document Events", EventType.WindowPageEvents)},
                {...Topic("Drag and Drop Events", EventType.DragDropEvents)}, 
                {...Topic("Media Events", EventType.MediaEvents)}, 
                {...Topic("Animation and Transition Events", EventType.AnimationEvents)}, 
                {...Topic("Touch Events", EventType.TouchEvents)},
                {...Topic("Clipboard Events", EventType.ClipboardEvents)}, 
                {...Topic("Printing Events", EventType.PrintingEvents)}, 
                {...Topic("Miscellaneous Events", EventType.MiscellaneousEvents)}, 
            ]}, 
            {...Topic("Custom Events", HTMLDOMIntro)}, 
        ]
    }, {
        chapterTitle: "Web API and Storage", topics: [
            {...Topic("Form API", HTMLDOMIntro)}, 
            {...Topic("Storage API", JSStorageAPI)}, 
            {...Topic("Fetch API", HTMLDOMIntro)}, 
            {...Topic("Worker API", HTMLDOMIntro)}, 
            {...Topic("Geolocation API", HTMLDOMIntro)}, 
            {...Topic("Selection API", HTMLDOMIntro)}, 
            //{...Topic("IndexDB", HTMLDOMIntro)}, 
            {...Topic("Canvas API", HTMLDOMIntro)}, 
            {...Topic("File API", HTMLDOMIntro)}, 
        ]
    }, {
        chapterTitle: "Advanced", topics: [
            {...Topic("Errors")}, 
            {...Topic("Exception Handling")},
            {...Topic("Security and Robustness")},
            {...Topic("Modules", JSModules)}, 
            {...Topic("Functional Programming")},
            {...Topic("Testing and Quality")},
            {...Topic("Metaprogramming and Language Internals")},
        ]
    }
]

import LayoutPage from "../../../components/Layout";
import { JSIntro } from "./Basics/Intro";
import { JSHelloWorld } from "./Basics/HelloWorld";
import { JSVariables } from "./Basics/Variables";
import { JSComments } from "./Basics/Comments";
import { JSArithmetic, JSAssignment, JSBitwise, JSComparison, JSLogical, JSOperators, JSOtherOperators } from "./Basics/Operators";
import { JSConditional } from "./Basics/Conditional";
import { JSLoop } from "./Basics/Loop";
import { JSArray, JSArrayMethods, JSArrayPropertes } from "./Basics/Array";
import { JSObjects } from "./Basics/Objects";
import { JSFunction } from "./Basics/Function";
import { JSJson } from "./Basics/JSON";
import { JSClasses } from "./OOP/js-classes";
import { JSOOP } from "./OOP/js-oop";
import { JSConstructor } from "./OOP/js-constructor";
import { JSTypeChecking } from "./Basics/TypeChecking";
import { JSTypeConversion } from "./Basics/TypeConversion";
import { JSDataTypes } from "./Basics/DataTypes";
import { JSThis } from "./OOP/js-this";
import { JSEncapsulation } from "./OOP/js-encapsulation";
import { JSInheritance, JSSuper } from "./OOP/js-inheritance";
import { JSPolymorphism } from "./OOP/js-polymorphism";
import { JSAbstraction } from "./OOP/js-abstraction";
import { JSAsyncAwait } from "./Async/AsyncAndAwait";
import { JSPromises } from "./Async/Promises";
import { JSCallbacks } from "./Async/Callbacks";
import { JSAsynchronous } from "./Async/Asynchronous";
import { JSStrings } from "./Basics/Strings";
import { JSModules } from "./Advanced/Modules";
import { HTMLDOMIntro } from "./DOM and Events/DOMIntro";
import { HTMLDOMSelectingElements } from "./DOM and Events/AccessingElements";
import { HTMLDOMRemovingElements } from "./DOM and Events/RemovingElements";
import { HTMLDOMCreatingElements } from "./DOM and Events/CreatingElements";
import { HTMLDOMAttributes } from "./DOM and Events/attributes";
import { HTMLDOMProperties } from "./DOM and Events/properties";
import { HTMLDOMText } from "./DOM and Events/text";
import { JSNumber } from './Built-in Objects/Number';
import { JSBoolean } from './Built-in Objects/Boolean';
import { JSSymbol } from './Built-in Objects/Symbol';
import { JSSet, JSWeakSet } from './Built-in Objects/Set';
import { JSMap, JSWeakMap } from './Built-in Objects/Map';
import * as Event from './DOM and Events/Events';
import * as EventObj from './DOM and Events/EventObjects';
import * as EventType from './DOM and Events/EventTypes';
import { JSMath } from './Built-in Objects/Math';
import { JSStorageAPI } from './Web API and Storage/StorageAPI';
import { HTMLDOMClasses } from './DOM and Events/CSSClasses';
import * as ES6 from './Basics/ES6';
import { JSIterationProtocols } from './Basics/IterationProtocols';
import { JSRegEx } from './Built-in Objects/RegEx';
import { HTMLDOMDimensions } from './DOM and Events/Dimensions';

function Page (){return <LayoutPage topics={JSTopics} {...contentProps}/>}
export default Page