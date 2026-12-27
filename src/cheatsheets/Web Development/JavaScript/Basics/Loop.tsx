import { type Components } from "../../../../components/Documentation"

const hello5 = {outputCode: `Hello\nHello\nHello\nHello\nHello`}

export const JSLoop: Components[] = [
    {
        title: 'What is JavaScript Looping?', definitions: [
            '**JavaScript Looping** is a programming technique used to execute a block of code repeatedly while a specified condition is true or until a sequence of items has been processed.',
            'Loops help programmers avoid writing the same statements multiple times. Instead of manually repeating code, a loop performs the repetition automatically.',
            <ul>Purpose of looping:
                <li>Repeat a task multiple times.</li>
                <li>Process arrays and other collections of data.</li>
                <li>Display multiple records or values.</li>
                <li>Perform calculations repeatedly.</li>
                <li>Execute statements until a condition becomes false.</li>
                <li>Make programs shorter, more organized, and easier to maintain.</li>
            </ul>
        ], example: {
            codeExamples: [
                {description: 'Example without looping', code: `console.log("Hello");
console.log("Hello");
console.log("Hello");
console.log("Hello");
console.log("Hello");`},
                {description: 'Example with looping', code: `for (let i = 1; i <= 5; i++) {
    console.log("Hello");
}`}
            ], outputExample: hello5,
            explanation: 'Both programs produce the same output. However, the second program uses a `for` loop to repeat the `console.log()` statement five times instead of writing it five times manually.'
        }
    }, {
        title: 'Types of JavaScript Loops', definitions: [
            <ul>JavaScript has several looping statements:
                <li>`for` loop</li>
                <li>`while` loop</li>
                <li>`do...while` loop</li>
                <li>`for...in` loop</li>
                <li>`for...of` loop</li>
            </ul>,
            'JavaScript also supports array iteration methods such as `forEach()`, `map()`, and `filter()`. These are useful alternatives for processing collections.'
        ], lists: [
            {
                title: 'For Loop', definitions: [
                    'A `for` loop is a control structure that repeatedly executes a block of code as long as a specified condition evaluates to `true`.',
                    'It is commonly used when the number of repetitions is known or when a loop needs a counter.'
                ], examples: [{
                    syntax: {codeSyntax: `for (initialization; condition; update) {\n    // Statements to execute\n}`, explanations: [
                        '**`for`** - Keyword that starts the loop.',
                        '**`initialization`** - Creates and initializes the loop variable.',
                        '**`condition`** - Determines whether the loop should continue.',
                        '**`update`** - Changes the loop variable after each iteration.',
                        '**`{ }`** - Contains the statements to be repeated.'
                    ]}, description: 'Display numbers from 1 to 5', codeExample: {
                        code: `for (let i = 1; i <= 5; i++) {\n    console.log(i);\n}`
                    }, outputExample: {outputCode: `1\n2\n3\n4\n5`, explanations: [
                        '`let i = 1` initializes the counter at 1.',
                        '`i <= 5` checks whether the counter is less than or equal to 5.',
                        '`i++` increases the counter by 1 after each iteration.',
                        '`console.log(i)` displays the current value.'
                    ]}, explanation: 'The loop stops when `i` becomes 6 because the condition is no longer true.'
                }, {
                    description: 'Display even numbers from 2 to 10', codeExample: {code: `for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}`},
                    outputExample: {outputCode: `2\n4\n6\n8\n10`, explanations: [
                        '`i = 2` starts the counter at 2.',
                        '`i <= 10` allows the loop to continue up to 10.',
                        '`i += 2` increases the counter by 2.',
                        'Only even numbers are displayed.'
                    ]},
                }, {
                    description: 'Calculate the sum of numbers from 1 to 5', codeExample: {code: `let sum = 0;

for (let i = 1; i <= 5; i++) {
    sum += i;
}

console.log("Total:", sum);`},
                    outputExample: {outputCode: `Total: 15`},
                    explanation: 'The loop adds each number to the `sum` variable.'
                }], table: {
                    th: ['Iteration', 'Current `i`', 'Sum'], 
                    td: [['1', '1', '1'], ['2', '2', '3'], ['3', '3', '6'], ['4', '4', '10'], ['5', '5', '15']], 
                    explanation: 'The final result is 15.'
                }
            }, {
                title: 'While Loop', definitions: [
                    'A `while` loop repeatedly executes a block of code as long as its specified condition remains true.',
                    'Unlike a `for` loop, initialization and updating are generally written separately from the loop statement.'
                ], examples: [{
                    syntax: {codeSyntax: `initialization;

while (condition) {
    // Statements to execute

    update;
}`, explanations: [
                        '**`initialization`** - Sets the initial value of the loop variable.',
                        '**`while`** - Keyword that starts the loop.',
                        '**`condition`** - Determines whether the loop continues.',
                        '**`{ }`** - Contains the repeated statements.',
                        '**`update`** - Changes the variable to eventually make the condition false.'
                    ]}, description: 'Display numbers from 1 to 5', 
                    codeExample: {code: `let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}`},
                    outputExample: {outputCode: `1\n2\n3\n4\n5`, explanations: [
                        '`let i = 1` initializes the counter.',
                        '`while (i <= 5)` checks the condition.',
                        '`console.log(i)` displays the current number.',
                        '`i++` increases the counter.',
                        'The loop ends when `i` becomes 6.'
                    ]},
                }, {
                    description: 'Display a countdown', 
                    codeExample: {code: `let countdown = 5;

while (countdown >= 1) {
    console.log(countdown);
    countdown--;
}

console.log("Finished!");`},
                    outputExample: {outputCode: `5\n4\n3\n2\n1\nFinished!`, explanations: [
                        'The countdown begins at 5.',
                        '`countdown >= 1` allows the loop to continue while the value is at least 1.',
                        '`countdown--` decreases the value by 1.',
                        'When the value reaches 0, the loop stops.',
                        'The final statement displays `Finished!`.'
                    ]}
                }]
            }, {
                title: 'Do...While Loop', definitions: [
                    'A `do...while` loop executes a block of code at least once before checking whether the specified condition is true.',
                    'Unlike a regular `while` loop, the condition is evaluated after the statements have executed.'
                ], examples: [{
                    syntax: {codeSyntax: `do {
    // Statements to execute

    update;
} while (condition);`, explanations: [
                        '**`do`** - Starts the loop.',
                        '**`{ }`** - Contains the statements to execute.',
                        '**`update`** - Changes the loop variable.',
                        '**`while`** - Introduces the condition.',
                        '**`condition`** - Determines whether the loop repeats.',
                        '**`;`** - Terminates the do...while statement.'
                    ]}, description: 'Display numbers from 1 to 5', codeExample: {code: `let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 5);`},
                    outputExample: {outputCode: `1
2
3
4
5`, explanations: [
                        'The counter starts at 1.',
                        'The `do` block executes.',
                        '`console.log(i)` displays the current number.',
                        '`i++` increases the counter by 1.',
                        'The `while` condition checks whether `i` is less than or equal to 5.',
                        'The loop stops when the condition becomes false.'
                    ]},
                }, {
                    description: 'Execute at least once', 
                    codeExample: {code: `let number = 10;

do {
    console.log("Hello JavaScript!");
    number++;
} while (number < 5);`},
                    outputExample: {outputCode: `Hello JavaScript!`, explanations: [
                        'Although `number < 5` is false, the statement inside the `do` block executes once before the condition is checked.',
                        'This is the main difference between `do...while` and `while`.'
                    ]}
                }]
            }, {
                title: 'For...In Loop', definitions: [
                    'A `for...in` loop is used to iterate over the enumerable property keys of an object.',
                    'It is commonly used when accessing the properties of JavaScript objects.'
                ], examples: [{
                    syntax: {codeSyntax: `for (let variable in object) {
    // Statements to execute
}`, explanations: [
                        '**`for`** - Starts the loop.',
                        '**`let variable`** - Declares a variable that receives each property key.',
                        '**`in`** - Specifies that the loop iterates over object properties.',
                        '**`object`** - The object whose properties will be accessed.',
                        '**`{ }`** - Contains the statements to execute.'
                    ]}, description: 'Display object properties', codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

for (let key in student) {
    console.log(key);
}`},
                    outputExample: {outputCode: `name
age
course`, explanations: [
                        '`student` is an object containing three properties.',
                        '`key` receives each property name.',
                        '`for...in` iterates through the object\'s enumerable properties.',
                        '`console.log(key)` displays each property name.'
                    ]}
                }, {
                    description: 'Display object keys and values', 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

for (let key in student) {
    console.log(key + ": " + student[key]);
}`},
                    outputExample: {outputCode: `name: John
age: 20
course: BSIT`, explanations: [
                        '`key` contains the current property name.',
                        '`student[key]` accesses the value associated with that property.',
                        'The `+` operator combines the property name and value into a string.'
                    ]},
                    explanations: [
                        'For example, when `key` is `"name"`, `student[key]` returns `"John"`.',
                        '**Important:** Avoid using `for...in` as the default way to iterate over arrays. It iterates over property keys, which may include additional enumerable properties. Use `for...of` or a traditional `for` loop for array elements instead.'
                    ]
                }]
            }, {
                title: 'For...Of Loop', definitions: [
                    'A `for...of` loop is used to iterate over the values of an iterable object, such as an array, string, Map, or Set.',
                    'It is especially useful when processing array elements without manually accessing their indexes.'
                ], examples: [{
                    syntax: {codeSyntax: `for (let variable of iterable) {
    // Statements to execute
}`, explanations: [
                        '**`for`** - Starts the loop.',
                        '**`let variable`** - Declares a variable that receives each value.',
                        '**`of`** - Specifies iteration over the values of an iterable.',
                        '**`iterable`** - An iterable object, such as an array or string.',
                        '**`{ }`** - Contains the statements to execute.'
                    ]}, description: 'Display array elements', 
                    codeExample: {code: `const fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
    console.log(fruit);
}`},
                    outputExample: {outputCode: `Apple\nBanana\nMango`, explanations: [
                        '`fruits` contains three array elements.',
                        '`fruit` receives one element during each iteration.',
                        '`console.log(fruit)` displays the current element.',
                        'The loop stops after all elements have been processed.'
                    ]},
                }, {
                    description: 'Display individual characters in a string', 
                    codeExample: {code: `const word = "HELLO";

for (let letter of word) {
    console.log(letter);
}`},
                    outputExample: {outputCode: `H\nE\nL\nL\nO`, explanation: 'The `for...of` loop accesses each character of the string individually and displays it.'},
                }, {
                    description: 'Calculate the total of array values', 
                    codeExample: {code: `const numbers = [10, 20, 30, 40];

let total = 0;

for (let number of numbers) {
    total += number;
}

console.log("Total:", total);`},
                    outputExample: {outputCode: `Total: 100`, explanations: [
                        'The loop retrieves each number from the array and adds it to `total`.',
                        'The calculation is: 10 + 20 + 30 + 40 = 100'
                    ]}
                }]
            }
        ]
    }, {
        title: 'Loop Control Statements', definitions: [
            'Loop control statements modify the normal execution of a loop.',
            'Two important loop control statements are `break` and `continue`.'
        ], lists: [
            {
                title: 'A. Break Statement', definition: 'The `break` statement immediately terminates the current loop, even if its condition is still true.', example: {
                    syntax: {codeSyntax: `break;`},
                    codeExample: {code: `for (let i = 1; i <= 10; i++) {

    if (i === 5) {
        break;
    }

    console.log(i);
}`},
                    outputExample: {outputCode: `1\n2\n3\n4`, explanations: [
                        'The loop starts at 1.',
                        'The `if` statement checks whether `i` equals 5.',
                        'When the condition becomes true, `break` terminates the loop.',
                        'Therefore, 5 through 10 are not displayed.'
                    ]}
                }
            }, {
                title: 'B. Continue Statement', definition: 'The `continue` statement skips the remaining statements in the current iteration and proceeds to the next iteration.', example: {
                    syntax: {codeSyntax: `continue;`},
                    codeExample: {code: `for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue;
    }

    console.log(i);
}`},
                    outputExample: {outputCode: `1\n2\n4\n5`, explanations: [
                        'The loop starts at 1.',
                        'When `i` equals 3, `continue` skips the `console.log()` statement.',
                        'The loop proceeds to the next number.',
                        'Therefore, 3 is not displayed.'
                    ]}
                }
            }, {
                title: 'Difference Between Break and Continue', table: {
                    equalWidth: true, rowHeaders: true, th: ['Statement', 'Function'], td: [
                        ['`break`', 'Completely terminates the current loop.'],
                        ['`continue`', 'Skips the current iteration and continues the loop.']
                    ]
                }
            }
        ]
    }, {
        title: 'Nested Loops in JavaScript', definitions: [
            'A nested loop is a loop placed inside another loop.',
            'The inner loop executes completely for each iteration of the outer loop, unless a control statement changes that behavior.'
        ], examples: [{
            syntax: {codeSyntax: `for (initialization; condition; update) {

    for (initialization; condition; update) {
        // Inner loop statements
    }

}`}, 
            description: 'Display a multiplication pattern',
            codeExample: {code: `for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i + " x " + j);

    }
}`},
            outputExample: {outputCode: `1 x 1\n1 x 2\n1 x 3
2 x 1\n2 x 2\n2 x 3
3 x 1\n3 x 2\n3 x 3`, explanations: [
                'The outer loop uses `i` and runs three times.',
                'The inner loop uses `j` and also runs three times for every outer iteration.',
                'Each combination of `i` and `j` is displayed.',
                'The total number of executions is 9. (3 x 3 = 9).'
            ]}
        }, {
            description: 'Display a star pattern',
            codeExample: {code: `for (let i = 1; i <= 4; i++) {
    let pattern = "";
    
    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }
    console.log(pattern);
}`},
            outputExample: {outputCode: `*\n* *\n* * *\n* * * *`, explanations: [
                <><ul>The outer loop controls the number of rows, while the inner loop controls how many stars appear in each row.
                    <li>Row 1 displays one star.</li>
                    <li>Row 2 displays two stars.</li>
                    <li>Row 3 displays three stars.</li>
                    <li>Row 4 displays four stars.</li>
                </ul></>,
                'Nested loops are commonly used for tables, patterns, matrices, and multidimensional arrays.'
            ]}
        }]
    }, {
        title: 'Comparison of JavaScript Loop Types', definition: 'This table summarizes the major differences between JavaScript looping statements.', table: {
            th: ['Loop type', 'Main purpose', 'Condition checking'], td: [
                ['`for`', 'Repetition using a counter.', 'Before execution'],
                ['`while`', 'Repetition based on a condition.', 'Before execution'],
                ['`do...while`', 'Execute at least once.', 'After execution'],
                ['`for...in`', 'Iterate over object property keys.', 'Automatically'],
                ['`for...of`', 'Iterate over iterable values.', 'Automatically'],
                ['`forEach()`', 'Process each array element.', 'Automatically']
            ]
        }
    }, {
        title: '13. When Should You Use Each Loop?', table: {
            th: ['Situation', 'Recommended loop'], td: [
                ['You know how many times to repeat an action.', '`for`'],
                ['You want to repeat something while a condition is true.', '`while`'],
                ['You need the code to execute at least once.', '`do...while`'],
                ['You need to access object property names.', '`for...in`'],
                ['You want to retrieve array or string values.', '`for...of`'],
                ['You want to perform an action on every array element.', '`forEach()`'],
                ['You want to transform array elements.', '`map()`'],
                ['You want to select elements based on a condition.', '`filter()`'],
                ['You want to calculate one accumulated result.', '`reduce()`']
            ]
        }
    }, {
        title: 'Important JavaScript Looping Concepts', lists: [
            {
                title: 'A. Iteration', definition: 'An iteration is one complete execution of a loop\'s statement block.', example: {
                    codeExample: {code: `for (let i = 1; i <= 3; i++) {
    console.log(i);
}`},
                    explanation: 'This loop performs three iterations.'
                }
            }, {
                title: 'B. Counter Variable', definition: 'A counter variable tracks the number of times a loop executes.', example: {
                    codeExample: {code: `let i = 1;`},
                    explanation: 'Here, `i` is the counter variable.'
                }
            }, {
                title: 'C. Increment Operator (`++`)', definition: 'Increases a variable\'s value by 1.', example: {
                    codeExamples: [
                        {code: `i++;`},
                        {description: 'Equivalent to', code: `i = i + 1;`}
                    ]
                }
            }, {
                title: 'D. Decrement Operator (`--`)', definition: 'Decreases a variable\'s value by 1.', example: {
                    codeExamples: [
                        {code: `i--;`},
                        {description: 'Equivalent to', code: `i = i - 1;`}
                    ]
                }
            }, {
                title: 'E. Infinite Loop', definition: 'An infinite loop occurs when a loop continues executing because its termination condition never becomes false.', 
                examples: [{
                    codeExample: {code: `let i = 1;

while (i <= 5) {
    console.log(i);
}`},
                    explanation: 'The variable `i` is never increased. Therefore, the condition `i <= 5` remains true indefinitely.'
                }, {
                    description: 'Correction', codeExample: {code: `let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}`},
                    explanation: 'This corrected version terminates after five iterations.'
                }]
            }, {
                title: 'F. Array Length', definition: 'The `length` property returns the number of elements in an array.', 
                examples: [{
                    codeExample: {code: `const fruits = ["Apple", "Banana", "Mango"];\n\nconsole.log(fruits.length);`},
                    outputExample: {outputCode: '3'}
                }, {
                    description: 'It is commonly used in `for` loops', codeExample: {code: `for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}`},
                    outputExample: {outputCode: `Apple
Banana
Mango`}
                }]
            }, 
        ]
    }, {
        title: 'Complete JavaScript Looping Cheat Sheet (Quick reference)', table: {
            th: ['Loop / Method', 'Basic syntax'], td: [
                ['For', '`for (let i = 0; i < 5; i++) { }`'],
                ['While', '`while (condition) { }`'],
                ['Do...While', '`do { } while (condition);`'],
                ['For...In', '`for (let key in object) { }`'],
                ['For...Of', '`for (let item of array) { }`'],
                ['Break', '`break;`'],
                ['Continue', '`continue;`']
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'JavaScript looping allows a block of code to execute repeatedly.',
            'A `for` loop is useful when the number of iterations is known.',
            'A `while` loop repeats while its condition is true.',
            'A `do...while` loop executes at least once before checking its condition.',
            'A `for...in` loop accesses object property keys.',
            'A `for...of` loop accesses iterable values.',
            '`break` terminates a loop.',
            '`continue` skips the current iteration.',
            'Nested loops allow one loop to execute inside another.',
            'Proper loop conditions and updates prevent unintended infinite loops.'
        ]
    }, {
        title: 'References', references: [
            '**MDN Web Docs – Loops and Iteration:** [Official JavaScript Looping Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration?utm_source=chatgpt.com)',
            '**MDN Web Docs – Looping Code:** [JavaScript Looping Tutorial](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Loops?utm_source=chatgpt.com)',
            '**MDN Web Docs – forEach():** [Array forEach() Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach?utm_source=chatgpt.com)',
            '**MDN Web Docs – for...of:** [for...of Statement Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of?azure-portal=true\&utm_source=chatgpt.com)',
            '**W3Schools – JavaScript Looping:** [JavaScript Loops Tutorial](https://www.w3schools.com/jS/js_looping.asp?utm_source=chatgpt.com)'
        ]
    }
]
/*
**Recommended next study topic:** JavaScript Arrays — including definitions, array declaration, indexing, accessing elements, modifying arrays, array methods, syntax, examples, and outputs. Arrays and loops are closely related because loops are frequently used to process collections of data.
*/