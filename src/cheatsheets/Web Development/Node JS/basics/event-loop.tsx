import { type Components } from "../../../../components/Documentation"

export const NJSEventLoop: Components[] = [
    {
        title: 'What is Event Loop?',
        definitions: [
            `The Event Loop is the mechanism that allows Node.js to perform non-blocking asynchronous operations even though JavaScript runs on a single thread.`,
            `Instead of waiting for slow operations (file reading, database access, timers, network requests), Node.js delegates them to libuv, and continues executing other code.`
        ],
    }, {
        title: 'Why the Event Loop matters',
        definition: 'The Event Loop allows Node.js to:',
        definitions: [
            `Handle many requests simultaneously`,
            `Avoid blocking execution`,
            `Efficiently process I/O operations`,
            `Build scalable servers and real-time applications`,
            <>Think of it like this:
            <ul>
                <li>JavaScript thread → does one thing at a time</li>
                <li>Event Loop → manages when asynchronous tasks return</li>
            </ul></>
        ]
    }, {
        title: 'Simple Example',
        example: {
            codeExample: {
                code: `console.log("This is the first statement");\n
setTimeout(() => {
    console.log("This is the second statement");
}, 1000);\n
console.log("This is the third statement");`,
                explanations: [
                    `"This is the first statement" executes`,
                    `setTimeout() registers a timer`,
                    `"This is the third statement" executes`,
                    `After ~1000ms, the callback enters the queue`,
                    `Event loop executes callback`,
                ]
            },
            outputExample: {outputCode: `This is the first statement\nThis is the third statement\nThis is the second statement`}
        }
    }, {
        title: 'How the Event Loop works',
        lists: [
            {
                title: '',
            }
        ]
    }, {
        title: 'Event Loop Phases',
        definition: 'Node.js repeatedly moves through several phases.',
        lists: [
            {
                title: 'Phase 1: Timers',
                definition: 'Executes callbacks scheduled by setTimeout() and setInterval() once the specified threshold has passed.',
                example: {
                    codeExample: {
                        code: `setTimeout(() => console.log('Timer'), 0);`
                    },
                    explanation: 'Even with 0ms, this callback is placed in the Timers queue and will execute only after the synchronous script and microtasks finish.'
                }
            }, {
                title: 'Phase 2: Pending Callbacks',
                definitions: [
                    `Executes I/O callbacks that were deferred from the previous loop iteration, such as certain types of TCP errors (e.g., ECONNREFUSED).`,
                    `This is mostly for system-level errors that Node.js needs to report back to the user after a failed I/O attempt.`
                ]
            }, {
                title: 'Phase 3: Idle, Prepare',
                definitions: [
                    `Internal housekeeping phase used only by Libuv (the C library that handles the loop).`,
                    `You cannot schedule tasks here; it is reserved for the engine to prepare for the next phase.`
                ]
            }, {
                title: 'Phase 4: Poll',
                definition: `The "waiting" phase. It retrieves new I/O events (like network data or file reads) and executes their callbacks.`,
                example: {
                    codeExample: {
                        code: `const fs = require('fs');\nfs.readFile('test.txt', () => console.log('I/O Callback'));`
                    },
                    explanation: 'If there are no timers and no setImmediate calls, Node will block and wait here for new I/O events to arrive.'
                }
            }, {
                title: 'Phase 5: Check',
                definition: `Executes callbacks scheduled via setImmediate().`,
                example: {
                    codeExample: {
                        code: `setImmediate(() => console.log('Immediate'));`
                    },
                    explanation: 'This phase runs immediately after the Poll phase. It is useful if you want a task to run as soon as the current I/O polling finishes.'
                }
            }, {
                title: 'Phase 6: Close Callbacks',
                definition: `Handles "close" events, such as when a socket or stream is terminated.`,
                example: {
                    codeExample: {
                        code: `socket.on('close', () => console.log('Socket Closed'));`
                    },
                    explanation: 'This is the final cleanup phase of a single loop iteration before it starts over at the Timers phase.'
                }
            }
        ]
    }
]

/*

*/