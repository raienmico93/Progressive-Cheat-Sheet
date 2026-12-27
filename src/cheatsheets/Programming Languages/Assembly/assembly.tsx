import Content from '../../../components/Content';

const contentProps = {
    name: "Assembly",
    color: "#00599C",
}

export const AssemblyTopics = [
    {
      chapterTitle: `Basics`,
      topics: [
        {
          topic: `Introduction`, 
          path: "introduction",
          get element() { return <Content title={this.topic} {...contentProps} docLists={AsmIntro} />}
        },{
          topic: `Structure`,
          path: "structure",
          get element() { return <Content title={this.topic} {...contentProps} docLists={AsmStructure} />}
        },{
          topic: `Number Systems`,
          path: "number-systems",
          get element() { return <Content title={this.topic} {...contentProps} docLists={AsmNumberSystems} />}
        },{
          topic: `Memory Segments`,
          path: "memory-segments",
          get element() { return <Content title={this.topic} {...contentProps} docLists={AsmMemorySegments} />}
        },{
          topic: `Registers`,
          path: "registers",
          get element() { return <Content title={this.topic} {...contentProps} docLists={AsmRegisters} />}
        },{
          topic: `System Call`,
          path: "system-call",
          get element() { return <Content title={this.topic} {...contentProps} docLists={AsmSystemCall} />}
        },{
          topic: `Variables`,
          path: "variables",
          get element() { return <Content title={this.topic} {...contentProps} docLists={AsmVariables} />}
        },{
          topic: `Instructions`,
          path: "instructions",
          get element() { return <Content title={this.topic} {...contentProps} docLists={AsmInstructions} />},
          subtopics: [
            {
              topic: `Data Transfer Instructions`,
              path: 'data-transfer',
              get element() { return <Content title={this.topic} {...contentProps} docLists={AsmDataMovement} />},
            },{
              topic: `Arithmetic Instructions`,
              path: 'arithmetic',
              get element() { return <Content title={this.topic} {...contentProps} docLists={AsmArithmetic} />},
            },{
              topic: `Logical`,
              path: 'logical',
              get element() { return <Content title={this.topic} {...contentProps} docLists={AsmLogical} />},
            },{
              topic: 'Bit Manipulation',
              path: 'bit-manipulation',
              get element() { return <Content title={this.topic} {...contentProps} docLists={AsmBitManipulation} />},
            }, {
              topic: `Control Flow and Branching`,
              path: 'control-flow-and-branching',
              get element() { return <Content title={this.topic} {...contentProps} docLists={AsmControlFlowAndBranching} />},
            },
          ]
        },
      ]
    }, 
    {
      chapterTitle: `Instructions`,
      topics: [
        {
            topic: `Data Transfer Instructions`,
            path: 'data-transfer',
        },{
            topic: `Arithmetic Instructions`,
            path: 'arithmetic',
        },{
            topic: `Logical`,
            path: 'logical',
        },{
            topic: 'Bit Manipulation',
            path: 'bit-manipulation'
        }, {
            topic: `Control Flow and Branching`,
            path: 'control-flow-and-branching',
        },
      ]
    },
    {
      chapterTitle: `Advanced`,
      topics: [
        {
          topic: `Styling`,
          path: "styling",
        },
        {
          topic: `Router`,
          path: "router",
        },
        {
          topic: `Higher-Order Components`,
          path: "hoc",
        },
        {
          topic: `Suspense`,
          path: "suspense",
        },
      ]
    },
]

import LayoutPage from "../../../components/Layout";
//import { AsmComments } from "./basics/comments";
import { AsmArithmetic, AsmBitManipulation, AsmControlFlowAndBranching, AsmDataMovement, AsmInstructions, AsmLogical } from "./basics/instructions";
import { AsmIntro } from "./basics/intro";
import { AsmMemorySegments } from "./basics/memory-segments";
import { AsmNumberSystems } from "./basics/number-system";
import { AsmRegisters } from "./basics/registers";
import { AsmStructure } from "./basics/structure";
import { AsmSystemCall } from "./basics/system-calls";
import { AsmVariables } from "./basics/variables";

function Page (){return <LayoutPage topics={AssemblyTopics} {...contentProps}/>}
export default Page