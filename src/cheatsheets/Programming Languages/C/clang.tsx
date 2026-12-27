import { CIntro } from "./basics/c-introduction";

const contentProps = {
    name: "C",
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

export const CTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", CIntro)},
            {...Topic("Setup")},
            {...Topic("Structure", CStructure)},
            {...Topic("Comments", CComments)},
            {...Topic("Print")},
            {...Topic("Format Specifiers")},
            {...Topic("Syntax")},
            {...Topic("Variables", CVariables), subtopics: [
                {...Topic("Identifiers", CIdentifiers)},
            ]},
            {...Topic("Constants")},
            {...Topic("Data Types", CDataTypes)},
            {...Topic("Type Conversions")},
            {...Topic("Size and Representation")},
            {...Topic("Operators", COperators), subtopics: [
                {...Topic("Arithmetic Operators", CArithmeticOperators)},
                {...Topic("Comparison Operators", CComparisonOperators)},
                {...Topic("Logical Operators", CLogicalOperators)},
                {...Topic("Bitwise Operators", CBitwiseOperators)},
                {...Topic("Assignment Operators", CAssignmentOperators)},
                {...Topic("Unary Operators", CUnaryOperators)},
                {...Topic("Other Operators", COtherOperators)},
                {...Topic("Operator Precedence", COperatorPrecedence)},
            ]},
            {...Topic("Input and Output")},
            {...Topic("Conditionals", CConditionals), subtopics: [
                {...Topic("If Statement", CIf)},
                {...Topic("If else Statement", CIfElse)},
                {...Topic("If else Ladder", CIfElseLadder)},
                {...Topic("Nested If", CNestedIf)},
                {...Topic("Shorthand Conditionals", CShorthandConditionals)},
                {...Topic("Switch Statement", CSwitchStatement)},
            ]},
            {...Topic("Looping", CLoopings), subtopics: [
                {...Topic("While Loop", CWhile)},
                {...Topic("Do While Loop", CDoWhile)},
                {...Topic("For Loop", CFor)},
                {...Topic("Foreach Loop", CForEach)},
                {...Topic("Looping Control", CLoopControl)},
            ]},
            {...Topic("Functions", CFunctions)},
            {...Topic("Scope", CFunctions)},
            {...Topic("Storage Duration")},
            {...Topic("Modular Design")},
            {...Topic("Arrays", CArrays)},
            {...Topic("Strings", CStrings)},
            {...Topic("Pointers", CFunctions)},
            {...Topic("Structures", CFunctions)},
            {...Topic("Unions", CFunctions)},
            {...Topic("Enums", CFunctions)},
            {...Topic("Memory Management", CFunctions)},
        ]
    }, {
        chapterTitle: `File I/O Basics`, topics: [
            {...Topic("File Handling", CIntro)},
            {...Topic("File Pointers", CFunctions)},
            {...Topic("Opening Files", CFunctions)},
            {...Topic("Closing Files", CFunctions)},
            {...Topic("Formatted I/O", CFunctions)},
            {...Topic("Character I/O", CFunctions)},
            {...Topic("Line I/O", CFunctions)},
            {...Topic("Binary I/O", CFunctions)},
            {...Topic("File Positioning", CFunctions)},
        ]
    },{
        chapterTitle: `Advanced`, topics: [
            {...Topic("Preprocessors")},
            {...Topic("Directives")},
            {...Topic("Preprocessor Operators")},
            {...Topic("Header Files")},
            {...Topic("Error Handling")},
            {...Topic("Compilation")},
            {...Topic("Linkage")},
            {...Topic("Libraries")},
            {...Topic("Storage Classes")},
            {...Topic("Variable Arguments")},
            {...Topic("Command Execution")},
            {...Topic("Command Line Arguments")},
            {...Topic("Math Functions")},
            {...Topic("Random Number Generation")},
            {...Topic("Static Keyword")},
            {...Topic("Standard Library")},
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { CComments } from "./basics/c-comments";
import { CIdentifiers, CVariables } from "./basics/c-variables";
import { CDataTypes } from "./basics/c-data-types";
import { CArithmeticOperators, CAssignmentOperators, CBitwiseOperators, CComparisonOperators, 
    CLogicalOperators, COperatorPrecedence, COperators, COtherOperators, CUnaryOperators } from "./basics/c-operators";
import { CConditionals, CIf, CIfElse, CIfElseLadder, CNestedIf, 
    CShorthandConditionals, CSwitchStatement } from "./basics/c-conditionals";
import { CDoWhile, CFor, CForEach, CLoopControl, CLoopings, CWhile } from "./basics/c-loopings";
import { CArrays } from "./basics/c-arrays";
import { CStrings } from "./basics/c-strings";
import { CFunctions } from "./basics/c-functions";
import { CStructure } from "./basics/c-structure";

function Page (){return <LayoutPage topics={CTopics} {...contentProps}/>}
export default Page