import { type Components } from "../../../../components/Documentation"

export const JSAsyncAwait: Components[] = [
    {
        title: 'What is Async/Await?',
        definitions: [
            <>async/await is a modern JavaScript syntax for handling asynchronous operations in a <strong>synchronous-looking style</strong>.</>,
            <>It is built on Promises and makes code easier to read and maintain compared to .then() chaining or callbacks.</>,
        ]
    }, {
        title: <><code>async</code> function</>,
        definition: <>The async function declares an asynchronous function <strong>that always returns a Promise</strong>.</>,
        examples: [
            {
                syntaxes: [
                    {
                        codeSyntax: `async function functionName() {\n  return "Hello";\n}`
                    }, {
                        description: 'Equivalent',
                        codeSyntax: `function myFunction() {\n  return Promise.resolve("Hello");\n}`
                    }
                ],
                isTwoCols: true,
                codeExample: {
                    code: `async function greet() {\n  return "Hi!";\n}\n
greet().then(console.log);
greet().then(msg => console.log(msg));`},
                outputExample: {outputCode: `Hi!\nHi!`},
                explanations: [
                    <><strong>greet()</strong> returns a Promise implicitly.</>,
                    <><strong>.then()</strong> is needed to handle the resolved value.</>,
                    `Even though it returns a string, it's wrapped in a Promise automatically`,
                ]
            }, {
                isTwoCols: true,
                description: 'Async Arrow Functions',
                codeExample: {
                    code: `const fetchData = async () => {\n  return "Async arrow function works!";\n};\n
fetchData().then(console.log);`
                },
                outputExample: {outputCode: `Async arrow function works!`}
            }
        ]
    }, {
        title: <><code>await</code> Keyword</>,
        definitions: [
            <>The await Keyword pauses execution <strong>inside an async function</strong> until a Promise resolves or rejects.</>,
            <>Rules: Can only be used inside an async function (or top-level in modern JS environments)</>
        ],
        examples: [
            {
                codeExample: {
                    code: `async function getData() {
  let result = await Promise.resolve("Data loaded");
  console.log(result);
}

getData();`
                }, 
                outputExample: {outputCode: `Data loaded`},
                explanations: [
                    `await waits for fetchData() to resolve.`,
                    `Code after await runs only after the Promise resolves.`
                ]
            }, {
                description: 'Using await with a Promise that simulates a delay',
                codeExample: {
                    code: `function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Data loaded"), 2000);
  });
}\n
async function getData() {
  const data = await fetchData();
  console.log(data);
}\n
getData();`
                }, 
                outputExample: {description: 'after 2 seconds', outputCode: `Data loaded`},
            }
        ]
    }, {
        title: 'Error Handling (try...catch)',
        definition: 'Recommended way to handle errors in async/await functions.',
        example: {
            codeExample: {
                code: `async function example() {
  try {
    const result = await Promise.reject("Something went wrong");
    console.log(result);
  } catch (error) {
    console.log("Error:", error);
  }
}
example();`
            }, outputExample: {outputCode: `Error: Something went wrong`}
        }
    }, {
        title: 'Sequential vs Parallel Execution',
        lists: [
            {
                title: 'Sequential (await one by one)',
                definition: 'Each step waits for the previous one → slower if independent.',
                example: {
                    codeExample: {
                        code: `async function sequential() {
  const step1 = await Promise.resolve("Step 1");
  const step2 = await Promise.resolve("Step 2");
  console.log(step1, step2);
}

sequential();`
                    },
                    outputExample: {outputCode: `Step 1 Step 2`}
                }
            }, {
                title: 'Parallel (await all at once)',
                definition: 'Runs multiple independent async operations simultaneously → faster',
                example: {
                    codeExample: {
                        code: `async function parallel() {
  const promise1 = Promise.resolve("Step 1");
  const promise2 = Promise.resolve("Step 2");

  const results = await Promise.all([promise1, promise2]);
  console.log(results);
}

parallel();`
                    },
                    outputExample: {outputCode: `["Step 1", "Step 2"]`}
                }
            }
        ]
    }, {
        title: 'Using Async/Await with fetch API',
        example: {
            codeExample: {
                code: `async function getUsers() {
  try {
    const respns = await fetch("https://jsonplaceholder.typicode.com/1");
    const users = await respns.json();

    console.log(users);
  } catch (error) {
    console.log("Failed to fetch:", error);
  }
}

getUsers();`
            },
            explanations: [
                `await fetch() returns a Promise → await waits for network request`,
                `await respns.json() also returns a Promise → waits for JSON parsing`,
                `try/catch handles network or parsing errors`
            ]
        }
    }, {
        title: 'Combining Async/Await with Loops',
        example: {
            codeExamples: [
                {
                    description: 'Using for of loop',
                    code: `const urls = ["url1", "url2", "url3"];

async function fetchAll() {
  for (const url of urls) {
    const data = await Promise.resolve(\`Data from $\{url}\`);
    console.log(data);
  }
}

fetchAll();`
                }, {
                    description: 'Using map function',
                    code: `async function fetchAll() {
  const fetchPromises = urls.map(async (url) => {
    const data = await Promise.resolve(\`Data from $\{url}\`);
    console.log(data);
    return data;
  });\n
  const allData = await Promise.all(fetchPromises);
  return allData;
}

fetchAll();`
                }
            ],
            outputExample: {outputCode: `Data from url1\nData from url2\nData from url3`},
            explanations: [
                `Executes sequentially. For parallel, use Promise.all(urls.map(...)).`,
                `Fires all requests at once and waits for the entire group to finish`
            ]
        }
    }, {
        title: 'Top-Level await',
        example: {
            codeExample: {code: `let data = await fetch("/api");\nconsole.log(await data.json());`},
            explanation: `Note: Works only in modules (type="module")`
        }
    }
]