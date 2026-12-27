import type { ExampleType } from "./Example"

type reactNode = React.ReactNode | React.ReactNode[]

export const links = (links: string[]) => {
    return { title: 'References', definition: 'The following references are from the official documentation and supplementary educational materials.', references: links }
}

export const keyTakeways = (lists: string[]) => {
    return { title: 'Key Takeaways', definitionsOrderly: lists }
}

export function TD(t: string, d: React.ReactNode | React.ReactNode[]) {
    return {title: t, ...(Array.isArray(d) ? {definitions: d} : {definition: d})}
}

export function TDE(t: string, d: reactNode, e: ExampleType | ExampleType[]) {
    return {...TD(t, d), ...(Array.isArray(e) ? {examples: e} : {example: e})}
}

// EXPLANATION
export function expl(e: React.ReactNode | React.ReactNode[]) {
    return {...(Array.isArray(e) ? {explanations: e} : {explanation: e})}
}

// SYNTAX
export function codeSyntax(s: string, ex?: reactNode, d?: string) {
    return {codeSyntax: s, ...expl(ex),  ...(d && {description: d})}
}

export function syntax(s: string, ex?: reactNode, d?: string) {
    return {syntax: codeSyntax(s, ex, d)}
}

// CODE EXAMPLE
export function code(c: string, ex?: reactNode, d?: string) {
    return {code: c, ...expl(ex), ...(d && {description: d})}
}

export function codeExample(c: string, ex?: reactNode, d?: string) {
    return {codeExample: code(c, ex, d)}
}

export function codeExampleWithTitle(d: string | null, c: string, ex?: reactNode) {
    return {...(d && {description: d}), ...codeExample(c, ex)}
}

// OUTPUT EXAMPLE
export function output(o: string | React.ReactNode, ex?: reactNode, d?: string) {
    return {
        ...(typeof o == 'string' ? {outputCode: o} : {outputHTML: o}), 
        ...(ex && Array.isArray(ex) ? {explanations: ex} : {explanation: ex}),
        ...(d && {description: d})
    }
}

export function outputExample(o: string | React.ReactNode, ex?: reactNode, d?: string) {
    return {outputExample: output(o, ex, d)}
}

export function outputExampleWithTitle(d: string | null, o: string | React.ReactNode, ex?: reactNode) {
    return {...(d && {description: d}), ...outputExample(o, ex)}
}

export function example(s: string, c: string, o: string, e?: reactNode) {
    return {example: {
        ...(s && {...syntax(s)}), 
        ...codeExample(c), 
        ...outputExample(o), 
        ...(e && {...expl(e)})
    }}
}

export function table(th: string[], td: string[][], e?: reactNode, c?: string) {
    return {table: {th: th, td: td, ...expl(e), caption: c}}
}

export function TDSCOE(
    t: string, d: reactNode, 
    s: string, 
    c: string, 
    o: string, 
    e?: reactNode) {
    return {
        ...TD(t, d), ...example(s, c, o, e)
    }
}

export function TDSCOAllE(
    t: string, d:   reactNode, 
    s: string, ex1: reactNode, 
    c: string, ex2: reactNode, 
    o: string, ex3: reactNode, e: reactNode) {
    return {
        ...TD(t, d), example: {
            syntax: codeSyntax(s, ex1), 
            codeExample: {code: c, ...(ex2 && Array.isArray(ex2) ? {explanations: ex2} : {explanation: ex2})}, 
            outputExample: {outputCode: o, ...(ex2 && Array.isArray(ex3) ? {explanations: ex3} : {explanation: ex3})},
            ...(Array.isArray(e) ? {explanations: e} : {explanation: e})
        }
    }
}

export function java(m: string, i?: string) {
    return `${i && `${i}\n\n`}public class Main {
    public static void main(String[] args) {
        ${m}
    }
}`
}

/*
{
    ...TD('', ''), example: {
        ...syntax(``), ...codeExample(``), 
        ...outputExample(``, '')
    }
}, 
*/