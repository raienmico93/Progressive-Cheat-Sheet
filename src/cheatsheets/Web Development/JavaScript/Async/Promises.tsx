import { type Components } from "../../../../components/Documentation"

export const JSPromises: Components[] = [
    {
        title: 'What is a Promise?',
        definitions: [
            <>A Promise is an object representing the <strong>eventual completion</strong> (or failure) of an asynchronous operation and its resulting value.</>,
            <>Promises help <strong>avoid callback hell</strong> by providing a cleaner, more manageable way to handle async code.</>
        ],
        lists: [
            {
                title: 'States of a Promise:',
                definitions: [
                    <><strong>Pending</strong> -Initial state, operation not finished</>,
                    <><strong>Fulfilled</strong> - Operation completed successfully</>,
                    <><strong>Rejected</strong> - Operation failed</>
                ]
            }
        ]
    }, {
        title: 'Creating a Promise',
        example: {
            codeExample: {
                code: `const myPromise = new Promise((resolve, reject) => {
  let success = true;

  if (success) resolve("Operation successful!");
  else         reject("Operation failed!");
});

// Using then() to display the result
myPromise.then(
  (value) => console.log(value),
  (value) => console.log(value)
);`
            }, 
            outputExample: {outputCode: 'Operation successful!'},
            explanations: [
                <><strong>resolve()</strong> → moves the Promise to fulfilled</>,
                <><strong>reject()</strong> → moves the Promise to rejected</>,
                <>Code inside the Promise executor runs immediately</>
            ]
        }
    }, {
        title: 'Consuming a Promise with .then(), .catch(), and .finally()',
        definitions: [
            <><strong>.then()</strong> - handles success. If a .then() returns a promise, the next .then() waits for it.</>,
            <><strong>.catch()</strong> - handles errors. If a .then() fails.</>,
            <><strong>.finally()</strong> - always runs (success or failure).</>
        ],
        example: {
            codeExample: {
                code: `const myPromise = new Promise((resolve, reject) => {
  let success = true;

  if (success) resolve("Operation successful!");
  else         reject("Operation failed!");
});

myPromise
  .then(result => console.log("Success:", result))
  .catch(error => console.log("Error:", error))
  .finally(() => console.log("Done!"));`
            },
            outputExample: {outputCode: `Success: Operation successful!\nDone!`}
        }
    }, {
        title: 'Promise Example with Delay',
        definitions: [
            `fetchData() returns a Promise`,
            `.then() waits for the Promise to resolve`
        ],
        example: {
            codeExample: {
                code: `function fetchData() {\n  return new Promise((resolve) => {
    setTimeout(() => resolve("Data loaded"), 2000);\n  });\n}\n
fetchData().then(data => console.log(data));`
            },
            outputExample: {description: 'After 2 seconds', outputCode: 'Data loaded'}
        }
    }, {
        title: 'Promise Chaining',
        definition: 'Each .then() returns a new Promise → chainable. Enables sequential async operations.',
        examples: [
            {
                codeExample: {
                        code: `function step1() {
  return Promise.resolve("Step 1 complete");
}\n
function step2(prev) {
  return Promise.resolve(prev + " → Step 2 complete");
}\n
step1()\n  .then(result => step2(result))\n  .then(final => console.log(final));`
                }, 
                outputExample: {outputCode: 'Step 1 complete → Step 2 complete'}
            }, {
                codeExample: {
                    code: `new Promise(resolve => resolve(2))
  .then(num => num * 2)    // 4
  .then(num => num * 3)    // 12
  .then(result => console.log(result));`,
                },
                outputExample: {outputCode: '12'}
            }
        ] 
    }, {
        title: 'Handling Errors',
        definition: `Errors propagate down the chain to .catch()`,
        example: {
            codeExample: {
                code: `function failExample() {
  return Promise.reject("Something went wrong");
}

failExample()
  .then(result => console.log(result))
  .catch(error => console.log("Error:", error));`
            },
            outputExample: {outputCode: `ERROR!\nError: Something went wrong`}
        }
    }, {
        title: 'What are the Promises Methods?',
        lists: [
            {
                title: 'Promise.all()',
                definition: 'Wait for Multiple Promises. All promises must succeed; if any fail → .catch() runs',
                example: {
                    codeExample: {
                        code: `const p1 = Promise.resolve("A");
const p2 = Promise.resolve("B");
const p3 = Promise.resolve("C");

Promise.all([p1, p2, p3])
  .then(results => console.log(results))
  .catch(err => console.log(err));`
                    },
                    outputExample: {outputCode: `["A", "B", "C"]`}
                }, 
            }, {
                title: 'Promise.race()' ,
                definition: 'First Promise Wins. Resolves/rejects with the first finished Promise',
                example: {
                    codeExample: {
                        code: `const slow = new Promise(reslv => setTimeout(() => reslv("Slow"), 3000));
const fast = new Promise(reslv => setTimeout(() => reslv("Fast"), 1000));

Promise.race([slow, fast]).then(result => console.log(result));`
                    },
                    outputExample: {outputCode: `Fast`}
                }
            }, {
                title: 'Promise.allSettled() ',
                definition: 'Wait for All, Regardless of Outcome. Useful when you want results regardless of errors',
                example: {
                    codeExample: {
                        code: `const success = Promise.resolve("Success");
const fail = Promise.reject("Failed");\n
Promise.allSettled([success, fail]).then(results => console.log(results));`
                    },
                    outputExample: {outputCode: `[
  { status: "fulfilled", value: "Success" },
  { status: "rejected", reason: "Failed" }
]`}
                }
            }, {
                title: 'Promise.any()',
                definition: 'First Success Wins. Resolves with the first successful promise. Rejects only if all promises fail.',
                example: {
                    codeExample: {
                        code: `let p1 = Promise.reject("Fail");
let p2 = new Promise(res => setTimeout(() => res("Win!"), 1000));\n
Promise.any([p1, p2]).then(result => console.log(result));`
                    },
                    outputExample: {description: 'After 1 second', outputCode: `Win!`}
                }
            }, {
                title: 'Promise.resolve()',
                definition: 'It returns a promise that resolves with the given value.',
                example: {
                    codeExample: {
                        code: `Promise.resolve("Immediate ")
  .then((value) => console.log(value + "Successful"))
  .catch((value) => console.error(value + "failure"));
`
                    },
                    outputExample: {outputCode: `Immediate success`}
                }
            }, {
                title: 'Promise.reject()',
                definition: 'It returns a promise that immediately rejects with a given reason.',
                example: {
                    codeExample: {
                        code: `Promise.reject("Immediate ")
  .then((value) => console.log(value + "Successful"))
  .catch((value) => console.error(value + "failure"));`
                    },
                    outputExample: {outputCode: `Immediate failure`}
                }
            }, {
                title: 'Promise.finally() ',
                definition: 'Runs Always. Runs whether the promise is fulfilled or rejected',
                example: {
                    codeExample: {
                        code: `Promise.resolve("Done")
  .then(result => console.log(result))
  .finally(() => console.log("Cleanup or final action"));`
                    },
                    outputExample: {outputCode: `Done\nCleanup or final action`}
                }
            }
        ]
    }
]
