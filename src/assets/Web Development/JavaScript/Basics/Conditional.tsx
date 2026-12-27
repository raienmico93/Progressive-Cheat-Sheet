import { type Components } from "../../../../components/Documentation"

export const JSConditional: Components[] = [
    {
        title: 'What is JavaScript Conditionals?', definitions: [
            '**JavaScript Conditionals** are programming statements and operators that allow a program to make decisions based on whether a specified condition is true or false.',
            'They control the flow of program execution by determining which block of code should run depending on the result of a condition.',
            <ul>Conditionals are commonly used when:
                <li>Checking whether a user is eligible for something.</li>
                <li>Determining whether a number is positive, negative, or zero.</li>
                <li>Checking whether a student passed or failed.</li>
                <li>Displaying different messages depending on user input.</li>
                <li>Selecting an action based on a particular value.</li>
            </ul>,
            <ul><strong>Example of a real-life situation</strong>: A student receives a grade of 85. The program checks whether the grade is at least 75.
                <li>If the grade is 75 or higher, display "Passed."</li>
                <li>Otherwise, display "Failed."</li>
            </ul>,
            'JavaScript uses conditional statements and operators to implement this decision-making process.'
        ]
    }, {
        title: 'Types of JavaScript Conditionals', definition: 'JavaScript has several ways to implement conditional logic:', definitionsOrderly: [
            '`if` statement',
            '`if...else` statement',
            '`if...else if...else` statement',
            'Nested `if` statement',
            '`switch` statement',
            'Ternary (conditional) operator'
        ], lists: [
            {
                title: 'A. `if` Statement', definitions: [
                    'The `if` statement executes a specific block of code only when the given condition evaluates to `true`.',
                    'If the condition is false, the code inside the `if` block is skipped.'
                ], example: {
                    syntax: {codeSyntax: `if (condition) {
    // Code to execute if condition is true
}`, explanations: [
                        '**`if`** - Keyword that starts the conditional statement.',
                        '**`( )`** - Parentheses containing the condition.',
                        '**`condition`** - Expression evaluated as true or false (or another truthy/falsy value).',
                        '**`{ }`** - Curly braces that define the code block.',
                        '**Statement** - Code executed when the condition is true.'
                    ]}, codeExample: {code: `let age = 18;\n\nif (age >= 18) {\n    console.log("You are eligible.");\n}`, explanations: [
                        'The variable `age` stores the value `18`.',
                        'The condition `age >= 18` checks whether the age is greater than or equal to 18.',
                        'Since the condition is true, JavaScript executes the code inside the `if` block.',
                        'The program displays `"You are eligible."`'
                    ]}, outputExample: {outputCode: `You are eligible.`},
                    explanation: 'If `age` were 15, nothing would be displayed because the condition would be false.'
                }
            }, {
                title: 'B. `if...else` Statement', definitions: [
                    'The `if...else` statement executes one block of code if a condition is true and another block if the condition is false.',
                    'It is used when a program needs to choose between two possible outcomes.'
                ], example: {
                    syntax: {codeSyntax: `if (condition) {
    // Code if condition is true
} else {
    // Code if condition is false
}`, explanations: [
                        '**`if`** - Checks the specified condition.',
                        '**`condition`** - Determines which block will execute.',
                        '**First `{ }`** - Contains the code executed when the condition is true.',
                        '**`else`** - Defines the alternative when the condition is false.',
                        '**Second `{ }`** - Contains the code executed when the condition is false.'
                    ]}, codeExample: {code: `let number = 7;

if (number % 2 === 0) {
    console.log("Even number");
} else {
    console.log("Odd number");
}`},
                    outputExample: {outputCode: `Odd number`},
                    explanations: [
                        'The variable `number` contains `7`.',
                        'The `%` operator calculates the remainder after division.',
                        '`7 % 2` produces `1`.',
                        'The condition `number % 2 === 0` is false.',
                        'Therefore, JavaScript executes the `else` block and displays `"Odd number"`.'
                    ]
                }
            }, {
                title: 'C. `if...else if...else` Statement', definitions: [
                    'The `if...else if...else` statement allows a program to evaluate multiple conditions and execute the code block associated with the first condition that evaluates to true.',
                    'It is useful when a program needs to choose from three or more possible outcomes.'
                ], example: {
                    syntax: {codeSyntax: `if (condition1) {
    // Code if condition1 is true
} else if (condition2) {
    // Code if condition2 is true
} else if (condition3) {
    // Code if condition3 is true
} else {
    // Code if all conditions are false
}`, explanations: [
                        '**`if`** - Evaluates the first condition.',
                        '**`condition1`** - First condition to check.',
                        '**`else if`** - Introduces another condition if the previous condition was false.',
                        '**`condition2`** - Second condition to check.',
                        '**Additional `else if`** - Allows more conditions to be evaluated.',
                        '**`else`** - Executes when all preceding conditions are false.',
                        '**`{ }`** - Defines the code blocks for each condition.'
                    ]}, codeExample: {code: `let grade = 85;

if (grade >= 90) {
    console.log("Excellent");
} else if (grade >= 80) {
    console.log("Very Good");
} else if (grade >= 75) {
    console.log("Passed");
} else {
    console.log("Failed");
}`},
                    outputExample: {outputCode: `Very Good`, explanations: [
                        'The variable `grade` stores `85`.',
                        'JavaScript checks whether `grade >= 90`. This is false.',
                        'It checks whether `grade >= 80`. This is true.',
                        'JavaScript executes the corresponding block and displays `"Very Good"`.',
                        'The remaining conditions are skipped.'
                    ]}, explanation: '**Important:** JavaScript stops checking the remaining branches after finding the first true condition. Therefore, condition order matters.'
                }
            }, {
                title: 'D. Nested `if` Statement', definitions: [
                    'A nested `if` statement is an `if` statement placed inside another `if` statement.',
                    'It is used when a second condition should only be checked after the first condition has been satisfied.'
                ], example: {
                    syntax: {codeSyntax: `if (condition1) {
    if (condition2) {
        // Code if both conditions are true
    }
}`, explanations: [
                        '**Outer `if`** - Checks the first condition.',
                        '**`condition1`** - Determines whether the inner condition can be checked.',
                        '**Inner `if`** - Checks another condition inside the outer block.',
                        '**`condition2`** - Determines whether the inner code executes.',
                        '**Nested `{ }`** - Defines the inner and outer code blocks.'
                    ]}, codeExample: {code: `let age = 20;
let hasID = true;

if (age >= 18) {
    if (hasID === true) {
        console.log("Access granted.");
    }
}`},
                    outputExample: {outputCode: `Access granted.`, explanations: [
                        'The variable `age` contains `20`.',
                        'The outer condition checks whether the age is at least 18. It is true.',
                        'JavaScript enters the outer block.',
                        'The inner condition checks whether `hasID` is true.',
                        'Since both conditions are true, the program displays `"Access granted."`'
                    ]}, explanation: 'If the outer condition were false, JavaScript would not execute the inner `if` statement.'
                }
            }, {
                title: 'E. `switch` Statement', definitions: [
                    'The `switch` statement evaluates an expression and compares its value against several possible cases. When a matching case is found, the corresponding block of code is executed.',
                    'It is useful when a program needs to select one action from multiple specific values.'
                ], example: {
                    syntax: {codeSyntax: `switch (expression) {
    case value1:
        // Code if expression matches value1
        break;
    case value2:
        // Code if expression matches value2
        break;
    case value3:
        // Code if expression matches value3
        break;
    default:
        // Code if no case matches
}`, explanations: [
                        '**`switch`** - Keyword that starts the switch statement.',
                        '**`(expression)`** - Value that JavaScript evaluates.',
                        '**`case`** - Defines a possible matching value.',
                        '**`value`** - Value compared against the expression.',
                        '**`:`** - Separates the case value from its statements.',
                        '**`break`** - Stops execution of the switch statement.',
                        '**`default`** - Executes when no case matches.',
                        '**`{ }`** - Contains the switch cases and their code blocks.'
                    ]}, codeExample: {code: `let day = 3;\n
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("Invalid day");
}`},
                    outputExample: {outputCode: `Wednesday`, explanations: [
                        'The variable `day` contains the value `3`.',
                        'JavaScript evaluates the switch expression.',
                        'It compares `3` against each case.',
                        '`case 3` matches the expression.',
                        'The program displays `"Wednesday"`.',
                        'The `break` statement stops the switch statement.'
                    ]}, explanation: '**Important:** Without `break`, JavaScript may continue executing subsequent cases. This behavior is called *fall-through*.'
                }
            }, {
                title: 'F. Ternary Operator (**`? :`**)', definitions: [
                    'The ternary operator, also called the conditional operator, is a shorthand way of writing a simple `if...else` statement.',
                    'It evaluates a condition and returns one of two expressions depending on whether the condition is true or false.',
                    'It is called a ternary operator because it uses three operands.'
                ], examples: [{
                    syntax: {codeSyntax: `condition ? expressionIfTrue : expressionIfFalse;`, explanations: [
                        '**`condition`** - Expression evaluated as true or false.',
                        '**`?`** - Separates the condition from the true expression.',
                        '**`expressionIfTrue`** - Value or expression selected if the condition is true.',
                        '**`:`** - Separates the true expression from the false expression.',
                        '**`expressionIfFalse`** - Value or expression selected if the condition is false.'
                    ]}, codeExample: {code: `let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);`},
                    outputExample: {outputCode: `Adult`, explanations: [
                        'The variable `age` stores `20`.',
                        'The condition `age >= 18` evaluates to true.',
                        'JavaScript selects `"Adult"` because the condition is true.',
                        'The selected value is stored in `result`.',
                        '`console.log()` displays `"Adult"`.'
                    ]}
                }, {
                    description: 'Equivalent `if...else` statement', codeExample: {code: `let age = 20;
let result;\n
if (age >= 18) {\n    result = "Adult";\n} else {\n    result = "Minor";\n}\n
console.log(result);`},
                    explanation: 'Both examples produce the same output.'
                }]
            }
        ]
    }, {
        title: 'JavaScript Operators Used in Conditions', definition: 'Conditional statements commonly use comparison and logical operators to evaluate expressions.', lists: [
            {
                title: 'A. Comparison Operators', definition: 'Comparison operators compare two values and produce a Boolean result: `true` or `false`.', example: {
                    codeExample: {code: `let x = 10;
let y = 5;

console.log(x > y);
console.log(x === y);
console.log(x !== y);`},
                    outputExample: {outputCode: `true\nfalse\ntrue`, explanations: [
                        '`x > y` checks whether 10 is greater than 5.',
                        '`x === y` checks whether 10 is strictly equal to 5.',
                        '`x !== y` checks whether 10 is strictly different from 5.'
                    ]}, explanation: '**Note:** Prefer `===` and `!==` when comparing values because they check both value and data type.'
                }, table: {
                    th: ['Operator', 'Name', 'Example', 'Result'], td: [
                        ['`==`', 'Equal value', '`5 == "5"`', '`true`'],
                        ['`===`', 'Strict equality', '`5 === "5"`', '`false`'],
                        ['`!=`', 'Not equal', '`5 != 3`', '`true`'],
                        ['`!==`', 'Strict not equal', '`5 !== "5"`', '`true`'],
                        ['`>`', 'Greater than', '`10 > 5`', '`true`'],
                        ['`<`', 'Less than', '`3 < 8`', '`true`'],
                        ['`>=`', 'Greater than or equal', '`10 >= 10`', '`true`'],
                        ['`<=`', 'Less than or equal', '`4 <= 2`', '`false`']
                    ]
                }
            }, {
                title: 'B. Logical Operators', definition: 'Logical operators combine or reverse conditions to determine whether an expression evaluates to true or false.', 
                examples: [{
                    description: 'AND (`&&`)', 
                    codeExample: {code: `let age = 20;
let hasID = true;

if (age >= 18 && hasID === true) {
    console.log("Requirements satisfied.");
}`},
                    outputExample: {outputCode: `Requirements satisfied.`},
                    explanations: [
                        <ul>Both conditions must be true:
                            <li>{'`age >= 18` is true.'}</li>
                            <li>`hasID === true` is true.</li>
                        </ul>,
                        'Therefore, the code inside the `if` statement executes.'
                    ]
                }, {
                    description: 'OR (`||`)', 
                    codeExample: {code: `let isStudent = true;
let isTeacher = false;

if (isStudent || isTeacher) {
    console.log("School member.");
}`},
                    outputExample: {outputCode: `School member.`},
                    explanation: 'The OR operator requires at least one condition to be true. Since `isStudent` is true, the statement executes.'
                }, {
                    description: 'NOT (`!`)', 
                    codeExample: {code: `let isRaining = false;

if (!isRaining) {
    console.log("The weather is clear.");
}`},
                    outputExample: {outputCode: `The weather is clear.`},
                    explanation: 'The NOT operator reverses the Boolean value. Since `isRaining` is false, `!isRaining` becomes true.'
                }], table: {
                    th: ['Operator', 'Name', 'Description'], td: [
                        ['`&&`', 'AND', 'True only when both conditions are true.'],
                        ['`||`', 'OR', 'True when at least one condition is true.'],
                        ['`!`', 'NOT', 'Reverses a Boolean value.']
                    ]
                }
            }
        ]
    }, {
        title: 'Truthy and Falsy Values', definition: 'JavaScript uses truthy and falsy values when evaluating conditions.', lists: [
            {
                title: 'Truthy values', definitions: [
                    '**Truthy values** are values treated as true in a Boolean context.',
                    <ul><li>"Hello"</li><li>0</li><li>"false"</li><li>1</li><li>-5</li><li>[]</li><li>{}</li></ul>
                ]
            }, {
                title: 'Falst Values', definitions: [
                    '**Falsy values** are values treated as false in a Boolean context.',
                    <ul><li>`false`</li><li>`0`</li><li>`-0`</li><li>`""`</li><li>`null`</li><li>`undefined`</li><li>`NaN`</li><li>`0n`</li></ul>
                ]
            }, {example: {
                codeExample: {code: `let username = "";

if (username) {
    console.log("Username provided.");
} else {
    console.log("Username is empty.");
}`},
                outputExample: {outputCode: `Username is empty.`},
                explanation: 'The variable `username` contains an empty string. An empty string is falsy, so JavaScript executes the `else` block.'
            }}
        ]
    }, {
        title: 'JavaScript Conditional Cheat Sheet', definition: 'This table provides a quick reference to the different conditional structures.', table: {
            th: ['Conditional', 'Main purpose', 'Syntax'], td: [
                ['`if`', 'Execute code when true', '`if (condition) { }`'],
                ['`if...else`', 'Choose between two outcomes', '`if (condition) { } else { }`'],
                ['`if...else if...else`', 'Evaluate multiple conditions', '`if (c1) { } else if (c2) { } else { }`'],
                ['Nested `if`', 'Check a condition inside another condition', '`if (c1) { if (c2) { } }`'],
                ['`switch`', 'Match one expression against several cases', '`switch (value) { case x: break; }`'],
                ['Ternary', 'Short form of `if...else`', '`condition ? trueValue : falseValue`']
            ]
        }
    }, {
        title: 'Differences Between JavaScript Conditionals', table: {
            th: ['Type', 'Number of choices', 'Best use'], td: [
                ['`if`', 'One condition', 'Running code only when a condition is true.'],
                ['`if...else`', 'Two outcomes', 'Choosing between two alternatives.'],
                ['`if...else if...else`', 'Multiple outcomes', 'Checking ranges or multiple conditions.'],
                ['Nested `if`', 'Multiple dependent conditions', 'Checking conditions within other conditions.'],
                ['`switch`', 'Multiple cases', 'Matching a value against specific alternatives.'],
                ['Ternary', 'Two outcomes', 'Short conditional expressions and assignments.']
            ], explanation: <ul>Important distinctions:
                <li>Use `if...else` when conditions involve ranges or complex logical expressions.</li>
                <li>Use `switch` when comparing one expression against several specific values.</li>
                <li>Use nested `if` when one condition depends on another.</li>
                <li>Use ternary operators for short and readable conditional expressions.</li>
            </ul>
        }
    }, {
        title: 'Complete JavaScript Conditional Example', definition: '**Scenario:** A program determines a student\'s academic remark based on their numerical grade.', example: {
            codeExample: {code: `let grade = 92;

if (grade >= 90 && grade <= 100) {
    console.log("Excellent");
} 
else if (grade >= 85) {
    console.log("Very Good");
} 
else if (grade >= 75) {
    console.log("Passed");
} 
else if (grade >= 0 && grade < 75) {
    console.log("Failed");
} 
else {
    console.log("Invalid Grade");
}`},
            outputExample: {outputCode: `Excellent`, explanations: [
                'The variable `grade` stores the value `92`.',
                'The first condition checks whether the grade is between 90 and 100.',
                'Both conditions connected by `&&` are true.',
                'JavaScript executes the first block.',
                'The program displays `"Excellent"`.',
                'The remaining conditions are skipped.'
            ]}, explanation: 'This example demonstrates how comparison operators, logical operators, and `if...else if...else` statements work together.'
        }, table: {
            caption: 'Other possible results', equalWidth: true, rowHeaders: true, th: ['Grade', 'Expected output'], td: [
                ['95', 'Excellent'],
                ['87', 'Very Good'], 
                ['80', 'Passed'], 
                ['65', 'Failed'], 
                ['105', 'Invalid Grade']
            ]
        }
    }, {
        title: 'Best Practices When Using JavaScript Conditionals', definitionsOrderly: [
            '**Use strict equality (**`===`**).** It prevents unexpected results caused by automatic type conversion.',
            '**Use curly braces (**`{}`**).** They make conditional code easier to read and maintain.',
            '**Arrange conditions properly.** Check more specific or higher-priority conditions before broader ones.',
            '**Use **`switch` for specific values.** It is often easier to read when comparing one variable against many possible values.',
            '**Avoid overly complicated ternary expressions.** Use `if...else` when the logic becomes difficult to understand.',
            '**Use logical operators correctly.** Understand the difference between AND (`&&`), OR (`||`), and NOT (`!`).',
            '**Consider all possible outcomes.** Use `else` or `default` when an alternative outcome is needed.'
        ]
    }, {
        title: 'Key Takeaways', definitions: [
            'JavaScript conditionals allow programs to make decisions.',
            'The `if` statement executes code when a condition is true.',
            'The `if...else` statement provides two possible outcomes.',
            'The `if...else if...else` statement handles multiple conditions.',
            'Nested `if` statements allow conditional statements inside other conditional statements.',
            'The `switch` statement compares an expression against multiple cases.',
            'The ternary operator provides a shorter alternative to `if...else`.',
            'Comparison operators evaluate relationships between values.',
            'Logical operators combine or reverse conditions.',
            'Truthy and falsy values determine how JavaScript evaluates conditions.',
        ]
    }, {
        title: 'References', references: [
            'MDN Web Docs – [JavaScript Control Flow and Error Handling](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling?utm_source=chatgpt.com)',
            'MDN – [JavaScript if...else Statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else?utm_source=chatgpt.com)',
            'MDN – [JavaScript Conditional (Ternary) Operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_Operator...?utm_source=chatgpt.com)',
            'MDN – [Making Decisions in Your Code – Conditionals](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals?utm_source=chatgpt.com)',
            'W3Schools – [JavaScript Conditionals](https://www.w3schools.com/jS/js_conditionals.asp?utm_source=chatgpt.com)'
        ]
    }
]
/*
**Recommended next topic:** JavaScript Loops (`for`, `while`, `do...while`, and `for...of`) using the same research format: definitions, syntax with components, examples, outputs, and explanations.
*/