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
import { JavaConditionals } from "./Basics/Conditionals.tsx";
import { JavaComments } from "./Basics/Comments.tsx";
import { JavaDataTypes } from "./Basics/DataTypes.tsx";
import { JavaIdentifiers } from "./Basics/Identifiers.tsx";
import { JavaIntroduction } from "./Basics/Introduction.tsx";
import { JavaPrint } from "./Basics/Print.tsx";
import { JavaSyntax } from "./Basics/Syntax.tsx";
import { JavaVariables } from "./Basics/Variables.tsx";
import { JavaLooping } from "./Basics/Looping.tsx";
import { JavaTypeChecking } from "./Basics/TypeChecking.tsx";
import { JavaTypeCasting } from "./Basics/TypeCasting.tsx";
import { JavaOperators, JavaOtherOperators } from "./Basics/Operators.tsx";
import { JavaMethods } from "./Basics/Methods.tsx";
import { JavaPolymorphism, JavaSuperKeyword } from "./OOP/Polymorphism.tsx";
import { JavaAbstraction } from "./OOP/Abstraction.tsx";
import { JavaInheritance, JavaInheritanceHierarchical, JavaInheritanceHybrid, JavaInheritanceMultilevel, JavaInheritanceMultiple, JavaInheritanceSingle } from "./OOP/Inheritance.tsx";
import { JavaEncapsulation } from "./OOP/Encapsulation.tsx";
import { JavaConstructor } from "./OOP/Constructor.tsx";
import { JavaClassesAndObjects } from "./OOP/ClassesAndObjects.tsx";
import { JavaArrayPropertiesAndMethods, JavaArrays } from "./Basics/Arrays.tsx";
import { JavaStringFormatting, JavaStrings } from "./Basics/Strings.tsx";
import { JavaAccessModifiers, JavaModifiers, JavaNonAccessModifiers } from "./OOP/Modifiers.tsx";
import { JavaPackages } from "./OOP/Packages.tsx";
import { JavaAnnotations, JavaAtOverride } from "./Advanced/java-annotations.tsx";
import { JavaCollections } from "./Data Structures/java-collections.tsx";
import { JavaArrayList, JavaLinkedlist, JavaLists, /*JavaVector*/ } from "./Data Structures/java-list.tsx";
import { JavaHashSet, JavaLinkedHashSet, JavaSets, JavaTreeSet } from "./Data Structures/java-set.tsx";
import { JavaHashMap, JavaHashTable, JavaLinkedHashMap, JavaMaps, JavaTreeMap } from "./Data Structures/java-map.tsx";
import { JavaErrors, JavaExceptionHandling, JavaExceptions, JavaRuntimeErrors, JavaThrow } from "./Advanced/java-exceptions.tsx";
import { JavaWrapperClasses } from "./Advanced/java-wrapper-classes.tsx";
import { JavaGenerics } from "./Advanced/java-generics.tsx";
import { JavaIterator } from "./Data Structures/java-iterator.tsx";
import { JavaArithmeticOperators } from './Basics/Operators/Arithmetic.tsx';
import { JavaRelationalOperators } from './Basics/Operators/Relational.tsx';
import { JavaLogicalOperators } from './Basics/Operators/Logical.tsx';
import { JavaBitwiseOperators } from './Basics/Operators/Bitiwise.tsx';
import { JavaAssignmentOperators } from './Basics/Operators/Assignment.tsx';
import { JavaUnaryOperators } from './Basics/Operators/Unary.tsx';
import { JavaNumber } from './Built-in Classes/Number.tsx';
import { JavaMultithreading } from './Advanced/Multithreading.tsx';
import { JavaDateTime } from './Advanced/DateTime.tsx';
import { JavaEnums } from './OOP/Enums.tsx';
import { JavaLambda } from './Functional and Stream API/Lambda.tsx';
import { JavaQueuesDequeues } from './Data Structures/QueuesDequeues.tsx';
import { JavaComparable } from './Data Structures/Comparable.tsx';
import { JavaComparator } from './Data Structures/Comparator.tsx';
import { JavaScanner } from './Basics/Scanner.tsx';
import { JavaThread } from './Multithreading and Concurrency/Threads.tsx';
import { JavaSynchronization } from './Multithreading and Concurrency/Synchronization.tsx';
import { JavaConcurrency } from './Multithreading and Concurrency/Concurrency.tsx';
import { JavaThisKeyword } from './OOP/ThisKeyword.tsx';
import { JavaRecords } from './OOP/Records.tsx';
import { JavaSealedTypes } from './OOP/SealedTypes.tsx';
import { JavaFunctionalInterfaces } from './Functional and Stream API/FunctionalInterfaces.tsx';
import { JavaMethodReferences } from './Functional and Stream API/MethodReferences.tsx';
import { JavaStream } from './Functional and Stream API/Stream.tsx';

function Page (){return <LayoutPage topics={JavaTopics} {...contentProps}/>}
export default Page