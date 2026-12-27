import { type Components } from "../../../../components/Documentation"

export const JSVariables: Components[] = [
    {
        title: 'What is JavaScript Variables?', definitions: [
            'A **JavaScript variable** is a named container used to store, reference, and manage data in a program. Variables allow developers to save information and use or modify it throughout the execution of a program.',
            <ul>In JavaScript, variables can store different types of values, including:
                <li>Strings – text values.</li>
                <li>Numbers – numeric values.</li>
                <li>Booleans – `true` or `false`.</li>
                <li>Arrays – collections of values.</li>
                <li>Objects – collections of related properties and values.</li>
                <li>Other JavaScript values, such as functions and `null`.</li>
            </ul>,
            <ul>JavaScript provides three commonly used keywords for declaring variables:
                <li><code>var</code></li>
                <li><code>let</code></li>
                <li><code>const</code></li>
            </ul>,
            'These keywords differ in terms of scope, reassignment, and redeclaration.'
        ], example: {
            syntax: {codeSyntax: `keyword variableName = value;`, explanations: [
                '**`let`** - Keyword used to declare a variable.',
                '**`name`** - Variable name or identifier.',
                '**`=`** - Assignment operator that assigns a value.',
                '**`"John"`** - Value stored in the variable.',
                '**`;`** - Semicolon marking the end of the statement.'
            ]}, codeExamples: [{
                code: `let name = "John";`, 
                explanation: 'The statement creates a variable named `name` and assigns the string value `"John"` to it. The value is stored for later use but is not automatically displayed.'
            }, {description: 'To display the value, use', code: `console.log(name);`}],
            outputExample: {outputCode: `John`}
            
        }
    }, {
        title: 'Types of JavaScript Variable Declarations', definition: 'JavaScript has three traditional variable declaration keywords: `var`, `let`, and `const`.', lists: [
            {
                title: 'A. `var` – Variable Declaration', definitions: [
                    '`var` is a JavaScript keyword used to declare a variable that can be reassigned. It is function-scoped or globally scoped, depending on where it is declared.',
                    'It is an older way of declaring variables and is generally less preferred in modern JavaScript because of its scope and redeclaration behavior.'
                ], examples: [{
                    syntax: {codeSyntax: `var variableName = value;`}, 
                    codeExample: {code: `var name = "John";\n\nconsole.log(name);`},
                    outputExample: {outputCode: `John`}, explanations: [
                        '`var` declares a variable.',
                        '`name` is the identifier.',
                        '`"John"` is the assigned string value.',
                        '`console.log()` displays the value stored in the variable.'
                    ]
                }, {
                    description: 'Reassigning a Variable',
                    codeExample: {code: `var age = 18;\n\nage = 20;\n\nconsole.log(age);`},
                    outputExample: {outputCode: `20`}, 
                    explanation: 'The variable `age` initially stores `18`. Its value is then changed to `20`. Since `var` allows reassignment, JavaScript displays `20`.'
                }]
            }, {
                title: 'B. `let` – Block-Scoped Variable Declaration', definitions: [
                    '`let` is a JavaScript keyword used to declare a variable whose value can be reassigned. It is block-scoped, meaning it can only be accessed within the block where it is declared and its nested blocks.',
                    'It is commonly used when a variable\'s value needs to change during program execution.'
                ], examples: [{
                    syntax: {codeSyntax: `let variableName = value;`}, 
                    codeExample: {code: `let score = 85;console.log(score);`},
                    outputExample: {outputCode: `85`}, explanations: [
                        '`let` declares the variable.',
                        '`score` is the variable name.',
                        '`85` is the assigned numeric value.',
                        '`console.log(score)` displays the stored value.'
                    ]
                }, {
                    description: 'Changing the Variable Value',
                    codeExample: {code: `let score = 85;\n\nscore = 95;\n\nconsole.log(score);`},
                    outputExample: {outputCode: `95`}, 
                    explanation: 'The variable initially contains `85`. The assignment statement changes its value to `95`. The updated value is displayed.'
                }]
            }, {
                title: 'C. `const` – Constant Variable Declaration', definitions: [
                    '`const` is a JavaScript keyword used to declare a block-scoped variable that cannot be reassigned after initialization.',
                    'It is commonly used when the variable identifier should continue referencing the same value or object.'
                ], examples: [{
                    syntax: {codeSyntax: `const variableName = value;`}, 
                    codeExample: {code: `const country = "Philippines";\n\nconsole.log(country);`},
                    outputExample: {outputCode: `Philippines`}, explanations: [
                        '`const` declares a constant variable.',
                        '`country` is the variable name.',
                        '`"Philippines"` is its assigned value.',
                        '`console.log()` displays the value.'
                    ]
                }, {
                    description: 'Attempting to Reassign a Constant',
                    codeExample: {code: `const country = "Philippines";\n\ncountry = "Japan";\n\nconsole.log(country);`},
                    outputExample: {outputCode: `TypeError: Assignment to constant variable.`}, 
                    explanation: 'The variable `country` was declared using `const`. JavaScript does not allow its identifier to be reassigned after initialization. Therefore, the assignment produces an error.'
                }, {
                    description: '**Important:** `const` prevents reassignment of the variable, but it does not make the contents of an array or object immutable.',
                    codeExample: {code: `const student = {
    name: "John"
};

student.name = "Mark";

console.log(student.name);`},
                    outputExample: {outputCode: `Mark`},
                    explanation: 'The object property can be changed even though the variable was declared using `const`.'
                }]
            }, 
        ]
    }, {
        title: 'Comparison of `var`**, `let`**, and `const`', definition: 'The three keywords have different characteristics.', table: {
            th: ['Feature', '`var`', '`let`', '`const`'], td: [
                ['Can declare a variable', 'Yes', 'Yes', 'Yes'],
                ['Can reassign value', 'Yes', 'Yes', 'No'],
                ['Can redeclare in same scope', 'Yes', 'No', 'No'],
                ['Scope', 'Function', 'Block', 'Block'],
                ['Must initialize immediately', 'No', 'No', 'Yes'],
                ['Hoisting behavior', 'Initialized as `undefined`', 'Temporal Dead Zone', 'Temporal Dead Zone']
            ]
        }, lists: [{example: {
            description: 'reassignment and redeclaration', codeExample: {code: `// var
var age = 18;
var age = 20;

// let
let score = 85;
score = 95;

// const
const PI = 3.1416;`}, explanations: [
                '`var age = 20` is allowed because `var` permits redeclaration.',
                '`score = 95` is allowed because `let` permits reassignment.',
                '`PI = 4` would produce an error because `const` does not permit reassignment.',
                'Declaring `let score` or `const PI` again in the same scope would produce a syntax error.',
                '**Recommendation:** Use `const` by default when reassignment is unnecessary, and use `let` when the value needs to change. Avoid using `var` in most modern JavaScript applications.'
            ]
        }}]
    }, {
        title: 'Declaring Variables Without Assigning Values', definition: 'A variable can be declared without immediately assigning a value. When a variable declared with `var` or `let` has no initial value, JavaScript automatically assigns `undefined`.',
        examples: [{
            syntax: {codeSyntax: `let variableName;\n// or\nvar variableName;`},
            codeExample: {code: `let name;\n\nconsole.log(name);`},
            outputExample: {outputCode: `undefined`}, explanations: [
                '`let name` declares a variable.',
                'No value is assigned to it.',
                'JavaScript automatically initializes it with `undefined`.',
                '`console.log(name)` displays `undefined`.'
            ]
        }, {
            description: '**Important:** A `const` variable must be initialized when declared.',
            codeExamples: [
                {description: 'Incorrect', code: `const name;`, explanation: '**Output:** SyntaxError: Missing initializer in const declaration'},
                {description: 'Correct', code: `const name = "John";`}
            ]
        }]
    }, {
        title: 'Declaring Multiple Variables', definition: 'JavaScript allows developers to declare multiple variables in a single statement using commas to separate their declarations.', 
        examples: [{
            syntax: {codeSyntax: `let variable1 = value1,
    variable2 = value2,
    variable3 = value3;`}, 
            codeExample: {code: `let name = "John",
    age = 20,
    course = "BSIT";

console.log(name);
console.log(age);
console.log(course);`},
            outputExample: {outputCode: `John\n20\nBSIT`}, 
            explanation: <ul>Three variables are declared in one statement:
                <li>`name` stores `"John"`.</li>
                <li>`age` stores `20`.</li>
                <li>`course` stores `"BSIT"`.</li>
            </ul>
        }, {
            description: 'Each variable stores a separate value and can be accessed independently.',
            codeExample: {description: 'You can also declare them separately', code: `let name = "John";
let age = 20;
let course = "BSIT";`}, explanation: 'Both approaches are valid.'
        }]
    }, {
        title: 'Variable Naming Rules', definitions: [
            'A variable name, also called an identifier, is the name used to identify and access a variable in JavaScript.',
            'JavaScript follows specific rules when naming variables.'
        ], table: {
            caption: 'Rules for naming variables', th: ['Rule', 'Description', 'Example'], td: [
                ['Must start with a letter, `_`, or `$`', 'The first character must follow the identifier rules.', '`name`, `_age`, `$price`'],
                ['Cannot start with a number', 'Numbers are allowed after the first character.', '`student1`'],
                ['No spaces', 'Use camelCase or underscores instead.', '`firstName`'],
                ['Case-sensitive', 'Uppercase and lowercase letters are different.', '`age` and `Age`'],
                ['Cannot use reserved keywords', 'JavaScript keywords cannot be used as identifiers.', 'Avoid `let let = 10;`'],
                ['Can contain numbers', 'Numbers may appear after the first character.', '`score100`']
            ]
        }, lists: [
            {example: {
                codeExamples: [
                    {description: 'Valid variable names', code: `let name = "John";
let studentAge = 20;
let _score = 95;
let $price = 100;
let student1 = "Mark";`},
                    {description: 'Invalid variable names', code: `let 1name = "John";
let student age = 20;
let let = 10;`}
                ], explanations: [
                    '`1name` is invalid because it starts with a number.',
                    '`student age` is invalid because variable names cannot contain spaces.',
                    '`let` is invalid because it is a reserved JavaScript keyword.'
                ]
            }}
        ]
    }, {
        title: 'Common JavaScript naming conventions', lists: [
            {
                title: 'Camel Case', definition: 'The first word starts with a lowercase letter, and succeeding words start with uppercase letters.', example: {
                    codeExample: {code: `let firstName = "John";
let studentAge = 20;
let totalAmount = 500;`},
                }
            }, {
                title: 'Pascal Case', definition: 'Each word starts with an uppercase letter. This convention is commonly used for class names rather than ordinary variables.', example: {
                    codeExample: {code: `let StudentName = "John";
let TotalAmount = 500;`},
                }
            }, {
                title: 'Snake Case', definition: 'Words are separated by underscores.', example: {
                    codeExample: {code: `let first_name = "John";
let student_age = 20;`},
                    explanation: '**Recommendation:** Use camelCase for ordinary JavaScript variables because it is the most common convention in JavaScript code.'
                }
            }
        ]
    }, {
        title: 'JavaScript Variable Scope', definitions: [
            'Variable scope refers to the area of a program where a variable can be accessed or used.',
            'JavaScript has several types of scope.'
        ], lists: [
            {
                title: 'A. Global Scope', definition: 'A variable declared outside functions and blocks is generally available throughout its applicable script or module scope.', example: {
                    codeExample: {code: `let name = "John";

function displayName() {
    console.log(name);
}

displayName();`},
                    outputExample: {outputCode: `John`}, 
                    explanation: 'The variable `name` is declared outside the function. Therefore, the function can access it.'
                }
            }, {
                title: 'B. Function Scope', definition: 'A variable declared inside a function using `var` is accessible within that function and its nested functions.', example: {
                    codeExample: {code: `function displayAge() {
    var age = 20;

    console.log(age);
}

displayAge();`},
                    outputExample: {outputCode: `20`}, explanations: [
                        'The variable `age` is declared inside `displayAge()`. It can be accessed within that function.',
                        'Trying to access it outside the function results in a `ReferenceError`.'
                    ]
                }
            }, {
                title: 'C. Block Scope', definition: 'Block scope refers to variables declared inside a pair of curly braces `{ }` using `let` or `const`.', 
                examples: [{
                    codeExample: {code: `if (true) {
    let score = 95;

    console.log(score);
}`},
                    outputExample: {outputCode: `95`}, 
                    explanation: 'The variable `score` is declared inside the `if` block. It can be accessed inside that block but not outside it.'
                }, {
                    description: 'Accessing a Variable Outside Its Block',
                    codeExample: {code: `if (true) {
    let score = 95;
}

console.log(score);`},
                    outputExample: {outputCode: `ReferenceError: score is not defined`},
                    explanation: 'The variable `score` exists only inside the `if` block. Therefore, accessing it outside the block causes an error.'
                }]
            }, {
                title: 'Scope comparison', table: {
                    th: ['Scope', '`var`', '`let`', '`const`'], td: [
                        ['Global', 'Yes', 'Yes', 'Yes'],
                        ['Function', 'Yes', 'Yes', 'Yes'],
                        ['Block', 'No', 'Yes', 'Yes']
                    ], explanation: 'Scope behavior depends on where a declaration is placed. Top-level declarations in JavaScript modules are module-scoped rather than properties of the global object.'
                }
            }
        ]
    }, {
        title: 'JavaScript Variables and Data Types', definitions: [
            'JavaScript variables can store different types of data. JavaScript is dynamically typed, which means a variable can be assigned values of different types during program execution.'
        ], examples: [{
            codeExample: {code: `let name = "John";
let age = 20;
let isStudent = true;
let address = null;
let course = ["HTML", "CSS", "JavaScript"];

console.log(name);
console.log(age);
console.log(isStudent);
console.log(address);
console.log(course);`},
            outputExample: {outputCode: `John
20
true
null
["HTML", "CSS", "JavaScript"]`, explanations: [
                '`name` stores a string.',
                '`age` stores a number.',
                '`isStudent` stores a Boolean.',
                '`address` stores `null`.',
                '`course` stores an array of strings.'
            ]}, explanation: 'The same variable declaration keywords can be used for different data types.'
        }, {
            description: 'Checking the data type using `typeof` - JavaScript provides the `typeof` operator to identify the type of a value.', 
            syntax: {description: '', codeSyntax: `typeof variableName;`},
            codeExample: {code: `let name = "John";
let age = 20;
let isStudent = true;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);`},
            outputExample: {outputCode: `string\nnumber\nboolean`},
            explanation: 'The `typeof` operator identifies the data type of each variable.'
        }]
    }, {
        title: 'Reassigning Variable Values', definitions: [
            'Reassignment means giving an already-declared variable a new value.',
            'This operation is permitted with `var` and `let`, but not with `const`.'
        ], example: {
            syntax: {codeSyntax: `variableName = newValue;`}, 
            codeExample: {code: `let color = "Red";

console.log(color);

color = "Blue";

console.log(color);`},
            outputExample: {outputCode: `Red\nBlue`, explanations: [
                'The variable `color` initially stores `"Red"`.',
                'The first `console.log()` displays `"Red"`.',
                'The reassignment statement changes its value to `"Blue"`.',
                'The second `console.log()` displays `"Blue"`.'
            ]}, explanation: 'The variable keeps the same name but stores a different value.'
        }
    }, {
        title: 'JavaScript Variable Hoisting', definitions: [
            'Hoisting is JavaScript\'s behavior of processing variable and function declarations before executing the code within their respective scopes.',
            'However, `var`, `let`, and `const` behave differently when accessed before their declaration.'
        ], examples: [
            {
                description: 'Hoisting with `var`',
                codeExample: {code: `console.log(age);\n\nvar age = 20;`},
                outputExample: {outputCode: `undefined`}, 
                explanation: 'The `var` declaration is processed before code execution, but its assigned value is not. Therefore, accessing `age` before its assignment returns `undefined`.'
            }, {
                description: 'Hoisting with `let`',
                codeExample: {code: `console.log(age);\n\nlet age = 20;`},
                outputExample: {outputCode: `ReferenceError: Cannot access 'age' before initialization`}, 
                explanation: 'A `let` declaration cannot be accessed before its initialization. This period is called the **Temporal Dead Zone (TDZ)**.'
            }, {
                description: 'Hoisting with `const`',
                codeExample: {code: `console.log(PI);\n\nconst PI = 3.1416;`},
                outputExample: {outputCode: `ReferenceError: Cannot access 'PI' before initialization`}, 
                explanation: 'Like `let`, `const` cannot be accessed before its declaration is initialized.'
            }
        ]
    }, {
        title: 'Variable Destructuring', definitions: [
            'Destructuring is a JavaScript feature that allows developers to extract values from arrays or properties from objects and assign them to individual variables.',
            'There are two common types of destructuring.'
        ], examples: [
            {
                description: 'Array Destructuring', 
                codeExample: {code: `const colors = ["Red", "Blue", "Green"];

const [first, second, third] = colors;

console.log(first);
console.log(second);
console.log(third);`},
                outputExample: {outputCode: `Red\nBlue\nGreen`}, 
                explanations: [
                    '`colors` contains three elements.',
                    '`first` receives the first element.',
                    '`second` receives the second element.',
                    '`third` receives the third element.'
                ]
            }, {
                description: 'Object Destructuring', 
                codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

const { name, age, course } = student;

console.log(name);
console.log(age);
console.log(course);`},
                outputExample: {outputCode: `John\n20\nBSIT`}, 
                explanation: 'Object destructuring extracts the specified properties from the `student` object and assigns their values to variables with matching names.'
            }
        ]
    }, {
        title: 'Complete JavaScript Variable Example', definition: '**Scenario:** Create a student information program that stores and displays student details.', example: {
            codeExample: {code: `// Declare variables
const school = "ABC University";

let studentName = "John";
let age = 20;
let course = "BSIT";
let grade = 90;
let isEnrolled = true;

// Display student information
console.log("STUDENT INFORMATION");
console.log("--------------------");

console.log("School:", school);
console.log("Name:", studentName);
console.log("Age:", age);
console.log("Course:", course);
console.log("Grade:", grade);
console.log("Enrolled:", isEnrolled);

// Update student's grade
grade = 95;

console.log("Updated Grade:", grade);`, explanations: [
                '**`const school`** - Declares a constant for the school name.',
                '**`let studentName`** - Declares a variable containing the student\'s name.',
                '**`let age`** - Stores the student\'s age.   ',
                '**`let course`** - Stores the student\'s course.',
                '**`let grade`** - Stores the student\'s grade. ',
                '**`let isEnrolled`** - Stores a Boolean value indicating enrollment.',
                '**`console.log()`** - Displays the stored information.',
                '**`grade = 95`** - Updates the student\'s grade.'
            ]},
            outputExample: {outputCode: `STUDENT INFORMATION
--------------------
School: ABC University
Name: John
Age: 20
Course: BSIT
Grade: 90
Enrolled: true
Updated Grade: 95`}, 
            explanation: 'This example demonstrates how JavaScript variables store different data types, display information, and allow values to be updated.'
        }
    }, {
        title: 'JavaScript Variable Syntax Cheat Sheet', definition: 'A quick reference for commonly used variable operations:', table: {
            th: ['Operation', 'Syntax'], td: [
                ['Declare using `var`', '`var name;`'],
                ['Declare using `let`', '`let name;`'],
                ['Declare using `const`', '`const name = "John";`'],
                ['Initialize variable', '`let age = 20;`'],
                ['Reassign variable', '`age = 21;`'],
                ['Declare multiple variables', '`let a = 1, b = 2;`'],
                ['Display variable', '`console.log(name);`'],
                ['Check data type', '`typeof name;`'],
                ['Array destructuring', '`const [a, b] = array;`'],
                ['Object destructuring', '`const {name} = student;`'],
                ['Declare without value', '`let score;`'],
                ['Check value', '`console.log(score);`']
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'A variable is a named storage reference used to work with data in JavaScript.',
            'JavaScript traditionally uses three main declaration keywords: `var`, `let`, and `const`.',
            '`var` is function-scoped and allows reassignment and redeclaration.',
            '`let` is block-scoped and allows reassignment but not redeclaration in the same scope.',
            '`const` is block-scoped and does not allow reassignment.',
            'Variables can store different data types, including strings, numbers, Booleans, arrays, and objects.',
            '`console.log()` displays variable values in the console.',
            '`typeof` identifies the type of a value.',
            'Scope determines where a variable can be accessed.',
            'Hoisting describes how JavaScript processes declarations before executing code.',
            'Destructuring allows values to be extracted from arrays and objects.',
            'CamelCase is a commonly used naming convention for JavaScript variables.'
        ]
    }, {
        title: 'References', references: [
            'MDN Web Docs – [JavaScript: Grammar and Types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types?utm_source=chatgpt.com)',
            'MDN – [JavaScript Language Overview](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Language_overview?utm_source=chatgpt.com)',
            'MDN – [let Declaration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let?utm_source=chatgpt.com)',
            'MDN – [var Declaration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var?utm_source=chatgpt.com)',
            'MDN – [const Declaration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const?utm_source=chatgpt.com)',
            'MDN – [JavaScript Variables Tutorial](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables?utm_source=chatgpt.com)',
            'MDN – [JavaScript Hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting?utm_source=chatgpt.com)'
        ]
    }
]