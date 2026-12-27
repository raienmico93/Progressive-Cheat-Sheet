const contentProps = {
    name: "Dart",
    color: "#0aa",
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

export const DartTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)},
            {...Topic("Environment Setup", Setup)},
            {...Topic("Syntax", Syntax)},
            {...Topic("Comments", Comments)},
            {...Topic("Variables", Variables)},
            {...Topic("Data Types", DataTypes)},
            {...Topic("Type System", TypeSystem)},
            {...Topic("Operators", Op.Operators), subtopics: [
                {...Topic("Arithmetic Operators",  Intro)},
                {...Topic("Comparison Operators",  Intro)},
                {...Topic("Logical Operators",     Intro)},
                {...Topic("Bitwise Operators",     Intro)},
                {...Topic("Assignment Operators",  Intro)},
                {...Topic("Type Test Operators",   Intro)},
                {...Topic("Conditional Operators", Intro)},
                {...Topic("Operator Precedence",   Intro)},
            ]},
            {...Topic("Conditionals", Dm.Conditionals), subtopics: [
                {...Topic("If and else Statements", Dm.Conditionals)},
                {...Topic("switch Statement", Dm.Conditionals)},
                {...Topic("Pattern Matching", Dm.Conditionals)},
                {...Topic("Ternary Operator", Dm.Conditionals)},
            ]},
            {...Topic("Loops", Lp.Loops), subtopics: [
                {...Topic("while Loop", Lp.Loops)},
                {...Topic("do while Loop", Lp.Loops)},
                {...Topic("for Loop", Lp.Loops)},
                {...Topic("Jump Statements", Lp.Loops)},
            ]},
            {...Topic("Exceptions", Intro), subtopics: [
                {...Topic("Exception Types", Intro)},
                {...Topic("Throwing Exceptions", Intro)},
                {...Topic("Catching Exceptions", Intro)},
                {...Topic("Finally Block", Intro)},
                {...Topic("Custom Exceptions", Intro)},
                {...Topic("Checked vs Unchecked Exceptions", Intro)},
            ]},
            {...Topic("Functions", Intro), subtopics: [
                {...Topic("Advaned Functions", Intro)},
            ]},
            {...Topic("Strings", Intro)},
        ]
    }, {
        chapterTitle: "OOP", topics: [
            {...Topic("OOP", Intro)},
            {...Topic("Classes and Objects", Intro)},
            {...Topic("Constructors", Intro)},
            {...Topic("Properties", Intro)},
            {...Topic("Methods", Intro)},
            {...Topic("Encapsulation", Intro)},
            {...Topic("Inheritance", Intro)},
            {...Topic("Polymorphism", Intro)},
            {...Topic("Abstract and Interfaces", Intro)},
            {...Topic("Mixins", Intro)},
            {...Topic("Sealed Classes", Intro)},
            {...Topic("Record Types", Intro)},
            {...Topic("Patterns", Intro)},
        ]
    }, {
        chapterTitle: "Collections and Generics", topics: [
            {...Topic("Collections", Intro), subtopics: [
                {...Topic("List", Intro)},
                {...Topic("Set", Intro)},
                {...Topic("Map", Intro)},
            ]},
            {...Topic("Generics", Intro)},
            {...Topic("Collection Utilities", Intro), subtopics: [
                {...Topic("Iterable Operations", Intro)},
                {...Topic("Functional Methods", Intro)},
                {...Topic("Extension Methods", Intro)},
            ]},
        ]
    }, {
        chapterTitle: "Asynchronous Programming", topics: [
            {...Topic("Futures", Intro), subtopics: [
                {...Topic("Futures Utilities", Intro)},
            ]},
            {...Topic("Streams", Intro), subtopics: [
                {...Topic("Streams Utilities", Intro)},
            ]},
            {...Topic("Isolates", Intro)},
        ]
    }, {
        chapterTitle: "Modules and Packages", topics: [
            {...Topic("Libraries and Imports", Intro)},
            {...Topic("Package Management", Intro)},
            {...Topic("Creating Packages", Intro)},
            {...Topic("Core Dart Libraries", Intro)},
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { Comments } from './Basics/Comments';
import { DataTypes } from './Basics/DataTypes';
import { Intro } from "./Basics/Intro";
import * as Op from './Basics/Operators';
import * as Dm from './Basics/Conditionals';
import * as Lp from './Basics/Loops';
import { Setup } from './Basics/Setup';
import { Syntax } from './Basics/Syntax';
import { TypeSystem } from './Basics/TypeSystem';
import { Variables } from './Basics/Variables';

function Page (){return <LayoutPage topics={DartTopics} {...contentProps}/>}
export default Page