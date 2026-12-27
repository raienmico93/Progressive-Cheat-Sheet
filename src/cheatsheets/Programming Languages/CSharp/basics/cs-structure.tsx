import { type Components } from "../../../../components/Documentation"

export const CSStructure: Components[] = [
    {
        title: 'Overview',
        definition: 'A C# program is organized into a hierarchical structure ranging from broad namespaces to individual logic statements. Understanding these building blocks is essential for writing organized and functional code.',
        example: {
            codeExample: {
                code: `using System;     // Using directive\n
namespace HelloWorldApp   // Namespace
{
    class Program         // Class
    {       
        static void Main(string[] args)  // Main method (Entry point)
        { 
            // Statement to print text to the console
            Console.WriteLine("Hello, World!"); 
        }
    }
}
`
            },
            outputExample: {outputCode: 'Hello World!'}
        }
    }, {
        title: 'Key Components of a C# Program',
        lists: [
            {
                title: 'using Directives',
                definition: 'Imports namespaces to access pre-built classes and methods without typing their full names.',
                example: {
                    codeExample: {code: `using System;`},
                    explanation: 'This allows you to use Console.WriteLine() directly instead of writing the full path, System.Console.WriteLine().'
                }
            }, {
                title: 'Namespace Declaration',
                definition: 'A container used to logically group related classes and prevent naming conflicts in large projects.',
                example: {
                    codeExample: {code: `namespace MyApplication { ... }`},
                    explanation: 'It organizes your code under a unique name, much like a folder on a computer.'
                }
            }, {
                title: 'Class Declaration',
                definition: 'The fundamental building block of C#; every executable line of code must reside within a class.',
                example: {
                    codeExample: {code: `class Program { ... }`},
                    explanation: 'A class acts as a template or "blueprint" that defines data and behaviors for objects.'
                }
            }, {
                title: 'The Main Method',
                definition: 'The specific entry point where the program starts its execution.',
                example: {
                    codeExample: {code: `static void Main(string[] args) { ... }`},
                    explanation: 'When you run your app, the system looks for this exact name (Main) to know where to begin. In modern C# (top-level statements), this can sometimes be hidden, but it still exists behind the scenes.'
                }
            }, {
                title: 'Statements and Expressions',
                definition: 'Statements are instructions that perform actions (like variable assignment or printing text), while expressions produce values.',
                example: {
                    codeExample: {code: `Console.WriteLine("Hello!"); // or \nint x = 5 + 10;`},
                    explanation: 'These are the individual lines of code that tell the computer what to do. Most statements must end with a semicolon (;).'
                }
            }, {
                title: 'Comments',
                definition: 'Text ignored by the compiler, used to document what the code does for humans.',
                example: {
                    codeExample: {code: `// This is a single-line comment or /* multi-line */`},
                    explanation: 'They help you and others understand complex logic without affecting how the program runs.'
                }
            }
        ]
    }
]

/*

*/