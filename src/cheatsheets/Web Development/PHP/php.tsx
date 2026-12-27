const contentProps = {
    name: "PHP",
    color: "#777BB3",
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

export const PHPTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", PHPIntro)}, 
            {...Topic("Versions", PHPIntro)}, 
            {...Topic("Installation", PHPIntro)}, 
            {...Topic("Setup", PHPIntro)}, 
            {...Topic("Output", PHPEcho),subtopics: [
                {...Topic("Echo", PHPEcho)},
                {...Topic("Print", PHPPrint)}
            ]}, 
            {...Topic("Syntax", PHPSyntax)}, 
            {...Topic("Comments", PHPComments)}, 
            {...Topic("Variables", PHPVariables)}, 
            {...Topic("Constants", PHPConstants), subtopics: [
                {...Topic("Magic Constants", PHPIntro)}, 
            ]},
            {...Topic("Data Types", PHPDataTypes),subtopics: [
                {...Topic("Scalar Data Types", PHPScalarTypes)},
                {...Topic("Compound Data Types", PHPCompoundTypes)},
                {...Topic("Special Data Types", PHPSpecialTypes)},]}, 
            {...Topic("Type Casting", PHPTypeCasting)},
            {...Topic("Type Juggling", PHPTypeJuggling)},
            {...Topic("Operators", PHPOperators),subtopics: [ 
                {...Topic("Arithmetic Operators", PHPArithmetic)},
                {...Topic("Assignment Operators", PHPAssignment)},
                {...Topic("Increment/Decrement Operators", PHPIncrementDecrement)},
                {...Topic("Comparison Operators", PHPComparison)},
                {...Topic("Logical Operators", PHPLogical)},
                {...Topic("String Operators", PHPStringOperators)},
                {...Topic("Array Operators", PHPArrayOperators)},
                {...Topic("Operator Precedence", PHPOperatorPrecedence)},]}, 
            {...Topic("Conditionals", PHPConditionals), subtopics: [
                {...Topic("If Statement", PHPIf)},
                {...Topic("If else Statement", PHPIfElse)},
                {...Topic("If else Ladder Statement", PHPIfElseLadder)},
                {...Topic("Nested If Statement", PHPNestedIf)},
                {...Topic("Shorthand If Statement", PHPShorthandIf)},
                {...Topic("Switch Statement", PHPSwitch)},
                {...Topic("Match Statement", PHPMatch)},]}, 
            {...Topic("Loopings", PHPLoopings), subtopics: [
                {...Topic("While Loop", PHPWhile)},
                {...Topic("Do While Loop", PHPDoWhile)},
                {...Topic("For Loop", PHPFor)},
                {...Topic("For Each Loop", PHPForEach)},
                {...Topic("Loop Controls", PHPJumpStatements)}
            ]},
            {...Topic("Functions", PHPFunctions),  subtopics: [
                {...Topic("Advanced Functions", PHPFunctions)}, 
            ]}, 
            {...Topic("Strings", PHPFunctions)},  
            {...Topic("Arrays", PHPArrays), subtopics: [
                {...Topic("Array Functions", PHPArrays)}, 
            ]}, 
        ]
    }, {
        chapterTitle: `Superglobals`, topics: [
            {...Topic("Superglobals", PHPFormHandling)}, 
            {...Topic("GET", PHPGet)},
            {...Topic("POST", PHPPost)},
            {...Topic("REQUEST", PHPRequest)},
            {...Topic("SERVER", PHPServer)},
            {...Topic("FILES", PHPServer)},
            {...Topic("COOKIE", PHPCookies)},
            {...Topic("SESSION", PHPSession)},
            {...Topic("ENV", PHPServer)},
            {...Topic("$GLOBALS", PHPServer)},
        ]
    }, {
        chapterTitle: `OOP`, topics: [
            {...Topic("OOP", PHPIntro)},
            {...Topic("Classes and Objects", PHPIntro)},
            {...Topic("Constructors", PHPIntro)},
            {...Topic("Destructors", PHPIntro)},
            {...Topic("Access Modifiers", PHPIntro)},
            {...Topic("Final Keyword", PHPIntro)},
            {...Topic("Encapsulation", PHPIntro)},
            {...Topic("Inheritance", PHPIntro)},
            {...Topic("Polymorphism", PHPIntro)},
            {...Topic("Abstraction", PHPIntro)},
            {...Topic("Interfaces", PHPIntro)},
            {...Topic("Statics Properties", PHPIntro)},
            {...Topic("Statics Methods", PHPIntro)},
            {...Topic("Class Constants", PHPIntro)},
            {...Topic("Namespaces", PHPIntro)},
            {...Topic("Traits", PHPIntro)},
            {...Topic("Namespaces", PHPNamespaces)},
            {...Topic("Object Iteration", PHPIntro)},
            {...Topic("Cloning Objects", PHPIntro)},
            {...Topic("Overloading", PHPIntro)},
            {...Topic("Anonymous Classes", PHPIntro)},
            {...Topic("Attributes", PHPIntro)},
            {...Topic("Promoted Properties", PHPIntro)},
            {...Topic("Enums", PHPIntro)},
        ]
    }, {
        chapterTitle: `Web Development`, topics: [
            {...Topic("Form Handling", PHPFormHandling)},
            {...Topic("Form Validation", PHPFormHandling)},
            {...Topic("Form Email or URL", PHPFormHandling)},
            {...Topic("Complete Form", PHPFormHandling)},
            {...Topic("File Inclusion", PHPIntro)},
            {...Topic("File Uploading", PHPFormHandling)},
            {...Topic("Security", PHPIntro)},
        ]
    }, {
        chapterTitle: `File Handling & I/O`, topics: [
            {...Topic("Files and I/O", PHPIntro)},
            {...Topic("File Handling", PHPIntro)},
            {...Topic("Open File", PHPIntro)},
            {...Topic("Read File", PHPIntro)},
            {...Topic("Write File", PHPIntro)},
            {...Topic("File Existence", PHPIntro)},
            {...Topic("Download File", PHPIntro)},
            {...Topic("Copy File", PHPIntro)},
            {...Topic("Append File", PHPIntro)},
            {...Topic("Delete File", PHPIntro)},
            {...Topic("CSV File", PHPIntro)},
            {...Topic("JSON File", PHPIntro)},
            {...Topic("File Permissions", PHPIntro)},
            {...Topic("Folder Controls", PHPIntro)},
        ]
    }, {
        chapterTitle: `Databases and Data Presistence`, topics: [
            {...Topic("mysqli Extension", PHPFormHandling)},
            {...Topic("PDO (PHP Data Objects)", PHPFormHandling)},
            {...Topic("Database Connection", PHPFormHandling)},
            {...Topic("JSON", PHPFormHandling)},
            {...Topic("REST APIs", PHPIntro)},
            {...Topic("API Authentication", PHPFormHandling)},
        ]
    }, {
        chapterTitle: `Advanced`, topics: [
            {...Topic("Error Handling", PHPFormHandling)},
            {...Topic("Performance & Tuning", PHPFormHandling)},
            {...Topic("Modern Development & Tooling", PHPFormHandling)},
            {...Topic("PHP System & Low-Level Topics", PHPFormHandling)},
            {...Topic("Security Extensions", PHPFormHandling)},
            {...Topic("Advanced Input Handling", PHPFormHandling)},
        ]
    }, 
]

import LayoutPage from "../../../components/Layout";
import { PHPArrays } from "./basics/php-arrays";
import { PHPComments } from "./basics/php-comments";
import { PHPConditionals, PHPIf, PHPIfElse, PHPIfElseLadder, PHPMatch, PHPNestedIf, PHPShorthandIf, PHPSwitch } from "./basics/php-conditionals";
import { PHPConstants } from "./basics/php-constants";
import { PHPCompoundTypes, PHPDataTypes, PHPScalarTypes, PHPSpecialTypes } from "./basics/php-data-types";
import { PHPEcho, PHPPrint } from "./basics/php-echo-print";
import { PHPFunctions } from "./basics/php-functions";
import { PHPIntro } from "./basics/php-introduction";
import { PHPDoWhile, PHPFor, PHPForEach, PHPJumpStatements, PHPLoopings, PHPWhile } from "./basics/php-loopings";
import { PHPArithmetic, PHPArrayOperators, PHPAssignment, PHPComparison, PHPIncrementDecrement, PHPLogical, PHPOperatorPrecedence, PHPOperators, PHPStringOperators } from "./basics/php-operators";
import { PHPSyntax } from "./basics/php-syntax";
import { PHPTypeCasting, PHPTypeJuggling } from "./basics/php-type-casting";
import { PHPVariables } from "./basics/php-variables";
import { PHPFormHandling } from "./webdev/php-form-handling";
import { PHPGet } from "./webdev/php-get";
import { PHPPost } from "./webdev/php-post";
import { PHPRequest } from "./webdev/php-request";
import { PHPServer } from "./webdev/php-server";
import { PHPCookies } from "./webdev/php-cookies";
import { PHPSession } from "./webdev/php-session";
import { PHPNamespaces } from './oop/Namespaces';

function Page (){return <LayoutPage topics={PHPTopics} {...contentProps}/>}
export default Page