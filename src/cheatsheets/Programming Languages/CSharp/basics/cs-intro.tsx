import { type Components } from "../../../../components/Documentation"

export const CSIntro: Components[] = [
    {
        title: 'What is C#?',
        definitions: [
            `C# (pronounced C-Sharp) is a modern, general-purpose, object-oriented programming language developed by Microsoft`,
            `It was created by Anders Hejlsberg and his team during the development of the .NET Framework and was later standardized by the European Computer Manufacturers Association (ECMA) and the International Organization for Standardization (ISO).`,
            `C# was designed for the Common Language Infrastructure (CLI), which provides an environment where multiple programming languages can run together through a common runtime system and shared libraries.`,
            `C# combines the power of languages such as C and C++ with the simplicity and productivity of modern programming languages, making it one of the most widely used languages in professional software development.`
        ]
    }, {
        title: 'Why C# is Popular',
        definition: 'C# has become a preferred choice for developers because it offers:',
        definitions: [
            `A modern and general-purpose design`,
            `Object-oriented programming support`,
            `Component-based architecture`,
            `Easy-to-learn syntax`,
            `Structured programming capabilities`,
            `Efficient program execution`,
            `Cross-platform compatibility`,
            `Strong integration with the .NET ecosystem`,
        ]
    }, {
        title: 'Key Characteristics of C#',
        definition: 'C# includes several powerful features that make it reliable and flexible.',
        lists: [
            {
                title: 'Object-Oriented',
                definitions: [
                    <>C# follows Object-Oriented Programming (OOP) principles such as:<ul>
                        <li>Classes</li>
                        <li>Objects</li>
                        <li>Inheritance</li>
                        <li>Polymorphism</li>
                        <li>Encapsulation</li>
                        <li>Abstraction</li>
                    </ul></>,
                    `This allows developers to build reusable and organized applications.`
                ]
            }, {
                title: 'Type-Safe',
                definition: 'C# is a strongly typed language that minimizes programming errors by enforcing strict type checking and preventing unsafe memory operations.'
            }, {
                title: 'Cross-Platform',
                definitions: [
                    <>Using modern .NET versions, C# applications can run on:<ul>
                        <li>Windows</li>
                        <li>Linux</li>
                        <li>macOS</li>
                        <li>Scalable and Maintainable</li>
                    </ul></>,
                    `C# is designed for creating applications ranging from small projects to large enterprise systems.`
                ]
            }, {
                title: 'Rich Library Support',
                definitions: [
                    <>C# provides extensive built-in libraries for:<ul>
                        <li>User interface development</li>
                        <li>Database connectivity</li>
                        <li>Networking</li>
                        <li>File handling</li>
                        <li>Security</li>
                        <li>Cloud services</li>
                        <li>High Performance</li>
                    </ul></>,
                    `C# source code is compiled into Intermediate Language (IL) and executed by the Common Language Runtime (CLR), providing optimized performance.`
                ]
            }
        ]
    }, {
        title: 'Major Programming Features of C#',
        definition: <>C# shares similarities with C, C++, and Java while introducing many modern capabilities. Important features include:
        <ul>
            <li>Boolean expressions and conditions</li>
            <li>Automatic garbage collection</li>
            <li>Rich standard libraries</li>
            <li>Assembly versioning</li>
            <li>Properties and events</li>
            <li>Delegates and event handling</li>
            <li>Generics</li>
            <li>Indexers</li>
            <li>Conditional compilation</li>
            <li>Multithreading support</li>
            <li>LINQ (Language Integrated Query)</li>
            <li>Lambda expressions</li>
            <li>Windows integration</li>
        </ul></>
    }, {
        title: 'Why Choose C#?',
        definitions: [
            `C# offers an excellent balance of simplicity, performance, and flexibility.`,
            `Easy to Learn - The syntax of C# resembles C, C++, and Java, making it easier for beginners to understand.`,
            `Strongly Typed - C# reduces bugs and improves code reliability through strict type checking.`,
            <>Versatile - C# can be used for: <ul>
                <li>Desktop applications</li>
                <li>Web applications</li>
                <li>Mobile applications</li>
                <li>Cloud services</li>
                <li>Game development</li>
                <li>AI and machine learning</li>
                <li>Large Community Support</li>
            </ul>C# has a large developer community with extensive documentation, tutorials, and support resources.</>,
            <>Strong .NET Integration - C# works seamlessly with technologies such as:<ul>
                <li>ASP.NET Core</li>
                <li>Blazor</li>
                <li>.NET MAUI</li>
                <li>Unity</li>
            </ul></>
        ]
    }, {
        title: 'C# Compared with Other Programming Languages',
        definition: 'C# is a strong option for business software, games, enterprise systems, and cross-platform applications.',
        table: {
            equalWidth: true,
            th: ['Feature', 'C#', 'Java', 'Python', 'C++'],
            td: [
                ['Object-Oriented', 'Yes', 'Yes', 'Yes', 'Yes'],
                ['Memory Management', 'Automatic (Garbage Collection)', 'Automatic', 'Automatic', 'Manual'],
                ['Performance', 'High', 'Medium', 'Lower', 'Very High'],
                ['Cross-Platform', 'Yes (.NET)', 'Yes', 'Yes', 'Yes'],
                ['Game Development', 'Yes (Unity)', 'Limited', 'Limited', 'Yes'],
            ]
        }
    }, {
        title: 'How C# Works',
        definition: 'C# programs follow these stages:',
        lists: [
            {
                title: '1. Writing Code',
                definition: `Developers write code using tools such as: Visual Studio, Visual Studio Code and other text editors`
            }, {
                title: '2. Compilation',
                definition: 'The C# compiler converts source code into Intermediate Language (IL).'
            }, {
                title: '3. Execution',
                definition: 'The Common Language Runtime (CLR) converts IL into machine code and executes the application.'
            }
        ]
    }
]


/*

*/