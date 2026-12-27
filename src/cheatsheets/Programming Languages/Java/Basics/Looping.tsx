import { type Components } from "../../../../components/Documentation"
import { codeExample, codeSyntax, java, links, outputExample, syntax, table, TD, TDE, TDSCOE } from "../../../../components/Reusable"

export const JavaLooping: Components[] = [TD('What are Java Looping Statements?', [
    '**Java Looping Statements** are control flow statements that allow a program to execute a block of code repeatedly as long as a specified condition is satisfied.',
    'A loop helps programmers avoid writing the same instructions multiple times. Instead of repeating code manually, a looping statement automatically executes the instructions according to its condition.',
    <>Purpose of looping statements:<ul>
        <li>Repeat a specific task multiple times.</li>
        <li>Reduce repetitive code.</li>
        <li>Process collections of data, such as arrays.</li>
        <li>Perform calculations repeatedly.</li>
        <li>Execute instructions until a particular condition becomes false.</li>
    </ul></>,
    <>Java provides three primary looping statements:<ol><li>`for` loop</li><li>`while` loop</li><li>`do-while` loop</li></ol></>,
    'Java also provides an enhanced `for` loop, commonly called the `for-each` loop, for traversing arrays and collections.'
]), {
    title: 'Types of Java Looping Statements', lists: [
    TDE('For Loop', [
        'A **for loop** is a looping statement that repeatedly executes a block of code for a specified number of times or until a given condition becomes false.',
        'It is commonly used when the number of repetitions is known or when a loop counter is needed.'
    ], [{
            ...syntax(`for (initialization; condition; update) {\n    // Statements to be repeated\n}`, [
                '**`for`** - Keyword that declares a for loop.',
                '**Initialization** (`int i = 1`) - Assigns the initial value of the loop variable. ',
                '**Condition** (`i <= 5`) - Determines whether the loop should continue.    ',
                '**Update** (`i++`) - Changes the loop variable after each iteration. ',
                '**Loop body** - Contains the statements to be repeated.',
                '**`{ }`** - Encloses the loop body.'
            ]), description: 'Display Numbers 1 to 5', 
            ...codeExample(java(`\t\tfor (int i = 1; i <= 5; i++) {\n\t\t\tSystem.out.println(i);\n\t\t}`)),
            ...outputExample(`1\n2\n3\n4\n5`, [
                '`int i = 1` initializes the variable `i` with a value of 1.', '`i <= 5` checks whether the value of `i` is less than or equal to 5.', '`System.out.println(i)` displays the current value of `i`.',
                '`i++` increases the value of `i` by 1.', 'The process repeats until `i` becomes 6.', 'Since 6 is greater than 5, the loop terminates.'
            ])
        }, {description: 'Display Even Numbers from 2 to 10',
            ...codeExample(java(`\t\tfor (int i = 2; i <= 10; i += 2) {\n\t\t\tSystem.out.println(i);\n\t\t}`)),
            ...outputExample(`2\n4\n6\n8\n10`, [
                '`int i = 2` starts the loop at 2.', '`i <= 10` allows the loop to continue while the value is at most 10.',
                '`i += 2` increases the value by 2 after every iteration.', 'The program displays only even numbers from 2 to 10.'
            ])
        }, {description: 'Calculate the Sum of Numbers 1 to 5',
            ...codeExample(java(`\t\tint sum = 0;\n\n\t\tfor (int i = 1; i <= 5; i++) {\n\t\t\tsum += i;\n\t\t}\n\n\t\tSystem.out.println("Sum: " + sum);`)),
            ...outputExample(`Sum: 15`, [
                'The loop adds each number from 1 through 5 to the `sum` variable.',
                'The calculation is: `1 + 2 + 3 + 4 + 5 = **15**`',
                'The final result displayed is `15`.'
            ])
        }]
    ), TDE('While Loop', [
        'A **while loop** is a looping statement that repeatedly executes a block of code as long as a specified condition remains true.',
        'Unlike the for loop, the while loop does not include initialization and update expressions in its syntax. These are usually written separately.',
        'It is useful when the number of repetitions is not known in advance.'
    ], [{
            ...syntax(`initialization;\n\nwhile (condition) {\n\t// Statements to be repeated\n\n\tupdate;\n}`, [
                '**Initialization ** (`int i = 1;`) - Assigns the starting value of the loop variable.            ',
                '**`while`** - Keyword that declares a while loop.',
                '**Condition** (`i <= 5`) - Determines whether the loop continues.                      ',
                '**Loop body** - Contains the statements to execute repeatedly.',
                '**Update** (`i++;`) - Changes the loop variable to eventually terminate the loop.',
                '**`{ }`** - Encloses the statements inside the loop.'
            ]), description: 'Display Numbers 1 to 5',
            ...codeExample(java(`\t\tint i = 1;\n\n\t\twhile (i <= 5) {\n\t\t\tSystem.out.println(i);\n\n\t\t\ti++;\n\t\t}`)),
            ...outputExample(`1\n2\n3\n4\n5`, [
                '`int i = 1` initializes the variable.', '`while (i <= 5)` checks whether the condition is true.', '`System.out.println(i)` displays the current number.',
                '`i++` increases the value of `i` by 1.', 'The loop repeats until `i` becomes 6.', 'The condition becomes false, so the loop stops.'
            ])
        }, {description: 'Display Numbers 5 to 1 (Countdown)',
            ...codeExample(java(`\t\tint i = 5;\n\n\t\twhile (i >= 1) {\n\t\t\tSystem.out.println(i);\n\n\t\t\ti--;\n\t\t}`)),
            ...outputExample(`5\n4\n3\n2\n1`, [
                '`int i = 5` starts the countdown at 5.', '`i >= 1` checks whether the number is at least 1.',
                '`i--` decreases the value by 1 after each iteration.', 'When `i` becomes 0, the condition becomes false and the loop terminates.'
            ])
        }, {description: 'Calculate the Sum of Numbers 1 to 5',
            ...codeExample(java(`\t\tint i = 1;\n\t\tint sum = 0;\n\n\t\twhile (i <= 5) {\n\t\t\tsum += i;\n\t\t\ti++;\n\t\t}\n\n\t\tSystem.out.println("Sum: " + sum);`)),
            ...outputExample(`Sum: 15`, [
                'The while loop adds the current value of `i` to `sum` and increases `i` by 1.',
                'The calculation is: `0 + 1 + 2 + 3 + 4 + 5 = **15**`',
                'The final sum is **15**.'
            ])
        }]
    ), TDE('Do-While Loop', [
        'A **do-while loop** is a looping statement that executes a block of code first and checks the condition afterward.',
        'This means that the statements inside the loop are executed at least once, even if the condition is initially false.',
        'It is useful when a program needs to execute an instruction at least once before checking whether it should repeat.'
    ], [{
            ...syntax(`do {\n    // Statements to be repeated\n\n} while (condition);`, [
                '**`do`** - Keyword that starts the loop.',
                '**Loop body** - Contains the statements executed first.',
                '**Update** (`i++;`) - Changes the value of the loop variable.',
                '**`while`** (`while`) - Keyword that introduces the condition.',
                '**Condition** (`i <= 5`) - Determines whether the loop repeats.',
                '**`;`**  - Terminates the do-while statement.'
            ]), description: 'Display Numbers 1 to 5',
            ...codeExample(java(`\t\tint i = 1;\n\n\t\tdo {\n\t\t\tSystem.out.println(i);\n\n\t\t\ti++;\n\n\t\t} while (i <= 5);`)),
            ...outputExample(`1\n2\n3\n4\n5`, [
                '`int i = 1` initializes the variable.', '`do` begins executing the loop body.', '`System.out.println(i)` displays the current number.',
                '`i++` increases the value by 1.', '`while (i <= 5)` checks whether the loop should repeat.', 'When `i` becomes 6, the condition becomes false and the loop terminates.'
            ])
        }, {description: 'Execute the Loop Even When the Condition Is False',
            ...codeExample(java(`\t\tint i = 10;\n\n\t\tdo {\n\t\t\tSystem.out.println(i);\n\n\t\t\ti++;\n\n\t\t} while (i <= 5);`)),
            ...outputExample(`10`, [
                'The variable `i` starts at 10.', 'The `do` block executes before the condition is checked.', 'The value 10 is displayed.',
                '`i++` changes the value to 11.', 'The condition `i <= 5` is false.', 'The loop terminates.',
                '**Important:** Even though the condition was false from the beginning, the do-while loop executed once.'
            ])
        }, {description: 'Calculate the Sum of Numbers 1 to 5',
            ...codeExample(java(`\t\tint i = 1;\n\t\tint sum = 0;\n\n\t\tdo {\n\t\t\tsum += i;\n\t\t\ti++;\n\n\t\t} while (i <= 5);\n\n\t\tSystem.out.println("Sum: " + sum);`)),
            ...outputExample(`Sum: 15`, [
                'The loop executes its body, adds the current value of `i` to `sum`, and increments `i`.',
                'It repeats until the condition becomes false. The final calculated sum is 15.'
            ])
        }]
    ), TDE('Enhanced For Loop (For-Each Loop)', [
        'An **enhanced for loop**, also called a **for-each loop**, is a looping statement used to access each element of an array or collection without manually managing an index or counter.',
        'It provides a simpler way to traverse a group of values.'
    ], [{
            ...syntax(`for (dataType variable : arrayOrCollection) {\n\t// Statements to be repeated\n}`, [
                '**`for`** - Keyword that declares the loop.',
                '**`dataType`** (`int`) - Specifies the data type of each element. ',
                '**`variable`** (`number`) - Stores the current element. ',
                '**`:`** - Separates the variable from the array or collection.',
                '**`arrayOrCollection`** (`numbers`) - The group of elements to traverse. ',
                '**Loop body** - Contains the statements executed for each element.'
            ]), description: 'Display All Elements of an Array',
            ...codeExample(java(`\t\tint[] numbers = {10, 20, 30, 40, 50};\n\n\t\tfor (int number : numbers) {\n\t\t\tSystem.out.println(number);\n\t\t}`)),
            ...outputExample(`10\n20\n30\n40\n50`, [
                '`int[] numbers` declares an integer array.',
                '`{10, 20, 30, 40, 50}` contains the array elements.',
                '`int number` declares a variable that holds the current element.',
                '`: numbers` tells Java to traverse the `numbers` array.',
                '`System.out.println(number)` displays each element.',
                'The loop automatically moves to the next element until all elements have been processed.'
            ])
        }, {description: 'Display Names from an Array',
            ...codeExample(java(`\t\tString[] names = {"John", "Maria", "David"};\n\n\t\tfor (String name : names) {\n\t\t\tSystem.out.println(name);\n\t\t}`)),
            ...outputExample(`John\nMaria\nDavid`, 'The enhanced for loop accesses each string stored in the `names` array and displays it individually.')
        }, {description: 'Calculate the Sum of Array Elements',
            ...codeExample(java(`\t\tint[] numbers = {10, 20, 30, 40};\n\n\t\tint sum = 0;\n\n\t\tfor (int number : numbers) {\n\t\t\tsum += number;\n\t\t}\n\n\t\tSystem.out.println("Total: " + sum);`)),
            ...outputExample(`Total: 100`, ['The loop retrieves each element and adds it to the `sum` variable.', '`10 + 20 + 30 + 40 = **100**`', 'The final output is 100.'])
        }]
    )]
}, {
    ...TD('Difference Between Java Looping Statements', 'The following table compares the four common Java loop forms.'), ...table(
        ['Feature', 'For', 'While', 'Do-While', 'Enhanced For'],
        [['Condition checked', 'Before', 'Before', 'After', 'Automatically'],
        ['Minimum executions', '0', '0', '1', '0'],
        ['Initialization', 'Usually in header', 'Before loop', 'Before loop', 'In header'],
        ['Update', 'In header', 'Usually in body', 'Usually in body', 'Automatic'],
        ['Best used for', 'Known repetitions', 'Condition-based repetition', 'At-least-once execution', 'Arrays and collections'],
        ['Counter required', 'Often', 'Often', 'Often', 'Not necessarily']], <>Key Differences<ul>
            <li><b>For loop:</b>- Best when the number of repetitions is known.</li>
            <li><b>While loop:</b>- Best when repetition depends on a condition.</li>
            <li><b>Do-while loop:</b>- Best when the code must execute at least once.</li>
            <li><b>Enhanced for loop:</b>- Best when accessing every element of an array or collection.</li>
        </ul></>
    )
}, TDE('Nested Loop', [
    'A **nested loop** is a looping structure in which one loop is placed inside another loop.',
    'The outer loop controls the number of times the inner loop executes. For every iteration of the outer loop, the inner loop completes all its iterations.',
    'Nested loops are commonly used for displaying patterns, working with tables, and processing two-dimensional arrays.'
    ], [{
        ...syntax(`for (initialization; condition; update) {\n\n\tfor (initialization; condition; update) {\n\t\t// Inner loop statements\n\t}\n\n\t// Outer loop statements\n}`, [
            '**Outer loop** - The loop that contains another loop.',
            '**Inner loop** - The loop placed inside the outer loop.',
            '**Initialization** - Sets the starting values of loop variables.',
            '**Condition** - Determines whether each loop continues.',
            '**Update** - Changes the loop variables after each iteration.',
            '**Loop body** - Contains the statements to execute.'
        ]), description: 'Display a Number Pattern',
        ...codeExample(java(`\t\tfor (int i = 1; i <= 3; i++) {\n\n\t\t\tfor (int j = 1; j <= 3; j++) {\n\t\t\t\tSystem.out.print(j + " ");\n\t\t\t}\n\n\t\t\tSystem.out.println();\n\t\t}`)),
        ...outputExample(`1 2 3\n1 2 3\n1 2 3`, [
            'The outer loop runs three times.',
            'Every time the outer loop executes, the inner loop runs three times.',
            'The inner loop displays numbers 1, 2, and 3.',
            '`System.out.println()` moves the output to the next line after each inner loop finishes.',
            'Therefore, the program displays three rows containing the numbers 1, 2, and 3.'
        ])
    }, {description: 'Display a Triangle Pattern',
        ...codeExample(java(`\t\tfor (int i = 1; i <= 5; i++) {\n\n\t\t\tfor (int j = 1; j <= i; j++) {\n\t\t\t\tSystem.out.print("* ");\n\t\t\t}\n\n\t\t\tSystem.out.println();\n\t\t}`)),
        ...outputExample(`*\n* *\n* * *\n* * * *\n* * * * *`, [
            'The outer loop controls the number of rows.',
            'The inner loop controls the number of asterisks per row.',
            '`j <= i` makes the number of asterisks increase with every row.',
            '`System.out.println()` moves the output to a new line.',
            'The result is a triangle pattern made of asterisks.'
        ])
    }]
), {
    ...TD('Loop Control Statements', [
        'Java provides additional statements that control how loops execute.',
        'The two important loop control statements are `break` and `continue`.'
    ]), lists: [
        TDSCOE('Break Statement', 'The `break` statement immediately terminates the loop, even if its condition is still true.', `break;`,
            java(`\t\tfor (int i = 1; i <= 10; i++) {\n\n\t\t\tif (i == 5) {\n\t\t\t\tbreak;\n\t\t\t}\n\n\t\t\tSystem.out.println(i);\n\t\t}`), 
            `1\n2\n3\n4`, [
                'The loop starts at 1.', 'The program checks whether `i == 5`.', 'When `i` reaches 5, the `break` statement executes.',
                'The loop terminates immediately.', 'Numbers 5 through 10 are not displayed.'
            ]
        ), TDSCOE('Continue Statement', 'The `continue` statement skips the remaining statements in the current iteration and proceeds to the next iteration of the loop.', `continue;`,
            java(`\t\tfor (int i = 1; i <= 5; i++) {\n\n\t\t\tif (i == 3) {\n\t\t\t\tcontinue;\n\t\t\t}\n\n\t\t\tSystem.out.println(i);\n\t\t}`), 
            `1\n2\n4\n5`, [
                'The loop starts at 1.', 'The program checks whether `i == 3`.', 'When `i` reaches 3, `continue` skips the printing statement.',
                'The loop proceeds to the next iteration.', 'The numbers 1, 2, 4, and 5 are displayed.'
            ]
        ), table(
            ['Break', 'Continue'],
            [['Terminates the loop completely.', 'Skips the current iteration.'],
            ['Does not execute subsequent iterations.', 'Allows subsequent iterations to continue.'],
            ['Used to stop a loop immediately.', 'Used to skip selected iterations.']], null, 'Difference Between Break and Continue'
        )
    ]
}, TDE('Infinite Loop', [
        'An **infinite loop** is a loop that continues executing indefinitely because its termination condition never becomes false or because no termination condition is provided.', 
        'It can occur in `for`, `while`, and `do-while` loops.'
    ], {
        syntaxes: [codeSyntax(`for (;;) {\n\t// Statements\n}`, null, 'For loop'), codeSyntax(`while (true) {\n\t// Statements\n}`, null, 'While loop')],
        ...codeExample(java(`\t\tint i = 1;\n\n\t\twhile (i <= 5) {\n\t\t\tSystem.out.println(i);\n\t\t}`)),
        ...outputExample(`1\n1\n1\n1\n1\n...`, [
            'The variable `i` is initialized to 1, but it is never incremented.',
            'Therefore, `i <= 5` remains true, and the loop continues indefinitely.',
            '**Important:** Make sure that a loop has an appropriate termination condition and update mechanism unless an infinite loop is intentional.'
        ])
    }
), {
    ...TD('Summary of Java Looping Syntaxes', 'This section provides a quick reference for memorizing Java looping statements.'), ...table(
        ['Loop type', 'General syntax'],
        [['For loop', 'for (int i = 0; i < 5; i++) { }'],
        ['While loop', 'while (condition) { }'],
        ['Do-while loop', 'do { } while (condition);'],
        ['Enhanced for loop', 'for (int x : array) { }'],
        ['Nested loop', 'for (...) { for (...) { } }'],
        ['Break', 'break;'], ['Continue', 'continue;']]
    )
}, {
    ...TD('Practical Applications of Java Loops', 'Java looping statements are used in many programming tasks.'), ...table(
        ['Application', 'Appropriate loop', 'Example'],
        [['Counting numbers', 'For', 'Display 1–100'],
        ['Countdown', 'While', 'Display 10–1'],
        ['Menu-driven programs', 'Do-while', 'Repeat a menu'],
        ['Array traversal', 'Enhanced for', 'Display array elements'],
        ['Pattern printing', 'Nested for', 'Display triangles'],
        ['Repeated calculations', 'For or while', 'Calculate a sum'],
        ['Skipping selected values', 'Continue', 'Skip even numbers'],
        ['Stopping at a condition', 'Break', 'Stop when a value is found']]
    )
}, links([
    '[Dev.java – Control Flow Statements](https://dev.java/learn/language/constructs/basics/controlling-flow/?utm_source=chatgpt.com) — Official Java learning resource covering for loops and enhanced for loops.',
    '[Oracle – The while and do-while Statements](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/while.html?utm_source=chatgpt.com) — Explains the syntax, behavior, and examples of while and do-while loops.',
    '[Oracle – The for Statement](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/for.html?utm_source=chatgpt.com) — Explains traditional and enhanced for loops.',
    '[Oracle – Summary of Control Flow Statements](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flowsummary.html?utm_source=chatgpt.com) — Provides an overview of Java control flow.',
    '[IBM – Java Language Basics](https://developer.ibm.com/learningpaths/java-get-started/java-language-basics/?utm_source=chatgpt.com) — Discusses Java loops and programming fundamentals.'
])]
/*
## **13. Overall Conclusion**
Java looping statements are essential programming structures that allow developers to execute instructions repeatedly without writing the same code multiple times.
The three primary looping statements are `for`, `while`, and `do-while`. Java also provides the enhanced for loop for conveniently accessing elements in arrays and collections.
Each looping statement has a different purpose:
- The **for loop** is appropriate when the number of iterations is known.
- The **while loop** is appropriate when repetition depends on a condition.
- The **do-while loop** guarantees that the loop body executes at least once.
- The **enhanced for loop** simplifies traversing arrays and collections.
- **Nested loops** allow one loop to execute inside another.
- **Break and continue** provide additional control over loop execution.
Understanding these looping statements helps programmers create efficient, organized, and reusable Java programs.
*/