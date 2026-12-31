import React, { useState } from "react";
import { type nameList } from "./Explanation";
import { Table, type TableType } from "./Table";
import { Form, type FormProps } from "./FormExample";
import { Example, Syntax, type ExampleType } from "./Example";
import HTMLReactParser from "html-react-parser/lib/index";

export interface Description {description?: React.ReactNode;}

type Definition = Partial<{
    definition: React.ReactNode;
    definitions: React.ReactNode[];
    nestedDefinition: nameList;
    nestedDefinitions: nameList[];
    definitionsOrderly: React.ReactNode[]
}>

type ExamplesWithButtons = Partial<{
    columns: number;
    examplesList: ExampleType[];
}>

type ListsWithButtons = Partial<{
    columns: number;
    lists: Partial<ComponentsTemplate>[];
}>

export interface ComponentsTemplate extends Definition {
    title: React.ReactNode;
    header: string;
    example: ExampleType;
    examples: ExampleType[];
    examplesWithButtons: ExamplesWithButtons;
    examplesWithDropdowns: ExampleType[];
    table: TableType;
    tables: TableType[];
    syntax: ExampleType;
    syntaxes: Syntax[];
    lists: Partial<ComponentsTemplate>[];
    listsWithButtons: ListsWithButtons;
    exampleForm: FormProps;
    exampleForms: FormProps[];
    commonCases: string[];
    references: string[];
    sublists: Partial<ComponentsTemplate>[];
}
export type Components = Partial<ComponentsTemplate>;

type Documentation = Partial<{
    doc: Components;
    docLists: Components[];
}>;

type NestedStringArray = (string | NestedStringArray)[]

function filterText(rawText: string) {
    let processedText = rawText.replaceAll("<", "&lt;").replaceAll(">", "&gt;");

    processedText = processedText.replace(/\`.[\s\S]*?\`/g, "<code>$&</code>");
    processedText = processedText.replace(/\*\*(.*?)\*\*/g, "<strong>$&</strong>")

    return HTMLReactParser(processedText.replaceAll("`", "").replaceAll("**", ""));
}

const DefinitionLists = ({definition, title}: {definition: nameList, title?: string}) => {
    return (<>
        {title && <h3 className="font-medium">{title}</h3>}
        {definition.name && <span>{typeof definition.name == "string" ? filterText(definition.name) : definition.name}</span>}
        {definition?.names && <ul className="pl-2">{definition.names.map(l => <li>{l}</li>)}</ul>}
        {definition?.list && <ul className="pl-2">{definition.list.map(l => <li>{<DefinitionLists definition={l}/>}</li>)}</ul>}
    </>)
}

const Definitions = ({ def }: { def: NestedStringArray }) => {
    return (<>
        <ul className="pl-2">
            {def.map((item, index) => <li key={index}>
                {Array.isArray(item) ? <Definitions def={item} /> : item}
            </li>)}
        </ul>
    <br /></>);
};

function DocumentationTemplates({doc}: {doc: Components}) {
    const [activeTab, setActiveTab] = useState(0);

    return (<>
        {doc.header && <h3 className="font-bold text-[1.1em]">{doc.header}</h3>}

        {doc.definition && <span>{typeof doc.definition == "string" ? filterText(doc.definition) : doc.definition}<br/></span>}

        {doc.definitions && <ul className="pl-2">{doc.definitions.map(definition => 
            <li>{typeof definition == "string" ? filterText(definition) : definition}</li>
        )}</ul>}

        {doc.definitionsOrderly && <ol className="pl-2">{doc.definitionsOrderly.map(definition => 
            <li>{typeof definition == "string" ? filterText(definition) : definition}</li>
        )}</ol>}
        
        {doc.nestedDefinition && <DefinitionLists definition={doc.nestedDefinition}/>}
        
        {doc.nestedDefinitions && <ul className="pl-2">{doc.nestedDefinitions.map(nestedDefinition => <li><DefinitionLists definition={nestedDefinition}/></li>)}</ul>}
        
        {doc.syntax && <Example example={doc.syntax} name="Syntax"/>}
        {doc.syntaxes?.map((syntax, int) => <> {int != 0 && <br/>} <Syntax syntax={syntax} number={int+1}/></>)}

        {doc.example && <Example example={doc.example}/>}
        {doc.examples?.map((example, int) => <> {int != 0 && <br/>} <Example example={example} number={int+1}/></>)}

        {doc.examplesWithButtons && <><div className={`grid grid-cols-${doc.examplesWithButtons.columns || 3} gap-2 mt-[3px]`}>
            {doc.examplesWithButtons.examplesList?.map((example, index) => 
                <button className={`bg-[var(--color-300)] p-[5px] rounded-[5px] ${index === activeTab && 'bg-[var(--full-color-300)]'}`} onClick={() => setActiveTab(index)}>
                    {example.description}
                </button>)}
            </div>
            {doc.examplesWithButtons.examplesList?.map((example, index) => (index === activeTab) && <Example example={example}/>)}</>}

        {doc.examplesWithDropdowns && <>
            <select className={`p-[10px] mt-[10px] bg-[var(--color-200)] w-full rounded-[10px]`} value={activeTab} onChange={(event) => setActiveTab(Number(event.target.value))}>
            {doc.examplesWithDropdowns?.map((example, index) => 
                <option key={index} value={index} className={`bg-[var(--input-code)] p-[5px]`}>
                    {example.description}
                </option>)}
            </select>
            {doc.examplesWithDropdowns?.map((example, index) => (index === activeTab) && <Example example={example}/>)}</>}
        
        {doc.exampleForm && <Form attr={doc.exampleForm}/>}

        {doc.exampleForms?.map((exampleForm, int) => <> {int != 0 && <br/>} <Form attr={exampleForm}/></>)}

        {doc.table && <> {(doc.example && <br/>) || (doc.examples && <br/>)} <Table table={doc.table}/></>}
        
        {doc.tables?.map((table, int) => <>{int != 0 && <br/>}<Table table={table}/></>)}

        {doc.commonCases && <><br/><h3 className="font-medium">Practical Use Cases</h3><Definitions def={doc.commonCases}/></>}

        {doc.references && <ol className="pl-2 ">{doc.references.map(link => 
            <li className=""><a href={link.split(' ').find(word => word.startsWith('http'))} className="break-all">{link}</a></li>
        )}</ol>}

        {doc.sublists?.map(lists => <><br/><DocumentationTemplates doc={lists}/></>)}
    </>)
}

export const Documentation = ({doc, docLists}: Documentation) => {
    const [activeTab, setActiveTab] = useState(0);

    return <>
        <article className="pt-[5px]">
            {doc && (<div className='scroll-mt-[100px] px-[15px] py-[5px]' id={(`${doc.title}`).toLowerCase().replaceAll(" ", "-")}>
                {doc.title && <h2 className={`text-[1.5em] font-bold`}>{doc.title}</h2>}
                {<DocumentationTemplates doc={doc}/>}
                
                {doc.lists && <div className="pt-[10px]">
                    {doc.lists.map((list, int) => <div className={`scroll-mt-[100px]`} id={(`${list.title}`).toLowerCase().replaceAll(" ", "-")}>
                        <h3 className={`text-[1.25em] font-bold ${(int == 0 && list.definition) && 'mt-[10px]'}`}>
                            {list.title}
                        </h3>
                        <DocumentationTemplates doc={list}/>
                        {int < doc!.lists!.length - 1 && <br/>}
                    </div>)}
                </div>}

                {doc.listsWithButtons && <><div className={`grid grid-cols-${doc.listsWithButtons.columns || 3} gap-2 mt-[10px]`}>
                    {doc.listsWithButtons.lists?.map((title1, index) => 
                        <button className={`bg-[var(--color-300)] p-[5px] rounded-[5px] ${index === activeTab && 'bg-[var(--full-color-300)]'}`} onClick={() => setActiveTab(index)}>
                            {title1.title}
                        </button>
                    )}</div>
                    {doc.listsWithButtons.lists?.map((list, index) => (index === activeTab) && <div className={`scroll-mt-[100px] mt-[10px]`} id={(`${list.title}`).toLowerCase().replaceAll(" ", "-")}>
                        <h3 className={`text-[1.25em] font-bold ${(index == 0 && list.definition) && 'mt-[10px]'}`}>
                            {list.title}
                        </h3>
                        <DocumentationTemplates doc={list}/>
                    </div>)}
                </>}
                <br/>
            </div>)}
            {docLists && <> {docLists.map((list) => <Documentation doc={list}/>)}
            </>}
        </article>
    </>
}
