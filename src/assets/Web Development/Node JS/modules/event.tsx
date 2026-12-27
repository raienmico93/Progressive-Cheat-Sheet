import { type Components } from "../../../../components/Documentation"

export const NJSEvent: Components[] = [
    {
        title: 'What is event module?',
        definitions: [
            'Node.js events allow different parts of an application to communicate asynchronously through an event-driven architecture. ', 
            'This system is powered by the EventEmitter class, which enables objects to emit named events that trigger specific callback functions, or "listeners".'
        ],
    }, {
        title: 'Importing the event Module',
        definition: 'The event module is built into Node.js and does not require installation. Gives access to file system methods',
        example: {
            codeExample: {code: `const EventEmitter = require('events');\nconst myEmitter = new EventEmitter();`},
            explanation: ' You are creating a new "manager" object that can track events and trigger actions when those events happen.'
        }
    }, {
        title: 'EventEmitter Methods',
        lists: [
            {
                title: '.on() / .addListener()',
                definition: 'Registers a callback function (listener) that will execute every time the specified event is emitted.',
                example: {
                    syntax: {codeSyntax: `myEmitter.on(eventName, callback);`},
                    codeExample: {code: `const EventEmitter = require('events');
const myEmitter = new EventEmitter();

// 1. Define listener
myEmitter.on('greet', (name) => {
  console.log(\`Hello, $\{name}!\`);
});

// 2. Trigger event multiple times
myEmitter.emit('greet', 'Alice');
myEmitter.emit('greet', 'Bob');`},
                    outputExample: {outputCode: `Hello, Alice!\nHello, Bob!`},
                    explanation: `Every time the 'message' event is fired with emit, the listener function runs. It can be triggered multiple times.`
                }
            },{
                title: '.once()',
                definition: 'Adds a one-time listener function. It is invoked the very next time the event is emitted, and is automatically removed before execution.',
                example: {
                    syntax: {codeSyntax: `myEmitter.once(eventName, callback);`},
                    codeExample: {code: `const EventEmitter = require('events');\nconst myEmitter = new EventEmitter();\n
// 1. Define listener
myEmitter.once('greet', (name) => {
    console.log(\`Hello, $\{name}!\`);
});\n
// 2. Trigger event once
myEmitter.emit('greet', 'Alice');    // This will fire
myEmitter.emit('greet', 'Bob');      // This will NOT fire (listener is gone)`},
                    outputExample: {outputCode: `Welcome, Alice`},
                    explanation: 'Useful for initialization tasks or handling asynchronous actions that you only care about evaluating one time.'
                }
            },{
                title: '.emit()',
                definition: 'Synchronously calls all registered listeners for an event in order, passing optional arguments.',
                example: {
                    syntax: {codeSyntax: `myEmitter.emit(eventName, [...args]);`},
                    codeExample: {code: `emitter.on('login', (u, s) => {
    console.log(\`$\{u} is $\{s}\`);
});\n
emitter.emit('login', 'Alice', 'logged in');`},
                    outputExample: {outputCode: `Alice is logged in`},
                    explanation: 'Triggers the event and passes data to listeners.'
                }
            },{
                title: '.off() / .removeListener()',
                definition: 'Removes a specific listener function from the listener array for the named event',
                example: {
                    syntax: {codeSyntax: `myEmitter.off(eventName, callback);`},
                    codeExample: {code: `const EventEmitter = require('events');
const myEmitter = new EventEmitter();

const logData = () => console.log('Data received!');

myEmitter.on('data', logData);
myEmitter.emit('data');     // Triggers

// Remove the specific listener
myEmitter.off('data', logData);
myEmitter.emit('data');     // Quiet, does nothing`},
                    outputExample: {outputCode: `Data received!`},
                    explanation: ''
                }
            },{
                title: '.removeAllListeners()',
                definition: 'Removes all listeners, or those of a specified eventName.',
                example: {
                    syntax: {codeSyntax: `myEmitter.removeAllListeners([eventName]);`},
                    codeExample: {code: `const EventEmitter = require('events');
const myEmitter = new EventEmitter();

myEmitter.on('update', () => console.log('Update 1'));
myEmitter.on('update', () => console.log('Update 2'));

// Clear all for 'update'
myEmitter.removeAllListeners('update');
myEmitter.emit('update'); // Nothing happens`},
                    explanation: 'Calling it without arguments deletes all listeners across all event types. Useful during component unmounting or system teardowns.'
                }
            }, {
                title: '.prependListener()',
                definition: 'Adds a listener to the beginning of the listeners array for the event.',
                example: {
                    syntax: {codeSyntax: `myEmitter.prependListener(eventName, callback);`},
                    codeExample: {code: `const EventEmitter = require('events');
const myEmitter = new EventEmitter();

myEmitter.on('start', () => console.log('Normal Listener'));
myEmitter.prependListener('start', () => console.log('Priority Listener'));

myEmitter.emit('start');`},
                    outputExample: {outputCode: `Priority Listener\nNormal Listener`},
                    explanation: `Overrides default sequential queuing logic. Guarantees this specific callback executes before standard listeners.`
                }
            }, {
                title: '.prependOnceListener()',
                definition: 'Adds a one-time listener to the beginning of the listeners array.',
                example: {
                    syntax: {codeSyntax: `myEmitter.prependOnceListener(eventName, callback);`},
                    codeExample: {code: `const EventEmitter = require('events');
const myEmitter = new EventEmitter();

myEmitter.on('load', () => console.log('Regular load'));
myEmitter.prependOnceListener('load', () => console.log('First-time setup'));

myEmitter.emit('load'); // Both run, setup runs first
myEmitter.emit('load'); // Only 'Regular load' runs`},
                    outputExample: {outputCode: `First-time setup\nRegular load\nRegular load`},
                    explanation: `Combines behaviors of .once() and .prependListener().Runs first on the very first event trigger, then unbinds.`
                }
            }, {
                title: '.eventNames()',
                definition: 'Returns an array listing the events for which the emitter has registered listeners.',
                example: {
                    syntax: {codeSyntax: `myEmitter.eventNames();`},
                    codeExample: {
                        code: `const EventEmitter = require('events');
const myEmitter = new EventEmitter();

myEmitter.on('ping', () => {});
myEmitter.on('pong', () => {});

console.log(myEmitter.eventNames());`
                    },outputExample: {outputCode: `[ 'ping', 'pong' ]`},
                    explanation: 'The array contains strings or symbols. Helps debug what events are currently active in an application.'
                }
            }
        ]
    }
]

/* */