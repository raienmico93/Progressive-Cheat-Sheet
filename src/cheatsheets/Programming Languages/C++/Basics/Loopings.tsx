import { type Components } from "../../../../components/Documentation"

export const CPPLoopings: Components[] = [
    {
        title: 'What is Java?',
    }
]

export const CPPWhileLoop: Components[] = [
    {
        title: 'What is while loop?',
        definition: 'An entry-controlled loop that executes as long as the given condition remains true. It is ideal when the number of iterations is not known beforehand.',
        example: {
            codeExample: {code: `int count = 1;\n\nwhile (count <= 3) {\n    cout << "Count is " << count << endl;\n    count++;\n}`},
            outputExample: {outputCode: `Count is 1\nCount is 2\nCount is 3`},
            explanations: [
                <><strong>int count = 1;</strong> : Initializes the control variable outside the loop.</>,
                <><strong>count &lt;= 3</strong> : Checks the condition before executing the body.</>,
                <><strong>count++</strong> : A required step inside the loop body to update the variable; without this, the loop would run infinitely.</>
            ]
        }
    }
]

export const CPPDoWhileLoop: Components[] = [
    {
        title: 'What is do while loop?',
        definition: 'An exit-controlled loop that guarantees its block of code executes at least once before the condition is evaluated.',
        example: {
            codeExample: {
                code: `int num = 1;\n
do {
    cout << "Number: " << num << endl;
    num++;
} while (num <= 3);`
            },
            outputExample: {outputCode: `Number: 1\nNumber: 2\nNumber: 3`},
            explanations: [
                <>The keyword <strong>do</strong> marks the beginning; the code executes once blindly.</>,
                <><strong>cout and num++</strong> execute, incrementing num to 2.</>,
                <><strong>while (num &lt;= 3);</strong>: The condition is checked at the very end. If true, it loops back to do.</>
            ]
        }
    }
]

export const CPPForLoop: Components[] = [
    {
        title: 'What is for loop?',
        definition: 'An entry-controlled loop that is best used when you know the exact number of times you need to iterate. It groups initialization, condition, and updating into a single line.',
        example: {
            codeExample: {code: `for (int i = 1; i <= 3; i++) {\n    cout << "Iteration " << i << endl;\n}`},
            outputExample: {outputCode: `Iteration 1\nIteration 2\nIteration 3`},
            explanations: [
                <><strong>int i = 1;</strong> : Initializes the counter variable.</>,
                <><strong>i &lt;= 3;</strong> : The condition is checked; if true, the loop executes. If false, the loop terminates.</>,
                <><strong>i++</strong> : Updates (increments) the counter after each execution of the loop body.</>
            ]
        }
    }
]

export const CPPForEachLoop: Components[] = [
    {
        title: 'What is foreach loop?',
        definition: 'The C++ foreach loop (also known as a ranged-based for loop, introduced in C++11) is a concise, readable way to iterate over all elements in a container (like an array, vector, or string) from start to finish without needing manual index tracking or loop conditions.',
        example: {
            syntax: {
                codeSyntax: `for (type element : container) {\n    // Code to execute\n}`,
                explanations: [
                    <><strong>for</strong>: The keyword that initiates the loop.</>,
                    <><strong>type</strong>: The data type of the elements in your container (e.g., int, string). You can also use auto to let the compiler automatically deduce the data type.</>,
                    <><strong>element</strong>: A temporary variable that holds the value of the current item being processed in each iteration.</>,
                    <><strong>: (Colon)</strong>: The separator that tells the compiler to loop "through" the container.</>,
                    <><strong>container</strong>: The collection of data you are iterating over (e.g., an array myArray or a vector myVector).</>
                ]
            },
            codeExample: {
                code: `int numbers[] = {10, 20, 30, 40, 50};\n
// Foreach loop
for (int num : numbers) {\n    cout << num << " ";\n}`
            },
            outputExample: {outputCode: `10\n20\n30\n40\n50`},
            explanations: [
                <><strong>{`int numbers[] = {...}`}</strong>: Initializes an array with five integer values.</>,
                <><strong>{`for (int num : numbers)`}</strong>: For every integer (num) inside the numbers array, perform the following block of code.</>,
                <><strong>{`cout << num << " ";`}</strong>: Prints the current element's value, followed by a space. The loop automatically moves to the next element until the array is fully read. </>
            ]
        }
    }
]

export const CPPNestedLoops: Components[] = [
    {
        title: 'What is Java?',
        definition: '',
        example: {
            codeExample: {
                code: ``
            },
            outputExample: {outputCode: ``},
            explanations: [
                ``,
                ``
            ]
        }
    }
]

export const CPPLoopControl: Components[] = [
    {
        title: 'What is break Statement?',
        definitions: [
            `The break statement immediately terminates the innermost enclosing loop (for, while, or do-while). `,
            `Program execution resumes at the statement immediately following the terminated loop,`
        ],
        example: {
            codeExample: {
                code: `for (int i = 1; i <= 5; ++i) {
    if (i == 3) {
        break; 
    }
    std::cout << i << " ";
}
std::cout << "Loop ended.";`
            },
            outputExample: {outputCode: `1 2 Loop ended.`},
            explanations: [
                `The loop is designed to run 5 times, printing numbers from 1 to 5.`,
                `Inside the loop, an if condition checks if i is equal to 3.`,
                `When i becomes 3, the break statement executes.`,
                `The loop stops immediately. Numbers 3, 4, and 5 are never printed.`
            ]
        }
    }, {
        title: 'What is continue Statement?',
        definition: 'The continue statement skips the remaining statements in the current iteration of the loop and moves directly to the next iteration.',
        example: {
            codeExample: {
                code: `for (int i = 1; i <= 5; ++i) {
    if (i == 3) {
        continue; 
    }
    std::cout << i << " ";
}`
            },
            outputExample: {outputCode: `1 2 4 5`},
            explanations: [
                `The loop iterates from 1 to 5.`,
                `When i equals 3, the continue statement is triggered.`,
                `The std::cout line below it is skipped only for that specific iteration.`,
                `The loop immediately jumps to the update expression (++i), changes i to 4, and continues running.`
            ]
        }
    }, {
        title: 'What is goto Statement?',
        definitions: [
            `The goto statement transfers control unconditionally to a specified labeled statement within the same function. `,
            `While it can jump out of deeply nested loops, its use is generally discouraged because it makes code harder to read and debug.`
        ],
        example: {
            codeExample: {
                code: `for (int i = 1; i <= 3; ++i) {
    for (int j = 1; j <= 3; ++j) {
        if (i == 2 && j == 2) {
            goto exit_loops; 
        }
        std::cout << "i=" << i << ", j=" << j << "\n";
    }
}

exit_loops: 
std::cout << "Jumped out of nested loops.";`
            },
            outputExample: {outputCode: `i=1, j=1
i=1, j=2
i=1, j=3
i=2, j=1
Jumped out of nested loops.`},
            explanations: [
                `This code uses nested loops. A normal break statement would only exit the inner loop (j).`,
                `When i is 2 and j is 2, the goto exit_loops; line executes.`,
                `Control immediately jumps completely out of both loops to the exit_loops: label.`
            ]
        }
    }, 
]
