import HTMLReactParser from "html-react-parser/lib/index";

export type nameList = {
    name?: React.ReactNode; 
    names?: React.ReactNode[];
    list?: nameList[];
};

export type ExplanationType = Partial<{
    explanation: React.ReactNode;
    explanations: React.ReactNode[];
    nestedExplanation: nameList;
    nestedExplanations: nameList[];
}>

export const ExplanationLists = ({explanation}: {explanation: nameList}) => {
    return <>
        {explanation.name && <span>{explanation.name}</span>}

        {explanation?.list && <ul className="px-2">{explanation.list.map(l => <li>{<ExplanationLists explanation={l}/>}</li>)}</ul>}
    </>
}

export const Explanation = ({example, title="Explanation"}: {example: ExplanationType; title?: string}) => {
    return <>
        {(example.explanation || example.explanations || example.nestedExplanation || example.nestedExplanations) && 
            <div className="grid px-[10px] pb-[5px] mt-[3px]">
                <span className="font-medium">{title}: </span>
                {example.explanation && <span>{typeof example.explanation == "string" ? filterText(example.explanation) : example.explanation}</span>}
                
                {example.explanations && <ul className="pl-3">
                    {example.explanations.map(explanation => <li>{typeof explanation == "string" ? filterText(explanation) : explanation}</li>)}
                </ul>}
                
                {example.nestedExplanation && <ExplanationLists explanation={example.nestedExplanation}/>}
                
                {example.nestedExplanations && <ul className="pl-3">{example.nestedExplanations.map(nestedExplanation => 
                    <li><ExplanationLists explanation={nestedExplanation}/></li>)}
                </ul>}
            </div>}
    </>
}

function filterText(rawText: string) {
    let processedText = rawText.replaceAll("<", "&lt;").replaceAll(">", "&gt;");

    processedText = processedText.replace(/\`.[\s\S]*?\`/g, "<code>$&</code>");
    processedText = processedText.replace(/\*\*(.*?)\*\*/g, "<strong>$&</strong>")

    return HTMLReactParser(processedText.replaceAll("`", "").replaceAll("**", ""));
}