import { type Components } from "../../../../components/Documentation"

export const JSCallbacks: Components[] = [
    {
        title: 'What is a Callback?',
        definitions: [
            `A callback is a function passed into another function as an argument and executed later usually after a task completes.`,
            `In JavaScript, functions are first-class citizens, meaning: They can be stored in variables, Passed as arguments, and Returned from other functions`,
            `Callbacks are commonly used in: Asynchronous operations, Event handling, and Array methods`
        ]
    }, {
        title: 'Basic Callback Example',
        example: {
            isTwoCols: true,
            codeExample: {
                code: `function greet(name, callback) {\n  console.log("Hello " + name);\n  callback();\n}\n
function sayGoodbye() {\n  console.log("Goodbye!");\n}\n
greet("Anna", sayGoodbye);`
            },
            outputExample: {outputCode: `Hello Anna\nGoodbye!`},
            explanations: [
                `sayGoodbye is passed as a function reference.`,
                `Inside greet, the callback is executed.`,
                `The callback runs after the greeting.`
            ]
        }
    }, {
        title: 'Anonymous Callback',
        examples: [
            {
                isTwoCols: true,
                description: 'Using anonymous function',
                codeExample: {code: `function greet(name, callback) {\n  console.log("Hello " + name);\n  callback();\n}\n
greet("Mark", function() {\n  console.log("See you soon!");\n});`},
                outputExample: {outputCode: `Hello Mark\nSee you soon!`},
            }, {
                isTwoCols: true,
                description: 'Using arrow function:',
                codeExample: {code: `function greet(name, callback) {\n  console.log("Hello " + name);\n  callback();\n}\n
greet("Leo", () => {\n  console.log("Take care!");\n);`},
                outputExample: {outputCode: `Hello Leo\nTake care!`},
            }
        ]
    }, {
        title: 'Callback with Parameters',
        definition: 'Callbacks can receive arguments.',
        example: {
            codeExample: {
                code: `function processUserInput(name, callback) {\n  callback(name);\n}\n
processUserInput("Maria", (name) => {\n  console.log("User entered:", name);\n});`
            }, 
            outputExample: {outputCode: `User entered: Maria`},
            explanation: `processUserInput calls callback(name) and The callback receives "Maria"`
        }
    }, {
        title: 'Callbacks in Asynchronous Code',
        definition: 'Callbacks are widely used for async operations.',
        example: {
            codeExample: {
                code: `function fetchData(callback) {\n  setTimeout(() => {\n    callback("Data loaded");\n  }, 2000);\n}\n
fetchData((data) => {\n  console.log(data);\n});`
            },
            outputExample: {
                description: 'After 2 seconds',
                outputCode: `Data loaded`
            },
            explanations: [
                `setTimeout simulates a delay.`,
                `JavaScript continues running other code.`,
                `After 2 seconds, callback executes.`
            ]
        }
    }, {
        title: 'Callback in Array Methods (Very Common)',
        definition: 'Many built-in methods use callbacks.',
        examples: [
            {
                description: 'forEach()',
                codeExample: {code: `const numbers = [1, 2, 3];\nnumbers.forEach((num) => console.log(num));`},
                outputExample: {outputCode: `1\n2\n3`}
            }, {
                description: 'map()',
                codeExample: {code: `const numbers = [1, 2, 3];\nconst doubled = numbers.map((num) => num * 2);
console.log(doubled);`},
                outputExample: {outputCode: `2\n4\n6`}
            }, {
                description: 'filter()',
                codeExample: {code: `const numbers = [1, 2, 3];\nconst even = numbers.filter((num) => num % 2 === 0);
console.log(even);`},
                outputExample: {outputCode: `2`}
            }
        ]
    }, {
        title: 'Error-First Callback Pattern (Node.js Style)',
        definition: 'Common in server-side JavaScript.',
        example: {
            codeExample: {
                code: `function divide(a, b, callback) {
  if (b === 0) callback("Cannot divide by zero", null);
  else         callback(null, a / b);
}

divide(10, 2, function(error, result) {
  if (error) console.log("Error:", error);
  else       console.log("Result:", result);
});`
            },
            outputExample: {outputCode: 'Result: 5'},
            explanations: [
                'First parameter: error',
                'Second parameter: result',
                'If error exists → handle error',
                'If not → process result'
            ]
        }
    }, {
        title: 'Callback Hell (Problem)',
        definition: 'When callbacks are deeply nested:',
        example: {
            codeExample: {
                code: `setTimeout(() => {
  console.log("Step 1");
  setTimeout(() => {\n    console.log("Step 2");\n    setTimeout(() => {\n      console.log("Step 3");\n    }, 1000);\n  }, 1000);
}, 1000);`
            },
            explanations: [
                `Problem: Hard to read, Difficult to debug, and Poor maintainability`,
                `Solution: This led to the creation of: Promises and async/await`
            ]
        }
    }, {
        title: 'Synchronous vs Asynchronous Callback',
        lists: [
            {
                title: 'Synchronous Callback', definition: 'Runs immediately',
                example: {
                    codeExample: {
                        code: `function calculate(a, b, callback) {\n  return callback(a, b);\n}\n
calculate(5, 3, (x, y) => console.log(x + y));`
                    }
                }
            }, {
                title: 'Asynchronous Callback', definition: 'Runs later.',
                example: {
                    codeExample: {
                        code: `function delayedMessage(callback) {\n  setTimeout(callback, 1000);\n}\n
delayedMessage(() => console.log("After 1 second"));`
                    }
                }
            }
        ]
    }, {
        title: 'Callback Execution Flow Example',
        example: {
            codeExample: {
                code: `console.log("Start");\n
function task(callback) {
  console.log("Task running...");
  callback();
}\n\ntask(() => console.log("Callback executed"));\n\nconsole.log("End");`
            }, outputExample: {outputCode: `Start\nTask running...\nCallback executed\nEnd`}
        }
    }
]