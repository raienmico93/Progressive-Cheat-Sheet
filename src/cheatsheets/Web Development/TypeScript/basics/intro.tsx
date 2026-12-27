import { type Components } from "../../../../components/Documentation"

export const TSIntro: Components[] = [
    {
        title: 'What is TypeScript?',
        definitions: [
            `TypeScript is a powerful programming language developed by Microsoft and designed by Anders Hejlsberg, the creator of C#.`,
            `It is often described as "JavaScript for application-scale development" because it extends JavaScript with features that make it easier to build large, maintainable, and scalable applications.`,
            `TypeScript is a strongly typed, object-oriented, and compiled language. `,
            `It is a superset of JavaScript, meaning that every valid JavaScript program is also valid TypeScript code. `,
            `During development, TypeScript code is transpiled into standard JavaScript, allowing it to run in any environment that supports JavaScript.`
        ]
    }, {
        title: 'Key Features',
        lists: [
            {
                title: 'JavaScript Compatibility',
                definitions: [
                    `TypeScript builds upon JavaScript rather than replacing it. `,
                    `Developers can use existing JavaScript knowledge, libraries, frameworks, and tools without modification. `,
                    `Any .js file can be renamed to .ts and compiled as part of a TypeScript project.`
                ]
            }, {
                title: 'Static Typing',
                definitions: [
                    `One of TypeScript’s most significant advantages is its optional static type system. `,
                    `Static typing enables developers to specify variable types, helping catch errors during development rather than at runtime. `,
                    `TypeScript also supports type inference, allowing the compiler to determine variable types automatically when possible.`
                ]
            }, {
                title: 'Enhanced Tooling and IDE Support',
                definitions: [
                    <>TypeScript provides excellent development tools, including:<ul>
                        <li>Intelligent code completion (IntelliSense)</li>
                        <li>Syntax highlighting</li>
                        <li>Refactoring tools</li>
                        <li>Error detection</li>
                        <li>Navigation and code formatting</li>
                    </ul></>,
                    `These features improve developer productivity and code quality.`
                ]
            }, {
                title: 'Object-Oriented Programming Support',
                definitions: [
                    <>TypeScript supports modern object-oriented programming concepts, including: <ul>
                        <li>Classes</li>
                        <li>Interfaces</li>
                        <li>Inheritance</li>
                        <li>Access modifiers</li>
                        <li>Generics</li>
                        <li>Modules</li>
                    </ul></>,
                    `These features help developers create well-structured and reusable code.`,
                ]
            }, {
                title: 'Platform Independence',
                definitions: [
                    <>Since TypeScript compiles to JavaScript, it can run anywhere JavaScript runs, including:<ul>
                        <li>Web browsers</li>
                        <li>Node.js environments</li>
                        <li>Mobile applications</li>
                        <li>Desktop applications</li>
                    </ul></>,
                    `No special runtime or virtual machine is required.`
                ]
            }
        ]
    }, {
        title: 'TypeScript and ECMAScript',
        definitions: [
            `ECMAScript is the standardized specification upon which JavaScript is based. `,
            `TypeScript closely follows ECMAScript standards and incorporates modern JavaScript features.`,
            `TypeScript originally adopted many features from ECMAScript 5 (ES5) while introducing support for advanced concepts later standardized in ECMAScript 6 (ES6), such as: Classes, Modules, Arrow functions, and Template literals`,
            `Additionally, TypeScript introduces features not natively available in JavaScript, including: Type annotations, Interfaces, Generics, and Advanced type checking`,
            `This combination allows developers to write modern, robust applications while maintaining full compatibility with JavaScript.`
        ]
    }, {
        title: 'Why Use TypeScript?',
        definition: `TypeScript offers several advantages over traditional JavaScript and alternative languages such as CoffeeScript and Dart.`,
        lists: [
            {title: 'Early Error Detection', 
                definitions: ['JavaScript errors are often discovered only when the code executes.', 
                    'TypeScript detects many syntax and type-related errors during compilation, reducing debugging time and improving application reliability.']},
            {title: 'Strong Static Typing', 
                definitions: ['TypeScript\'s static type system helps prevent common programming mistakes by verifying data types before execution.', 
                    'This makes large codebases easier to maintain and understand.']},
            {title: 'Better Code Maintainability', 
                definitions: ['Type definitions and explicit type annotations improve code readability and make collaboration easier in large development teams.']},
            {title: 'Seamless Integration with JavaScript Libraries', 
                definitions: ['TypeScript supports Declaration Files (.d.ts), which provide type information for existing JavaScript libraries.', 
                    'This allows developers to use popular libraries such as jQuery, React, and others while still benefiting from TypeScript\'s type-checking capabilities.']},
            {title: 'Improved Scalability', 
                definitions: ['As applications grow in complexity, TypeScript\'s structured approach and advanced tooling make it easier to manage large-scale projects.', ]},
        ]
    }, {
        title: 'Components of TypeScript',
        definition: 'TypeScript consists of three primary components:',
        lists: [
            {
                title: 'Language', definition: 'The language itself includes:',
                definitions: [
                    `Syntax`,
                    `Keywords`,
                    `Type annotations`,
                    `Classes`,
                    `Interfaces`,
                    `Modules`,
                    `Generics`
                ]
            }, {
                title: 'TypeScript Compiler (TSC)', 
                definition: 'The TypeScript Compiler (tsc) converts TypeScript code into standard JavaScript that can be executed by browsers and JavaScript runtimes.',
            }, {
                title: 'TypeScript Language Service', definition: 'This service significantly enhances the developer experience. The Language Service powers editor features such as:',
                definitions: [
                    `Auto-completion`,
                    `Code navigation`,
                    `Error reporting`,
                    `Signature help`,
                    `Refactoring support`,
                    `Syntax highlighting`,
                ]
            }
        ]
    }, {
        title: 'Declaration Files (.d.ts)',
        definitions: [
            `When TypeScript code is compiled, developers can generate Declaration Files (.d.ts). `,
            `These files describe the structure of the compiled JavaScript code and provide type information for external libraries.`,
            `Declaration files are similar to header files in C/C++ because they define interfaces without containing actual implementation code.`,
            <>Benefits of declaration files include:<ul>
                <li>Better IntelliSense support</li>
                <li>Type safety for third-party libraries</li>
                <li>Improved code documentation</li>
                <li>Easier integration with JavaScript frameworks and libraries</li>
            </ul></>
        ]
    }, {
        title: 'Conclusion', 
        definitions: [
            `TypeScript is a modern, scalable, and developer-friendly programming language that extends JavaScript with static typing and advanced programming features. `,
            `By combining JavaScript's flexibility with strong type checking, object-oriented programming capabilities, and powerful tooling, TypeScript has become one of the most popular choices for building large-scale web, mobile, and enterprise applications.`,
        ]
    }
]