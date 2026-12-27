import { Explanation, type ExplanationType } from "./Explanation";
import { useMediaQuery } from "react-responsive";
import { useState } from "react";
import HTMLReactParser from "html-react-parser/lib/index";

export interface Description {description?: React.ReactNode;}

export type Input = Partial<Description & ExplanationType & {
    isDark: boolean;
    fileName: string;
    code: string;
    bg: string;
}>

type Output = Partial<{
    fileName: string;
    outputCode: string;
    outputHTML: React.ReactNode;
    outputImage: string;
} & Description & ExplanationType>

interface OutputWithURL extends Output {
    url: string;
}

interface SyntaxTemplate extends Description, ExplanationType {
    isDark: boolean;
    description: string;
    codeSyntax: string;
    isTwoCols: boolean;
}
export type Syntax = Partial<SyntaxTemplate>;

export type ExampleType = Partial<{
    syntax: Syntax;
    syntaxes: Syntax[];
    codeExample: Input;
    codeExamples: Input[];
    codeExamplesWithButtons: Input[];
    codeExamplesWithDropdowns: Input[];
    outputExample: Output;
    outputExamples: Output[];
    outputExamplesWithButtons: Output[];
    outputExampleWithURL: OutputWithURL;
    outputExampleWithURLs: OutputWithURL[];
    isTwoCols: boolean;
} & Description & ExplanationType>;

const firstContainer:  string = "p-2 rounded-xl bg-[var(--color-200)] shadow-sm hover:shadow-lg flex flex-col gap-[10px] items-stretch mt-[10px] transition-shadow duration-200";
const secondContainer: string = 'p-2 rounded-lg bg-[var(--color-300)] max-w-[100%] h-full';
const thirdContainer:  string = "p-2.5 rounded-md overflow-auto overscroll-contain max-h-[500px] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";

const firstDes: string = 'text-sm font-medium mb-3 ml-1';

const Code = <T,>({codeSyntax, isDark = false, explanation}: {codeSyntax?: T, isDark?: boolean, explanation: ExplanationType}) => {
    return <>
        <pre className={`${thirdContainer} ${isDark ? `bg-black text-white`: `bg-[var(--input-code)] text-[var(--text-color)]`} max-h-[100%] flex-grow text-[0.95rem]`}>
            {typeof codeSyntax == 'string' && HTMLReactParser(filterTextComments(codeSyntax))}
        </pre>
        <Explanation example={explanation}/>
    </>
}

const Input = ({ex, isDark}: {ex: Input; isDark?: boolean}) => {
    return <div className={secondContainer} style={{backgroundColor: ex.bg || ''}}>
        <p className={firstDes}>{ex.description || "Input"}: </p>
        <Code codeSyntax={ex.code} isDark={isDark} explanation={ex}/>
    </div>
}

const OutputS = ({children, style}: {children: React.ReactNode; style?: string}) => {
    return <div className={`${thirdContainer} ${style} flex-grow`}>{children}</div>
}

const Output = ({ex}: {ex: Output}) => {
    return (<div className={`${secondContainer} flex flex-col`}>
        {(ex.outputCode || ex.outputHTML || ex.outputImage) && <p className={firstDes}>{ex.description || `Output`}: </p>}
        {ex.outputCode  && <OutputS style={`bg-black text-white text-[0.95rem]`}><pre>{ex.outputCode}</pre></OutputS>}
        {ex.outputHTML  && <OutputS style={`bg-white text-black`}>{ex.outputHTML}</OutputS>}
        {ex.outputImage && <OutputS style={`bg-white text-black`}><img src={ex.outputImage} className="object-contain" loading="lazy"/></OutputS>}
        <Explanation example={ex} title={"Expected Output"}/>
    </div>)
}

const OutputWithURL = ({ex}: {ex: OutputWithURL}) => {
    return (<div className={`${secondContainer} flex flex-col`}>
        <p className={firstDes}>{ex.description || `Output`}: </p>
        <form className="mb-3 flex gap-2" onSubmit={e => e.preventDefault()}>
            <input type='text' name='url' className="rounded-lg border-none font-normal px-1 w-full" defaultValue={ex.url}/>
            <button type='submit' className="border-none bg-[var(--full-color-100)]">Load</button>
            <button type='reset' className="border-none bg-[var(--full-color-100)]">Reset</button>
        </form>
        <OutputS style={`bg-white text-black h-[100px]`}>{ex.outputHTML}</OutputS>
        <Explanation example={ex} title={"Expected Output"}/>
    </div>)
}

export const Syntax = ({ syntax, number }: { syntax: Syntax; number?: number }) => {
    return (
        <div className={firstContainer}>
            <div className={secondContainer}>
                <p className={firstDes}>{syntax.description || `Syntax${number ? ` ${number}` : ''}`}</p>
                <Code<string> codeSyntax={syntax.codeSyntax} explanation={syntax} isDark={syntax.isDark} />
            </div>
        </div>
    );
};

export const Example = ({example, number, name, buttonFunction}: {example: ExampleType; number?: number; name?: string; buttonFunction?: () => void}) => {
    const portrait = useMediaQuery({query: '(min-width: 900px)'});
    const [activeTab, setActiveTab] = useState(0);
    const [outputActiveTab, setOutputActiveTab] = useState(0);

    return (<>
        {example.syntax && <Syntax syntax={example.syntax}/>}

        {example.syntaxes?.map((syntax, int) => <Syntax syntax={syntax} number={int+1}/>)}

        {(example.codeExample  || example.codeExamples || example.outputExample || example.outputExamples || example.codeExamplesWithButtons || example.codeExamplesWithDropdowns) && <>
        {/*(example.syntax || example.syntaxes) && <br/>*/}
            <div className={firstContainer}>
                {<div className="flex justify-between">
                    <p className="text-sm font-medium ml-[10px] mt-[5px]">{`${name || `Example`}${number ? ` ${number}`: ''}: ${example.description || ""}`}</p>
                    {buttonFunction && <button className="bg-[var(--full-color)] px-2 py-1 rounded-[10px]" onClick={buttonFunction}>Modify</button>}
                </div>}
                
                <div className="grid max-w-[100%] gap-[10px] items-stretch" style={{gridTemplateColumns: `repeat(${example.isTwoCols && portrait ? 2 : 1}, minmax(0, 1fr))`,}}>
                    
                    {example.codeExample && <><Input ex={example.codeExample} isDark={example.codeExample.isDark}/></>}
                        
                    {example.codeExamples && <>{example.codeExamples?.map(example => <Input ex={example} isDark={example.isDark}/>)}</>}

                    {example.codeExamplesWithButtons && <>
                        <div className={`grid grid-cols-${example.codeExamplesWithButtons.length} gap-2`}>
                            {example.codeExamplesWithButtons?.map((example, index) => 
                                <button className={`bg-[var(--color-300)] p-[5px] rounded-[5px] ${index === activeTab && 'bg-[var(--full-color-300)]'}`} onClick={() => setActiveTab(index)}>
                                    {example.description}
                                </button>)}
                        </div>
                        {example.codeExamplesWithButtons?.map((example, index) => (index === activeTab) && <Input ex={example} isDark={example.isDark}/>)}
                    </>}

                    {example.codeExamplesWithDropdowns && <>
                        <select className={`p-[10px]`} value={activeTab} onChange={(event) => setActiveTab(Number(event.target.value))}>
                            {example.codeExamplesWithDropdowns?.map((example, index) => 
                                <option key={index} value={index} className={`bg-[var(--color-300)] p-[5px]`} onChange={() => setActiveTab(index)}>
                                    {example.description}
                                </option>)}
                        </select>
                        {example.codeExamplesWithDropdowns?.map((example, index) => (index === activeTab) && <Input ex={example} isDark={example.isDark}/>)}
                    </>}
                    
                    {example.outputExample && <Output ex={example.outputExample}/>}

                    {<>{example.outputExamples?.map(example => <Output ex={example}/>)}</>}

                    {example.outputExamplesWithButtons && <>
                        <div className={`grid grid-cols-${example.outputExamplesWithButtons.length} gap-2`}>
                            {example.outputExamplesWithButtons?.map((example, index) => 
                                <button className={`bg-[var(--color-300)] p-[5px] rounded-[5px] ${index === outputActiveTab && 'bg-[var(--full-color-300)]'}`} onClick={() => setOutputActiveTab(index)}>
                                    {example.description}
                                </button>)}
                        </div>
                        {example.outputExamplesWithButtons?.map((example, index) => (index === outputActiveTab) && <Output ex={example}/>)}
                    </>}

                    {example.outputExampleWithURL && <OutputWithURL ex={example.outputExampleWithURL}/>}

                    {<>{example.outputExampleWithURLs?.map(example => <OutputWithURL ex={example}/>)}</>}
                </div>
                
                <Explanation example={example}/>
            </div>
        </>}
    </>)
}

function filterTextComments(rawText: string) {
    let processedText = rawText.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    let html = `<code class="highlighted" style="color: #080c;">$&</code>`

    // HTML Comments <!-- -->
    processedText = processedText.replace(/&lt;!--[\s\S]*?--&gt;/g, html);

    // Multi-line comments: /* ... */
    processedText = processedText.replace(/\/\*[\s\S]*?\*\//g, html);

    // Single-line comments: // ... up to newline or end of text
    processedText = processedText.replace(/\/\/.*/g, html);
    
    // Convert newline characters into HTML line breaks
    processedText = processedText.replace(/\n/g, '&#10');
    
    return processedText;
}
