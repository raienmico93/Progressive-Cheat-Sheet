const contentProps = {
    name: "C++",
    color: "#00599C",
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

export const CPPTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", CPPIntro)}, 
            {...Topic("Setup")}, 
            {...Topic("First Program")},
            {...Topic("Syntax Structure")}, 
            {...Topic("Comments", CPPComments)}, 
            {...Topic("Variables", CPPVariables), subtopics: [
                {...Topic("Identifiers", CPPIdentifiers)},
            ]}, 
            {...Topic("Constants and Literals", CPPDataTypes)}, 
            {...Topic("Data Types", CPPDataTypes)},
            {...Topic("Type Modifiers and Qualifiers", CPPIntro)}, 
            {...Topic("Type Conversion", CPPDataTypes)}, 
            {...Topic("Operators", Operators.CPPOperators), subtopics: [
                {...Topic("Arithmetic Operators", Operators.CPPArithmetic)}, 
                {...Topic("Comparison Operators", Operators.CPPComparison)}, 
                {...Topic("Logical Operators", Operators.CPPLogical)}, 
                {...Topic("Bitwise Operators", Operators.CPPBitwise)}, 
                {...Topic("Assignment Operators", Operators.CPPAssignment)}, 
                {...Topic("Unary Operators", Operators.CPPUnaryOperators)}, 
                {...Topic("Other Operators", Operators.CPPOtherOperators)}, 
                {...Topic("Operator Precedence", Operators.CPPOperatorPrecedence)},
            ]},
            {...Topic("Input and Output", CPPIO)}, 
            {...Topic("Conditionals", Conditionals.CPPConditionals), subtopics: [
                {...Topic("If Statement", Conditionals.CPPIf)}, 
                {...Topic("If else Statement", Conditionals.CPPIfElse)}, 
                {...Topic("If else Ladder", Conditionals.CPPIfElseLadder)}, 
                {...Topic("Nested If", Conditionals.CPPIfElseNested)}, 
                {...Topic("Shorthand Conditionals", Conditionals.CPPShorthandConditionals)}, 
                {...Topic("Switch Statement", Conditionals.CPPSwitchStatement)},
            ]},
            {...Topic("Looping", Loopings.CPPLoopings), subtopics: [
                {...Topic("While Loop", Loopings.CPPWhileLoop)}, 
                {...Topic("Do While Loop", Loopings.CPPDoWhileLoop)}, 
                {...Topic("For Loop", Loopings.CPPForLoop)}, 
                {...Topic("Foreach Loop", Loopings.CPPForEachLoop)}, 
                {...Topic("Looping Control", Loopings.CPPLoopControl)},
            ]},
            {...Topic("Functions", CPPFunctions), subtopics: [
                {...Topic("Parameter Passing")},
                {...Topic("Function Features", CPPIntro)},  
                {...Topic("Scope and Lifetime")}, 
                {...Topic("Recursion", CPPIntro)}, 
            ]},
            {...Topic("Arrays", CPPArrays)},
            {...Topic("Strings", CPPStrings)},
            {...Topic("Enums", CPPEnums)}, 
            {...Topic("Structures", CPPStructure)},
            {...Topic("Aliases")}, 
            {...Topic("References")}, 
            {...Topic("Pointers", CPPPointers)},
            {...Topic("Dynamic Memory")}, 
            {...Topic("RAII")},
            {...Topic("Smart Pointers")},  
            {...Topic("Memory Address", CPPMemoryAddress)},
        ]
    }, {
        chapterTitle: `OOP`, topics: [
            {...Topic("Classes and Objects", CPPClassesAndObjects)}, 
            {...Topic("Access Modifiers", CPPAccessModifiers)}, 
            {...Topic("Constructors", CPPConstructor)},
            {...Topic("Destructors")}, 
            {...Topic("Object Copying")},  
            {...Topic("Move Semantics")}, 
            {...Topic("Rule of Three Five Zero")}, 
            {...Topic("this Pointer", CPPThisPointer)}, 
            {...Topic("Encapsulation", CPPEncapsulation)}, 
            {...Topic("Inheritance", CPPInheritance)}, 
            {...Topic("Polymorphism", CPPPolymorphism)}, 
            {...Topic("Operator Overloading")}, 
            {...Topic("Abstraction", CPPAbstraction)},
            {...Topic("Interface")}, 
            {...Topic("Members")}, 
            {...Topic("Special Member Functions")}, 
            {...Topic("Friend and Pointer to Classes")}, 
        ]
    }, {
        chapterTitle: `Specific Features`, topics: [
            {...Topic("Namespaces", CPPNamespaces)}, 
            {...Topic("Header Files")}, 
            {...Topic("Source Files")}, 
            {...Topic("Compilation Model")}, 
            {...Topic("Modules")}, 
            {...Topic("Preprocessor", CPPPreprocessor)}, 
            {...Topic("Predefined Macros", CPPPredefinedMacros)},
            {...Topic("Conditional Compilation")}, 
            {...Topic("Templates", CPPTemplates)},
            {...Topic("Concept Definition")}, 
            {...Topic("Generic Programming")}, 
        ]
    }, {
        chapterTitle: "Standard Template Library", topics: [
            {...Topic("STL Architecture")}, 
            {...Topic("STL Containers"), subtopics: [
                {...Topic("Sequence Containers")}, 
                {...Topic("Associative Containers")}, 
                {...Topic("Unordered Containers")}, 
                {...Topic("Container Adaptors")}, 
            ]},
            {...Topic("STL Iterators")}, 
            {...Topic("STL Algorithms")}, 
        ]
    }, {
        chapterTitle: "Standard Libraries", topics: [
            {...Topic("Utlity Types", CPPUtilityTypes)}, 
            {...Topic("Smart Ownership Utilities", CPPSmartOwnershipUtilities)}, 
            {...Topic("Utlity Operations", CPPUtilityOperations)}, 
        ]
    }, {
        chapterTitle: "Functional Programming", topics: [
            {...Topic("Lambda Expressions")}, 
            {...Topic("Function Objects")}, 
            // {...Topic("")}, 
            // {...Topic("")}, 
            // {...Topic("")}, 
            // {...Topic("")}, 
            // {...Topic("")}, 
        ]
    }, {
        chapterTitle: "Modern Features", topics: [
            {...Topic("11 Foundations")}, 
            {...Topic("14")}, 
            {...Topic("17")}, 
            {...Topic("20")}, 
            {...Topic("23 and Modern Evolution")}, 
        ]
    }, {
        chapterTitle: "Range and Modern Algorithms", topics: [
            {...Topic("Ranges")}, 
            {...Topic("Range Views")}, 
            {...Topic("Range Algorithms")}, 
            {...Topic("Composable Data Processing")}, 
        ]
    }, {
        chapterTitle: "Error and Exception Handling", topics: [
            {...Topic("Exceptions")}, 
            {...Topic("Standard Exceptions")}, 
            {...Topic("Exception Safety")}, 
            {...Topic("Error Handling Strategirs")}, 
        ]
    }, {
        chapterTitle: "File Handling", topics: [
            {...Topic("Files Streams")}, 
            {...Topic("Binary Files")}, 
            {...Topic("Stream Formatting")}, 
            {...Topic("Serialization")},
        ]
    }, {
        chapterTitle: `Advanced`, topics: [
            {...Topic("Date and Time")}, 
            {...Topic("Locale")},
            {...Topic("Multithreading and Cocurrency")}, 
            {...Topic("Design Patterns")}, 
            {...Topic("Memory Management and Performance")},  
            {...Topic("Socket Programming")},
            {...Topic("Signal Handling")}, 
        ]
    }
]

import LayoutPage from "../../../components/Layout";
import { CPPComments } from "./Basics/Comments";
import * as Conditionals from "./Basics/Conditionals";
import { CPPDataTypes } from "./Basics/DataTypes";
import { CPPIntro } from "./Basics/Introduction";
import * as Loopings from "./Basics/Loopings";
import * as Operators from "./Basics/Operators";
import { CPPIdentifiers, CPPVariables } from "./Basics/Variables";
import { CPPArrays } from "./Basics/Arrays";
import { CPPFunctions } from "./Basics/Functions";
import { CPPPointers } from "./Basics/Pointers";
import { CPPMemoryAddress } from "./Basics/MemoryAddress";
import { CPPIO } from "./Basics/InputOutput";
import { CPPClassesAndObjects } from "./OOP/ClassesAndObjects";
import { CPPConstructor } from "./OOP/Constructors";
import { CPPEncapsulation } from "./OOP/Encapsulation";
import { CPPInheritance } from "./OOP/Inheritance";
import { CPPPolymorphism } from "./OOP/Polymorphism";
import { CPPAbstraction } from "./OOP/Abstraction";
import { CPPAccessModifiers } from "./OOP/AccessModifiers";
import { CPPThisPointer } from "./OOP/ThisPointer";
import { CPPStrings } from "./Basics/Strings";
import { CPPTemplates } from "./Advanced/Templates";
import { CPPPredefinedMacros, CPPPreprocessor } from "./Advanced/Preprocessor";
import { CPPStructure } from "./Basics/Structure";
import { CPPNamespaces } from './Specific Features/Namespaces';
import { CPPEnums } from './Basics/Enums';
import { CPPUtilityTypes } from './Standard Libraries/UtilityTypes';
import { CPPSmartOwnershipUtilities } from './Standard Libraries/SmartOwnershipUtilities';
import { CPPUtilityOperations } from './Standard Libraries/UtilityOperations';

function Page (){return <LayoutPage topics={CPPTopics} {...contentProps}/>}
export default Page