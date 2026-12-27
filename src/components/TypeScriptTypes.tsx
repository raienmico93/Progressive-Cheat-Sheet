interface InputField { 
    label: string; 
    value?: string; 
    valueNumber?: number; 
    selectValues?: { values: string[]; selected?: string}; 
    checkBoxvalues?: { values: string[]; selectedIndex?: string[]}; 
    placeholder?: string; 
}

export interface FormProps { 
    description?: string;
    inputsForms: InputField[]; 
    example?: (data: InputField[]) => ExampleType;
    table?: (data: InputField[]) => TableType
}

interface TableTemplate {
    equalWidth: boolean;
    maxheight: number;
    caption: string;
    th: React.ReactNode[];
    td: React.ReactNode[][];
    highlightedRows: number[];
    disabledRows: number[];
    removeRows: number[];
    removeCols: number[];
    rowHeaders: boolean;
    explanation: React.ReactNode;
    explanations: React.ReactNode[];
}
export type TableType = Partial<TableTemplate>;

export interface Description {description?: React.ReactNode;}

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
    isTwoCols: boolean;
} & Description & ExplanationType>;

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

interface ComponentsTemplate extends Definition {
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

// const Variable: Components[] = []  // Required 4 spaces Indentation