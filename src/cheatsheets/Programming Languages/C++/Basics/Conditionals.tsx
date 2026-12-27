import { type Components } from "../../../../components/Documentation"

const print = (content: string) => `cout << ${content}`
const println = (content: string) => `cout << ${content} << endl`

export const CPPConditionals: Components[] = [
    {
        title: 'What is Conditionals?',
        definitions: [
            `Conditionals are the decision-makers of your C++ programs.`,
            `They allow your code to take different paths based on whether a condition evaluates to true (any non-zero value) or false (zero).`,
        ]
    }
]

export const CPPIf: Components[] = [
    {
        title: 'What is if statement?',
        definition: 'Evaluates a single condition. If the condition is true, the block of code executes. If it is false, the code is skipped entirely.',
        example: {
            codeExample: {code: `int score = 85;\n\nif (score >= 50) {\n    ${print(`"Pass"`)};\n}`},
            outputExample: {outputCode: 'Pass'},
            explanation: 'The program checks if score is greater than or equal to 50. Since 85 >= 50 evaluates to true, "Pass" is printed to the console.'
        }
    }
]

export const CPPIfElse: Components[] = [
    {
        title: 'What is if-else statement?',
        definition: 'Provides two possible paths. If the condition evaluates to true, the if block executes. If it is false, the else block executes.',
        example: {
            codeExample: {code: `int age = 16;\nif (age >= 18) {\n    ${print(`"Adult"`)};\n} else {\n    ${print(`"Minor"`)};\n}`},
            outputExample: {outputCode: 'Minor'},
            explanation: ' The program checks if age is 18 or older. Since 16 >= 18 is false, the program skips the if block and executes the else block, printing "Minor". '
        }
    }
]

export const CPPIfElseLadder: Components[] = [
    {
        title: 'What is if-else ladder statement?',
        definition: 'Tests multiple conditions sequentially. It executes the block of code associated with the first condition that evaluates to true. If none are true, the final else block executes.',
        example: {
            codeExample: {
                code: `int marks = 75;\n
if (marks >= 90) {
    ${print(`"Grade A"`)};
} else if (marks >= 70) {
    ${print(`"Grade B"`)};
} else {
    ${print(`"Grade C"`)};
}`
            },
            outputExample: {outputCode: 'Grade B'},
            explanation: ' The program checks from top to bottom. It skips the first condition (75 >= 90 is false) but enters the second block because 75 >= 70 evaluates to true, printing "Grade B". '
        }
    }
]

export const CPPIfElseNested: Components[] = [
    {
        title: 'What is Nested if?',
        definition: ' An if or else statement placed entirely inside another if or else statement. Used when a secondary condition must be met only after a primary condition is satisfied. ',
        example: {
            codeExample: {
                code: `int balance = 500;\nint withdraw = 300;\n
if (balance > 0) {
    if (balance >= withdraw) {
        ${print(`"Transaction Approved"`)};
    }
}`
            },
            outputExample: {outputCode: 'Transaction Approved'},
            explanation: ' The program first checks if balance > 0 (true). It then enters the nested if and checks if balance >= withdraw (true), subsequently printing "Transaction Approved". '
        }
    }
]

export const CPPShorthandConditionals: Components[] = [
    {
        title: 'What is Ternary Operator?',
        definition: 'A short-hand alternative to the if-else statement. It evaluates a condition and returns one value if true, and another if false.',
        example: {
            codeExample: {code: `int num = 10;\nstd::string result = (num % 2 == 0) ? "Even" : "Odd";\n${print("result")};`},
            outputExample: {outputCode: 'Even'},
            explanation: ' The condition num % 2 == 0 evaluates to true (because 10 divided by 2 leaves no remainder). The ternary assigns "Even" to the result string variable, which is then printed. '
        }
    }
]

export const CPPSwitchStatement: Components[] = [
    {
        title: 'What is switch Statement?',
        definitions: [
            `A switch statement is a C++ control flow construct used to execute one block of code among multiple options, offering a cleaner alternative to long if-else-if chains.`,
            `It evaluates an expression and routes execution to the matching case.`
        ],
        example: {
            syntax: {
                codeSyntax: `switch (expression) {
    case constant1:\n        // code to execute if expression == constant1\n        break;
    case constant2:\n        // code to execute if expression == constant2\n        break;
    default:\n        // code to execute if no cases match\n}`, explanations: [
            <><strong>switch(expression)</strong>: Evaluates a single integer, character, or enumerated type value.</>,
            <><strong>case constant</strong>: Defines a possible matching value and its corresponding block of code.</>,
            <><strong>break;</strong>: An optional but critical keyword that terminates the switch block. Without it, the code will "fall through" and execute the next case's statements.</>,
            <><strong>default</strong>: An optional block that acts as a catch-all. It executes if none of the cases match the evaluated expression.</>,
        ]
            }
        }
    }, {
        title: 'Basic Switch Statement', example: {
            codeExample: {
                code: `char grade = 'B';\n\nswitch(grade) {
    case 'A':\n        ${println(`"Excellent"`)};\n        break;
    case 'B':\n        ${println(`"Good job!"`)};\n        break;
    default:\n        ${println(`"Invalid grade"`)};\n}`
            },
            outputExample: {outputCode: 'Good job!'},
            explanation: `The switch evaluates the grade variable. Since it holds 'B', the program jumps directly to case 'B', prints "Good job!", and the break statement halts the switch, preventing it from checking the remaining cases.`
        }
    }, {
        title: 'Fall-Through (Sharing a Code Block)', example: {
            codeExample: {
                code: `int day = 4; // Wednesday\n
switch(day) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        ${println(`"Weekday"`)};
        break;
    case 6:
    case 7:
        ${println(`"Weekend"`)};
        break;
    default:
        ${println(`"Invalid day"`)};
}`
            },
            outputExample: {outputCode: 'Weekday'},
            explanations: [
                `This structure omits the break statement between cases to execute the same logic for multiple values. `,
                `If day is 1, 2, 3, 4, or 5, execution trickles down to print "Weekday" before breaking out.`
            ]
        }
    }, {
        title: 'Switch with Enums (Best Practice for Readability)',
        definition: '',
        example: {
            codeExample: {
                code: `#include <iostream>\nusing namespace std;\n
enum Status { PENDING, APPROVED, REJECTED };\n
int main() {
    Status currentStatus = APPROVED;\n
    switch(currentStatus) {
        case PENDING:\n            cout << "Your request is pending." << endl;\n            break;
        case APPROVED:\n            cout << "Your request has been approved!" << endl;\n            break;
        case REJECTED:\n            cout << "Your request was rejected." << endl;\n            break;
    }\n    return 0;\n}`
            },
            outputExample: {outputCode: 'Your request has been approved!'},
            explanations: [
                `Using enumerated types (enums) with switch statements allows developers to map out rigid, predictable states. `,
                `It avoids the use of arbitrary "magic numbers" in case labels, significantly improving code readability and maintainability.`
            ]
        }
    }
]