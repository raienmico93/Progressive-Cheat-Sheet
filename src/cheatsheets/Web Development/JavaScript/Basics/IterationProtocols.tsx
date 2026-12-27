import { type Components } from "../../../../components/Documentation"

function example(d: string, c: string, o: string, e: string) {
    return {
        description: d,
        codeExample: {code: c},
        outputExample: {outputCode: o},
        explanation: e
    }
}

export const JSIterationProtocols: Components[] = [
    {
        title: 'What is JavaScript Iteration Protocols?', definitions: [
            '**JavaScript Iteration Protocols** are standardized rules that allow JavaScript objects to define how their values are accessed and processed one at a time.',
            'They provide a consistent way to iterate over collections of data, such as arrays, strings, maps, and sets, using JavaScript features like `for...of`, spread syntax (`...`), and destructuring.',
            <ol>JavaScript has two main iteration protocols:
                <li><strong>Iterable Protocol</strong> – Defines how an object becomes iterable by providing a method that returns an iterator.</li>
                <li><strong>Iterator Protocol</strong> – Defines how an iterator produces values one at a time until the iteration is complete.</li>
            </ol>,
            'These protocols work together to make iteration consistent across different JavaScript data structures.'
        ]
    }, {
        title: 'Iterable Protocol', definitions: [
            'The **Iterable Protocol** is a set of rules that allows an object to be iterated over. An object is considered iterable if it implements a method named `[Symbol.iterator]()`.',
            'This method returns an iterator object that controls how values are produced during iteration.',
            <ul>Examples of built-in iterable objects include:
                <li>Arrays</li>
                <li>Strings</li>
                <li>Maps</li>
                <li>Sets</li>
                <li>Typed arrays</li>
            </ul>,
            'An ordinary JavaScript object does not automatically implement the iterable protocol.'
        ], example: {
            syntax: {codeSyntax: `object[Symbol.iterator]()`, explanations: [
                '**`object`** - The object that will be iterated over.',
                '**`[Symbol.iterator]`** - A special built-in symbol used to identify the iteration method.',
                '**`()`** - Calls the iterator method.',
                '**Return value** - An iterator object that provides the next values.'
            ]}, description: 'Using the Iterable Protocol with an Array', 
            codeExample: {code: `const numbers = [10, 20, 30];

const iterator = numbers[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());`},
            outputExample: {outputCode: `{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ value: undefined, done: true }`, explanations: [
                '`numbers` creates an array containing three numbers.',
                '`[Symbol.iterator]()` accesses the array\'s built-in iterator method.',
                'The method returns an iterator object.',
                '`next()` retrieves each value sequentially.',
                'After all values have been retrieved, `done` becomes `true`.'
            ]}, explanation: 'The example demonstrates how an array implements the iterable protocol to provide access to its elements one at a time.'
        }
    }, {
        title: 'Iterator Protocol', definitions: [
            'The **Iterator Protocol** is a set of rules that defines how an iterator produces a sequence of values.',
            <ul>An object follows the Iterator Protocol if it has a `next()` method that returns an object containing two important properties:
                <li>`value` – Represents the current value produced by the iterator.</li>
                <li>`done` – Indicates whether the iteration has finished.</li>
            </ul>,
            'The `next()` method is responsible for advancing the iterator to the next value.'
        ], example: {
            syntax: {
                codeSyntax: `const iterator = {
    next() {
        return {
            value: someValue,
            done: false
        };
    }
};`, explanations: [
                    '**`const`** - Declares a variable that cannot be reassigned.',
                    '**`iterator`** - Variable containing the iterator object.',
                    '**`{ }`** - Defines the iterator object.',
                    '**`next()`** - Method that produces the next iteration result.',
                    '**`value`** - Contains the current value.',
                    '**`done`** - Indicates whether the iteration is complete.',
                    '**`false`** - Indicates that more values are available.',
                    '**`true`** - Indicates that the iteration has finished.'
                ]
            }, codeExample: {
                description: 'Creating a Simple Iterator',
                code: `const myIterator = {
    count: 1,

    next() {
        if (this.count <= 3) {
            return {
                value: this.count++,
                done: false
            };
        }

        return {
            value: undefined,
            done: true
        };
    }
};

console.log(myIterator.next());
console.log(myIterator.next());
console.log(myIterator.next());
console.log(myIterator.next());`
            }, outputExample: {outputCode: `{ value: 1, done: false }
{ value: 2, done: false }
{ value: 3, done: false }
{ value: undefined, done: true }`, explanations: [
                '`myIterator` creates an iterator object.',
                '`count: 1` initializes the starting value.',
                '`next()` checks whether the counter is less than or equal to 3.',
                '`this.count++` returns the current counter value and then increases it by one.',
                'When the counter exceeds 3, the iterator returns `done: true`.',
                'The iterator stops producing additional values.'
            ]}, explanation: 'This example demonstrates how the Iterator Protocol works by producing values sequentially until the sequence is complete.'
        }
    }, {
        title: 'Differences Between Iterable Protocol and Iterator Protocol', definition: 'Although they work together, the Iterable Protocol and Iterator Protocol have different responsibilities.', table: {
            th: ['Iterable Protocol', 'Iterator Protocol'], td: [
                ['Defines how an object can be iterated.', 'Defines how values are produced.'],
                ['Uses `[Symbol.iterator]()` method.', 'Uses `next()` method.'],
                ['Returns an iterator object.', 'Returns an iteration result object.'],
                ['Provides access to an iteration mechanism.', 'Controls the sequence of values.'],
                ['Example: Array, String, Set.', 'Example: An object with a `next()` method.']
            ], explanation: <ul>Simple explanation:
                <li>Iterable Protocol = Provides the iterator.</li>
                <li>Iterator Protocol = Produces the values.</li>
            </ul>
        }, lists: [{header: 'How the two protocols work together', definitions: [
            <ul>Iterable Object
                <li>Example: `[10, 20, 30]`</li>
                <li>Calls `[Symbol.iterator]()`</li>
            </ul>, <ul>Iterator Object
                <li>Contains the `next()` method.</li>
                <li>Calls `next()` repeatedly</li>
            </ul>
        ], example: {
            outputExample: {outputCode: `{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ done: true }`}
        }}]
    }, {
        title: 'Common JavaScript Syntaxes That Use Iteration Protocols', definition: 'JavaScript provides several language features that automatically use iteration protocols.', lists: [
            {
                title: 'A. `for...of` Loop', definition: 'The `for...of` loop iterates over the values of an iterable object, retrieving one value at a time.', example: {
                    syntax: {codeSyntax: `for (const variable of iterable) {
    // Statements
}`}, 
                    codeExample: {code: `const fruits = ["Apple", "Banana", "Mango"];

for (const fruit of fruits) {
    console.log(fruit);
}`},
                    outputExample: {outputCode: `Apple\nBanana\nMango`}, explanations: [
                        'The `fruits` array contains three elements.',
                        'The `for...of` loop obtains an iterator from the array.',
                        'Each iteration retrieves the next available value.',
                        '`console.log()` displays the current fruit.',
                        'The loop terminates when the iterator reports `done: true`.'
                    ]
                }
            }, {
                title: 'B. Spread Syntax (`...`)', definition: 'Spread syntax expands the elements of an iterable object into individual values.', example: {
                    syntax: {codeSyntax: `[...iterable]`}, 
                    codeExample: {code: `const numbers = [10, 20, 30];

const newNumbers = [...numbers];

console.log(newNumbers);`},
                    outputExample: {outputCode: `[10, 20, 30]`, explanations: [
                        '`numbers` contains three elements.',
                        '`...numbers` expands the elements of the array.',
                        'The expanded elements are placed inside a new array.',
                        '`newNumbers` stores the resulting array.'
                    ]}, explanation: 'The spread syntax uses the Iterable Protocol to retrieve the elements.'
                }
            }, {
                title: 'C. Array Destructuring', definition: 'Array destructuring allows values from an iterable to be unpacked into separate variables.', example: {
                    syntax: {codeSyntax: `const [variable1, variable2, variable3] = iterable;`}, 
                    codeExample: {code: `const colors = ["Red", "Blue", "Green"];

const [first, second, third] = colors;

console.log(first);
console.log(second);
console.log(third);`},
                    outputExample: {outputCode: `Red
Blue
Green`, explanations: [
                        '`first` receives `"Red"`.',
                        '`second` receives `"Blue"`.',
                        '`third` receives `"Green"`.'
                    ]}, explanation: 'JavaScript retrieves the iterable\'s values in sequence and assigns them to the corresponding variables.'
                }
            }, {
                title: 'D. `Array.from()`', definition: '`Array.from()` creates a new array from an iterable object or an array-like object.', example: {
                    syntax: {codeSyntax: `Array.from(iterable);`}, 
                    codeExample: {code: `const mySet = new Set([10, 20, 30]);

const numbers = Array.from(mySet);

console.log(numbers);`},
                    outputExample: {outputCode: `[10, 20, 30]`, explanations: [
                        '`new Set()` creates a Set containing three values.',
                        '`Array.from()` reads the values from the Set.',
                        'A new array is created containing those values.',
                        '`console.log()` displays the resulting array.'
                    ]}
                }
            }, {
                title: 'E. `yield*` Delegation', definition: 'The `yield*` expression delegates iteration to another iterable or iterator within a generator function.', example: {
                    syntax: {codeSyntax: `function* generatorName() {
    yield* iterable;
}`}, 
                    codeExample: {code: `function* showNumbers() {
    yield* [1, 2, 3];
}

const generator = showNumbers();

console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());`},
                    outputExample: {outputCode: `{ value: 1, done: false }
{ value: 2, done: false }
{ value: 3, done: false }
{ value: undefined, done: true }`, explanations: [
                        '`function*` declares a generator function.',
                        '`yield*` delegates the generation of values to the array.',
                        '`showNumbers()` returns a generator object.',
                        'Each `next()` call retrieves the next yielded value.',
                        'The generator finishes after all three values have been processed.'
                    ]}
                }
            }
        ]
    },  {
        title: 'Creating a Custom Iterable Object', definitions: [
            'A **Custom Iterable** is a user-defined object that implements the Iterable Protocol by providing its own `[Symbol.iterator]()` method.',
            'This allows developers to customize how an object\'s values are accessed during iteration.'
        ], example: {
            syntax: {codeSyntax: `const myIterable = {
    [Symbol.iterator]() {

        let index = 0;

        return {
            next() {
                if (index < 3) {
                    return {
                        value: index++,
                        done: false
                    };
                }

                return {
                    done: true
                };
            }
        };
    }
};`, explanations: [
                '**`myIterable`** - Custom iterable object.',
                '**`[Symbol.iterator]()** - Defines the object\'s iteration behavior.',
                '**`index`** - Tracks the current position.',
                '**`return`** - Returns the iterator object.',
                '**`next()`** - Produces the next iteration result.',
                '**`value`** - Stores the current value.',
                '**`done`** - Indicates whether iteration is complete.'
            ]}, description: 'Implementing a Custom Iterable', codeExample: {code: `const myNumbers = {
    [Symbol.iterator]() {
        let number = 1;

        return {
            next() {
                if (number <= 5) {
                    return {
                        value: number++,
                        done: false
                    };
                }

                return {
                    done: true
                };
            }
        };
    }
};

for (const value of myNumbers) {
    console.log(value);
}`},
            outputExample: {outputCode: `1\n2\n3\n4\n5`, explanations: [
                '`myNumbers` creates a custom iterable object.',
                '`[Symbol.iterator]()` defines how the object will be iterated.',
                '`number = 1` initializes the counter.',
                '`next()` returns the current number and increments it.',
                'The condition `number <= 5` controls how many values are produced.',
                'When the number exceeds 5, `done` becomes `true`.',
                'The `for...of` loop automatically processes the values until iteration is complete.'
            ]}, explanation: '**Important:** This example demonstrates both protocols working together. The custom object implements the Iterable Protocol, while the returned object implements the Iterator Protocol.'
        }
    }, {
        title: 'Asynchronous Iteration Protocol', definitions: [
            'The **Asynchronous Iteration Protocol** allows JavaScript objects to produce values asynchronously, meaning that values can become available over time rather than immediately.',
            <ul>It is useful when working with operations that involve waiting, such as:
                <li>Fetching data from APIs.</li>
                <li>Reading data streams.</li>
                <li>Processing asynchronous data sources.</li>
                <li>Handling data that arrives over time.</li>
            </ul>,
            <ol>There are two related protocols:
                <li><strong>Async Iterable Protocol</strong> – Uses `[Symbol.asyncIterator]()` to return an async iterator.</li>
                <li><strong>Async Iterator Protocol</strong> – Uses `next()` to return a Promise that fulfills with an iterator result.</li>
            </ol>
        ], examples: [{
            syntax: {codeSyntax: `const myAsyncIterable = {
    [Symbol.asyncIterator]() {
        return {
            async next() {
                return {
                    value: "Hello",
                    done: false
                };
            }
        };
    }
};`, explanations: [
                '**`[Symbol.asyncIterator]()`** - Defines the asynchronous iteration method.',
                '**`async`** - Declares an asynchronous function.',
                '**`next()`** - Requests the next value.',
                '**`Promise`** - Represents the eventual result of an asynchronous operation.',
                '**`value`** - Contains the produced value.',
                '**`done`** - Indicates whether iteration has finished.'
            ]}, description: 'Using `for await...of`',
            codeExample: {code: `async function showNumbers() {
    const numbers = [10, 20, 30];

    for await (const number of numbers) {
        console.log(number);
    }
}

showNumbers();`},
            outputExample: {outputCode: `10\n20\n30`}, 
            explanations: [
                '`async function` declares an asynchronous function.',
                '`numbers` contains three values.',
                '`for await...of` retrieves values from an iterable or async iterable.',
                '`console.log()` displays each value.',
                'The loop finishes after processing all the values.',
                '**Important distinction:** This example uses a synchronous array with `for await...of`. It demonstrates the syntax, but does not demonstrate an actual asynchronous data source. A true async iterable implements `[Symbol.asyncIterator]()`.'
            ]
        }, {
            description: 'Creating a Custom Async Iterable', 
            codeExample: {code: `const myAsyncNumbers = {
    [Symbol.asyncIterator]() {
        let number = 1;

        return {
            async next() {
                if (number <= 3) {
                    return {
                        value: number++,
                        done: false
                    };
                }

                return { done: true };
            }
        };
    }
};

async function displayNumbers() {
    for await (const value of myAsyncNumbers) {
        console.log(value);
    }
}

displayNumbers();`},
            outputExample: {outputCode: `1\n2\n3`}, 
            explanations: [
                '`[Symbol.asyncIterator]()` creates an asynchronous iterator.',
                '`async next()` returns a Promise containing the iteration result.',
                '`number` tracks the current value.',
                '`for await...of` waits for each iterator result before continuing.',
                'The loop ends when `done` becomes `true`.',
                'Although this example does not introduce a time delay, it demonstrates the asynchronous iterator structure.'
            ]
        }]
    }, {
        title: 'Built-in JavaScript Iterable Objects', definition: 'JavaScript already provides several built-in iterable data types.', table: {
            th: ['Data type', 'Description', 'Example'], td: [
                ['Array', 'Collection of values.', '`[1, 2, 3]`'],
                ['String', 'Sequence of characters.', '`"Hello"`'],
                ['Set', 'Collection of unique values.', '`new Set([1, 2, 3])`'],
                ['Map', 'Collection of key-value pairs.', '`new Map([["name", "John"]])`'],
                ['TypedArray', 'Array-like collection of typed numeric values.', '`new Int8Array([1, 2, 3])`']
            ]
        }, lists: [{header: 'Iterating Different Built-in Objects', definition: 'All four data types support the Iterable Protocol, allowing them to be processed using `for...of`.', examples: [
            example('Arrays', `const fruits = ["Apple", "Mango"];

for (const fruit of fruits) {
    console.log(fruit);
}`, 'Apple\nMango', 'The array produces its elements.'),
            example('Strings', `const name = "John";

for (const letter of name) {
    console.log(letter);
}`, 'J\no\nh\nn', 'The string produces its characters.'),
            example('Sets', `const numbers = new Set([1, 2, 3]);

for (const number of numbers) {
    console.log(number);
}`, '1\n2\n3', 'The Set produces its unique values.'),
            example('Map', `const student = new Map([
    ["name", "John"],
    ["age", 20]
]);

for (const entry of student) {
    console.log(entry);
}`, '["name", "John"]\n["age", 20]', 'The Map produces its entries as key-value pairs.'),
        ]}]
    }, {
        title: 'Important JavaScript Iteration Protocol Properties', definition: 'The following properties are essential when implementing iteration protocols.', table: {
            th: ['Property or method', 'Purpose'], td: [
                ['`Symbol.iterator`', 'Identifies the synchronous iterator method.'],
                ['`Symbol.asyncIterator`', 'Identifies the asynchronous iterator method.'],
                ['`next()`', 'Requests the next iteration result.'],
                ['`value`', 'Stores the current iteration value.'],
                ['`done`', 'Indicates whether iteration is complete.'],
                ['`return()`', 'Optionally closes an iterator when iteration is stopped early.'],
                ['`throw()`', 'Optionally passes an exception into an iterator.'],
                ['`yield`', 'Produces a value from a generator function.'],
                ['`yield*`', 'Delegates iteration to another iterable or iterator.']
            ]
        }
    }, {
        title: 'Common Errors and Reminders', lists: [
            {
                title: 'A. Using `for...of` with a Non-Iterable Object', examples: [{
                    description: 'Incorrect example', 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20
};

for (const value of student) {
    console.log(value);
}`},
                    outputExample: {outputCode: `TypeError: student is not iterable`}, 
                    explanation: 'An ordinary object does not automatically implement `[Symbol.iterator]()`.'
                }, {
                    description: 'One alternative is to use `Object.values()`', 
                    codeExample: {code: `for (const value of Object.values(student)) {
    console.log(value);
}`},
                    outputExample: {outputCode: `John\n20`}, 
                }]
            }, {
                title: 'B. Forgetting the `done` Property', definition: 'When creating a custom iterator, remember to indicate when iteration is complete.', example: {
                    codeExample: {code: `return {
    value: undefined,
    done: true
};`},
                    explanation: 'The `done` property tells JavaScript that the iterator has finished producing values.'
                }
            }, {
                title: 'C. Confusing `for...of` and `for...in`', definitions: [
                    'These two loops have different purposes.',
                    <ul>for...of
                        <li>Iterates over iterable values.</li>
                        <li>Uses the Iterable Protocol.</li>
                        <li>Commonly used with arrays and strings.</li>
                    </ul>,
                    <ul>for...in
                        <li>Iterates over enumerable property keys.</li>
                        <li>Uses property enumeration.</li>
                        <li>Commonly used with object properties.</li>
                    </ul>
                ], example: {
                    codeExample: {code: `const fruits = ["Apple", "Mango", "Orange"];

for (const fruit of fruits) {
    console.log(fruit);
}

for (const index in fruits) {
    console.log(index);
}`},
                    outputExample: {outputCode: `Apple
Mango
Orange

0
1
2`},
                    explanations: [
                        '`for...of` retrieves the actual array values.',
                        '`for...in` retrieves the enumerable property keys, which are array indexes in this example.'
                    ]
                }
            }
        ]
    }, {
        title: 'JavaScript Iteration Protocols Cheat Sheet', table: {
            th: ['Concept', 'Syntax', 'Purpose'], td: [
                ['Iterable Protocol', '`[Symbol.iterator]()`', 'Defines how to obtain an iterator.'],
                ['Iterator Protocol', '`next()`', 'Produces the next iteration result.'],
                ['Iterator result', '`{ value, done }`', 'Represents the iteration result.'],
                ['Async Iterable', '`[Symbol.asyncIterator]()`', 'Defines asynchronous iteration.'],
                ['Async Iterator', '`async next()`', 'Produces a Promise containing an iteration result.'],
                ['For-of', '`for (const x of iterable)`', 'Iterates over values.'],
                ['For-await-of', '`for await (const x of iterable)`', 'Processes values asynchronously.'],
                ['Spread', '`[...iterable]`', 'Expands iterable values.'],
                ['Destructuring', '`const [a, b] = iterable`', 'Unpacks iterable values.'],
                ['Array.from', '`Array.from(iterable)`', 'Converts an iterable into an array.'],
                ['Generator', '`function* name()`', 'Creates a generator function.'],
                ['Yield', '`yield value`', 'Produces a generator value.'],
                ['Yield delegation', '`yield* iterable`', 'Delegates iteration.']
            ]
        }
    }, {
        title: 'Summary and Key Takeaways', definitionsOrderly: [
            'JavaScript Iteration Protocols define standardized rules for processing sequences of values.',
            'There are two primary synchronous protocols: Iterable Protocol and Iterator Protocol.',
            'The Iterable Protocol uses `[Symbol.iterator]()` to obtain an iterator.',
            'The Iterator Protocol uses `next()` to retrieve values.',
            'The `value` property contains the current value.',
            'The `done` property indicates whether iteration has finished.',
            'Arrays, strings, Maps, and Sets are built-in iterable objects.',
            'The `for...of` loop automatically uses the Iterable Protocol.',
            'Spread syntax and array destructuring also work with iterables.',
            'Custom iterables allow developers to define their own iteration behavior.',
            'Generators simplify the creation of iterators using `function*` and `yield`.',
            'Asynchronous iteration uses `[Symbol.asyncIterator]()` and asynchronous iterator methods.'
        ]
    }, {
        title: 'References', references: [
            '[MDN – Iteration Protocols](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols...?utm_source=chatgpt.com) – Main reference for iterable and iterator protocols.',
            '[MDN – Iterators and Generators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators?utm_source=chatgpt.com) – Explains iterators, generators, and iterable objects.',
            '[MDN – Symbol.iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator?utm_source=chatgpt.com) – Explains the well-known iterator symbol.',
            '[MDN – Iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator?utm_source=chatgpt.com) – Explains JavaScript iterator objects.',
            '[MDN – Asynchronous Iteration Protocols](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols?utm_source=chatgpt.com) – Explains asynchronous iterables and iterators.'
        ]
    }
]
// **Recommended next topic:** JavaScript Generators and the `yield` keyword. These concepts build directly on iteration protocols and explain how custom iterators can be created more easily.