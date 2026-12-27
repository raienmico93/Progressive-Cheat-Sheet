import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable"

export const JSBoolean: Components[] = [{
    title: 'What is JavaScript Boolean?', definitions: [
        'In JavaScript, a **Boolean** is a primitive data type that represents one of two logical values: `true` or `false`.',
        'It is commonly used to determine whether a condition is correct or incorrect, whether something is enabled or disabled, or whether a particular requirement has been satisfied.',
        <ul>Two Boolean values:
            <li><code>true</code> - Represents a condition that is correct or satisfied.</li>
            <li><code>false</code> - Represents a condition that is incorrect or not satisfied.</li>
        </ul>
    ], example: {
        codeExample: {code: `let isLoggedIn = true;
let isRegistered = false;

console.log(isLoggedIn);
console.log(isRegistered);`, explanations: [
            '`isLoggedIn` stores the Boolean value `true`.',
            '`isRegistered` stores the Boolean value `false`.',
            '`console.log()` displays the values in the console.'
        ]},
        outputExample: {outputCode: `true\nfalse`},
        explanation: 'Boolean values are particularly useful in conditional statements, comparisons, and logical operations.'
    }
}, {
    title: 'JavaScript Boolean Syntax', lists: [
        {
            title: 'A. Declaring a Boolean Variable', definition: 'A Boolean variable is a variable that stores either `true` or `false`.', example: {
                syntax: {codeSyntax: `let variableName = booleanValue;`}, 
                codeExample: {code: `let isAvailable = true;
let isExpired = false;

console.log(isAvailable);
console.log(isExpired);`},
                outputExample: {outputCode: `true\nfalse`},
                explanation: 'The first variable stores `true`, indicating that something is available. The second stores `false`, indicating that something is not expired.'
            }
        }, {
            title: 'B. Using the Boolean() Function', definition: 'The `Boolean()` function converts a value into its corresponding Boolean value, either `true` or `false`.', 
            examples: [{
                syntax: {codeSyntax: `Boolean(value);`}, 
                codeExample: {code: `let result = Boolean(1);\n\nconsole.log(result);`},
                outputExample: {outputCode: `true`},
                explanation: 'The number `1` is considered truthy in JavaScript, so `Boolean(1)` returns `true`.'
            }, {
                codeExample: {code: `let result = Boolean(0);\n\nconsole.log(result);`},
                outputExample: {outputCode: `false`},
                explanation: 'The number `0` is considered falsy in JavaScript, so `Boolean(0)` returns `false`.'
            }]
        }, {
            title: 'C. Using Comparison Operators', definitions: [
                'Comparison operators compare two values and produce a Boolean result.',
                <ul>Common comparison operators:
                    <li><code>==</code> - Equal value</li>
                    <li><code>===</code> - Equal value and equal data type</li>
                    <li><code>!=</code> - Not equal value</li>
                    <li><code>!==</code> - Not equal value or data type</li>
                    <li><code>{`>`}</code> - Greater than</li>
                    <li><code>{`<`}</code> - Less than</li>
                    <li><code>{`>=`}</code> - Greater than or equal to</li>
                    <li><code>{`<=`}</code> - Less than or equal to</li>
                </ul>
            ], example: {
                syntax: {codeSyntax: `value1 comparisonOperator value2;`}, 
                codeExample: {code: `let age = 20;

console.log(age >= 18);
console.log(age < 18);
console.log(age === 20);`},
                    outputExample: {outputCode: `true\nfalse\ntrue`},
                explanations: [
                    '`age >= 18` returns `true` because 20 is greater than 18.',
                    '`age < 18` returns `false` because 20 is not less than 18.',
                    '`age === 20` returns `true` because both values are equal and have the same data type.'
                ]
            }
        }, {
            title: 'D. Using Logical Operators', definitions: [
                'Logical operators combine or reverse Boolean conditions to produce a logical result.',
                <ul>Three main logical operators:
                    <li><code>&&</code> (AND) - Returns true when both conditions are truthy.</li>
                    <li><code>||</code> (OR) - Returns true when at least one condition is truthy.</li>
                    <li><code>!`</code> (NOT) - Reverses the truth value.</li>
                </ul>
            ], examples: [{
                syntax: {codeSyntax: `condition1 && condition2;\n\ncondition1 || condition2;\n\n!condition;`}, 
                description: 'Logical AND (**`&&`**)',
                codeExample: {code: `let hasID = true;
let isRegistered = true;

console.log(hasID && isRegistered);`},
                outputExample: {outputCode: `true`},
                explanation: 'Both conditions are `true`, so the AND operator returns `true`.'
            }, {
                description: 'Logical OR (**`||`**)',
                codeExample: {code: `let hasEmail = false;
let hasPhone = true;

console.log(hasEmail || hasPhone);`},
                outputExample: {outputCode: `true`},
                explanation: 'At least one condition is `true`, so the OR operator returns `true`.'
            }, {
                description: 'Logical NOT (**`!`**)',
                codeExample: {code: `let isOnline = true;\n\nconsole.log(!isOnline);`},
                outputExample: {outputCode: `false`},
                explanations: [
                    'The NOT operator reverses the Boolean value. Since `isOnline` is `true`, `!isOnline` becomes `false`.',
                    'Note: When logical operators receive non-Boolean operands, `&&` and `||` can return one of the original operands rather than a Boolean value. The examples above use Boolean operands.'
                ]
            }]
        }
    ]
}, {
    title: 'Truthy and Falsy Values in JavaScript', definition: 'JavaScript uses the concepts of *truthy* and *falsy* to determine whether a value behaves like `true` or `false` when evaluated in a Boolean context.', definitions: [
        '**Truthy:** A value that behaves like `true`.',
        '**Falsy:** A value that behaves like `false`.'
    ], lists: [
        {
            title: 'A. Falsy Values', definition: <ul>JavaScript has eight standard falsy values, plus the legacy browser-specific `document.all` exception.
                <li><code>false`</code> - Boolean false</li>
                <li><code>0</code> - Number zero</li>
                <li><code>-0</code> - Negative zero</li>
                <li><code>0n</code> - BigInt zero</li>
                <li><code>""</code> - Empty string</li>
                <li><code>null</code> - Intentional absence of a value</li>
                <li><code>undefined</code> - A value that has not been assigned</li>
                <li><code>NaN</code> - Not a Number</li>
            </ul>, example: {
                codeExample: {code: `console.log(Boolean(false));     // false
console.log(Boolean(0));         // false
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false`},
                explanation: 'All the values in this example are falsy. When passed to the `Boolean()` function, they are converted to `false`.'
            }
        }, {
            title: 'B. Truthy Values', definition: <ul>Truthy values are values that JavaScript evaluates as `true` in a Boolean context.
                <li><code>true</code> - Boolean true</li>
                <li><code>1</code> - Positive number</li>
                <li><code>-1</code> - Negative number</li>
                <li><code>"Hello"</code> - Non-empty string</li>
                <li><code>"0"</code> - String containing zero</li>
                <li><code>"false"</code> - String containing false</li>
                <li><code>[]</code> - Empty array</li>
                <li><code>{}</code> - Empty object</li>
                <li><code>3.14</code> - Decimal number</li>
                <li><code>Infinity</code> Positive infinity</li>
            </ul>, example: {
                codeExample: {code: `console.log(Boolean(true));    // true
console.log(Boolean(1));       // true
console.log(Boolean("Hello")); // true
console.log(Boolean("false")); // true
console.log(Boolean([]));      // true
console.log(Boolean({}));      // true`},
                explanations: [
                    'All these values are truthy. Even an empty array, an empty object, and the string `"false"` are evaluated as `true`.',
                    '**Important:** An empty string (`""`) is falsy, but a string containing spaces (`" "`) is truthy. JavaScript checks whether the string is empty, not whether it contains meaningful text.'
                ]
            }
        }
    ]
}, {
    title: 'Boolean in Conditional Statements', definitions: [
        'Boolean values are frequently used in conditional statements to determine which block of code should execute.',
        <>If you learn about conditional statements, please go to the <u><a href='/javascript/conditionals'>JS Conditionals</a></u></>
    ]
}, {
    title: 'Boolean Conversion Syntaxes', definition: 'JavaScript provides different ways to convert values into Boolean values.', lists: [
        {
            title: 'A. Boolean() Function', example: {
                codeExample: {code: `let value = Boolean("JavaScript");\n\nconsole.log(value);`},
                outputExample: {outputCode: `true`},
                explanation: 'The string `"JavaScript"` is non-empty, so it is converted to `true`.'
            }
        },{
            title: 'B. Double NOT Operator (**`!!`**)', definition: 'The double NOT operator converts a value into its corresponding Boolean value by applying the logical NOT operator twice.', example: {
                syntax: {codeSyntax: `!!value;`}, 
                codeExample: {code: `let first = !!"Hello";
let second = !!0;

console.log(first);
console.log(second);`},
                outputExample: {outputCode: `true\nfalse`, explanations: [
                    '`!!"Hello"` converts a truthy string into `true`.',
                    '`!!0` converts a falsy number into `false`.'
                ]}, explanation: 'Both `Boolean(value)` and `!!value` produce the same Boolean conversion result.'
            }
        }
    ]
}, {
    title: 'JavaScript Boolean Methods', definition: 'JavaScript also provides methods associated with Boolean objects.', lists: [
        {
            title: 'A. `toString()`', definition: 'Converts a Boolean value into its string representation.', example: {
                syntax: {codeSyntax: `booleanValue.toString();`}, 
                codeExample: {code: `let status = true;

console.log(status.toString());
console.log(typeof status.toString());`},
                outputExample: {outputCode: `true\nstring`},
                explanations: [
                    '`toString()` converts the Boolean value into the string `"true"`.',
                    '`typeof` identifies the resulting data type as `string`.'
                ]
            }
        }, {
            title: 'B. `valueOf()`', definition: 'Returns the primitive Boolean value represented by a Boolean object.', examples: [{
                syntax: {codeSyntax: `booleanObject.valueOf();`}, 
                codeExample: {code: `let status = new Boolean(false);

console.log(status.valueOf());
console.log(typeof status.valueOf());`},
                    outputExample: {outputCode: `false
boolean`},
                explanations: [
                    '`new Boolean(false)` creates a Boolean wrapper object.',
                    '`valueOf()` retrieves its underlying primitive value.',
                    'The returned value is the Boolean primitive `false`.'
                ]
            }, {
                description: 'Important distinction: Avoid using `new Boolean()` when creating Boolean values',
                codeExample: {code: `let a = Boolean(false);
let b = new Boolean(false);

console.log(typeof a);
console.log(typeof b);
console.log(Boolean(b));`},
                    outputExample: {outputCode: `boolean\nobject\ntrue`},
                explanations: [
                    'The first variable is a primitive Boolean. The second is an object, and all ordinary objects are truthy, even when they wrap the value `false`.',
                    'Prefer `Boolean(value)` instead of `new Boolean(value)`.'
                ]
            }]
        }
    ]
}, {
    title: 'JavaScript Boolean Truth Table', definition: 'Truth tables show the possible results of logical operations.', tables: [
        {
            equalWidth: true, caption: 'A. AND (**`&&`**)', th: ['A', 'B', 'A && B'], td: [
                ['true', 'true', 'true'],
                ['true', 'false', 'false'],
                ['false', 'true', 'false'],
                ['false', 'false', 'false']
            ], explanation: 'The AND operator returns `true` only when both conditions are true.'
        },  {
            equalWidth: true, caption: 'B. OR (**`||`**)', th: ['A', 'B', 'A || B'], td: [
                ['true', 'true', 'true'],
                ['true', 'false', 'true'],
                ['false', 'true', 'true'],
                ['false', 'false', 'false']
            ], explanation: 'The OR operator returns `true` when at least one condition is true.'
        }, {
            equalWidth: true, caption: 'C. NOT (**`!`**)', th: ['A', '!A'], td: [
                ['true', 'false'],
                ['false', 'true']
            ], explanation: 'The NOT operator reverses the Boolean value.'
        }
    ], lists: [{example: {
        codeExample: {code: `let a = true;
let b = false;

console.log(a && b);
console.log(a || b);
console.log(!a);
console.log(!b);`},
            outputExample: {outputCode: `false
true
false
true`}, explanations: [
            '`a && b` returns false because both conditions are not true.',
            '`a || b` returns true because at least one condition is true.',
            '`!a` reverses true into false.',
            '`!b` reverses false into true.'
        ]
    }}]
}, {
    title: 'Complete JavaScript Boolean Example', definition: '**Scenario:** A student needs to meet two requirements to pass: obtain a score of at least 75 and complete the registration process.', example: {
        codeExample: {code: `let studentName = "John";
let score = 85;
let isRegistered = true;

// Check the score
let passed = score >= 75;

// Check both requirements
let qualified = passed && isRegistered;

// Display results
console.log("Student:", studentName);
console.log("Passed:", passed);
console.log("Registered:", isRegistered);
console.log("Qualified:", qualified);

if (qualified) {
    console.log("Congratulations! You qualified.");
} else {
    console.log("You did not qualify.");
}`},
            outputExample: {outputCode: `Student: John
Passed: true
Registered: true
Qualified: true
Congratulations! You qualified.`, explanations: [
            '`studentName` stores the student\'s name.',
            '`score` stores the student\'s examination score.',
            '`isRegistered` stores a Boolean value.',
            '`score >= 75` checks whether the student passed.',
            '`passed && isRegistered` checks whether both requirements are satisfied.',
            'The `if...else` statement determines which message to display.'
        ]}, explanation: 'The student qualifies because both conditions evaluate to `true`.'
    }
}, {
    title: 'JavaScript Boolean Cheat Sheet', table: {
        th: ['Syntax', 'Purpose', 'Example result'], td: [
            ['`true`', 'Boolean true', '`true`'],
            ['`false`', 'Boolean false', '`false`'],
            ['`Boolean(value)`', 'Converts value to Boolean', '`Boolean(0)` → `false`'],
            ['`!!value`', 'Converts value to Boolean', '`!!1` → `true`'],
            ['`a === b`', 'Strict equality', '`5 === 5` → `true`'],
            ['`a !== b`', 'Strict inequality', '`5 !== 3` → `true`'],
            ['`a > b`', 'Greater than', '`5 > 3` → `true`'],
            ['`a < b`', 'Less than', '`5 < 3` → `false`'],
            ['`a && b`', 'Logical AND', '`true && false` → `false`'],
            ['`a || b`', 'Logical OR', '`true || false` → `true`'],
            ['`!a`', 'Logical NOT', '`!true` → `false`'],
            ['`condition ? x : y`', 'Ternary operator', '`true ? 1 : 0` → `1`'],
            ['`value.toString()`', 'Converts Boolean to string', '`true.toString()` → `"true"`'],
            ['`value.valueOf()`', 'Gets primitive Boolean value', '`true.valueOf()` → `true`']
        ]
    }
}, keyTakeways([
    'Boolean is a primitive JavaScript data type.',
    'Boolean has only two primitive values: `true` and `false`.',
    'Boolean values are used to evaluate conditions.',
    'The `Boolean()` function converts values into Boolean values.',
    'Truthy values behave like `true` in conditional statements.',
    'Falsy values behave like `false` in conditional statements.',
    'Comparison operators produce Boolean results.',
    'Logical operators combine or reverse conditions.',
    'Conditional statements use Boolean evaluation to determine which code executes.',
    'The ternary operator provides a shorter alternative to `if...else`.',
    '`toString()` converts a Boolean into a string.',
    '`valueOf()` retrieves the primitive value of a Boolean object.'
]), links([
    '[JavaScript Boolean – MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean?utm_source=chatgpt.com) — Boolean definition, conversion, properties, and methods.',
    '[Truthy – MDN](https://developer.mozilla.org/en-US/docs/Glossary/Truthy?utm_source=chatgpt.com) — Explanation of truthy values.',
    '[JavaScript Language Overview – MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Language_overview?utm_source=chatgpt.com) — JavaScript data types and Boolean conversion.',
    '[JavaScript Expressions and Operators – MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators?utm_source=chatgpt.com) — Logical operators and their behavior.',
    '[Logical NOT Operator – MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT?utm_source=chatgpt.com) — NOT and double NOT operations.'
])]