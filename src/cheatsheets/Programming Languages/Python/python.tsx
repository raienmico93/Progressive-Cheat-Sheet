const contentProps = {
    name: "Python",
    color: "#4392d2"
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

export const PythonTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", PythonIntro)},
            {...Topic("Setup")},
            {...Topic("Print")},
            {...Topic("Syntax")},
            {...Topic("Comments", PythonComments)},
            {...Topic("Variables", PythonVariables)},
            {...Topic("Data Types", PythonDataTypes)},
            {...Topic("Type Checking", PythonTypeChecking)},
            {...Topic("Type Conversion", PythonTypeConversion)},
            // {...Topic("User Input", PythonTypeConversion)},
            {...Topic("Operators", PythonOperators), subtopics: [
                {...Topic("Arithmetic Operators", PythonArithmetic)},
                {...Topic("Comparison Operators", PythonComparison)},
                {...Topic("Logical Operators", PythonLogical)},
                {...Topic("Bitwise Operators", PythonBitwise)},
                {...Topic("Assignment Operators", PythonAssignment)},
                {...Topic("Identity Operators", PythonIdentity)},
                {...Topic("Membership Operators", PythonMembership)},
                {...Topic("Warlus Operator", PythonWarlus)},
                {...Topic("Operator Precedence", PythonMembership)},
            ]},
            {...Topic("Conditionals", PythonConditionals)},
            {...Topic("Match Case", PythonMatchCase)},
            {...Topic("Looping", PythonLooping)},
            {...Topic("Strings", Str.PythonString), subtopics: [
                {...Topic("String Operators",  Str.PythonStringOperators)},
                {...Topic("String Indexing",   Str.PythonStringIndexing)},
                {...Topic("String Slicing",    Str.PythonStringSlicing)},
                {...Topic("String Methods",    Str.PythonStringMethods)},
                {...Topic("String Formatting", Str.PythonStringFormatting)},
                {...Topic("Escape Characters", Str.PythonStringMethods)},
            ]},
            {...Topic("Lists", PythonLists)},
            {...Topic("Tuples", PythonTuples)},
            {...Topic("Sets", PythonSets)},
            {...Topic("Dictionary", PythonDictionary)},
            {...Topic("Collection Utilities", PythonCollection)},
            {...Topic("Function", PythonFunctions)},
            {...Topic("Comprehension", PythonComprehension)},
        ]
    }, {
        chapterTitle: "OOP", topics: [
            {...Topic("Classes and Objects", PythonClassesAndObjects)},
            {...Topic("Constructors", PythonConstructor)},
            {...Topic("self keyword")},
            {...Topic("Method Types", PythonMethodTypes)},
            {...Topic("Special Methods", PythonSpecialMethods)},
            {...Topic("Encapsulation", PythonEncapsulation)},
            {...Topic("Inheritance", PythonInheritance)},
            {...Topic("Polymorphism", PythonPolymorphism)},
            {...Topic("Abstraction")},
            {...Topic("Composition")},
            
        ]
    },  {
        chapterTitle: "Type System", topics: [
            {...Topic("Type System", PythonTypeSystem)},
            {...Topic("Type Annotations")},
            {...Topic("Core Typing Concepts")},
            {...Topic("Advanced Typing")},
            {...Topic("Static Typing")},
        ]
    }, {
        chapterTitle: "Modules and Packages", topics: [
            {...Topic("Modules", PythonModules)},
            {...Topic("Packages")},
            {...Topic("Project Packaging")},
            {...Topic("Package Management", PythonPIP)},
        ]
    }, {
        chapterTitle: "Interaction & Persistence", topics: [
            {...Topic("File Handling", PythonFileHandling)},
            {...Topic("Read Files")},
            {...Topic("Write Files")},
            {...Topic("Rename Files")},
            {...Topic("Delete Files")},
            {...Topic("Directories")},
            {...Topic("File Methods")},
            {...Topic("OS File")},
            {...Topic("OS Path Methods")},
            {...Topic("Data Serialization", PythonSerialization)},
        ]
    }, {
        chapterTitle: "Error and Exception Handling", topics: [
            {...Topic("Errors", PythonErrors)},
            //{...Topic("Built-in Exceptions")},
            {...Topic("Exception Handling", PythonExceptionHandling)},
            {...Topic("Raising Exceptions", PythonRaisingExceptions)},
            {...Topic("Custom Exceptions", PythonCustomExceptions)},
            {...Topic("Assertion", PythonAssertions)},
            {...Topic("Error Design")},
        ]
    }, {
        chapterTitle: "Virtual and Dependency", topics: [
            {...Topic("Virtual Environments")},
            {...Topic("Dependencies")},
            {...Topic("Modern Dependency Management")},
            {...Topic("Dependency Secirity")},
        ]
    }, {
        chapterTitle: "Standard Library", topics: [
            {...Topic("Collections")},
            {...Topic("Iteration")},
            {...Topic("File System")},
            {...Topic("Data Formats")},
            {...Topic("System Iteration")},
            {...Topic("Other Essential Modules")},
        ]
    }, {
        chapterTitle: "Functional Programming", topics: [
            {...Topic("Functional", PythonFunctional)},
            {...Topic("Iterators", PythonIterators)},
            {...Topic("Generators", PythonGenerators)},
            {...Topic("Closures", PythonClosures)},
            {...Topic("Decorators", PythonDecorators)},
            {...Topic("Higher Order Functions", PythonHigherOrderFunctions)},
            {...Topic("Context Descriptors")},
            {...Topic("Descriptors")},
        ]
    }, {
        chapterTitle: "Libraries", topics: [
            {...Topic("Date and Time")},
            {...Topic("Math")},
            {...Topic("Regex")},
        ]
    }, {
        chapterTitle: "Cocurrency and Networking", topics: [
            {...Topic("Multithreading")},
            {...Topic("Async Programming")},
        ]
    }, {
        chapterTitle: "Miscellaneous", topics: [
            {...Topic("")},
            {...Topic("")},
            {...Topic("")},
            {...Topic("")},
        ]
    }
]

import LayoutPage from "../../../components/Layout";
import { PythonComments } from "./Basics/Comments";
import { PythonConditionals, PythonMatchCase } from "./Basics/Conditionals";
import { PythonDataTypes } from "./Basics/DataTypes";
import { PythonDictionary } from "./Basics/Dicitionary";
import { PythonIntro } from "./Basics/Intro";
import { PythonLists } from "./Basics/Lists";
import { PythonLooping } from "./Basics/Loopings";
import { PythonArithmetic, PythonAssignment, PythonBitwise, PythonComparison, PythonIdentity, PythonLogical, PythonMembership, PythonOperators, PythonWarlus } from "./Basics/Operators";
import { PythonSets } from "./Basics/Sets";
import { PythonTuples } from "./Basics/Tuples";
import { PythonTypeChecking } from "./Basics/TypeChecking";
import { PythonTypeConversion } from "./Basics/TypeConversion";
import { PythonVariables } from "./Basics/Variables";
import { PythonFunctions } from "./Basics/Functions";
//import { PythonObjects } from "./basics/python-objects";
import * as Str from "./Basics/Strings";
import { PythonClassesAndObjects } from "./OOP/ClassesAndObjects";
import { PythonInheritance } from "./OOP/Inheritance";
import { PythonEncapsulation } from "./OOP/Encapsulation";
import { PythonConstructor } from "./OOP/Constructor";
import { PythonPolymorphism } from './OOP/Polymorphism';
import { PythonPIP } from './Advanced/Pip';
import { PythonModules } from './Basics/Modules';
import { PythonFileHandling } from './File Handling and IO/FileHandling';
import { PythonFunctional } from './Functional/Functional';
import { PythonIterators } from './Functional/Iterators';
import { PythonGenerators } from './Functional/Generators';
import { PythonClosures } from './Functional/Closures';
import { PythonDecorators } from './Functional/Decorators';
import { PythonHigherOrderFunctions } from './Functional/HigherOrderFunctions';
import { PythonSpecialMethods } from './OOP/SpecialMethods';
import { PythonMethodTypes } from './OOP/MethodTypes';
import { PythonTypeSystem } from './Advanced/TypeSystem';
import { PythonAssertions, PythonCustomExceptions, PythonErrors, PythonExceptionHandling, PythonRaisingExceptions } from './Advanced/Errors';
import { PythonSerialization } from './Advanced/Serialization';
import { PythonCollection } from './Basics/Collection';
import { PythonComprehension } from './Basics/Comprehensions';

function Page (){return <LayoutPage topics={PythonTopics} {...contentProps}/>}
export default Page