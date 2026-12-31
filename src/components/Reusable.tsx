import type { ComponentsTemplate } from "./Documentation"
import type { ExampleType, Input, Output, Syntax } from "./Example"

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

export function TDList(t: string, d: React.ReactNode | React.ReactNode[], list?: Partial<ComponentsTemplate>[]) {
    return {...TD(t, d), lists: list}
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

export function example(
    s: string | Syntax | Syntax[], 
    c: string | Input  | Input[], 
    o: string | Output | Output[], 
    e?: reactNode) {
    return {example: {
        ...(typeof s == 'string' ? {...syntax(s)}        : (Array.isArray(s) ? {syntaxes: s}        : {syntax: s})), 
        ...(typeof c == 'string' ? {...codeExample(c)}   : (Array.isArray(c) ? {codeExamples: c}   : {codeExample: c})), 
        ...(typeof o == 'string' ? {...outputExample(o)} : (Array.isArray(o) ? {outputExamples: o} : {outputExample: o})), 
        ...(e && {...expl(e)})
    }}
}

export function table(th: string[], td: string[][], e?: reactNode, c?: string) {
    return {table: {th: th, td: td, ...expl(e), caption: c}}
}

export function TDSCOE(
    t: string, d: reactNode, 
    s: string | Syntax | Syntax[], 
    c: string | Input  | Input[], 
    o: string | Output | Output[], 
    e?: reactNode) {
    return {
        ...TD(t, d), ...example(s, c, o, e)
    }
}

export function java(m: string, i?: string, o?: string, name = 'Main') {
    return `${i ? `${i}\n\n`: ''}public class ${name} {${o ? `\n\t${o}\n`: ''}
    public static void main(String[] args) {
        ${m}
    }
}`
}

/*
, TDSCOE('', '', 
        codeSyntax(``, '', ''), 
        code(java(``, ``, ``, '')), 
        output(``, [
            '',
            '',
            '',
            ''
        ]), 
        ''
    )
*/