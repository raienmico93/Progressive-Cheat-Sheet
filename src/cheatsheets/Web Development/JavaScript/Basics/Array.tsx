import { type Components } from "../../../../components/Documentation"

function SCOEs(d: string, c: string, o: string, e: string[]) {
    return {
        syntax: {codeSyntax: d},
        codeExample: {code: c},
        outputExample: {outputCode: o},
        explanations: e
    }
}

export const JSArray: Components[] = [
    {
        title: 'What is JavaScript Arrays?', definitions: [
            'A **JavaScript Array** is a special type of object used to store multiple values in a single variable. It allows developers to organize, access, modify, and manipulate collections of data.',
            <ul>Arrays can contain different types of values, including:
                <li>Strings</li>
                <li>Numbers</li>
                <li>Booleans</li>
                <li>Objects</li>
                <li>Other arrays</li>
                <li>`null`</li>
                <li>`undefined`</li>
            </ul>
        ], example: {
            codeExample: {code: `const students = ["John", "Mary", "Alex"];\n\nconsole.log(students);`, explanations: [
                '`const` declares a variable.',
                '`students` is the array variable name.',
                'indicates an array.',
                '`"John"`, `"Mary"`, and `"Alex"` are the array elements.',
                '`console.log()` displays the array in the console.'
            ]}, outputExample: {outputCode: `["John", "Mary", "Alex"]`},
            explanation: 'JavaScript arrays are zero-indexed, meaning the first element starts at index `0`, not `1`. They are also resizable, so elements can be added or removed.'
        }
    }, {
        title: 'Basic JavaScript Array Syntax', lists: [
            {
                title: 'A. Array Literal Syntax', definition: 'Array literal is the most common way to create an array in JavaScript. It uses square brackets `[]` containing comma-separated elements.', example: {
                    syntax: {codeSyntax: `const arrayName = [element1, element2, element3];`, explanations: [
                        '**`const`** - Declares a variable that cannot be reassigned.',
                        '**`arrayName`** - Name of the array variable.',
                        '**`=` ** - Assignment operator.',
                        '**`[]`** - Defines an array literal.',
                        '**`element1`** - First element.',
                        '**`,`** - Separates array elements.',
                        '**`;`** - Ends the statement.'
                    ]}, codeExample: {code: `const fruits = ["Apple", "Banana", "Orange"];\n\nconsole.log(fruits);`},
                    outputExample: {outputCode: `["Apple", "Banana", "Orange"]`},
                    explanation: 'The `fruits` variable stores three string values in one array.'
                }
            }, {
                title: 'B. Array Constructor Syntax', definition: 'The Array constructor creates an array using the `new Array()` expression.', example: {
                    syntax: {codeSyntax: `const arrayName = new Array(element1, element2, element3);`},
                    codeExample: {code: `const numbers = new Array(10, 20, 30);\n\nconsole.log(numbers);`, explanations: [
                        '`new` creates an instance of an object.',
                        '`Array()` is the built-in JavaScript Array constructor.',
                        '`10`, `20`, and `30` are the elements stored in the array.'
                    ]}, outputExample: {outputCode: `[10, 20, 30]`},
                    explanation: '**Important:** `new Array(5)` creates an array with five empty slots, not an array containing the number `5`. For ordinary array creation, array literals are generally preferred.'
                }
            }, {
                title: 'C. Mixed Data Type Array', definition: 'A mixed data type array stores different types of values within a single array.', example: {
                    syntax: {codeSyntax: `const arrayName = [string, number, boolean, null];`},
                    codeExample: {code: `const information = ["John", 20, true, null];\n\nconsole.log(information);`}, 
                    outputExample: {outputCode: `["John", 20, true, null]`, explanations: [
                        '`"John"` – String',
                        '`20` – Number',
                        '`true` – Boolean',
                        '`null` – Null value'
                    ]}, explanation: 'JavaScript does not require every element in an array to have the same data type.'
                }
            }
        ]
    }, {
        title: 'Accessing and Modifying Array Elements', lists: [
            {
                title: 'A. Accessing Array Elements', definition: 'Accessing array elements means retrieving a specific value using its index number.', example: {
                    syntax: {codeSyntax: `arrayName[index];`},
                    codeExample: {code: `const colors = ["Red", "Blue", "Green"];

console.log(colors[0]);
console.log(colors[1]);
console.log(colors[2]);`},
                    outputExample: {outputCode: `Red\nBlue\nGreen`},
                    explanations: [
                        <ul>
                            <li><strong>0</strong> - {'>'} Red</li>
                            <li><strong>1</strong> - {'>'} Blue</li>
                            <li><strong>2</strong> - {'>'} Green</li>
                        </ul>,
                        'The index determines which element JavaScript retrieves.'
                    ]
                }
            }, {
                title: 'B. Modifying Array Elements', definition: 'Modifying an array element means replacing an existing value using its index.', example: {
                    syntax: {codeSyntax: `arrayName[index] = newValue;`},
                    codeExample: {code: `const fruits = ["Apple", "Banana", "Orange"];\n\nfruits[1] = "Mango";\n\nconsole.log(fruits);`, explanations: [
                        '`fruits[1]` accesses the second element.',
                        '`=` assigns a new value.',
                        '`"Mango"` replaces `"Banana"`.'
                    ]}, outputExample: {outputCode: `["Apple", "Mango", "Orange"]`},
                    explanation: 'Although `fruits` is declared with `const`, its elements can still be modified. The restriction applies to reassignment of the variable itself.'
                }
            }, {
                title: 'C. Finding the Length of an Array', definition: 'The `length` property returns the number of elements or the array\'s length value.', example: {
                    syntax: {codeSyntax: `arrayName.length;`},
                    codeExample: {code: `const animals = ["Dog", "Cat", "Bird"];\n\nconsole.log(animals.length);`},
                    outputExample: {outputCode: `3`}, explanations: [
                        'The array contains three elements, so its length is `3`.',
                        'Remember that the length is not the same as the last index. The last index is always `length - 1` for a dense, non-empty array.'
                    ]
                }
            }, {
                title: 'D. Accessing the Last Element', definition: 'Retrieves the last element of an array using its length.', example: {
                    syntax: {codeSyntax: `arrayName[arrayName.length - 1];`},
                    codeExample: {code: `const fruits = ["Apple", "Banana", "Orange"];\n\nconsole.log(fruits[fruits.length - 1]);`}, 
                    outputExample: {outputCode: `Orange`, explanations: [
                        '`fruits.length` returns `3`.',
                        '`3 - 1` equals `2`.',
                        '`fruits[2]` retrieves `"Orange"`.'
                    ]}
                }
            }, {
                title: 'E. Using `at()` to Access Elements', definition: 'The `at()` method retrieves an element at a specified index. It also supports negative indexes to count from the end.', example: {
                    syntax: {codeSyntax: `arrayName.at(index);`},
                    codeExample: {code: `const fruits = ["Apple", "Banana", "Orange"];

console.log(fruits.at(0));
console.log(fruits.at(-1));`},
                    outputExample: {outputCode: `Apple\nOrange`},
                    explanations: [
                        '`at(0)` retrieves the first element.',
                        '`at(-1)` retrieves the last element.'
                    ]
                }
            }
        ]
    }, {
        title: 'JavaScript Array Destructuring and Spread Syntax', definition: 'These are JavaScript language features that make working with arrays easier.', lists: [
            {
                title: 'A. Array Destructuring', definition: 'Array destructuring is a syntax that allows developers to extract array elements and assign them to separate variables.', example: {
                    syntax: {codeSyntax: `const [variable1, variable2] = arrayName;`},
                    codeExample: {code: `const fruits = ["Apple", "Banana", "Orange"];

const [first, second, third] = fruits;

console.log(first);
console.log(second);
console.log(third);`},
                    outputExample: {outputCode: `Apple\nBanana\nOrange`},
                    explanations: [
                        '`first` receives the element at index `0`.',
                        '`second` receives the element at index `1`.',
                        '`third` receives the element at index `2`.'
                    ]
                }
            }, {
                title: 'B. Skipping Array Elements', definition: 'Destructuring allows developers to skip unwanted elements using empty positions separated by commas.', example: {
                    syntax: {codeSyntax: `const [first, , third] = arrayName;`},
                    codeExample: {code: `const colors = ["Red", "Blue", "Green"];

const [first, , third] = colors;

console.log(first);
console.log(third);`},
                    outputExample: {outputCode: `Red\nGreen`},
                    explanation: 'The second element, `"Blue"`, is skipped because its position is left empty.'
                }
            }, {
                title: 'C. Spread Syntax (`...`)', definition: 'Spread syntax expands the elements of an array into individual values. It is commonly used for copying and combining arrays.', 
                examples: [{
                    syntax: {codeSyntax: `const newArray = [...existingArray];`},
                    description: 'Copying an array',
                    codeExample: {code: `const fruits = ["Apple", "Banana"];

const newFruits = [...fruits];

console.log(newFruits);`},
                    outputExample: {outputCode: `["Apple", "Banana"]`},
                    explanation: 'The spread operator expands the elements of `fruits` into a new array called `newFruits`.'
                }, {
                    description: 'Combining arrays',
                    codeExample: {code: `const first = [1, 2];
const second = [3, 4];

const combined = [...first, ...second];

console.log(combined);`},
                    outputExample: {outputCode: `[1, 2, 3, 4]`},
                    explanation: 'The spread syntax expands both arrays and places their elements into one new array.'
                }]
            }, {
                title: 'Multidimensional Arrays', definitions: [
                    'A multidimensional array is an array that contains one or more arrays as its elements.',
                    'It is useful for representing structured information, such as tables, grids, and matrices.'
                ], examples: [{
                    syntax: {codeSyntax: `const arrayName = [
    [element1, element2],
    [element3, element4]
];`},
                    codeExample: {code: `const students = [
    ["John", 20],
    ["Mary", 21],
    ["Alex", 19]
];

console.log(students[0][0]);  // First row, first column   -> John
console.log(students[1][1]);  // Second row, second column -> 21
console.log(students[2][0]);  // Third row, first column   -> Alex`},
                    outputExample: {outputCode: `John\n21\nAlex`},
                    explanation: 'The first index identifies the inner array, while the second index identifies the element inside that inner array.'
                }, {
                    description: 'Iterating Through a Multidimensional Array',
                    codeExample: {code: `const numbers = [
    [1, 2],
    [3, 4],
    [5, 6]
];

for (let i = 0; i < numbers.length; i++) {
    for (let j = 0; j < numbers[i].length; j++) {
        console.log(numbers[i][j]);
    }
}`},
                    outputExample: {outputCode: `1\n2\n3\n4\n5\n6`}, explanations: [
                        'The outer loop accesses each inner array.',
                        'The inner loop accesses each element inside the current inner array.',
                        'Both loops together process every element.'
                    ]
                }]
            }
        ]
    }, {
        title: 'JavaScript Array Methods Summary Cheat Sheet', definitions: [
            'The following table provides a quick reference to commonly used JavaScript array methods.',
            <>See More <u><a href="/javascript/array/array-methods">JavaScript Array Methods</a></u></>
        ], table: {
            th: ['Method / Property', 'Syntax', 'Purpose'], td: [
                ['`length`', '`arr.length`', 'Get array length'],
                ['`at()`', '`arr.at(0)`', 'Get element by index'],
                ['`push()`', '`arr.push(value)`', 'Add at the end'],
                ['`pop()`', '`arr.pop()`', 'Remove from the end'],
                ['`unshift()`', '`arr.unshift(value)`', 'Add at the beginning'],
                ['`shift()`', '`arr.shift()`', 'Remove from the beginning'],
                ['`splice()`', '`arr.splice(1, 1)`', 'Add, remove, or replace'],
                ['`slice()`', '`arr.slice(0, 2)`', 'Extract array elements'],
                ['`indexOf()`', '`arr.indexOf(value)`', 'Find first index'],
                ['`lastIndexOf()`', '`arr.lastIndexOf(value)`', 'Find last index'],
                ['`includes()`', '`arr.includes(value)`', 'Check whether value exists'],
                ['`find()`', '`arr.find(callback)`', 'Find first matching element'],
                ['`findIndex()`', '`arr.findIndex(callback)`', 'Find matching index'],
                ['`forEach()`', '`arr.forEach(callback)`', 'Execute function per element'],
                ['`map()`', '`arr.map(callback)`', 'Create transformed array'],
                ['`filter()`', '`arr.filter(callback)`', 'Create filtered array'],
                ['`reduce()`', '`arr.reduce(callback, initial)`', 'Accumulate into one value'],
                ['`some()`', '`arr.some(callback)`', 'Check if at least one matches'],
                ['`every()`', '`arr.every(callback)`', 'Check if all match'],
                ['`flat()`', '`arr.flat()`', 'Flatten nested arrays'],
                ['`flatMap()`', '`arr.flatMap(callback)`', 'Map and flatten'],
                ['`concat()`', '`arr.concat(other)`', 'Combine arrays'],
                ['`join()`', '`arr.join(",")`', 'Convert array into string'],
                ['`reverse()`', '`arr.reverse()`', 'Reverse elements'],
                ['`sort()`', '`arr.sort()`', 'Sort elements'],
                ['`fill()`', '`arr.fill(value)`', 'Fill elements'],
                ['`Array.isArray()`', '`Array.isArray(value)`', 'Check if array'],
                ['`Array.from()`', '`Array.from(value)`', 'Create array from iterable'],
                ['`Array.of()`', '`Array.of(value)`', 'Create array from arguments']
            ]
        }
    }, {
        title: 'Difference Between Mutating and Non-Mutating Array Methods', definition: 'This is an important JavaScript concept because some array methods change the original array, while others return a new array.',
        lists: [
            {
                title: 'A. Mutating Methods', definitions: [
                    'Mutating methods directly modify the original array.',
                    <ul>
                        <li><b><code>push()</code></b> - Adds elements at the end</li>
                        <li><b><code>pop()</code></b> - Removes the last element</li>
                        <li><b><code>shift()</code></b> - Removes the first element</li>
                        <li><b><code>unshift()</code></b> - Adds elements at the beginning</li>
                        <li><b><code>splice()</code></b> - Adds, removes, or replaces elements</li>
                        <li><b><code>sort()</code></b> - Sorts the original array</li>
                        <li><b><code>reverse()</code></b> - Reverses the original array</li>
                        <li><b><code>fill()</code></b> - Replaces selected elements</li>
                    </ul>
                ], example: {
                    codeExample: {code: `const numbers = [1, 2, 3];

numbers.push(4);

console.log(numbers);`},
                    outputExample: {outputCode: `[1, 2, 3, 4]`},
                    explanation: 'The original array is modified.'
                }
            }, {
                title: 'B. Non-Mutating Methods', definitions: [
                    'Non-mutating methods do not modify the original array. They generally return a new array or another result.',
                    <ul>Methods and their return values:
                        <li><b><code>slice()</code></b> - New array</li>
                        <li><b><code>concat()</code></b> - New array</li>
                        <li><b><code>map()</code></b> - New array</li>
                        <li><b><code>filter()</code></b> - New array</li>
                        <li><b><code>flat()</code></b> - New array</li>
                        <li><b><code>flatMap()</code></b> - New array</li>
                        <li><b><code>toReversed()</code></b> - Reversed new array</li>
                        <li><b><code>toSorted()</code></b> - Sorted new array</li>
                        <li><b><code>toSpliced()</code></b> - Modified new array</li>
                        <li><b><code>with()</code></b> - New array with replaced element</li>
                    </ul>
                ], example: {
                    codeExample: {code: `const numbers = [1, 2, 3];

const result = numbers.map(num => num * 2);

console.log(result);
console.log(numbers);`},
                    outputExample: {outputCode: `[2, 4, 6]\n[1, 2, 3]`}, explanations: [
                        'The `map()` method creates a new array containing doubled values. The original array remains unchanged.',
                        '**Important note:** Non-mutating array copies are generally shallow copies. If an array contains objects or nested arrays, the copied array may still share references to those objects or nested arrays.'
                    ]
                }
            }
        ]
    }, {
        title: 'Complete Practical Example: Student Grades Management', definition: '**Scenario:** A teacher wants to store student grades, calculate their average, identify passing students, and sort the grades.', example: {
            codeExample: {code: `const grades = [85, 90, 75, 60, 95];

// Display all grades
console.log("Grades         :", grades);

// Get the number of grades
console.log("Total students :", grades.length);

// Calculate the total
const total = grades.reduce((sum, grade) => {
    return sum + grade;
}, 0);

console.log("Total          :", total);

// Calculate the average
const average = total / grades.length;

console.log("Average        :", average);

// Filter passing grades
const passing = grades.filter(grade => grade >= 75);

console.log("Passing grades :", passing);

// Sort grades in ascending order
const sorted = [...grades].sort((a, b) => a - b);

console.log("Sorted grades  :", sorted);

// Find the highest grade
const highest = Math.max(...grades);

console.log("Highest grade  :", highest);`},
            outputExample: {outputCode: `Grades         : [85, 90, 75, 60, 95]
Total students : 5
Total          : 405
Average        : 81
Passing grades : [85, 90, 75, 95]
Sorted grades  : [60, 75, 85, 90, 95]
Highest grade  : 95`}
        }, table: {
            caption: 'Explanation of the program', th: ['Operation', 'Method or syntax', 'Purpose'], td: [
                ['Display grades', '`console.log()`', 'Displays array values'],
                ['Count students', '`length`', 'Counts the elements'],
                ['Calculate total', '`reduce()`', 'Adds all grades'],
                ['Calculate average', 'Division `/`', 'Divides total by count'],
                ['Find passing grades', '`filter()`', 'Selects grades of 75 or higher'],
                ['Sort grades', '`sort()`', 'Arranges grades in ascending order'],
                ['Find highest grade', '`Math.max()`', 'Finds the largest value']
            ], explanation: 'The spread operator (`...`) creates a shallow copy before sorting, so the original `grades` array retains its original order.'
        }
    }, {
        title: 'Important JavaScript Array Concepts to Remember', definitionsOrderly: [
            'Arrays use square brackets `[]`.',
            'Array indexes begin at `0`.',
            'The `length` property determines the array\'s length.',
            'Arrays can store multiple data types.',
            'Arrays can contain other arrays.',
            '`push()` adds elements at the end.',
            '`pop()` removes elements from the end.',
            '`shift()` removes elements from the beginning.',
            '`unshift()` adds elements at the beginning.',
            '`splice()` can add, remove, or replace elements.',
            '`map()` creates a new transformed array.',
            '`filter()` creates a new array based on a condition.',
            '`reduce()` combines elements into a single accumulated result.',
            '`forEach()` executes a function for every element.',
            '`find()` retrieves the first matching element.',
            '`includes()` checks whether an element exists.',
            '`slice()` extracts elements without modifying the original array.',
            '`sort()` sorts the original array.',
            '`Array.isArray()` checks whether a value is an array.',
            'The spread operator `...` can copy and combine arrays.'
        ]
    }, {
        title: 'References', references: [
            '**MDN Web Docs – JavaScript Arrays:** [JavaScript Arrays Guide](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays?utm_source=chatgpt.com) - Array creation, indexing, modifying elements, and basic operations.',
            '**MDN Web Docs – Array Reference:** [JavaScript Array Object and Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array?utm_source=chatgpt.com) - Array properties, instance methods, static methods, and examples.',
            '**MDN Web Docs – Indexed Collections:** [JavaScript Indexed Collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections?utm_source=chatgpt.com) - Array operations, iteration, and common methods.',
            '**MDN Web Docs – JavaScript Language Overview:** [JavaScript Arrays and Language Overview](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Language_overview?utm_source=chatgpt.com) - Array fundamentals, indexing, and iteration.'
        ]
    }
]

export const JSArrayPropertes: Components[] = [
    {
        title: 'Array Properties', lists: [
            {
                title: "length",
                definitions: [
                    "The length property returns or sets the number of elements in an array.", 
                    "It reflects the total count of items present.",
                    "Not zero-based, it\'s the actual count."],
                examples: [
                    {
                        description: 'Reading Length',
                        codeExample: {code: `let fruits = ['apple', 'banana', 'cherry']\n\nconsole.log(fruits.length);`},
                        outputExample: {outputCode: `3`},
                        explanations: ['fruits.length counts the items in the array.','Because there are three strings inside fruits, it outputs 3.']
                    }, {
                        description: "Modify Length: Changing the length can truncate or expand an array:",
                        codeExample: {code: `let fruits = ['apple', 'banana', 'cherry']\n
fruits.length = 2;     // ["apple", "berry"]\nconsole.log(fruits.length);\n
fruits.length = 5;     // ["apple", "berry", empty × 3]\nconsole.log(fruits.length);`},
                        outputExample: {outputCode: `["apple", "berry"]\n["apple", "berry", <3 empty items>]`},
                        explanations: [
                            'Changing fruits.length = 2 forces the array to truncate. JavaScript removes any elements beyond the new length.', 
                            'Changing fruits.length = 5 forces the array to extend. The new slots are empty and return undefined if accessed.'
                        ]
                    }
                ]
            },
        ]
    },
] 
 
export const JSArrayMethods: Components[] = [ 
    {
        title: 'Accessing Array Methods', lists: [
            {
                title: 'at()', definitions: [
                    'The at() method takes an integer value and returns the item at that index.',
                    'It allows for both positive and negative integers.',
                    'Negative integers count back from the last item in the array.'
                ],
                examples: [
                    {
                        description: 'Positive Indexing (Accessing from the Start)',
                        codeExample: {code: `const fruits = ['Apple', 'Banana', 'Cherry'];\n\nconsole.log(fruits.at(1));`},
                        outputExample: {outputCode: 'Banana'},
                        explanations: ['Accesses elements from the beginning of the array using zero-based indexing, exactly like bracket notation (array[index]).', 
                            'The index 1 targets the second element in the fruits array.', 'It behaves identically to writing fruits[1].']
                    }, {
                        description: 'Negative Indexing (Accessing from the End)',
                        codeExample: {code: `const fruits = ['Apple', 'Banana', 'Cherry'];\n\nconsole.log(fruits.at(-1));`},
                        outputExample: {outputCode: 'Cherry'},
                        explanations: ['Counts backward from the end of the array when a negative integer is provided.', 
                            'The index -1 represents the last item in the array.', 'Rather than using lengthy boilerplate like fruits[fruits.length - 1], .at(-1) cleanly counts one step back from the end.']
                    }, {
                        description: 'Out-of-Bounds Indexing',
                        codeExample: {code: `const fruits = ['Apple', 'Banana', 'Cherry'];\n\nconsole.log(fruits.at(5));  // Output: undefined\nconsole.log(fruits.at(-4)); // Output: undefined`},
                        outputExample: {outputCode: 'undefined\nundefined'},
                        explanations: ['Handles situations where the provided index does not exist within the array\'s boundaries.', 
                            'Because the array only contains 3 items (indices 0 to 2, or -1 to -3), providing 5 or -4 goes past its boundaries, safely returning undefined.']
                    }, {
                        description: 'Non-Integer & Floating Point Indexes',
                        codeExample: {code: `const fruits = ['Apple', 'Banana', 'Cherry'];\n\nconsole.log(fruits.at(1.8)); // Output: 'Banana'\nconsole.log(fruits.at(NaN)); // Output: 'Apple'`},
                        outputExample: {outputCode: 'Banana\nApple'},
                        explanations: ['Coerces non-integer values or truncates floating-point numbers to integers before executing the search.', 
                            'The decimal 1.8 is truncated down to 1, returning the element at index 1 (\'Banana\').',
                            `Passing NaN or invalid types defaults the index value to 0, returning the first element ('Apple').`
                        ]
                    }
                ]
            }
        ]
    }, {
        title: 'Adding Array Methods', lists: [
            {
                title: 'push()', definitions: ['Adds one or more elements to the very end of an array.', 'This method mutates (changes) the original array', 'This method returns the new length of the array.'],
                example: SCOEs(
                    'array.push(element1, element2, ..., elementN)',
                    'const fruits = ["Apple"];\nconst newLength = fruits.push("Banana", "Mango");\n\nconsole.log(fruits);\nconsole.log(newLength);',
                    '["Apple", "Banana", "Mango"]\n3',
                    ['push() appends "Banana" and "Mango" right after "Apple".', 'The original fruits array is directly modified.', 'It outputs 3 because three items now exist in the array.']
                )
            }, {
                title: 'unshift()', definitions: ['Adds one or more elements to the very beginning of an array.', 'This method mutates the original array.', 'This method returns the new length of the array.'],
                example: SCOEs(
                    'array.unshift(element1, element2, ..., elementN)',
                    'const fruits = ["Banana"];\nconst newLength = fruits.unshift("Apple", "Strawberry");\n\nconsole.log(fruits);\nconsole.log(newLength);',
                    '["Apple", "Strawberry", "Banana"]\n3',
                    ['unshift() inserts "Apple" and "Strawberry" at index 0. This shifts "Banana" to the end.', 'The original array changes, and the method returns the new total count of 3.']
                )
            }, 
        ]
    }, {
        title: 'Removing Array Methods', lists: [
            {
                title: 'pop()', definitions: ['Removes the very last element from an array.','This method mutates the original array.','This method and returns the element that was removed.'],
                example: SCOEs(
                    'array.pop()',
                    'const fruits = ["Apple", "Banana"];\nconst removedFruit = fruits.pop();\n\nconsole.log(fruits);\nconsole.log(removedFruit);',
                    '["Apple"]\n"Banana"',
                    ['pop() cuts off the final element, which is "Banana".', 'The fruits array is left with only "Apple".', 'The removed item "Banana" is saved into the variable removedFruit.']
                )
            }, {
                title: 'shift()', definitions: ['Removes the very first element from an array.','This method mutates the original array.','This method returns the element that was removed.'],
                example: SCOEs(
                    'array.shift()',
                    'const fruits = ["Apple", "Banana"];\nconst removedFruit = fruits.shift();\n\nconsole.log(fruits);\nconsole.log(removedFruit);',
                    '["Banana"]\n"Apple"',
                    ['shift() removes "Apple" from the front of the array.','Every remaining item moves down one index position.','The removed element "Apple" is returned.']
                )
            }, 
        ]
    }, {
        title: 'Replace Value Array Methods', lists: [
            {
                title: 'splice()', definitions: [
                    'Changes the contents of an array by removing, replacing, or adding new elements at any specific index.',
                    'This method mutates the original array.', 'This methods returns an array containing the deleted elements.'
                ],
                example: SCOEs(
                    'array.splice(start, deleteCount, item1, item2, ...)',
                    'const fruits = ["Apple", "Orange", "Grape"];\nconst deleted = fruits.splice(1, 1, "Banana", "Kiwi");\n\nconsole.log(fruits);\nconsole.log(deleted);',
                    '["Apple", "Banana", "Kiwi", "Grape"]\n["Orange"]',
                    ['splice starts at index 1 (where "Orange" is).', 'The second argument 1 means it deletes exactly 1 item ("Orange").', 
                        'The next arguments insert "Banana" and "Kiwi" at that exact spot.', '"Orange" is returned inside the deleted array.']
                    )
            }, {
                title: 'toSpliced()', definitions: [
                    'The modern, non-mutating version of splice().', 'It performs the exact same adding, removing, or replacing actions, but leaves the original array completely untouched.',
                    'It returns a brand-new array instead.'
                ],
                example: SCOEs(
                    'array.toSpliced(start, deleteCount, item1, item2, ...)',
                    'const nums = [1, 2, 3, 4];\nconst result = nums.toSpliced(1, 2, 99);\n\nconsole.log(nums);\nconsole.log(result);',
                    '[1, 2, 3, 4]\n[1, 99, 4]',
                    ['toSpliced goes to index 1 and deletes 2 items (2 and 3), then inserts 99 in their place.', 
                        'Crucially, the original nums array remains completely unchanged.', 'The modified version is saved entirely in result.']
                )
            }, 
        ]
    }, {
        title: 'Searching Array Methods', lists: [
            {
                title: 'includes()', definitions: ['Checks if an array contains a specific value and returns a boolean (true or false).',],
                example: SCOEs(
                    'array.includes(value)',
                    'const fruits = ["Apple", "Banana", "Orange"];\n\nconsole.log(fruits.includes("Banana")); // Output: true\nconsole.log(fruits.includes("Grape"));  // Output: false',
                    'true\nfalse',
                    ['The method scans the fruits array.','It finds "Banana", so it returns true.','It cannot find "Grape", so it returns false.']
                )
            }, {
                title: 'indexOf()', definitions: ['Returns the first (lowest) index where a specified element is found, or -1 if it is not present.',],
                example: SCOEs(
                    'array.indexOf(value)',
                    'const fruits = ["Apple", "Banana", "Orange", "Banana"];\n\nconsole.log(fruits.indexOf("Banana")); // Output: 1\nconsole.log(fruits.indexOf("Grape"));  // Output: -1',
                    '1\n-1',
                    ['JavaScript arrays start counting at index 0. "Banana" appears at index 1 and index 3.', 'indexOf() stops at the first match and returns 1.']
                )
            }, {
                title: 'lastIndexOf()', definitions: ['Returns the last (highest) index where a specified element is found, searching the array backwards.','Returns -1 if not found.'],
                example: SCOEs(
                    'array.lastIndexOf(value)',
                    'const nums = [1, 2, 3, 4, 5];\n\nconsole.log(nums.lastIndexOf(2)); // Output: 3',
                    '3',
                    ['The number 2 is located at both index 1 and index 3.', 'Because lastIndexOf() searches from right to left, it matches and returns the last position, which is 3.']
                )
            }, {
                title: 'find()', definitions: ['Returns the value of the first element in the array that satisfies a provided testing function.','Returns undefined if no element matches.'],
                example: SCOEs(
                    'array.find(callback)',
                    'const nums = [3, 10, 18, 20]\n\nconst result = nums.find(x => x > 15)\n\nconsole.log(result);',
                    '20',
                    ['The testing function checks for an number greater than 15.','Both 18 and 20 match this condition.','find() returns only the very first matching element it encounters, which is 18']
                )
            }, {
                title: 'findIndex()', definitions: ['Returns the index of the first element in the array that satisfies a provided testing function.','Returns -1 if no element matches.'],
                example: SCOEs(
                    'array.findIndex(callback)',
                    'const nums = [5, 10, 15, 20];\n\nconst index = nums.findIndex(n => n > 10);\nconsole.log(index); // Output: 2',
                    '2',
                    ['The method loops through the numbers.','The first number greater than 10 is 15.','Because 15 sits at position 2 in the array (5 is 0, 10 is 1, 15 is 2), the method outputs 2.']
                )
            }, {
                title: 'findLast()', definitions: ['Iterates the array from right to left and returns the value of the first element that satisfies the testing function.'],
                example: SCOEs(
                    'array.findLast(callback)',
                    'const nums = [5, 10, 15, 20];\n\nconst lastMatch = nums.findLast(n => n < 18);\nconsole.log(lastMatch); // Output: 15',
                    '15',
                    ['The method starts checking from the end of the array (20, then 15, etc.).', 'It looks for a number less than 18. 20 fails, but 15 passes, so it returns 15.']
                )
            }, {
                title: 'findLastIndex()', definitions: ['Iterates the array from right to left and returns the index of the first element that satisfies the testing function.'],
                example: SCOEs(
                    'array.findLastIndex(callback)',
                    'const nums = [5, 10, 15, 20];\n\nconst lastIndex = nums.findLastIndex(n => n < 18);\nconsole.log(lastIndex); // Output: 2',
                    '2',
                    ['This method searches backwards just like findLast().', 'It identifies 15 as the first matching element from the right.', 'It then returns the index of that element, which is 2.']
                )
            }, 
        ]
    }, {
        title: 'Transformation Array Methods', lists: [
            {
                title: 'map()', definitions: ['Creates a new array by calling a specific function on every element in the parent array.','It does not change the original array.'],
                example: SCOEs(
                    'array.map(callback)',
                    'const nums = [1, 2, 3];\n\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled); // Output: [2, 4, 6]',
                    '[2, 4, 6]',
                    ['The method loops through nums. It takes 1 and multiplies it by 2', 'It repeats this for 2 and 3. The final result is a brand new array containing [2, 4, 6].']
                )
            }, {
                title: 'filter()', definitions: ['Creates a new array filled with elements that pass a specific test condition.','Elements that fail the test are left out.'],
                example: SCOEs(
                    'array.filter(callback)',
                    'const nums = [1, 2, 3, 4];\n\nconst even = nums.filter(n => n % 2 === 0);\nconsole.log(even); // Output: [2, 4]',
                    '[2, 4]',
                    ['The method checks if each number is divisible by two with zero remainder.','1 and 3 fail this test.','2 and 4 pass the test, so they are saved into the new array.']
                )
            }, {
                title: 'flat()', definitions: ['Creates a new array with all sub-array elements concatenated into it recursively up to a specified depth.','The default depth is 1.'],
                example: SCOEs(
                    'array.flat()',
                    'const arr = [1, [2, 3], [4, 5]];\n\nconst flatArr = arr.flat();\nconsole.log(flatArr); // Output: [1, 2, 3, 4, 5]',
                    '[1, 2, 3, 4, 5]',
                    ['The method looks inside arr and finds nested arrays.','It pulls the items 2, 3 and 4, 5 out of their inner brackets.','It places them directly into the main outer array.']
                )
            }, {
                title: 'flatMap()', definitions: [
                    'Runs a mapping function on each element first, then flattens the resulting nested array structure by one level.',
                    'It combines map() and flat() into one efficient step.'
                ],
                example: SCOEs(
                    'array.flatMap(callback)',
                    'const arr = [1, 2, 3];\n\nconst result = arr.flatMap(x => [x, x * 2]);\nconsole.log(result); // Output: [1, 2, 2, 4, 3, 6]',
                    '[1, 2, 2, 4, 3, 6]',
                    ['First, the mapping step turns 1 into [1, 2], 2 into [2, 4], and 3 into [3, 6].',
                        'This creates a temporary nested array: [[1, 2], [2, 4], [3, 6]].','Then, the flattening step removes the inner brackets to produce a single, flat list.']
                )
            }, 
        ]
    }, {
        title: 'Iterating Array Methods', lists: [
            {
                title: 'forEach()', definitions: [
                    'Executes a provided callback function once for each array element in ascending order.','It does not return a new array and cannot be short-circuited (you cannot use break or continue).'
                ],
                example: SCOEs(
                    'array.forEach(callback(value, index))',
                    'const fruits = ["Apple", "Banana"];\n\nfruits.forEach((fruit, index) => {\n    console.log(`Fruit at index ${index} is ${fruit}`);\n});',
                    'Fruit at index 0 is Apple\nFruit at index 1 is Banana',
                    ['The array has two elements: "Apple" and "Banana".forEach loops through the array automatically.', 
                        'In the first iteration, fruit is "Apple" and index is 0.','In the second iteration, fruit is "Banana" and index is 1.']
                )
            }, {
                title: 'entries()', definitions: ['Returns a new array iterator object that contains the key/value pairs for each index in the array.',],
                example: SCOEs(
                    'array.entries()',
                    'const fruits = ["Apple", "Banana"];\nconst iterator = fruits.entries();\n\nfor (const [index, value] of iterator) {\n    console.log(index, value);\n}',
                    '0 Apple\n1 Banana',
                    ['fruits.entries() creates an iterator containing [0, "Apple"] and [1, "Banana"].', 
                        'The for...of loop steps through each item in this iterator.','Array destructuring [index, value] splits the pair into two separate variables during each loop.']
                )
            }, {
                title: 'keys()', definitions: ['Returns a new array iterator object that contains the keys (index numbers) for each index in the array.'],
                example: SCOEs(
                    'arrays.keys()',
                    'const fruits = ["Apple", "Banana"];\n\nfor (const key of fruits.keys()) {\n    console.log(key);\n}',
                    '0\n1',
                    ['fruits.keys() extracts only the index positions of the array, ignoring the actual string data.', 
                        'The loop iterates through the indices: 0 first, then 1.','This is highly efficient when you only need to look at positions, not contents.']
                )
            }, 
        ]
    }, {
        title: 'Testing Array Data Methods', lists: [
            {
                title: 'every()', definitions: [
                    'Tests whether all elements in the array pass the test implemented by the provided function. It returns a boolean value (true or false).',
                    'It stops executing (short-circuits) immediately if it finds a single element that returns false.'
                ],
                example: SCOEs(
                    'arrays.every(callback(value))',
                    'const nums = [2, 4, 6];\nconst allEven = nums.every(n => n % 2 === 0);\n\nconsole.log(allEven);',
                    'true',
                    ['The condition n % 2 === 0 checks if a number is even.', 'every() checks 2 (true), then checks 4 (true), then checks 6 (true).',
                        'Since every single element meets the criteria, the final result is true.'
                    ]
                )
            }, {
                title: 'some()', definitions: [
                    'Tests whether at least one element in the array passes the test implemented by the provided function.',
                    'It returns a boolean value. It stops executing (short-circuits) immediately if it finds a single element that returns true.'
                ],
                example: SCOEs(
                    'array.some(callback(value))',
                    'const nums = [1, 3, 4];\n\nconst hasEven = nums.some(n => n % 2 === 0);\nconsole.log(hasEven);',
                    'true',
                    ['The method searches for any number that is even.It checks 1 (false), then checks 3 (false), then checks 4 (true).', 
                        'Because 4 passes the test, some() stops scanning the rest of the array and immediately returns true.']
                )
            }, 
        ]
    }, {
        title: 'Combining Array Methods', lists: [
            {
                title: 'concat()', definitions: ['Merges two or more arrays into a brand-new array without altering the original arrays.'],
                example: SCOEs(
                    'array1.concat(array2)',
                    'const a = [1, 2];\nconst b = [3, 4];\nconst combined = a.concat(b);\n\nconsole.log(combined); // Output: [1, 2, 3, 4]\nconsole.log(a);        // Output: [1, 2] (unchanged)',
                    '[1, 2, 3, 4]\n[1, 2]',
                    ['The method takes array b and appends its elements to the end of a copy of array a.', 'Because it is non-mutating, the original array a remains intact.']
                )
            }, {
                title: 'join()', definitions: ['Links all elements of an array into a single string, separated by a specified separator string.'],
                example: SCOEs(
                    'array.join(stringText)',
                    'const fruits = ["Apple", "Banana"];\nconst result = fruits.join(" - ");\n\nconsole.log(result); // Output: "Apple - Banana"',
                    'Apple = Banana',
                    ['The method converts each element into a string and glues them together using the " - " string.', 'If you leave the parentheses empty, it defaults to using a comma.']
                )
            }
        ]
    }, {
        title: 'Extracting Data Array Methods', lists: [
            {
                title: 'slice()', definitions: ['Extracts a shallow copy of a portion of an array into a new array object selected from a start index to an end index (end not included).',],
                example: SCOEs(
                    'array.slice(firstIndex, lastIndex)',
                    'const nums = [1, 2, 3, 4];\nconst extracted = nums.slice(1, 3);\n\nconsole.log(extracted); // Output: [2, 3]\nconsole.log(nums);      // Output: [1, 2, 3, 4] (unchanged)',
                    '[2, 3]\n[1, 2, 3, 4]',
                    ['The extraction starts at index 1 (the number 2) and stops right before index 3 (the number 4).','The original nums array remains completely untouched.']
                )
            }, 
        ]
    }, {
        title: 'Sorting and Reversing Array Methods', lists: [
            {
                title: 'sort()', definitions: ['Sorts the elements of an array in place and returns the reference to the same sorted array.',],
                examples: [
                    {
                        description: 'Alphabetical sort (default)', syntax: {codeSyntax: 'array.sort()'},
                        codeExample: {code: 'const letters = ["b", "c", "a"];\nletters.sort();\n\nconsole.log(letters);'},outputExample: {outputCode: '["a", "b", "c"]'},
                        explanations: ['By default, sort() converts elements to strings and compares their UTF-16 code values.']
                    }, {
                        description: 'Numeric sort (requires a compare function)', syntax: {codeSyntax: 'array.sort((a, b) => a - b)'},
                        codeExample: {code: `const nums = [3, 1, 20];\nnums.sort((a, b) => a - b);\n\nconsole.log(nums);`}, outputExample: {outputCode: `[1, 3, 20]`},
                        explanations: ['This makes 20 come before 3.','Providing the comparison function (a, b) => a - b forces JavaScript to sort the items mathematically.',
                            'This method mutates your original array.']
                    }
                ]
            }, {
                title: 'toSorted()', definitions: ['The non-mutating counterpart to sort().','It returns a new array with the elements sorted in ascending order.'],
                example: SCOEs(
                    'array.toSorted()',
                    'const nums = [3, 1, 2];\nconst result = nums.toSorted();\n\nconsole.log(result); // Output: [1, 2, 3]\nconsole.log(nums);   // Output: [3, 1, 2] (unchanged)',
                    '[1, 2, 3]\n[3, 1, 2]',
                    ['It behaves exactly like sort(), but safely copies the array first.', 'Your original nums array preserves its original order.']
                )
            }, {
                title: 'reverse()', definitions: ['Reverses an array in place.','The first array element becomes the last, and the last array element becomes the first.'],
                example: SCOEs(
                    'array.reverse()',
                    'const nums = [1, 2, 3];\nnums.reverse();\n\nconsole.log(nums); // Output: [3, 2, 1]',
                    '[3, 2, 1',
                    ['This method directly modifies the memory space of the nums array, physically flipping the order of its items.']
                )
            }, {
                title: 'toReversed()', definitions: ['The non-mutating counterpart to reverse().','It returns a new array with the elements in reversed order.'],
                example: SCOEs(
                    'array.toReversed()',
                    'const nums = [1, 2, 3];\nconst result = nums.toReversed();\n\nconsole.log(result); // Output: [3, 2, 1]\nconsole.log(nums);   // Output: [1, 2, 3] (unchanged)',
                    '[3, 2, 1',
                    ['It creates a fresh copy of the array backwards.', 'The original nums array is left unaffected.']
                )
            }, 
        ]
    }, {
        title: 'Reducing Arrays', lists: [
            {
                title: 'reduce()', definitions: [
                    'Executes a user-supplied "reducer" callback function on each element of the array sequentially, passing in the return value from the calculation on the preceding element.',
                    'It reduces the entire array down to a single consolidated value.'
                ],
                example: SCOEs(
                    'array.reduce((acc, value))',
                    'const nums = [1, 2, 3, 4];\n\nconst sum = nums.reduce((total, num) => {\n    return total + num;\n}, 0);\n\nconsole.log(sum); // Output: 10',
                    '10',
                    ['The method loops through nums. The second argument 0 acts as the first total (accumulator).', 'On step one, it adds 0 + 1 = 1. Next, 1 + 2 = 3, then 3 + 3 = 6, and finally 6 + 4 = 10.',
                        'The final single value 10 is returned.'
                    ]
                )
            }, {
                title: 'reduceRight()', definitions: ['Functions identically to reduce(), but processes the array elements in reverse order (from right-to-left) instead of left-to-right.',],
                example: SCOEs(
                    'array.reduceRight(callback(acc, value))',
                    'const arr = ["A", "B", "C"];\n\nconst result = arr.reduceRight((acc, value) => {\n    return acc + value;\n});\n\nconsole.log(result); // Output: "CBA"',
                    'CBA',
                    ['Because no initial value is provided, acc defaults to the rightmost element "C", and processing begins with "B".', 'It joins "C" with "B" to get "CB", then joins "CB" with "A", culminating in the string "CBA".']
                )
            }, 
        ]
    }, {
        title: 'Modifying Existing Arrays', lists: [
            {
                title: 'fill()', definitions: [
                    'Changes all or a specified subset of elements in an array to a static value.',
                    'It mutates the original array in place and returns it.'
                ],
                example: SCOEs(
                    'array.fill(value)',
                    'const arr = [1, 2, 3];\narr.fill(0);\n\nconsole.log(arr); // Output: [0, 0, 0]',
                    '[0, 0, 0',
                    ['By calling .fill(0) without optional start or end indices, every single slot inside arr is targeted and rewritten to 0, completely overwriting the original entries.']
                )
            }, {
                title: 'copyWithin()', definitions: [
                    'Copies a sequence of array elements within the same array without altering its overall length.',
                    'It shifts data internally and mutates the array in place.'
                ],
                example: SCOEs(
                    'array.copyWithin(startIndex, endIndex)',
                    'const arr = [1, 2, 3, 4];\narr.copyWithin(0, 2);\n\nconsole.log(arr); // Output: [3, 4, 3, 4]',
                    '[3, 4, 3, 4',
                    ['The first argument 0 is where the copied elements will be pasted.', 'The second argument 2 is the index to start copying from (elements 3 and 4).',
                        'It copies [3, 4] and overwrites the array starting at index 0, mutating it to [3, 4, 3, 4].',
                    ]
                )
            }, {
                title: 'with()', definitions: [
                    'The modern, safe way to change a specific element by index.',
                    'It returns a completely new copy of the array with the specified index updated, keeping the original array pristine.'
                ],
                example: SCOEs(
                    'arrays.with(specificIndex, value)',
                    'const nums = [1, 2, 3];\nconst result = nums.with(1, 99);\n\nconsole.log(result); // Output: [1, 99, 3]\nconsole.log(nums);   // Output: [1, 2, 3] (Unchanged)',
                    '[1, 99, 3]\n[1, 2, 3]',
                    ['The method targets index 1 (which holds 2) and swaps it with 99.', 'Unlike structural bracket notation (nums[1] = 99), this avoids mutating nums directly and creates a clean, independent array instance instead.']
                )
            }, 
        ]
    }, {
        title: 'Conversion Methods', lists: [
            {
                title: 'toString()', definitions: ['Converts the array elements into string fragments and returns them combined into one comma-separated string.',],
                example: SCOEs(
                    'array.toString()',
                    'const fruits = ["Apple", "Banana"];\n\nconsole.log(fruits.toString()); // Output: "Apple,Banana"',
                    '"Apple,Banana"',
                    ['JavaScript reads each element of fruits, automatically calls its internal string conversion, and links them sequentially using a comma delimiter.']
                )
            }, {
                title: 'valueOf()', definitions: ['The default evaluation mechanism for arrays.','It returns the exact array reference itself.'],
                example: SCOEs(
                    'array.valueOf()',
                    'const fruits = ["Apple", "Banana"];\n\nconsole.log(fruits.valueOf()); // Output: ["Apple", "Banana"]',
                    '["Apple", "Banana"]',
                    ['This method is generally called implicitly by JavaScript engine internals.', 'When invoked manually, it simply hands back the original array object without transformations.']
                )
            }, 
        ]
    }, {
        title: 'Array Information & Prototype', lists: [
            {
                title: 'Array.isArray()', definitions: ['A static utility method that cleanly evaluates if the passed value is an actual Array object type.',],
                example: SCOEs(
                    'Array.isArray(array)',
                    'console.log(Array.isArray([1, 2, 3])); // Output: true\nconsole.log(Array.isArray({}));        // Output: false',
                    'true\nfalse',
                    ['Standard typeof operators return "object" for arrays, making it impossible to separate arrays from regular objects.', 'Array.isArray() solves this by verifying the true underlying constructor type.']
                )
            }, {
                title: 'constructor', definitions: ['A property on the array instance that points directly back to the global JavaScript Array function that originally built it.'],
                example: SCOEs(
                    'array.constructor',
                    'const arr = [1, 2, 3];\n\nconsole.log(arr.constructor); // Output: [Function: Array]',
                    '[Function: Array]',
                    ['Because arr was generated as a literal array, its proto link shares this constructor property.', 'You can use it to programmatically verify or clone instantiation archetypes.']
                )
            }, {
                title: 'prototype', definitions: ['Represents the global constructor blueprint for all arrays, allowing developers to safely append custom global methods that instantly apply to every single array instance.',],
                example: SCOEs(
                    'Array.prototype',
                    'Array.prototype.first = function() {\n    return this[0];\n};\n\nconst nums = [10, 20, 30];\nconsole.log(nums.first()); // Output: 10',
                    '10',
                    ['By modifying Array.prototype, we taught JavaScript a new custom method called .first().', 'Inside the custom function, this refers to the specific instance (nums) calling it, seamlessly returning its index 0 element.']
                )
            }, 
        ]
    }
]
