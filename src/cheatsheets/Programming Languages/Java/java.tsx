const contentProps = {
    name: "Java",
    color: "#c66",
}

import { lazy, Suspense } from 'react';
import { type Components } from "../../../components/Documentation";

const Content = lazy(() => import("../../../components/Content"));
const NotFound = lazy(() => import("../../../components/NotFound"));

const Topic = (topic: string, docList?: Components[]) => {
    return {
        topic,
        element: (
            <Suspense fallback={<div>Loading...</div>}>
                {docList !== undefined ? (
                    <Content
                        title={topic}
                        {...contentProps}
                        docLists={docList}
                    />
                ) : (
                    <NotFound />
                )}
            </Suspense>
        )
    };
};

export const JavaTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", JavaIntroduction)}, 
            {...Topic("Versions", JavaSyntax)}, 
            {...Topic("Setup", JavaSyntax)}, 
            {...Topic("Structure", JavaSyntax)}, 
            {...Topic("Print", JavaPrint)}, 
            {...Topic("Comments", JavaComments)}, 
            {...Topic("Variables", JavaVariables), subtopics: [
                {...Topic("Identifiers", JavaIdentifiers)},]}, 
            {...Topic("Data Types", JavaDataTypes)}, 
            {...Topic("Type Checking", JavaTypeChecking)}, 
            {...Topic("Type Casting", JavaTypeCasting)}, 
            {...Topic("User Input", JavaSyntax)}, 
            {...Topic("Operators", JavaOperators), subtopics: [
                {...Topic("Arithmetic Operators", JavaArithmeticOperators)}, 
                {...Topic("Comparison Operators", JavaRelationalOperators)}, 
                {...Topic("Logical Operators", JavaLogicalOperators)}, 
                {...Topic("Bitwise Operators", JavaBitwiseOperators)}, 
                {...Topic("Assignment Operators", JavaAssignmentOperators)}, 
                {...Topic("Unary Operators", JavaUnaryOperators)}, 
                {...Topic("Miscellaneous Operators", JavaOtherOperators)},
                {...Topic("Operator Precedence", JavaOtherOperators)},
            ]}, 
            {...Topic("Scanner", JavaScanner)},
            {...Topic("Conditionals", JavaConditionals)}, 
            {...Topic("Looping", JavaLooping)}, 
            {...Topic("Arrays", JavaArrays), subtopics: [ 
                {...Topic("Array Properties and Methods", JavaArrayPropertiesAndMethods)},
            ]}, 
            {...Topic("Strings", JavaStrings), subtopics: [
                {...Topic("String Formatting", JavaStringFormatting)}, 
                {...Topic("StringBuffer", JavaStringFormatting)}, 
                {...Topic("StringBuilder", JavaStringFormatting)},
            ]}, 
            {...Topic("Methods", JavaMethods)},
        ]
    }, {
        chapterTitle: "OOP", topics: [
            {...Topic("Classes and Objects", JavaClassesAndObjects)}, 
            {...Topic("Constructors", JavaConstructor)}, 
            {...Topic("this keyword", JavaThisKeyword)}, 
            {...Topic("static keyword", JavaThisKeyword)}, 
            {...Topic("Modifiers", JavaModifiers), subtopics: [
                {...Topic("Access Modifiers", JavaAccessModifiers)}, 
                {...Topic("Non Access Modifiers", JavaNonAccessModifiers)},]}, 
            {...Topic("Encapsulation", JavaEncapsulation)}, 
            {...Topic("Inheritance", JavaInheritance), subtopics: [
                {...Topic("Single Inheritance", JavaInheritanceSingle)}, 
                {...Topic("Multilevel Inheritance", JavaInheritanceMultilevel)}, 
                {...Topic("Hierarchical Inheritance", JavaInheritanceHierarchical)}, 
                {...Topic("Multiple Inheritance", JavaInheritanceMultiple)}, 
                {...Topic("Hybrid Inheritance", JavaInheritanceHybrid)},]}, 
            {...Topic("Polymorphism", JavaPolymorphism)}, 
            {...Topic("super Keyword", JavaSuperKeyword)}, 
            {...Topic("Abstraction", JavaAbstraction)}, 
            {...Topic("Object", JavaAbstraction)},
            {...Topic("Enums", JavaEnums)},
            {...Topic("Records", JavaRecords)},
            {...Topic("Sealed Types", JavaSealedTypes)},
            {...Topic("Packages", JavaPackages)},
            {...Topic("Annotations", JavaAnnotations), subtopics: [
                {...Topic("@Override", JavaAtOverride)},
            ]}, 
        ]
    }, {
        chapterTitle: 'Exception Handling', topics: [
            {...Topic("Exception", JavaIterator)},
            {...Topic("Compile-Time Errors", JavaErrors)}, 
            {...Topic("Runtime Errors", JavaRuntimeErrors)}, 
            {...Topic("Handling Exceptions", JavaExceptionHandling), subtopics: [
                {...Topic("try-catch", JavaExceptions)}, 
                {...Topic("throw Exception", JavaThrow)},
                {...Topic("Built-in Exceptions", JavaThrow)},
                {...Topic("Custom Exception", JavaThrow)},
                {...Topic("Chained Exception", JavaThrow)},
            ]}, 
            {...Topic("Exception Design", JavaThrow)},
        ]
    }, {
        chapterTitle: 'Collections Framework', topics: [
            {...Topic("Collections", JavaCollections)}, 
            {...Topic("Lists", JavaLists), subtopics: [
                {...Topic("ArrayList", JavaArrayList)}, 
                {...Topic("LinkedList", JavaLinkedlist)}, 
                //{...Topic("Vector", JavaVector)},
            ]}, 
            {...Topic("Sets", JavaSets), subtopics: [
                {...Topic("HashSet", JavaHashSet)}, 
                {...Topic("LinkedHashSet", JavaLinkedHashSet)}, 
                {...Topic("TreeSet", JavaTreeSet)},]}, 
            {...Topic("Maps", JavaMaps), subtopics: [
                {...Topic("HashMap", JavaHashMap)}, 
                {...Topic("LinkedHashMap", JavaLinkedHashMap)}, 
                {...Topic("TreeMap", JavaTreeMap)}, 
                {...Topic("HashTable", JavaHashTable)},]}, 
            {...Topic("Queues and Deques", JavaQueuesDequeues)},
            {...Topic("Iterators", JavaIterator)},
            {...Topic("Collection Utilities")},
            {...Topic("Comparable", JavaComparable)},
            {...Topic("Comparator", JavaComparator)},
        ]
    }, {
        chapterTitle: 'Built-in Classes', topics: [
            {...Topic("Number", JavaNumber)}, 
            {...Topic("Math Class")},
            {...Topic("Boolean")},
            {...Topic("Characters")},
            {...Topic("Regular Expressions")},
            {...Topic("Wrapper Classes", JavaWrapperClasses)}, 
            {...Topic("Generics", JavaGenerics), subtopics: [
                {...Topic("Generic Constraints")}, 
                {...Topic("Generic WIldcards")}, 
                {...Topic("Type Erasure")},]}
        ]
    }, {
        chapterTitle: 'Functional and Stream API', topics: [
            {...Topic("Functional Concepts")},
            {...Topic("Lambda Expressions", JavaLambda)},
            {...Topic("Functional Interfaces", JavaFunctionalInterfaces)},
            {...Topic("Method References"), JavaMethodReferences},
            {...Topic("Stream fundamentals", JavaStream)},
            {...Topic("Stream Core Operations")},
            {...Topic("Stream Terminal Operations")},
            {...Topic("Collectors")},
            {...Topic("Advanced Stream Processing")},
            {...Topic("Optional")},
        ]
    },{
        chapterTitle: 'Date and Time API', topics: [
            {...Topic("Modern Date/Time API", JavaDateTime)},
            {...Topic("Date Calculations")},
            {...Topic("Datetime Formatting and Parsing")},
            {...Topic("Timezones")},
        ]
    },{
        chapterTitle: 'Input/Output and File Processing', topics: [
            {...Topic("File System")},
            {...Topic("I/O Streams"), subtopics: [
                {...Topic("Legacy I/O")},
                {...Topic("Modern I/O")},]},
            {...Topic("Reading Files")},
            {...Topic("Writing Files")},
            {...Topic("Directories")},
            {...Topic("Serialization")},
            {...Topic("NIO")},
        ]
    },{
        chapterTitle: 'Networking', topics: [
            {...Topic("Networking Fundamentals")},
            {...Topic("Networking APIs")},
            {...Topic("HTTP Communication")},
            {...Topic("Modern HTTP Client")},
        ]
    },{
        chapterTitle: 'Multithreading and Concurrency', topics: [
            {...Topic("Multithreading", JavaMultithreading)},
            {...Topic("Thread Creation", JavaThread)},
            {...Topic("Memory Model")},
            {...Topic("Synchronization", JavaSynchronization)},
            {...Topic("Synchronization Utilities")},
            {...Topic("Concurrency", JavaConcurrency)},
            {...Topic("Concurrency Utilities")},
            {...Topic("Concurrent Collections")},
            {...Topic("Concurrency Problems")},
            {...Topic("Modern Concurrency")},
        ]
    },{
        chapterTitle: 'Advanced', topics: [
            {...Topic("Record Classes")},
            {...Topic("Modules")},
            {...Topic("Metaprogramming")},
            {...Topic("Garbage Collection")},
            {...Topic("8-21")},
            {...Topic("Testing and Build Tools")},
            {...Topic("Javadoc and Documentation")},
        ]
    }
]

import LayoutPage from "../../../components/Layout";
import { JavaConditionals } from "./Basics/Conditionals";
import { JavaComments } from "./Basics/Comments";
import { JavaDataTypes } from "./Basics/DataTypes";
import { JavaIdentifiers } from "./Basics/Identifiers";
import { JavaIntroduction } from "./Basics/Introduction";
import { JavaPrint } from "./Basics/Print";
import { JavaSyntax } from "./Basics/Syntax";
import { JavaVariables } from "./Basics/Variables";
import { JavaLooping } from "./Basics/Looping";
import { JavaTypeChecking } from "./Basics/TypeChecking";
import { JavaTypeCasting } from "./Basics/TypeCasting";
import { JavaOperators, JavaOtherOperators } from "./Basics/Operators";
import { JavaMethods } from "./Basics/Methods";
import { JavaPolymorphism, JavaSuperKeyword } from "./OOP/Polymorphism";
import { JavaAbstraction } from "./OOP/Abstraction";
import { JavaInheritance, JavaInheritanceHierarchical, JavaInheritanceHybrid, JavaInheritanceMultilevel, JavaInheritanceMultiple, JavaInheritanceSingle } from "./OOP/Inheritance";
import { JavaEncapsulation } from "./OOP/Encapsulation";
import { JavaConstructor } from "./OOP/Constructor";
import { JavaClassesAndObjects } from "./OOP/ClassesAndObjects";
import { JavaArrayPropertiesAndMethods, JavaArrays } from "./Basics/Arrays";
import { JavaStringFormatting, JavaStrings } from "./Basics/Strings";
import { JavaAccessModifiers, JavaModifiers, JavaNonAccessModifiers } from "./OOP/Modifiers";
import { JavaPackages } from "./OOP/Packages";
import { JavaAnnotations, JavaAtOverride } from "./Advanced/java-annotations";
import { JavaCollections } from "./Data Structures/java-collections";
import { JavaArrayList, JavaLinkedlist, JavaLists, /*JavaVector*/ } from "./Data Structures/java-list";
import { JavaHashSet, JavaLinkedHashSet, JavaSets, JavaTreeSet } from "./Data Structures/java-set";
import { JavaHashMap, JavaHashTable, JavaLinkedHashMap, JavaMaps, JavaTreeMap } from "./Data Structures/java-map";
import { JavaErrors, JavaExceptionHandling, JavaExceptions, JavaRuntimeErrors, JavaThrow } from "./Advanced/java-exceptions";
import { JavaWrapperClasses } from "./Advanced/java-wrapper-classes";
import { JavaGenerics } from "./Advanced/java-generics";
import { JavaIterator } from "./Data Structures/java-iterator";
import { JavaArithmeticOperators } from './Basics/Operators/Arithmetic';
import { JavaRelationalOperators } from './Basics/Operators/Relational';
import { JavaLogicalOperators } from './Basics/Operators/Logical';
import { JavaBitwiseOperators } from './Basics/Operators/Bitiwise';
import { JavaAssignmentOperators } from './Basics/Operators/Assignment';
import { JavaUnaryOperators } from './Basics/Operators/Unary';
import { JavaNumber } from './Built-in Classes/Number';
import { JavaMultithreading } from './Advanced/Multithreading';
import { JavaDateTime } from './Advanced/DateTime';
import { JavaEnums } from './OOP/Enums';
import { JavaLambda } from './Functional and Stream API/Lambda';
import { JavaQueuesDequeues } from './Data Structures/QueuesDequeues';
import { JavaComparable } from './Data Structures/Comparable';
import { JavaComparator } from './Data Structures/Comparator';
import { JavaScanner } from './Basics/Scanner';
import { JavaThread } from './Multithreading and Concurrency/Threads';
import { JavaSynchronization } from './Multithreading and Concurrency/Synchronization';
import { JavaConcurrency } from './Multithreading and Concurrency/Concurrency';
import { JavaThisKeyword } from './OOP/ThisKeyword';
import { JavaRecords } from './OOP/Records';
import { JavaSealedTypes } from './OOP/SealedTypes';
import { JavaFunctionalInterfaces } from './Functional and Stream API/FunctionalInterfaces';
import { JavaMethodReferences } from './Functional and Stream API/MethodReferences';
import { JavaStream } from './Functional and Stream API/Stream';

function Page (){return <LayoutPage topics={JavaTopics} {...contentProps}/>}
export default Page