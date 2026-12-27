import { type Components } from "../../../../components/Documentation"

export const JSFunction: Components[] = [
    {
        title: 'What is JavaScript Functions?', definitions: [
            'A **JavaScript function** is a reusable block of code designed to perform a specific task. It can receive data as input, process that data, and optionally return a result as output.',
            'Functions help programmers organize code, avoid repetition, simplify complex programs, and make applications easier to maintain.',
            'According to MDN (Mozilla Developer Network), functions are fundamental building blocks of JavaScript. They can be defined, called, passed as arguments, and returned by other functions.',
            <ol>Main purposes of functions
                <li><strong>Code reusability</strong> – Write code once and execute it multiple times.</li>
                <li><strong>Code organization</strong> – Divide a program into smaller sections.</li>
                <li><strong>Modularity</strong> – Separate different tasks into individual functions.</li>
                <li><strong>Data processing</strong> – Accept input, perform calculations, and return results.</li>
                <li><strong>Maintainability</strong> – Make code easier to understand, debug, and update.</li>
            </ol>
        ]
    }, {
        title: 'Basic JavaScript Function Syntax', example: {
            syntax: {codeSyntax: `function functionName(parameter1, parameter2) {
    // Statements or instructions
    return result;
}`, explanations: [
                '`function`** - Keyword used to declare a function.',
                '`functionName`** - Identifier or name of the function.',
                '`()`** - Parentheses containing parameters. ',
                '`parameter1, parameter2`** - Variables that receive input values.',
                '`{ }`** - Curly braces containing the function body.        ',
                'Statements** - Instructions executed when the function is called.',
                '`return`** - Sends a result back to the caller.',
                '`result`** - Value returned by the function.'
            ]}, codeExample: {code: `function greet() {\n    return "Hello, World!";\n}\n\nconsole.log(greet());`}, 
            outputExample: {outputCode: `Hello, World!`},
            explanations: [
                '`function greet()` declares a function named `greet`.',
                '`return` sends the text `"Hello, World!"` back to the caller.',
                '`greet()` calls or executes the function.',
                '`console.log()` displays the returned value.'
            ]
        }
    }, {
        title: 'Types of JavaScript Functions', definition: 'JavaScript supports several ways of defining and using functions. The following are important types and patterns to understand.', lists: [
            {
                title: 'A. Function Declaration (Named Function)', definition: 'A function declaration is a way of defining a function using the `function` keyword followed by a function name, parameters, and a function body.', example: {
                    syntax: {codeSyntax: `function functionName(parameters) {
    // Statements
}`},
                    codeExample: {code: `function greet() {
    console.log("Welcome to JavaScript!");
}

greet();`},
                    outputExample: {outputCode: `Welcome to JavaScript!`, explanations: [
                        '`function` declares the function.',
                        '`greet` is the function name.',
                        '`console.log()` displays the message.',
                        '`greet()` executes the function.'
                    ]}, explanation: '**Important:** Function declarations are hoisted, meaning they can generally be called before their declaration in the same scope.'
                }
            }, {
                title: 'B. Function Expression', definition: 'A function expression creates a function and assigns it to a variable. It can be named or anonymous.', example: {
                    syntax: {codeSyntax: `const variableName = function(parameters) {
    // Statements
};`},
                    codeExample: {code: `const greet = function() {
    console.log("Hello, Student!");
};

greet();`},
                    outputExample: {outputCode: `Hello, Student!`, explanations: [
                        '`const greet` declares a variable.',
                        '`function()` creates an anonymous function.',
                        'The function is assigned to `greet`.',
                        '`greet()` executes the stored function.'
                    ]}, explanation: 'Unlike function declarations, function expressions assigned to `const` or `let` cannot be called before their initialization.'
                }
            }, {
                title: 'C. Anonymous Function', definition: 'An anonymous function is a function without an explicitly assigned name. It is commonly used as a callback or inside another function.', example: {
                    syntax: {codeSyntax: `function(parameters) {
    // Statements
}`},
                    codeExample: {code: `setTimeout(function() {
    console.log("Message displayed!");
}, 2000);`},
                    outputExample: {description: 'The message appears after approximately 2 seconds', outputCode: `Message displayed!`, explanations: [
                        '`setTimeout()` schedules a function to execute after a specified delay.',
                        '`function()` defines an anonymous function.',
                        '`2000` represents 2,000 milliseconds.',
                        '`console.log()` displays the message.'
                    ]}
                }
            }, {
                title: 'D. Arrow Function', definition: 'An arrow function is a shorter syntax for writing function expressions. It uses the arrow operator `=>`.', 
                examples: [{
                    syntax: {codeSyntax: `const functionName = (parameters) => {
    // Statements
};`},
                    codeExample: {code: `const greet = () => {
    return "Hello from Arrow Function!";
};

console.log(greet());`},
                    outputExample: {outputCode: `Hello from Arrow Function!`, explanations: [
                        '`const greet` stores the function.',
                        '`()` represents the parameter list.',
                        '`=>` identifies the arrow function.',
                        '`return` sends the result back.',
                        '`greet()` executes the function.'
                    ]}
                }, {
                    description: 'Shorter arrow function syntax',
                    codeExample: {code: `const add = (a, b) => a + b;

console.log(add(10, 5));`},
                    outputExample: {outputCode: `15`},
                    explanation: 'Because the function contains only one expression, curly braces and the `return` keyword can be omitted. The expression is returned automatically.'
                }]
            }, {
                title: 'E. Immediately Invoked Function Expression (IIFE)', definition: 'An IIFE is a function expression that executes immediately after it is defined.', example: {
                    syntax: {codeSyntax: `(function() {
    // Statements
})();`},
                    codeExample: {code: `(function() {
    console.log("This function runs immediately!");
})();`},
                    outputExample: {outputCode: `This function runs immediately!`, explanations: [
                        'The first pair of parentheses groups the function expression.',
                        'The final `()` immediately invokes the function.',
                        'No separate function call is necessary.',
                    ]}, explanation: 'IIFEs are sometimes used to create a separate scope for variables.'
                }
            }, {
                title: 'F. Callback Function', definition: 'A callback function is a function passed as an argument to another function. The receiving function executes the callback at an appropriate time.', example: {
                    syntax: {codeSyntax: `function mainFunction(callback) {
    callback();
}`},
                    codeExample: {code: `function displayMessage() {
    console.log("Callback executed!");
}

function process(callback) {
    callback();
}

process(displayMessage);`},
                    outputExample: {outputCode: `Callback executed!`, explanations: [
                        '`displayMessage()` defines the callback.',
                        '`process()` accepts a function as its parameter.',
                        '`process(displayMessage)` passes the function without executing it immediately.',
                        '`callback()` executes the passed function.'
                    ]}
                }
            }, {
                title: 'G. Recursive Function', definition: 'A recursive function is a function that calls itself until a specified stopping condition, called the base case, is reached.', example: {
                    syntax: {codeSyntax: `function functionName(parameter) {
    if (condition) {
        return result;
    }

    return functionName(updatedParameter);
}`},
                    codeExample: {code: `function countdown(number) {
    if (number === 0) {
        return;
    }

    console.log(number);

    countdown(number - 1);
}

countdown(5);`},
                    outputExample: {outputCode: `5
4
3
2
1`, explanations: [
                        '`countdown(5)` starts the function.',
                        '`number === 0` is the stopping condition.',
                        '`console.log(number)` displays the current number.',
                        '`countdown(number - 1)` calls the function again with a smaller number.',
                        'The function stops when the number reaches zero.'
                    ]}
                }
            }, {
                title: 'H. Async Function', definition: 'An asynchronous function is a function declared using the `async` keyword. It always returns a Promise and allows the use of `await` to wait for asynchronous operations.', example: {
                    syntax: {codeSyntax: `async function functionName() {
    const result = await asynchronousOperation;
    return result;
}`},
                    codeExample: {code: `async function getMessage() {
    return "Hello from Async Function!";
}

getMessage().then(function(result) {
    console.log(result);
});`},
                    outputExample: {outputCode: `Hello from Async Function!`, explanations: [
                        '`async` declares an asynchronous function.',
                        '`getMessage()` returns a Promise.',
                        '`.then()` handles the value once the Promise is fulfilled.',
                        '`result` receives the returned message.'
                    ]}
                }
            }, {
                title: 'I. Generator Function', definition: 'A generator function is a special function that can pause its execution and resume later. It uses the `function*` syntax and the `yield` keyword.', example: {
                    syntax: {codeSyntax: `function* functionName() {
    yield value1;
    yield value2;
}`},
                    codeExample: {code: `function* numbers() {
    yield 10;
    yield 20;
    yield 30;
}

const result = numbers();

console.log(result.next().value);
console.log(result.next().value);
console.log(result.next().value);`},
                    outputExample: {outputCode: `10
20
30`, explanations: [
                        '`function*` declares a generator.',
                        '`yield` pauses execution and produces a value.',
                        '`numbers()` creates a generator object.',
                        '`next()` resumes execution and retrieves the next yielded value.',
                        '`.value` accesses the yielded value.'
                    ]}
                }
            }
        ]
    }, {
        title: 'Function Parameters and Arguments', definition: 'Parameters and arguments are important because they allow functions to receive information.', lists: [
            {
                title: 'A. Parameters', definition: 'Parameters are variables declared inside the parentheses of a function definition. They act as placeholders for incoming values.', example: {
                    syntax: {codeSyntax: `function functionName(parameter1, parameter2) {
    // Statements
}`},
                    codeExample: {code: `function greet(name) {
    console.log("Hello, " + name);
}

greet("John");`},
                    outputExample: {outputCode: `Hello, John`, explanations: [
                        '`name` is the parameter.',
                        '`"John"` is the argument.',
                        'The argument is passed into the parameter when the function is called.'
                    ]}
                }
            }, {
                title: 'B. Arguments', definition: 'Arguments are the actual values supplied to a function when it is called.', example: {
                    syntax: {codeSyntax: `functionName(argument1, argument2);`},
                    codeExample: {code: `function add(a, b) {
    console.log(a + b);
}

add(10, 20);`},
                    outputExample: {outputCode: `30`, explanations: [
                        '`a` and `b` are parameters.',
                        '`10` and `20` are arguments.',
                        'JavaScript assigns the arguments to their corresponding parameters.',
                        'The function adds the values.'
                    ]}
                }
            }, {
                title: 'C. Default Parameters', definition: 'Default parameters allow a function to use predefined values when an argument is omitted or explicitly passed as `undefined`.', example: {
                    syntax: {codeSyntax: `function functionName(parameter = defaultValue) {
    // Statements
}`},
                    codeExample: {code: `function greet(name = "Guest") {
    console.log("Welcome, " + name);
}

greet();
greet("John");`},
                    outputExample: {outputCode: `Welcome, Guest\nWelcome, John`, explanations: [
                        '`"Guest"` is the default value.',
                        'When no argument is supplied, JavaScript uses `"Guest"`.',
                        'When `"John"` is supplied, it replaces the default value.'
                    ]}
                }
            }, {
                title: 'D. Rest Parameters', definition: 'Rest parameters allow a function to accept an indefinite number of arguments and collect them into an array.', example: {
                    syntax: {codeSyntax: `function functionName(...parameters) {
    // Statements
}`},
                    codeExample: {code: `function addAll(...numbers) {
    let total = 0;

    for (let number of numbers) {
        total += number;
    }

    return total;
}

console.log(addAll(10, 20, 30, 40));`},
                    outputExample: {outputCode: `100`, explanations: [
                        '`...numbers` collects all supplied arguments.',
                        '`numbers` becomes an array.',
                        'The `for...of` loop processes each number.',
                        '`total += number` adds each value to the total.',
                        '`return total` sends the final result back.'
                    ]}
                }
            }, {
                title: 'E. Return Statement', definition: 'The `return` statement terminates a function and sends a value back to the location where the function was called.', 
                examples: [{
                    syntax: {codeSyntax: `function functionName() {
    return value;
}`},
                    codeExample: {code: `function multiply(a, b) {
    return a * b;
}

let result = multiply(5, 4);

console.log(result);`},
                    outputExample: {outputCode: `20`, explanations: [
                        '`multiply(5, 4)` executes the function.',
                        '`a * b` calculates the product.',
                        '`return` sends `20` back.',
                        '`result` stores the returned value.'
                    ]}
                }, {
                    description: '**Important:** A function without an explicit return value produces `undefined`.',
                    codeExample: {code: `function greet() {
    console.log("Hello!");
}

let result = greet();

console.log(result);`},
                    outputExample: {outputCode: `Hello!
undefined`},
                    explanation: 'The first output comes from `console.log()` inside the function. The second is the function\'s return value.'
                }]
            }
        ]
    }, {
        title: 'Common JavaScript Function Methods and Techniques', definition: 'These techniques are frequently used when working with functions in JavaScript.', lists: [
            {
                title: 'A. `call()` – Call a Function with a Specified `this`', definition: 'The `call()` method invokes a function while explicitly setting its `this` value and passing arguments individually.', example: {
                    syntax: {codeSyntax: `functionName.call(thisValue, argument1, argument2);`},
                    codeExample: {code: `function greet(city) {
    console.log("Hello, " + this.name + " from " + city);
}

const person = {
    name: "John"
};

greet.call(person, "Manila");`},
                    outputExample: {outputCode: `Hello, John from Manila`, explanations: [
                        '`call()` invokes the `greet()` function.',
                        '`person` becomes the function\'s `this` value.',
                        '`"Manila"` is passed as the argument.',
                        '`this.name` accesses the `name` property of `person`.'
                    ]}
                }
            }, {
                title: 'B. `apply()` – Call a Function with Arguments in an Array', definition: 'The `apply()` method invokes a function with a specified `this` value and accepts arguments in an array or array-like object.', example: {
                    syntax: {codeSyntax: `functionName.apply(thisValue, [argument1, argument2]);`},
                    codeExample: {code: `function add(a, b) {
    return a + b;
}

let result = add.apply(null, [10, 20]);

console.log(result);`},
                    outputExample: {outputCode: `30`, explanations: [
                        '`apply()` executes the `add()` function.',
                        '`null` means no specific `this` value is needed.',
                        '`[10, 20]` supplies the arguments as an array.',
                        'The function returns their sum.'
                    ]}
                }
            }, {
                title: 'C. `bind()` – Create a Function with a Fixed `this`', definition: 'The `bind()` method creates a new function with a specified `this` value and optionally pre-supplied arguments. It does not immediately execute the original function.', example: {
                    syntax: {codeSyntax: `const newFunction = functionName.bind(thisValue);`},
                    codeExample: {code: `const person = {
    name: "John"
};

function greet() {
    return "Hello, " + this.name;
}

const newGreet = greet.bind(person);

console.log(newGreet());`},
                    outputExample: {outputCode: `Hello, John`, explanations: [
                        '`bind(person)` creates a new function.',
                        'The new function uses `person` as its `this` value.',
                        '`newGreet()` executes the bound function.'
                    ]}
                }
            }, {
                title: 'D. `setTimeout()` – Execute a Function After a Delay', definition: '`setTimeout()` schedules a function to execute once after a specified delay in milliseconds.', example: {
                    syntax: {codeSyntax: `setTimeout(functionName, delay);`},
                    codeExample: {code: `function showMessage() {
    console.log("Hello after 3 seconds!");
}

setTimeout(showMessage, 3000);`},
                    outputExample: {description: 'Appears after approximately 3 seconds', outputCode: `Hello after 3 seconds!`, explanations: [
                        '`showMessage` is passed as a callback.',
                        '`3000` represents 3,000 milliseconds.',
                        'JavaScript schedules the function to execute after the delay.'
                    ]}
                }
            }, {
                title: 'E. `setInterval()` – Execute a Function Repeatedly', definition: '`setInterval()` schedules a function to execute repeatedly at a specified time interval until it is stopped.', example: {
                    syntax: {codeSyntax: `setInterval(functionName, interval);`},
                    codeExample: {code: `let count = 1;

const timer = setInterval(function() {
    console.log(count);

    count++;

    if (count > 3) {
        clearInterval(timer);
    }
}, 1000);`},
                    outputExample: {description: 'Each number appears approximately one second apart', outputCode: `1\n2\n3`, explanations: [
                        '`setInterval()` repeatedly executes the callback.',
                        '`count++` increases the number.',
                        '`clearInterval(timer)` stops the repeated execution after three numbers.'
                    ]}
                }
            }, {
                title: 'F. `clearTimeout()` – Cancel a Scheduled Function', definition: 'Cancels a function scheduled using `setTimeout()` before it executes.', example: {
                    syntax: {codeSyntax: `clearTimeout(timeoutID);`},
                    codeExample: {code: `const timer = setTimeout(function() {
    console.log("This message will not appear.");
}, 3000);

clearTimeout(timer);

console.log("Timer cancelled.");`},
                    outputExample: {outputCode: `Timer cancelled.`, explanation: 'The timeout is cancelled before the scheduled callback executes.'}
                }
            }, {
                title: 'G. `clearInterval()` – Stop a Repeating Function', definition: 'Stops a repeating function previously scheduled using `setInterval()`.', example: {
                    syntax: {codeSyntax: `clearInterval(intervalID);`},
                    codeExample: {code: `let count = 0;

const timer = setInterval(function() {
    count++;

    console.log(count);

    if (count === 2) {
        clearInterval(timer);
    }
}, 1000);`},
                    outputExample: {outputCode: `1\n2`, explanation: 'The interval is stopped when the counter reaches two.'}
                }
            }
        ]
    }, {
        title: 'JavaScript Higher-Order Functions', definitions: [
            'A higher-order function is a function that accepts another function as an argument, returns a function, or does both.',
            'Higher-order functions are commonly used in array processing, event handling, and functional programming.'
        ], lists: [
            {
                title: 'A. `forEach()` – Execute a Function for Each Array Element', definition: 'Executes a callback function once for every element in an array.', example: {
                    syntax: {codeSyntax: `array.forEach(function(element) {
    // Statements
});`},
                    codeExample: {code: `const fruits = ["Apple", "Banana", "Mango"];

fruits.forEach(function(fruit) {
    console.log(fruit);
});`},
                    outputExample: {outputCode: `Apple
Banana
Mango`, explanations: [
                        '`fruits` is an array.',
                        '`forEach()` processes each element.',
                        '`fruit` represents the current element.',
                        '`console.log()` displays each fruit.'
                    ]}
                }
            }, {
                title: 'B. `map()` – Create a New Array by Transforming Elements', definition: 'Creates a new array containing the results of calling a callback function on every element of the original array.', example: {
                    syntax: {codeSyntax: `const newArray = array.map(function(element) {
    return transformedValue;
});`},
                    codeExample: {code: `const numbers = [1, 2, 3, 4];

const doubled = numbers.map(function(number) {
    return number * 2;
});

console.log(doubled);`},
                    outputExample: {outputCode: `[2, 4, 6, 8]`, explanations: [
                        '`map()` visits every array element.',
                        'Each number is multiplied by two.',
                        'The returned values form a new array.',
                        'The original array remains unchanged.'
                    ]}
                }
            }, {
                title: 'C. `filter()` – Select Elements That Meet a Condition', definition: 'Creates a new array containing only elements that pass a specified condition.', example: {
                    syntax: {codeSyntax: `const newArray = array.filter(function(element) {
    return condition;
});`},
                    codeExample: {code: `const numbers = [10, 15, 20, 25, 30];

const result = numbers.filter(function(number) {
    return number >= 20;
});

console.log(result);`},
                    outputExample: {outputCode: `[20, 25, 30]`, explanations: [
                        '`filter()` examines each number.',
                        '`number >= 20` checks whether the number is at least 20.',
                        'Only matching values are included in the new array.'
                    ]}
                }
            }, {
                title: 'D. `reduce()` – Combine Array Elements into One Result', definition: 'Executes a callback function on each array element and accumulates the values into one final result.', example: {
                    syntax: {codeSyntax: `const result = array.reduce(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, initialValue);`},
                    codeExample: {code: `const numbers = [10, 20, 30, 40];

const total = numbers.reduce(function(sum, number) {
    return sum + number;
}, 0);

console.log(total);`},
                    outputExample: {outputCode: `100`, explanations: [
                        '`sum` stores the accumulated value.',
                        '`number` represents the current array element.',
                        '`0` is the initial accumulator value.',
                        '`reduce()` adds all the numbers into one result.'
                    ]}
                }
            }, {
                title: 'E. `find()` – Find the First Matching Element', definition: 'Returns the first array element that satisfies a specified condition. If no element matches, it returns `undefined`.', example: {
                    syntax: {codeSyntax: `array.find(function(element) {
    return condition;
});`},
                    codeExample: {code: `const numbers = [5, 10, 15, 20];

const result = numbers.find(function(number) {
    return number > 10;
});

console.log(result);`},
                    outputExample: {outputCode: `15`, explanation: 'The first number greater than 10 is 15, so `find()` returns 15 and stops searching.'}
                }
            }, {
                title: 'F. `some()` – Check Whether At Least One Element Matches', definition: 'Checks whether at least one array element satisfies a specified condition.', example: {
                    syntax: {codeSyntax: `array.some(function(element) {
    return condition;
});`},
                    codeExample: {code: `const numbers = [5, 10, 15, 20];

const result = numbers.some(function(number) {
    return number > 18;
});

console.log(result);`},
                    outputExample: {outputCode: `true`, explanation: 'The number 20 satisfies the condition, so `some()` returns `true`.'}
                }
            }, {
                title: 'G. `every()` – Check Whether All Elements Match', definition: 'Checks whether every element in an array satisfies a specified condition.', example: {
                    syntax: {codeSyntax: `array.every(function(element) {
    return condition;
});`},
                    codeExample: {code: `const numbers = [10, 20, 30, 40];

const result = numbers.every(function(number) {
    return number >= 10;
});

console.log(result);`},
                    outputExample: {outputCode: `true`, explanation: 'Every number is greater than or equal to 10, so `every()` returns `true`.'}
                }
            }, {
                title: 'Higher-order function comparison', table: {
                    th: ['Method', 'Purpose', 'Return value'], td: [
                        ['`forEach()`', 'Executes a callback for each element', '`undefined`'],
                        ['`map()`', 'Transforms every element', 'New array'],
                        ['`filter()`', 'Selects matching elements', 'New array'],
                        ['`reduce()`', 'Accumulates elements', 'Single accumulated result'],
                        ['`find()`', 'Finds the first matching element', 'Element or `undefined`'],
                        ['`some()`', 'Checks if at least one element matches', 'Boolean'],
                        ['`every()`', 'Checks if all elements match', 'Boolean']
                    ]
                }
            }
        ]
    }, {
        title: 'Other Important Function Concepts', lists: [
            {
                title: 'A. Function Scope', definition: 'Function scope refers to the accessibility of variables declared inside a function. Variables declared with `let` and `const` inside a function are generally accessible only within that function and its nested scopes.', example: {
                    codeExample: {code: `function displayMessage() {
    let message = "Hello JavaScript!";

    console.log(message);
}

displayMessage();`},
                    outputExample: {outputCode: `Hello JavaScript!`, explanations: [
                        '`message` is declared inside `displayMessage()`.',
                        'It can be accessed inside the function.',
                        'It cannot be accessed outside the function.'
                    ]}
                }
            }, {
                title: 'B. Nested Function', definition: 'A nested function is a function declared inside another function.', example: {
                    codeExample: {code: `function outerFunction() {
    function innerFunction() {
        console.log("Inside inner function");
    }

    innerFunction();
}

outerFunction();`},
                    outputExample: {outputCode: `Inside inner function`, explanations: [
                        '`outerFunction()` is the outer function.',
                        '`innerFunction()` is declared inside it.',
                        'The outer function calls the inner function.'
                    ]}
                }
            }, {
                title: 'C. Closure', definition: 'A closure occurs when an inner function retains access to variables from its outer function\'s scope, even after the outer function has finished executing.', example: {
                    codeExample: {code: `function counter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const increment = counter();

console.log(increment());
console.log(increment());
console.log(increment());`},
                    outputExample: {outputCode: `1\n2\n3`, explanations: [
                        '`counter()` creates a variable named `count`.',
                        'The inner function accesses and modifies `count`.',
                        '`counter()` returns the inner function.',
                        '`increment` stores that returned function.',
                        'The value of `count` is retained between calls.'
                    ]}
                }
            }, {
                title: 'D. Method (Function Inside an Object)', definition: 'A method is a function stored as a property of an object. It is commonly used to define the behavior of an object.', example: {
                    syntax: {codeSyntax: `const objectName = {
    methodName: function() {
        // Statements
    }
};`}, 
                    codeExample: {code: `const person = {
    name: "John",

    greet: function() {
        return "Hello, " + this.name;
    }
};

console.log(person.greet());`},
                    outputExample: {outputCode: `Hello, John`, explanations: [
                        '`person` is an object.',
                        '`name` is an object property.',
                        '`greet` is an object method.',
                        '`this.name` accesses the object\'s `name` property.',
                        '`person.greet()` executes the method.'
                    ]}
                }
            }, {
                title: 'E. Function Returning Another Function', definition: 'A function can return another function as its result. This is a common technique in higher-order programming and closures.', example: {
                    codeExample: {code: `function multiplier(number) {
    return function(value) {
        return value * number;
    };
}

const double = multiplier(2);

console.log(double(5));`},
                    outputExample: {outputCode: `10`, explanations: [
                        '`multiplier(2)` returns an inner function.',
                        'The returned function retains the value of `number`.',
                        '`double(5)` multiplies 5 by 2.',
                        'The result is 10.'
                    ]}
                }
            }
        ]
    }, {
        title: 'JavaScript Function Syntax Quick Reference', definition: 'This section summarizes the most important function syntaxes.', table: {
            th: ['Function concept', 'Syntax'], td: [
                ['Function declaration', '`function greet() { }`'],
                ['Function expression', '`const greet = function() { };`'],
                ['Anonymous function', '`function() { }`'],
                ['Arrow function', '`const greet = () => { };`'],
                ['Single-parameter arrow', '`const greet = name => name;`'],
                ['IIFE', '`(function() { })();`'],
                ['Callback', '`setTimeout(() => { }, 1000);`'],
                ['Recursive function', '`function count() { count(); }`'],
                ['Async function', '`async function getData() { }`'],
                ['Generator function', '`function* numbers() { }`'],
                ['Default parameter', '`function greet(name = "Guest") { }`'],
                ['Rest parameter', '`function add(...numbers) { }`'],
                ['Return statement', '`return value;`'],
                ['Nested function', '`function outer() { function inner() { } }`'],
                ['Object method', '`const obj = { greet() { } };`'],
                ['Closure', '`return function() { };`']
            ]
        }
    }, {
        title: 'JavaScript Function Methods Quick Reference', table: {
            th: ['Method', 'Description'], td: [
                ['`call()`', 'Invokes a function with a specified `this` value and individual arguments.'],
                ['`apply()`', 'Invokes a function with a specified `this` value and an argument array.'],
                ['`bind()`', 'Creates a new function with a specified `this` value.'],
                ['`setTimeout()`', 'Executes a callback after a delay.'],
                ['`setInterval()`', 'Repeatedly executes a callback at an interval.'],
                ['`clearTimeout()`', 'Cancels a scheduled timeout.'],
                ['`clearInterval()`', 'Stops a scheduled interval.'],
                ['`forEach()`', 'Executes a callback for each array element.'],
                ['`map()`', 'Creates a transformed array.'],
                ['`filter()`', 'Creates an array of matching elements.'],
                ['`reduce()`', 'Accumulates array values.'],
                ['`find()`', 'Returns the first matching element.'],
                ['`some()`', 'Checks whether at least one element matches.'],
                ['`every()`', 'Checks whether all elements match.']
            ]
        }
    }, {
        title: 'Complete JavaScript Function Example', definitions: [
            'The following example combines function declarations, parameters, return values, conditions, and function calls.',
            '**Scenario:** A simple grading system that calculates a student\'s average and determines whether the student passed or failed.'
        ], example: {
            codeExample: {code: `function calculateAverage(math, science, english) {

    let average = (math + science + english) / 3;

    return average;
}

function checkGrade(average) {

    if (average >= 75) {
        return "PASSED";
    } else {
        return "FAILED";
    }
}

function displayResult(name, average, status) {

    console.log("Student Name: " + name);
    console.log("Average: " + average);
    console.log("Result: " + status);
}

// Function calls

let studentName = "John";

let average = calculateAverage(85, 90, 80);

let status = checkGrade(average);

displayResult(studentName, average, status);`},
            outputExample: {outputCode: `Student Name: John
Average: 85
Result: PASSED`},
            explanations: [
                '**`calculateAverage()`** - Calculates the average of three subjects.',
                '**`checkGrade()`** - Checks whether the average meets the passing requirement.',
                '**`displayResult()`** - Displays the student\'s information and result.',
                <ol>Program execution:
                    <li>The program declares the student's name.</li>
                    <li>`calculateAverage(85, 90, 80)` calculates the average.</li>
                    <li>The result, `85`, is returned.</li>
                    <li>`checkGrade(85)` checks whether the average is at least 75.</li>
                    <li>The function returns `"PASSED"`.</li>
                    <li>`displayResult()` displays the complete result.</li>
                </ol>,
                <ul>Important concepts demonstrated:
                    <li>Function declaration</li>
                    <li>Parameters and arguments</li>
                    <li>Variable declaration</li>
                    <li>Arithmetic operations</li>
                    <li>Conditional statements</li>
                    <li>Return statements</li>
                    <li>Function invocation</li>
                    <li>Reusability and modular programming</li>
                </ul>
            ]
        }
    }, {
        title: 'Important Differences Between Function Concepts', table: {
            th: ['Concepts', 'Difference'], td: [
                ['Declaration vs. expression', 'Declaration defines a named function; expression creates a function as part of an expression.'],
                ['Regular vs. arrow function', 'Arrow functions have shorter syntax and do not create their own `this`.'],
                ['Parameter vs. argument', 'Parameter is the variable in the definition; argument is the actual value supplied.'],
                ['`return` vs. `console.log()`', '`return` sends a value back; `console.log()` displays a value in the console.'],
                ['Callback vs. higher-order function', 'A callback is passed into another function; a higher-order function accepts or returns a function.'],
                ['Synchronous vs. asynchronous', 'Synchronous operations execute in sequence; asynchronous operations allow other work to proceed while waiting.'],
                ['`call()` vs. `apply()`', 'Both invoke a function; `call()` takes individual arguments while `apply()` takes an array-like argument list.'],
                ['`bind()` vs. `call()`', '`bind()` creates a new function; `call()` invokes the function immediately.'],
                ['`map()` vs. `forEach()`', '`map()` returns a new array; `forEach()` returns `undefined`.'],
                ['`filter()` vs. `find()`', '`filter()` returns all matching elements; `find()` returns only the first match.']
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'A JavaScript function is a reusable block of code.',
            'Functions can accept parameters and arguments.',
            'The `return` statement sends results back to the caller.',
            'Function declarations, expressions, and arrow functions are common ways to define functions.',
            'Callback functions allow functions to be passed to other functions.',
            'Recursive functions call themselves until a stopping condition is reached.',
            'Async functions handle asynchronous operations using Promises and `await`.',
            'Higher-order functions accept or return other functions.',
            'Array methods such as `map()`, `filter()`, and `reduce()` use callbacks to process data.',
            'Closures allow inner functions to retain access to variables in their outer scope.'
        ]
    }, {
        title: 'References', references: [
            '[MDN – JavaScript Functions Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions?utm_source=chatgpt.com) — Function declarations, expressions, arrow functions, generators, and asynchronous functions.',
            '[MDN – JavaScript Functions Guide](https://github.com/mdn/content/blob/main/files/en-us/web/javascript/guide/functions/index.md?utm_source=chatgpt.com) — Function definitions, parameters, return values, and closures.',
            '[MDN – Functions: Reusable Blocks of Code](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions?utm_source=chatgpt.com) — Beginner-friendly function examples and explanations.',
            '[MDN – Function Declaration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function?utm_source=chatgpt.com) — Function declaration syntax and components.',
            '[MDN – Function Expression](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function?utm_source=chatgpt.com) — Anonymous and named function expressions.',
            '[MDN – Calling Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions?utm_source=chatgpt.com) — Arguments, parameters, recursion, and function invocation.'
        ]
    }
];