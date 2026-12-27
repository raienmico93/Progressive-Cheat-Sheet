import { type Components } from "../../../../components/Documentation"

export const CPPIntro: Components[] = [
    {
        title: 'What is C++?',
        definitions: [
            `C++ is a powerful, statically typed, compiled, general-purpose programming language developed by Bjarne Stroustrup at Bell Labs starting in 1979.`,
            `It was originally called “C with Classes” before being renamed C++ in 1983.`,
            `It is also a superset of C, meaning most valid C programs can run in C++.`,
            <>
                C++ is considered a middle-level language because it combines:
                <ul>
                    <li>High-level features (object-oriented programming, abstraction)</li>
                    <li>Low-level features (memory manipulation, hardware interaction)</li>
                </ul>
            </>
        ]
    }, {
        title: 'Key Features of C++',
        lists: [
            {
                title: 'Statically Typed',
                definition: 'Type checking happens during compile time, helping detect errors early.',
                example: {codeExample: {code: `int age = 20;`}}
            }, {
                title: 'Compiled Language',
                definition: 'C++ programs are converted into machine code using a compiler, making them very fast and efficient.'
            }, {
                title: 'Object-Oriented Programming (OOP)',
                definition: `C++ fully supports OOP concepts:`,
                definitions: [`Classes and Objects`, `Encapsulation`, `Data Hiding`, `Inheritance`, `Polymorphism`]
            }, 
        ]
    }, {
        title: 'Standard Libraries in C++',
        definition: 'C++ provides three major components:',
        lists: [
            {
                title: 'Core Language',
                definition: 'Basic building blocks:',
                definitions: [`Variables`, `Data types`, `Operators`, `Functions`]
            }, {
                title: 'Standard Library',
                definition: 'Useful functions for:',
                definitions: [`Strings`, `File handling`, `Input/Output`]
            }, {
                title: 'STL (Standard Template Library)',
                definition: 'Provides:',
                definitions: [`Vectors`, `Lists`, `Maps`, `Algorithms`, `Iterators`]
            }
        ]
    }, {
        title: 'Simple C++ Program',
        example: {codeExample: {code: `#include <iostream>\nusing namespace std;\n\nint main() {\n   cout << "Hello, World!";\n   return 0;\n}`}, outputExample: {outputCode: `Hello, World!`}}
    }, {
        title: 'Advantages of C++',
        table: {
            equalWidth: true,
            th: ['Feature', 'Description'],
            td: [
                ['Fast Performance', 'C++ is faster than many high-level languages like Python because it compiles directly to machine code.'],
                ['Rich STL', 'The Standard Template Library makes development easier and more efficient.'],
                ['Object-Oriented', 'Supports reusable and modular code design.'],
                ['Hardware Control', <>Useful for:<ul><li>Operating systems</li>
                <li>Device drivers</li>
                <li>Embedded systems</li>
                <li>Game engines</li></ul></>],
                ['Portable', 'Programs can run on multiple platforms with compatible compilers.'],
                ['Huge Community Support', <>Widely supported on:<ul><li>GitHub</li>
                <li>Stack Overflow</li>
                <li>Reddit</li></ul></>],
            ]
        }
    }, {
        title: 'Disadvantages of C++',
        table: {
            equalWidth: true,
            th: ['Feature', 'Description'],
            td: [
                ['Complex Syntax', 'The syntax is longer and harder than languages like Python.'],
                ['Steep Learning Curve', 'Pointers, memory management, and OOP concepts can be difficult for beginners.'],
                ['Harder Debugging', 'Low-level access can introduce complex bugs.'],
            ]
        }
    }, {
        title: 'Common Uses of C++',
        definitions: [
            <>C++ is widely used in:<ul>
                <li>Game development</li>
                <li>Operating systems</li>
                <li>Embedded systems</li>
                <li>Real-time systems</li>
                <li>Compilers</li>
                <li>Browsers</li>
                <li>Databases</li>
                <li>Networking software</li></ul>
            </>,
            <>Major software and systems written partly in C++ include:<ul>
                <li>Microsoft Windows components</li>
                <li>Apple operating systems</li>
                <li>Game engines like Epic Games Unreal Engine</li>
            </ul></>,
        ]
    }, {
        title: 'Interesting Facts About C++',
        definitions: [
            `The ++ in C++ comes from the increment operator in C.`,
            <>C++ influenced languages like:<ul>
                <li>Java</li>
                <li>C#</li>
                <li>JavaScript</li>
            </ul></>,
            `C++ is heavily used in aerospace and scientific applications, including projects at NASA.`
        ]
    }, {
        title: 'Why Learn C++?',
        definitions: [
            <>Learning C++ helps build strong programming fundamentals such as:<ul>
                <li>Memory management</li>
                <li>Data Structures and Algorithms</li>
                <li>Object-oriented design</li>
                <li>Performance optimization</li>
            </ul></>,
            <>It is especially valuable for:<ul>
                <li>Competitive programming</li>
                <li>System programming</li>
                <li>Game development</li>
                <li>Software engineering interviews</li>
            </ul></>
        ]
    }
]