const contentProps = {
    name: "C#",
    color: "#ae2db0",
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

export const CSTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", CSIntro)}, 
            {...Topic("Setup", CSIntro)}, 
            {...Topic("Program Structure", CSIntro)}, 
            {...Topic("Syntax", CSStructure)}, 
            {...Topic("Print", CSIntro)}, 
            {...Topic("Comments", CSComments)}, 
            {...Topic("Variables", CSVariables)}, 
            {...Topic("Constants")}, 
            {...Topic("Identifiers", CSIdentifiers)}, 
            {...Topic("Data Types", CSDataTypes)}, 
            {...Topic("Type Casting")}, 
            {...Topic("Operators", Operators), subtopics: [
                {...Topic("Arithmetic Operators", Arithmetic)}, 
                {...Topic("Comparison Operators", Comparison)}, 
                {...Topic("Logical Operators", Logical)}, 
                {...Topic("Bitwise Operators", Bitwise)}, 
                {...Topic("Assignment Operators", Assignment)}, 
                {...Topic("Unary Operators", UnaryOperators)}, 
                {...Topic("Other Operators", OtherOperators)}, 
                {...Topic("Operator Precedence", OperatorPrecedence)},
            ]}, 
            {...Topic("Input and Output", CSIO)}, 
            {...Topic("Conditionals", CSConditionals), subtopics: [
                {...Topic("If and else Statements", CSIfandIfElse)}, 
                {...Topic("Shorthand Conditionals", CSShorthandConditionals)}, 
                {...Topic("Switch Statement", CSSwitchStatement)},
            ]}, 
            {...Topic("Looping", CSLoopings), subtopics: [
                {...Topic("While Loop", CSWhile)}, 
                {...Topic("Do While Loop", CSDoWhile)}, 
                {...Topic("For Loop", CSFor)}, 
                {...Topic("Foreach Loop", CSForEach)}, 
                {...Topic("Looping Control", CSLoopControl)},
            ]}, 
            {...Topic("Methods", CSMethods)},
            {...Topic("Arrays", CSArrays), subtopics: [
                {...Topic("Arrays Properties", CSArraysProperties)}, 
                {...Topic("Arrays Methods", CSArraysMethods)},
            ]}, 
            {...Topic("Strings", CSStrings), subtopics: [
                {...Topic("String Interpolation", CSStringInterpolation)},
            ]}, 
        ]
    }, {
        chapterTitle: "OOP", topics: [
            {...Topic("OOP", CSOOP)}, 
            {...Topic("Classes and Objects", CSClassesAndObjects)}, 
            {...Topic("Properties and Fields")}, 
            {...Topic("Constructors", CSConstructors)}, 
            {...Topic("Destructors", CSDestructors)}, 
            {...Topic("Access Modifiers", CSAccessModifiers)}, 
            {...Topic("Encapsulation", CSEncapsulation)}, 
            {...Topic("Inheritance", CSInheritance)}, 
            {...Topic("Polymorphism", CSPolymorphism)}, 
            {...Topic("Abstraction", CSAbstraction)},
            {...Topic("Interface")},
            {...Topic("Sealed Types and Members")},
            {...Topic("Composition")},
            {...Topic("Structures", CSStructs)},
            {...Topic("Records")},
            {...Topic("Primary Constructors")},
            {...Topic("Partial Types")},
            {...Topic("Enums", CSEnums)},
            {...Topic("Namespaces")},
            {...Topic("Preprocessor Directives")}, 
        ]
    }, {
        chapterTitle: "Collections and Generics", topics: [
            {...Topic("Collections", CSCollections), subtopics: [
                {...Topic("System Collections Generic", SystemCollectionsGeneric)},
                {...Topic("System Collections Concurrent")},
                {...Topic("System Collections Immutable")},
                {...Topic("System Collections")},
            ]},
            {...Topic("Generics", CSGenerics)}, 
            {...Topic("Generic Constraints")}, 
            {...Topic("Generic Variance")}, 
            {...Topic("Generic Design")}, 
        ]
    }, {
        chapterTitle: "Functional and Delegates", topics: [
            {...Topic("Delegates")}, 
            {...Topic("Lambda Expressions")}, 
            {...Topic("Events")}, 
            {...Topic("Anonymous Methods")}, 
        ]
    }, {
        chapterTitle: "LINQ", topics: [
            {...Topic("LINQ", CSLinq)}, 
            {...Topic("LINQ Filtering")}, 
            {...Topic("LINQ Projection")}, 
            {...Topic("LINQ Sorting")}, 
            {...Topic("LINQ Aggregation")}, 
            {...Topic("LINQ Element Operations")}, 
            {...Topic("LINQ Set Operations")}, 
            {...Topic("LINQ Grouping and Joining")},
            {...Topic("LINQ Performance")},  
        ]
    }, {
        chapterTitle: "Robustness & Resource Management", topics: [
            {...Topic("Exception Handling")}, 
            {...Topic("Custom Exceptions")}, 
            {...Topic("File Handling")},
            {...Topic("Serialization")},
            {...Topic("Resource Management")}, 
        ]
    }, {
        chapterTitle: "Modern Features", topics: [
            {...Topic("Modern Language Features")}, 
            {...Topic("Null Safety and Type Safety")}, 
            {...Topic("Deconstruction")}, 
            {...Topic("Discards")}, 
        ]
    }, {
        chapterTitle: "Asynchronous & Concurrent Programming", topics: [
            {...Topic("Multithreading & Concurrency")}, 
            {...Topic("Asynchronous Programming")}, 
            {...Topic("Tasks & Parallel Library (TPL)")},
            {...Topic("Memory Management & Performance")}, 
        ]
    }, {
        chapterTitle: "Advanced Features", topics: [
            {...Topic("Pattern matching")}, 
            {...Topic("Nullable reference types")},
            {...Topic("Async/await")}, 
            {...Topic("Tasks")},
            {...Topic("Cancellation")},
            {...Topic("Concurrent programming")},
            {...Topic("Memory management")}
        ]
    }, /*{
        chapterTitle: "Advanced Features", topics: [
            {...Topic("Extension Methods", CSGenerics)}, 
            {...Topic("Attributes", CSGenerics)}, 
            {...Topic("Reflection", CSGenerics)},
            {...Topic("Unsafe Code & Low-Level Programming", CSGenerics)}, 
            {...Topic("Di and IoC", CSGenerics)},
            {...Topic("Unit Testing & Quality Assurance", CSGenerics)},
            {...Topic("Package Management and Porject Structure", CSGenerics)},
        ]
    }, */
]

import LayoutPage from "../../../components/Layout";
import { CSConditionals, CSIfandIfElse, CSShorthandConditionals, CSSwitchStatement } from "./basics/cs-conditionals";
import { CSDataTypes } from "./basics/cs-data-types";
import { CSDoWhile, CSFor, CSForEach, CSLoopControl, CSLoopings, CSWhile } from "./basics/cs-loopings";
import { Arithmetic, Assignment, Bitwise, Comparison, Logical, 
    OperatorPrecedence, Operators, OtherOperators, UnaryOperators } from "./basics/cs-operators";
import { CSIntro } from "./basics/cs-intro";
import { CSStructure } from "./basics/cs-structure";
import { CSComments } from "./basics/cs-comments";
import { CSIdentifiers, CSVariables } from "./basics/cs-variables";
import { CSGenerics } from './advanced/cs-generics';
import { CSStringInterpolation, CSStrings } from './basics/cs-strings';
import { CSMethods } from './basics/cs-methods';
import { CSArrays, CSArraysMethods, CSArraysProperties } from './basics/cs-arrays';
import { CSInheritance } from './oop/cs-inheritance';
import { CSEncapsulation } from './oop/cs-encapsulation';
import { CSConstructors, CSDestructors } from './oop/cs-constructors';
import { CSClassesAndObjects } from './oop/cs-classes-and-objects';
import { CSOOP } from './oop/cs-oop';
import { CSPolymorphism } from './oop/cs-polymorphism';
import { CSAbstraction } from './oop/cs-abstraction';
import { CSCollections, SystemCollectionsGeneric } from './advanced/cs-collections';
import { CSIO } from './basics/cs-io';
import { CSAccessModifiers } from './oop/cs-access-modifiers';
import { CSStructs } from './basics/cs-structs';
import { CSEnums } from './oop/cs-enums';
import { CSLinq } from './advanced/LINQ';

function Page (){return <LayoutPage topics={CSTopics} {...contentProps}/>}
export default Page