import { type Components } from "../../../../components/Documentation";
import { code, codeExample, codeSyntax, keyTakeways, links, outputExample, syntax, table, TD, TDSCOE } from "../../../../components/Reusable";

export const PythonLooping: Components[] = [{
    ...TD('What is Python Looping?', [
        '**Python looping** is a programming concept that allows a block of code or a set of instructions to execute repeatedly, either while a specified condition is true or for each item in a sequence.',
        'Loops help programmers avoid writing the same code multiple times. They make programs shorter, more efficient, organized, and easier to maintain.',
    ]), example: {
        codeExamples: [
            code(`print("Hello")\nprint("Hello")\nprint("Hello")\nprint("Hello")\nprint("Hello")`, null, 'Instead of writing'),
            code(`for i in range(5):\n    print("Hello")`, null, 'You can use a loop'),
        ], ...outputExample(`Hello\nHello\nHello\nHello\nHello`, 'The `for` loop repeats the `print()` statement five times. This reduces repetitive code and makes the program easier to manage.')
    }
}, {
    ...TD('Types of Python Loops', [<>Python has two primary types of loops:<ol><li>`for` loop</li><li>`while` loop</li></ol></>,
        'Other looping concepts include nested loops, loop control statements, and loop `else` clauses.']), lists: [{
        ...TD('For Loop', [
            'A **for loop** is a control structure that repeatedly executes a block of code for each item in an iterable object, such as a list, tuple, string, dictionary, or range.',
            'It is commonly used when you want to iterate through a collection of items or repeat instructions a predetermined number of times.'
        ]), examples: [{
            ...syntax(`for variable in iterable:\n    statement(s)`, [
                '**`for`** - Keyword that starts the loop.', '**`variable`** - Stores the current item during each iteration.',
                '**`in`** - Keyword that connects the variable to the iterable.', '**`iterable`** - Collection or sequence of items to iterate through.',
                '**`:`** - Marks the beginning of the loop body.', '**`statement(s)`** - Instructions executed during each iteration.',
                '**Indentation** - Identifies which statements belong to the loop.'
            ]), ...codeExample(`for number in range(1, 6):\n    print(number)`, [
                '`for` starts the loop.','`number` stores the current number.','`range(1, 6)` generates numbers from 1 to 5.','`print(number)` displays each number.',
            ], 'Printing Numbers'), ...outputExample(`1\n2\n3\n4\n5`, ['The loop stops when there are no more numbers to process.','Notice that the ending value `6` is excluded from the range.'])
        }, {
            ...codeExample(`fruits = ["Apple", "Banana", "Mango", "Orange"]\n\nfor fruit in fruits:\n    print(fruit)`, [
                '`fruits` is a list containing four items.','`fruit` represents the current item.',
                'The loop processes each fruit in the list.','`print(fruit)` displays each item separately.'
            ], 'Iterating Through a List'), ...outputExample(`Apple\nBanana\nMango\nOrange`)
        }, {
            ...codeExample(`word = "PYTHON"\n\nfor letter in word:\n    print(letter)`, 'A string is also an iterable object. The loop accesses each character individually and prints it on a separate line.', 
                'Iterating Through a String'), ...outputExample(`P\nY\nT\nH\nO\nN`)
        }]
    }, {
        ...TD('While Loop', [
            'A **while loop** is a control structure that repeatedly executes a block of code as long as a specified condition evaluates to `True`.',
            'Unlike a `for` loop, a `while` loop is commonly used when the number of repetitions is not predetermined.'
        ]), examples: [{
            ...syntax(`while condition:\n    statement(s)`, [
                '**`while`** - Keyword that starts the loop.',
                '**`condition`** - Boolean expression evaluated before each iteration.',
                '**`:`** - Marks the beginning of the loop body.',
                '**`statement(s)`** - Instructions executed while the condition is true.',
                '**Indentation** - Identifies the statements inside the loop.'
            ]), ...codeExample(`number = 1\n\nwhile number <= 5:\n    print(number)\n    number += 1`, [
                '`number = 1` initializes the variable.',
                '`while number <= 5` checks whether the condition is true.',
                '`print(number)` displays the current number.',
                '`number += 1` increases the number by one.',
                'The loop repeats until the number becomes 6.',
                'When the condition becomes false, the loop terminates.'
            ], 'Printing Numbers'), ...outputExample(`1\n2\n3\n4\n5`, '')
        }, {
            ...codeExample(`count = 5\n\nwhile count >= 1:\n    print(count)\n    count -= 1\n\nprint("Finished!")`, 
                null, 'Countdown'), 
            ...outputExample(`5\n4\n3\n2\n1\nFinished!`, 'The loop starts at 5 and decreases the value of `count` by one during every iteration. Once the value reaches 0, the condition becomes false, and the program displays `"Finished!"`.')
        }, {
            ...codeExample(`number = 1\ntotal = 0\n\nwhile number <= 5:\n    total += number\n    number += 1\n\nprint("Total:", total)`, null, 'Calculating a Total'), ...outputExample(`Total: 15`, [
                'The loop adds the numbers from 1 through 5.','Calculation: `1 + 2 + 3 + 4 + 5 = **15**`','The variable `total` stores the accumulated sum.'
            ])
        }]
    }]
}, {
    ...TD('Range Function (`range()`)', 'The `range()` function** is a built-in Python function that generates a sequence of integers. It is commonly used with `for` loops when you need to repeat instructions a specific number of times.'),
    examples: [{
        ...syntax(`range(start, stop, step)`, [
            '**`range()`** - Built-in function that generates a sequence of integers.',
            '**`start`** - Starting number of the sequence. Defaults to `0`.',
            '**`stop`** - Ending boundary. This value is excluded.',
            '**`step`** - Amount by which the sequence increases or decreases. Defaults to `1`.'
        ]), ...codeExample(`for x in range(5):\b    print(x)`, null, 'Range With One Argument'),
        ...outputExample(`0\n1\n2\n3\n4`, 'When only one argument is provided, Python starts at 0 and stops before 5.')
    }, {
        ...codeExample(`for x in range(2, 7):\n    print(x)`, null, 'Range With Two Arguments'),
        ...outputExample(`2\n3\n4\n5\n6`, 'The first argument specifies the starting number, while the second specifies the excluded ending boundary.')
    }, {
        ...codeExample(`for x in range(2, 11, 2):\n    print(x)`, ['`2` is the starting number.', '`11` is the excluded ending boundary.', '`2` is the step value.'], 
        'Range With Three Arguments'),
        ...outputExample(`2\n4\n6\n8\n10`, 'The loop increases the number by two during each iteration.')
    }, {
        ...codeExample(`for x in range(5, 0, -1):\n    print(x)`, null, 'Decreasing Range'),
        ...outputExample(`5\n4\n3\n2\n1`, 'The negative step value `-1` makes the sequence decrease by one during every iteration.')
    }]
}, {
    ...TD('Nested Loops', [
        'A **nested loop** is a loop placed inside another loop. The inner loop executes completely for every iteration of the outer loop.',
        'Nested loops are commonly used for processing tables, matrices, patterns, and multidimensional collections.'
    ]), examples: [{
        ...syntax(`for variable1 in iterable1:\n    for variable2 in iterable2:\n        statement(s)`, [
            '**Outer loop** - The loop that contains another loop.',
            '**Inner loop** - The loop placed inside the outer loop.',
            '**`variable1`** - Stores the current value of the outer loop.',
            '**`variable2`** - Stores the current value of the inner loop.',
            '**Iterable** - Provides the values for each loop.',
            '**Indentation** - Identifies which statements belong to each loop.',
            'A nested loop can also use `while` loops or a combination of `for` and `while` loops.'
        ]), ...codeExample(`for i in range(1, 4):\n    for j in range(1, 4):\n        print(j, end=" ")\n    print()`, [
            'The outer loop executes three times.',
            'For every outer iteration, the inner loop executes three times.',
            '`print(j, end=" ")` displays numbers on the same line.',
            '`print()` moves the output to the next line after the inner loop finishes.'
        ], 'Printing a Number Pattern'),
        ...outputExample(`1 2 3\n1 2 3\n1 2 3`, 'Therefore, the inner loop executes a total of nine times.')
    }, {
        ...codeExample(`for i in range(1, 4):\n    for j in range(1, 4):\n        print(i * j, end="\t")\n    print()`, 
            'The outer loop represents the first multiplication number, while the inner loop represents the second multiplication number.', 'Multiplication Table'),
        ...outputExample(`1       2       3\n2       4       6\n3       6       9`, 'Each iteration multiplies `i` by `j` and displays the result.')
    }]
}, {
    ...TD('Loop Control Statements', [
        '**Loop control statements** are special statements that change the normal execution of a loop. They allow programmers to stop a loop, skip an iteration, or use a placeholder when no action is required.',
        <>Python has three commonly used loop control statements:<ol><li>`break`</li><li>`continue`</li><li>`pass`</li></ol></>
    ]), lists: [{
        ...TD('A. Break Statement', 'The `break` statement immediately terminates the innermost enclosing loop, even if the loop condition is still true or there are more items to process.'), 
        example: {...syntax(`for variable in iterable:\n    if condition:\n        break`),
        ...codeExample(`for number in range(1, 6):\n    if number == 4:\n        break\n\n    print(number)`),
        ...outputExample(`1\n2\n3`, [
            'The loop starts at 1.','Numbers 1, 2, and 3 are displayed.','When `number` becomes 4, the condition becomes true.',
            'The `break` statement immediately terminates the loop.','Numbers 4 and 5 are not displayed.'
        ])}
    }, {
        ...TD('B. Continue Statement', 'The `continue` statement skips the remaining statements in the current iteration and proceeds to the next iteration of the loop.'), 
        example: {...syntax(`for variable in iterable:\n    if condition:\n        continue\n\n    statement(s)`),
        ...codeExample(`for number in range(1, 6):\n    if number == 3:\n        continue\n\n    print(number)`),
        ...outputExample(`1\n2\n4\n5`, [
            'The loop processes numbers from 1 to 5.','When the number becomes 3, `continue` skips the `print()` statement.',
            'The loop proceeds to number 4.','All numbers are displayed except 3.'
        ])}
    }, {
        ...TD('C. Pass Statement', 'The `pass` statement is a null operation. It does nothing when executed and serves as a placeholder when a statement is syntactically required but no action is currently needed.'), 
        example: {...syntax(`for variable in iterable:\n    pass`),
        ...codeExample(`for number in range(1, 6):\n    if number == 3:\n        pass\n\n    print(number)`),
        ...outputExample(`1\n2\n3\n4\n5`, 'The `pass` statement does not stop the loop or skip an iteration. When the number becomes 3, Python simply executes `pass` and continues to the `print()` statement.')}
    }, {header: 'Comparison of Loop Control Statements', ...table(
        ['Statement', 'Function', 'Effect'],
        [['break', 'Terminates the loop.', 'Stops looping immediately.'],
        ['continue', 'Skips the current iteration.', 'Moves to the next iteration.'],
        ['pass', 'Does nothing.', 'Allows execution to continue normally.']]
    )}]
}, {
    ...TD('Else Clause in Loops', 'The **loop `else` clause** is an optional block of code that executes when a `for` or `while` loop finishes normally without encountering a `break` statement.'),
    examples: [{
        syntaxes: [codeSyntax(`for variable in iterable:\n    statement(s)\nelse:\n    statement(s)`, null, 'For loop'),
            codeSyntax(`while condition:\n    statement(s)\nelse:\n    statement(s)`, null, 'While loop')
        ], ...codeExample(`for number in range(1, 4):\n    print(number)\nelse:\n    print("Loop completed!")`, null, 'For Loop With Else'), 
        ...outputExample(`1\n2\n3\nLoop completed!`, 'The loop processes all three numbers without encountering a `break` statement. Therefore, the `else` block executes after the loop finishes.')
        }, {
        ...codeExample(`for number in range(1, 6):\n    if number == 3:\n        break\n\n    print(number)
else:\n    print("Loop completed!")`, null, 'Else Clause With Break'),
        ...outputExample(`1\n2`, 'When the number becomes 3, the `break` statement terminates the loop. Because the loop did not finish normally, the `else` block is not executed.')
    }]
}, {
    ...TD('Infinite Loop', [
        'An **infinite loop** is a loop that continues executing indefinitely because its termination condition never becomes false or because it has no reachable stopping condition.',
        'Infinite loops are sometimes intentional, such as in continuously running applications, but accidental infinite loops can cause programs to become unresponsive.'
    ]), example: {...syntax(`while True:\n    statement(s)`),
    ...codeExample(`count = 1\n\nwhile True:\n    print(count)\n\n    if count == 3:\n        break\n\n    count += 1`),
    ...outputExample(`1\n2\n3`, [
        '`while True` creates a loop whose condition is always true.',
        '`count` increases after every iteration.',
        'When `count` reaches 3, `break` terminates the loop.',
        'The program stops repeating.'
    ]), explanation: 'Although the condition is always true, the `break` statement provides a termination mechanism.'}
}, {
    ...TD('Useful Looping Functions', 'Python provides built-in functions that make working with loops and iterable objects easier.'), ...table(
        ['Function', 'Definition', 'Example'],
        [['range()', 'Generates a sequence of integers.', 'range(1, 5)'],
        ['len()', 'Returns the number of items in an object.', 'len([1, 2, 3])'],
        ['enumerate()', 'Provides an index and corresponding item.', 'enumerate(fruits)'],
        ['zip()', 'Combines corresponding items from iterables.', 'zip(names, ages)'],
        ['reversed()', 'Provides items in reverse iteration order.', 'reversed(numbers)'],
        ['sorted()', 'Returns a sorted list of items.', 'sorted(numbers)']]
    ), lists: [TDSCOE('Using `enumerate()`', 'The `enumerate()` function allows a loop to access both the index and value of each item.', 
        `enumerate(iterable, start=0)`, `fruits = ["Apple", "Banana", "Mango"]

for index, fruit in enumerate(fruits, start=1):
    print(index, fruit)`,
        `1 Apple\n2 Banana\n3 Mango`, 'The `index` variable stores the item\'s position, while `fruit` stores its corresponding value. The `start=1` argument makes the counting begin at 1 instead of 0.'
    ), TDSCOE('Using `zip()`', 'The `zip()` function combines corresponding elements from two or more iterables.', 
        `zip(iterable1, iterable2)`, `names = ["John", "Mary", "Alex"]\nages = [20, 21, 22]\n\nfor name, age in zip(names, ages):\n    print(name, age)`,
        `John 20\nMary 21\nAlex 22`, 'The `zip()` function pairs each name with its corresponding age. The loop processes each pair together.'
    )]
}, {
    ...TD('Difference Between For Loop and While Loop', 'Both loops repeat instructions, but they differ in how they control repetition.'), ...table(
        ['Basis', 'For Loop', 'While Loop'],
        [['Definition', 'Iterates through an iterable.', 'Repeats while a condition is true.'],
        ['Usage', 'When processing a sequence or known number of items.', 'When repetition depends on a condition.'],
        ['Initialization', 'Often handled by the iterable.', 'Usually initialized before the loop.'],
        ['Condition', 'Automatically stops when the iterable is exhausted.', 'Stops when its condition becomes false.'],
        ['Updating', 'Automatically advances to the next item.', 'Often requires manually updating a variable.'],
        ['Risk of infinite loop', 'Generally lower.', 'Higher if the condition never becomes false.']]
    ), lists: [{example: {codeExamples: [
        code(`for x in range(1, 6):\n    print(x)`, null, 'Using a for loop'),
        code(`x = 1\n\nwhile x <= 5:\n    print(x)\n    x += 1`, null, 'while loop')
    ], ...outputExample(`1\n2\n3\n4\n5`, 'Both programs produce the same output. However, the `for` loop automatically processes the values provided by `range()`, while the `while` loop requires a condition and an increment statement.')}}]
}, {
    title: 'Common Errors When Using Python Loops', ...table(
        ['Error', 'Description', 'Solution'],
        [['Incorrect indentation', 'Statements are not properly aligned.', 'Use consistent indentation.'],
        ['Infinite loop', 'The condition never becomes false.', 'Update the loop variable or provide a stopping condition.'],
        ['Incorrect range', 'The expected ending number is excluded.', 'Remember that range() excludes its stop value.'],
        ['Incorrect condition', 'The loop executes more or fewer times than expected.', 'Check the condition carefully.'],
        ['Incorrect use of break', 'The loop terminates earlier than intended.', 'Place break inside the correct conditional statement.'],
        ['Incorrect use of continue', 'Statements are skipped unexpectedly.', 'Check where continue is positioned.']]
    ), lists: [{example: {description: 'Example of an Infinite Loop Error',
        codeExamples: [
            code(`number = 1\n\nwhile number <= 5:\n    print(number)`, 'The value of `number` never changes. Therefore, the condition remains true indefinitely.', 'Incorrect code'),
            code(`number = 1\n\nwhile number <= 5:\n    print(number)\n    number += 1`, null, 'Correct code')
        ], ...outputExample(`1\n2\n3\n4\n5`)
    }}]
}, {
    ...TD('Complete Python Looping Cheat Sheet', 'This is a quick-reference summary of the important looping syntax.'), ...table(
        ['Concept', 'Syntax'],
        [['For loop', 'for x in iterable:'], ['While loop', 'while condition:'], ['Range', 'range(start, stop, step)'], ['Nested loop', 'for x in iterable: followed by an indented inner loop'],
        ['Break', 'break'], ['Continue', 'continue'], ['Pass', 'pass'], ['For-else', 'for x in iterable: followed by else:'], ['While-else', 'while condition: followed by else:'],
        ['Infinite loop', 'while True:'], ['Enumerate', 'enumerate(iterable, start=0)'], ['Zip', 'zip(iterable1, iterable2)'], ['Reverse iteration', 'reversed(iterable)']]
    )
}, keyTakeways([
    '**Looping** allows a program to execute instructions repeatedly.',
    '**For loops** are used to iterate over items in an iterable object.',
    '**While loops** execute repeatedly while a specified condition is true.',
    '**Range** generates a sequence of integers commonly used in for loops.',
    '**Nested loops** allow one loop to execute inside another loop.',
    '**Break** immediately terminates the innermost loop.',
    '**Continue** skips the remaining statements in the current iteration.',
    '**Pass** serves as a placeholder and performs no operation.',
    '**Loop else clauses** execute when a loop finishes without encountering `break`.',
    '**Infinite loops** continue indefinitely unless a stopping mechanism is provided.',
    '**Enumerate and zip** provide convenient ways to process iterable objects.'
]), links([
    '[Python Tutorial – More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html?utm_source=chatgpt.com) – Covers for loops, range, and iteration.',
    '[Python Language Reference – Compound Statements](https://docs.python.org/3/reference/compound_stmts.html?utm_source=chatgpt.com) – Explains the syntax and behavior of for and while loops.',
    '[Python Tutorial – Break, Continue, and Else Clauses](https://docs.python.org/3/tutorial/controlflow.html?highlight=elif\&utm_source=chatgpt.com) – Explains loop control statements and loop else clauses.',
    '[Python Language Reference – Compound Statements](https://docs.python.org/3/reference/compound_stmts.html?highlight=statement\&utm_source=chatgpt.com) – Explains Python\'s compound statement structure and indentation.'
])]
/*
Research note: The examples use standard Python 3 syntax and are suitable for introductory programming lessons.
**Recommended next topic:** Python Conditional Statements (`if`, `elif`, and `else`) with definitions, syntax, components, examples, outputs, and explanations.
*/