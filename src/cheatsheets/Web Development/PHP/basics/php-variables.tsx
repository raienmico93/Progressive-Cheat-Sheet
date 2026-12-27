import { type Components } from "../../../../components/Documentation";

export const PHPVariables: Components[] = [
    {
        title: "What is Variables?",
        definition: `A variable in PHP is a container used to store data (values like text, numbers, arrays, etc.).`,
        example: {
            codeExamples: [
                {description: 'Syntax',  code: `$variableName = value;`}, 
                {description: 'Example', code: `$name = "John";\n$age = 30;`}
            ],
            explanations: [
                `$name stores a string "John"`,
                `$age stores a integer 30`,
                `PHP variables always start with $`
            ]
        }
    }, {
        title: "Echoing Variables",
        definition: `Use echo statement to print a variable.`,
        example: {
            isTwoCols: true,
            codeExample: {code: `$name = 'John';\n echo $name;`},
            outputExample: {outputCode: 'John'}
        }
    }, {
        title: 'Variable Naming Rules',
        definitions: [
            <span>PHP variable always <strong>start with $ (dollar sign)</strong>.</span>,
            <span>A variable name must begin with a <strong>letter or underscore (_)</strong>.</span>,
            <span>A variable name <strong>cannot contain spaces</strong>.</span>,
            <span>A variable name <strong>cannot start with number</strong>.</span>,
            <span>A variable name <strong>can contain letters, numbers, and underscores.</strong></span>,
            <span>PHP is <strong>case-sensitive</strong>, so $Name and $name are different variables</span>,
        ],
        example: {
            isTwoCols: true,
            codeExample: {code: `$firstname = 'John';\n$lastname = 'Doo';\n\necho $firstname;\necho $lastname;`,}, 
            outputExample: {outputCode: 'John\nDoo'}
        }
    }, {
        title: "Reassigning Variable",
        definition: `You don’t declare data types manually. PHP figures it out automatically.`,
        example: {
            isTwoCols: true,
            codeExample: {
                description: 'Example',
                code: `$value = "Hello World";\necho $value;\n\n$value = 10;\necho $value;`
            },
            outputExample: {outputCode: `Hello World\n10`},
            explanation: `Same variable can modified type anytime.`
        }
    }, {
        title: "Variable Interpolation",
        definition: `Use Double Quotes for formatting strings.`,
        examples: [
            {
                isTwoCols: true,
                codeExample: {code: `$name = "John";\necho "Hello $name"; \n// equivalent to: 'Hello ' . $name`},
                outputExample: {outputCode: `Hello John`},
            }, {
                isTwoCols: true,
                description: `Don't use single quotes, if you use it, prints literary like this`,
                codeExample: {code: `$name = "John";\necho 'Hello $name';`},
                outputExample: {outputCode: `Hello $name`},
                explanation: `A variable name becomes string in single quotes.`
            }
        ]
    }, 
]