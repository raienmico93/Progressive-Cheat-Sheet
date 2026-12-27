import { type Components } from "../../../../components/Documentation"

export const NJSV8Engine: Components[] = [
    {
        title: 'What is V8 Engine?',
        definitions: [
            `V8 is Google's high-performance, open-source JavaScript engine written primarily in C++. `,
            `It executes JavaScript code by converting it into machine code that the CPU can run directly.`,
            `Node.js embeds V8 so JavaScript can run outside a browser, enabling server-side applications.`
        ]
    }, {
        title: 'History',
        definitions: [
            `Created by Google in 2008`,
            `Built originally for the Chrome browser`,
            `Written mainly in C++`,
            <>Used by:<ul>
                <li>Chrome</li>
                <li>Node.js</li>
                <li>Electron</li>
                <li>Deno (with modifications)</li>
            </ul></>
        ]
    }, {
        title: 'Why V8 Makes Node.js Fast',
        lists: [
            {
                title: 'Just-In-Time (JIT) Compilation',
                definition: 'Instead of strictly interpreting code on the fly or compiling it completely ahead of time, V8 compiles JavaScript to native machine code during execution using a mix of an interpreter and optimizing compilers',
                example: {
                    codeExample: {
                        code: `function add(a, b) {\n    return a + b;\n}\n\nfor (let i = 0; i < 100000; i++) {\n    add(i, i + 1);\n}`
                    },
                    explanations: [
                        `Initially, the interpreter (called Ignition) executes the add function as bytecode.`,
                        `Because it gets called 100,000 times in the loop, V8 flags it as "hot code".`,
                        `The optimizing compiler (called TurboFan) steps in and compiles the function into highly optimized machine code specifically suited for your CPU, bypassing the interpreter entirely for future calls.`
                    ]
                }
            }, {
                title: 'Hidden Classes (Maps)',
                definitions: [
                    `JavaScript is a dynamically typed language without classes.`,
                    `To understand object structures, V8 creates hidden classes (also known as Hidden Maps) in the background to keep track of object property layouts and memory offsets`
                ],
                example: {
                    codeExample: {
                        code: `// Hidden Class 0 is created
let point = { x: 10 }; 

// The structure changes, so Hidden Class 1 is created
point.y = 20; `
                    },
                    explanations: [
                        `Adding .y forces V8 to transition point from one Hidden Class to a new one.`,
                        `For optimal performance, always initialize all object properties in the same order so V8 can reuse the same Hidden Class across multiple instances.`,
                    ]
                }
            }, {
                title: 'Inline Caching (IC)',
                definitions: [
                    `An optimization technique that speeds up object property access.`,
                    `V8 remembers the memory offset of an object's property from previous lookups, preventing the need to search the object's Hidden Class repeatedly.`
                ],
                example: {
                    codeExample: {
                        code: `function getX(obj) {
  return obj.x;
}

getX({ x: 1 }); // V8 caches where 'x' is located
getX({ x: 5 }); // V8 reuses the cached lookup directly`
                    },
                    explanations: [
                        `When getX is called, V8 caches the memory offset of the property x.`,
                        `On the second call, instead of re-evaluating the object's structure, V8 immediately retrieves the value based on the cached offset.`
                    ]
                }
            }, {
                title: 'Garbage Collection (GC)',
                definitions: [
                    `The automatic process of freeing up memory by identifying and deleting variables, objects, and functions that are no longer referenced in your application.`,
                    `V8 divides this into "Scavenge" (young generation, fast) and "Mark-Sweep" (old generation, thorough)`
                ],
                example: {
                    codeExample: {
                        code: `function createTempUser() {
  let tempUser = { id: 1, name: "Alice" }; // Allocated in memory
  return tempUser;
}

let activeUser = createTempUser(); 
// 'tempUser' is discarded but its object is kept because 'activeUser' points to it.`
                    },
                    explanations: [
                        `V8 continuously checks for orphaned objects. `,
                        `Any object that cannot be reached or referenced from the root of your application will be swept away by the garbage collector, freeing up RAM.`
                    ]
                }
            }, {
                title: 'Deoptimization',
                definitions: [
                    `When V8 makes assumptions about the types of your variables (e.g., assuming a variable is always a number) and optimizes the code.`,
                    `But later encounters a different type (e.g., a string), it has to "bail out" of the optimized machine code.`
                ],
                example: {
                    codeExample: {
                        code: `function multiply(a, b) {
  return a * b;
}

multiply(5, 10);    // Runs fast.
multiply("5", 10);`
                    },
                    explanations: [
                        `V8 optimizes this assuming 'a' and 'b' are numbers.`,
                        `Type changes! V8 deoptimizes the code (drops the optimized state) to ensure correct execution.`
                    ]
                }
            }
        ]
    }
]
