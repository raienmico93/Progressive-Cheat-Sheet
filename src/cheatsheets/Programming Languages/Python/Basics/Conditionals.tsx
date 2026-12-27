import { type Components } from "../../../../components/Documentation";
import { code, codeExample, keyTakeways, links, output, outputExample, syntax, table, TD, TDE } from "../../../../components/Reusable";

export const PythonConditionals: Components[] = [TD('What are Python Conditional Statements?', [
    'A **conditional statement** in Python is a programming structure that allows a program to make decisions based on whether a given condition is `True` or `False`.',
    'Conditional statements control the flow of a program by determining which block of code should execute depending on the result of a condition.',
    <>They are commonly used when:<ul>
        <li>Checking whether a number is positive or negative.</li>
        <li>Determining whether a student passed or failed.</li>
        <li>Checking whether a person meets an age requirement.</li>
        <li>Comparing two values.</li>
        <li>Making decisions based on user input.</li>
    </ul></>,
    '**Purpose:** Conditional statements allow Python programs to perform different actions depending on specific conditions.',
    <>Python primarily uses three conditional keywords:<ul><li>if</li><li>elif</li><li>else</li></ul></>,
    'These keywords can be combined to create different decision-making structures.'
]), {
    ...TD('Types of Python Conditional Statement structures', [
        '**1. if statement:** Executes code when a condition is true.',
        '**2. if-else statement:** Chooses between two possible outcomes.',
        '**3. if-elif-else statement:** Chooses among multiple possible outcomes.',
        '**4. Nested if statement:** Places one conditional statement inside another.'
    ]), lists: [TDE('A. Simple `if` Statement', [
        'An `if` statement executes a block of code only when its specified condition evaluates to `True`.',
        'If the condition is `False`, Python skips the code inside the `if` block.'], {
        ...syntax(`if condition:\n    statement`, [
            '**`if`** - Keyword that begins the conditional statement.',
            '**`condition`** - Expression evaluated as True or False.',
            '**`:`** - Colon that marks the beginning of the code block.',
            '**Indentation** - Identifies the statements belonging to the `if` block.',
            '**`statement`** - Code executed when the condition is true.'
        ]), ...codeExample(`age = 18\n\nif age >= 18:\n    print("You are eligible.")`), 
        ...outputExample(`You are eligible.`, [
            'The variable `age` is assigned a value of `18`.', 'The `if` statement checks whether `age >= 18`.',
            'Since 18 is greater than or equal to 18, the condition is `True`.', 'Python executes the indented `print()` statement.',
            'The program displays `You are eligible.`', '**Note:** If `age` were 16, the condition would be false, and nothing would be displayed.'
        ]),
    }), {
        ...TD('B. `if-else` Statement', [
            'The `if` block executes when the condition is `True`.', 'The `else` block executes when the condition is `False`.'
        ]), definition: 'An `if-else` statement allows a program to choose between two possible actions.', example: {
            ...syntax(`if condition:\n    statement_if_true\nelse:\n    statement_if_false`, [
                '**`if`** - Checks the specified condition.',
                '**`condition`** - Expression evaluated as True or False.',
                '**`:`** - Marks the beginning of a code block.',
                '**`statement_if_true`** - Executes if the condition is true.',
                '**`else`** - Defines the alternative block.',
                '**`statement_if_false`** - Executes if the condition is false. '
            ]), ...codeExample(`grade = 75\n\nif grade >= 75:\n    print("Passed")\nelse:\n    print("Failed")`), outputExamples: [
                output(`Passed`, [
                    'The variable `grade` is assigned a value of `75`.', 'Python checks whether `grade >= 75`.',
                    'Since the condition is true, the `if` block executes.', 'The program displays `Passed`.',
                    'The `else` block is skipped.'
                ]), output(`Failed`, 'This happens because the condition is false, so Python executes the `else` block.', 
                    '**Alternative example:** If `grade = 70`, the output would be')
            ]
        }
    }, TDE('C. `if-elif-else` Statement', [
        'An `if-elif-else` statement is used when a program needs to evaluate multiple conditions and select the appropriate action.',
        'The `elif` keyword means *else if*. It allows additional conditions to be checked when previous conditions are false.',
        'Python executes the first block whose condition evaluates to true.'], {
        ...syntax(`if condition1:\n    statement1\nelif condition2:\n    statement2\nelif condition3:\n    statement3\nelse:\n    default_statement`, [
            '**`if`** - Checks the first condition.',
            '**`condition1`** - First condition to evaluate.',
            '**`elif`** - Checks another condition if previous conditions are false.',
            '**`condition2`** - Second condition to evaluate.',
            '**`else`** - Executes when all conditions are false.',
            '**`:`** - Marks the beginning of each block.',
            '**Indentation ** - Identifies the statements belonging to each block.'
        ]), ...codeExample(`grade = 85\n\nif grade >= 90:\n    print("Excellent")\nelif grade >= 80:\n    print("Very Good")\nelif grade >= 75:\n    print("Passed")\nelse:\n    print("Failed")`), 
        ...outputExample(`Very Good`, [
            'The variable `grade` is assigned a value of `85`.',
            'Python checks whether `grade >= 90`. This is false.',
            'Python checks whether `grade >= 80`. This is true.',
            'Python executes `print("Very Good")`.',
            'The remaining conditions and the `else` block are skipped.',
            '**Important:** The order of conditions matters. Python stops checking once it finds the first true condition.'
        ])
    }), TDE('D. Nested `if` Statement', [
        'A nested `if` statement is an `if` statement placed inside another `if` statement.',
        'It is used when a program needs to check an additional condition only after an initial condition has been satisfied.'], {
        ...syntax(`if condition1:\n    if condition2:\n        statement`, [
            '**Outer `if`** - Checks the first condition.',
            '**`condition1`** - Initial condition.',
            '**Inner `if`** - Checks another condition inside the outer block.',
            '**`condition2`** - Additional condition.',
            '**Indentation** - Shows which conditional block contains another block.',
            '**`statement`** - Executes when both conditions are true.'
        ]), ...codeExample(`age = 20\nhas_id = True\n\nif age >= 18:\n    if has_id:\n        print("Access granted.")`), 
        ...outputExample(`Access granted.`, [
            'The variable `age` has a value of `20`.',
            'The variable `has_id` is assigned `True`.',
            'Python checks whether `age >= 18`. The condition is true.',
            'Python enters the outer `if` block.',
            'Python checks the inner condition `has_id`.',
            'Since it is also true, the program displays `Access granted.`',
            '**Note:** If either condition is false, the `print()` statement will not execute.'
        ])
    }), TDE('E. Nested `if-else` Statement', [
            'A nested `if-else` statement places an `if-else` structure inside another conditional block.','It allows a program to make more detailed decisions based on multiple conditions.'], {
            ...syntax(`if condition1:\n    if condition2:\n        statement1\n    else:\n        statement2\nelse:\n    statement3`), 
            ...codeExample(`age = 16\nhas_permission = True\n
if age >= 18:\n    print("Adult")\nelse:
    if has_permission:\n        print("Permission granted")
    else:\n        print("Permission denied")`), ...outputExample(`Permission granted`, [
            'Python checks whether `age >= 18`.',
            'Since the age is 16, the outer condition is false.',
            'Python enters the outer `else` block.',
            'It checks whether `has_permission` is true.',
            'Since it is true, the program displays `Permission granted`.'
        ])
    })]
}, {
    ...TD('Comparison Operators Used in Conditional Statements', 'Comparison operators are symbols used to compare two values. They produce a Boolean result: either `True` or `False`.'), ...table(
        ['Operator', 'Name', 'Description', 'Example', 'Result'],
        [['==', 'Equal to', 'Checks if values are equal.', '5 == 5', 'True'],
        ['!=', 'Not equal to', 'Checks if values are different.', '5 != 3', 'True'],
        ['>', 'Greater than', 'Checks if left value is greater.', '10 > 5', 'True'],
        ['<', 'Less than', 'Checks if left value is smaller.', '3 < 8', 'True'],
        ['>=', 'Greater than or equal to', 'Checks if left value is greater or equal.', '5 >= 5', 'True'],
        ['<=', 'Less than or equal to', 'Checks if left value is smaller or equal.', '4 <= 6', 'True']]
    ), lists: [{example: {
        ...codeExample(`x = 10\ny = 5\n\nprint(x == y)\nprint(x != y)\nprint(x > y)\nprint(x < y)\nprint(x >= y)\nprint(x <= y)`, 
'Python compares the values of `x` and `y` using each comparison operator. Each comparison produces a Boolean result.'),
        ...outputExample(`False\nTrue\nTrue\nFalse\nTrue\nFalse`),
        explanation: <>Important distinction:<ul><li>`=` is an assignment operator used to assign a value.</li>
            <li>`==` is a comparison operator used to check whether two values are equal.</li></ul></>
    }}]
}, {
    ...TD('Logical Operators Used in Conditional Statements', [
        'Logical operators combine or modify conditions. They are useful when a program needs to evaluate two or more conditions together.',
        'Python has three main logical operators:'
    ]), ...table(
        ['Operator', 'Description'],
        [['and', 'Returns true only when both conditions are true.'],
        ['or', 'Returns true when at least one condition is true.'],
        ['not', 'Reverses the Boolean result of a condition.']]
    ), lists: [{examples: [{
        description: 'A. AND Operator', // ...syntax(`if condition1 and condition2:\n    statement`),
        ...codeExample(`age = 20\nhas_id = True\n\nif age >= 18 and has_id == True:\n    print("Requirements satisfied")\nelse:\n    print("Requirements not satisfied")`),
        ...outputExample(`Requirements satisfied`, [<>Both conditions are true:<ul>
            <li>`age {'>'}= 18` is true.</li><li>`has_id == True` is true.</li>
        </ul></>, 'Therefore, the `and` operator produces a true result, and the `if` block executes.'])
    }, {
        description: 'B. OR Operator', // ...syntax(`if condition1 or condition2:\n    statement`),
        ...codeExample(`has_ticket = True\nis_guest = False\n\nif has_ticket or is_guest:\n    print("Entry allowed")\nelse:\n    print("Entry denied")`),
        ...outputExample(`Entry allowed`, 'The first condition is true, while the second is false. Since at least one condition is true, the `or` operator produces a true result.')
    }, {
        description: 'C. NOT Operator', // ...syntax(`if not condition:\n    statement`),
        ...codeExample(`if not is_raining:\n    print("The weather is clear")\nelse:\n    print("It is raining")`),
        ...outputExample(`The weather is clear`, ['The `not` operator reverses the Boolean value of `is_raining`.', 'Since `is_raining` is false, `not is_raining` becomes true. Therefore, the first block executes.'])
    }]}]
}, TDE('Conditional Expression (Ternary Operator', [
    'A conditional expression is a shorter way to write a simple `if-else` decision in a single line.',
    'It evaluates a condition and returns one of two values depending on whether the condition is true or false.'
], {
    ...syntax(`value_if_true if condition else value_if_false`, [
        '**`value_if_true` ** - Value returned when the condition is true.',
        '**`if`** - Introduces the condition.',
        '**`condition`** - Expression evaluated as true or false.',
        '**`else`** - Introduces the alternative value.',
        '**`value_if_false`** - Value returned when the condition is false.'
    ]), ...codeExample(`age = 20\n\nstatus = "Adult" if age >= 18 else "Minor"\n\nprint(status)`),
    outputExamples: [output(`Adult`, [
        'Python evaluates `age >= 18`.',
        'Since the condition is true, it selects `"Adult"`.',
        'The selected value is assigned to `status`.',
        '`print(status)` displays `Adult`.'
    ]), output(`Minor`, null, 'If the age were 16, the output would be')]
}), {
    ...TD('Truth Values in Python Conditions', [
        'Truth values determine whether an expression is considered true or false when used in a conditional statement.',
        'Python conditions do not always need explicit comparison operators. Some values can be evaluated directly as true or false.',
        'Examples of truthy and falsy values'
    ]), ...table(
        ['Value', 'Boolean result'],
        [['True', 'True'], ['False', 'False'], ['0', 'False'], ['1', 'True'], ['"" (empty string)', 'False'], 
        ['"Hello"', 'True'], ['[] (empty list)', 'False'], ['[1, 2]', 'True'], ['None', 'False']]
    ), lists: [{example: {
        ...codeExample(`name = ""\n\nif name:\n    print("Name is provided")\nelse:\n    print("Name is empty")`), 
        ...outputExample(`Name is empty`, 'An empty string is considered falsy in Python. Therefore, the `if` condition evaluates to false, and the `else` block executes.')}
    }]
}, {
    ...TD('Complete Practical Example: Student Grading System', '**Scenario:** Create a Python program that determines a student\'s performance based on their numerical grade.'),
    example: {
        ...codeExample(`grade = int(input("Enter your grade: "))\n
if grade >= 90:\n    print("Excellent")
elif grade >= 85:\n    print("Very Good")
elif grade >= 80:\n    print("Good")
elif grade >= 75:\n    print("Passed")
else:\n    print("Failed")`),
        outputExamples: [
            output(`Enter your grade: 88`, null, 'Sample input'), output(`Very Good`, [
                '`input()` receives the grade from the user.','`int()` converts the input into an integer.',
                'The `if` statement checks whether the grade is at least 90.','If false, Python proceeds to the first `elif`.',
                'The condition `grade >= 85` is true because the grade is 88.','Python displays `Very Good`.','The remaining conditions are skipped.'
            ])
        ], explanations: [<>Other possible results<ul><li>95 = <b>Excellent</b></li><li>87 = <b>Very Good</b></li><li>82 = <b>Good</b></li><li>77 = <b>Passed</b></li><li>70 = <b>Failed</b></li></ul></>, 
            'Note: This is an illustrative grading scale, not a universal school grading policy.']
    }
}, {
    ...TD('Summary Cheat Sheet', 'This table summarizes the Python conditional statements and their corresponding syntax.'), ...table(
        ['Type', 'Syntax', 'Purpose'],
        [['Simple if', 'if condition:', 'Executes code if true.'],
        ['if-else', 'if condition: ... else:', 'Chooses between two outcomes.'],
        ['if-elif-else', 'if ... elif ... else:', 'Checks multiple conditions.'],
        ['Nested if', 'if inside if', 'Checks conditions within conditions.'],
        ['Nested if-else', 'if and else inside another if', 'Handles more detailed decisions.'],
        ['Conditional expression', 'A if condition else B', 'Short, one-line decision.'],
        ['match-case', 'match value: case ...', 'Matches values or patterns.']]
    ), lists: [{header: 'Quick reference: Operators', ...table(
        ['Category', 'Operators'], [['Comparison', '==, !=, >, <, >=, <='], ['Logical', 'and, or, not'], ['Boolean values', 'True, False']]
    )}]
}, {
    ...TD('Important Rules When Writing Python Conditional Statements', [
        '**Use a colon (**`:`**)** after the condition in `if`, `elif`, and `else` statements.',
        '**Use proper indentation.** Python commonly uses four spaces for each indentation level.',
        '**Use `elif` for additional conditions.** You can use multiple `elif` statements.',
        '**Use `else` as an optional alternative.** It executes when none of the preceding conditions are true.',
        '**Maintain the correct order of conditions.** Python executes the first matching branch.',
        '**Use comparison operators** to compare values.',
        '**Use logical operators** to combine multiple conditions.',
        '**Remember that `=` and `==` have different purposes.**',
        '**Use nested conditions** when a decision depends on another decision.',
        '**Only one branch of an `if-elif-else` chain executes.**'
    ])
}, keyTakeways([
    'Conditional statements are used for decision-making in Python.',
    'The `if` statement checks whether a condition is true.',
    'The `else` statement provides an alternative when the condition is false.',
    'The `elif` statement allows multiple conditions to be evaluated.',
    'Nested conditionals allow one decision to depend on another.',
    'Comparison operators evaluate relationships between values.',
    'Logical operators combine multiple conditions.',
    'Conditional expressions provide a shorter way to write simple decisions.',
    '`match-case` provides structural pattern matching for more complex value comparisons.'
]), links([
    '[Python Documentation – Compound Statements](https://docs.python.org/pa/3/reference/compound_stmts.html?utm_source=chatgpt.com) — Covers `if`, `elif`, `else`, and other control-flow structures.',
    '[Python Tutorial – More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html?utm_source=chatgpt.com) — Explains conditional statements with examples.',
    '[Python Language Reference – Control Flow](https://docs.python.org/3/reference/compound_stmts.html?utm_source=chatgpt.com) — Provides the formal syntax and behavior of Python compound statements.'
])]

export const PythonMatchCase: Components[] = [{
    ...TD('What is Python Match-Case Statement?', [
        'The **match-case statement** in Python is a control flow statement used to compare a given value against multiple patterns and execute the corresponding block of code when a matching pattern is found.',
        'It is also known as **Structural Pattern Matching**.',
        'It provides a way to make decisions based on the value, type, or structure of data. It is similar to the `switch-case` statement in other programming languages, such as C, Java, and JavaScript, but Python\'s match-case statement offers more advanced pattern-matching capabilities.',
        'The match-case statement was introduced in **Python 3.10**.',
        <>Main purposes:<ul><li>Compare a value against multiple possible patterns.</li><li>Execute specific code depending on the matched pattern.</li>
            <li>Simplify programs with multiple conditional branches.</li><li>Match values, sequences, dictionaries, and object structures.</li><li>Extract values from complex data structures.</li>
        </ul></>
    ]), example: {
        ...syntax(`match expression:
    case pattern1:\n        statement1\n\n    case pattern2:\n        statement2\n
    case pattern3:\n        statement3\n\n    case _:\n        default_statement`, [
            '**`match`** - Keyword that starts the pattern-matching statement.',
            '**`expression`** - Value or variable being evaluated.',
            '**`case`** - Keyword that introduces a pattern to compare against the expression.',
            '**`pattern`** - Value or structure that Python attempts to match.',
            '**`statement`** - Code executed when the pattern matches.',
            '**`case _`** - Wildcard case that matches any value not matched by previous cases.',
            '**`:`** - Marks the beginning of a code block.',
            '**Indentation** - Identifies the statements belonging to each case.'
        ]), explanations: [<>How it works<ol>
            <li>Python evaluates the expression after `match`.</li>
            <li>Python checks the patterns in the `case` blocks from top to bottom.</li>
            <li>When a pattern matches, its corresponding code block executes.</li>
            <li>Python does not execute the remaining cases after a successful match.</li>
            <li>If no pattern matches, the wildcard case executes if one is provided.</li>
        </ol></>, '**Important:** The wildcard case (`case _:`) is optional. Without it, no action occurs when none of the patterns match.']
    }
}, {title: 'Examples of Python Match-Case Statements', 
    lists: [{
        ...TD('Matching Integer Values', 'A literal pattern matches a specific value, such as an integer or string.'), 
        example: {...codeExample(`day = 2\n\nmatch day:
    case 1:\n        print("Monday")\n
    case 2:\n        print("Tuesday")\n
    case 3:\n        print("Wednesday")\n
    case 4:\n        print("Thursday")\n
    case 5:\n        print("Friday")\n
    case _:\n        print("Invalid day")`),
        ...outputExample(`Tuesday`, [
            '`day = 2` assigns the integer 2 to the variable.',
            '`match day` checks the value of `day`.',
            '`case 1` checks whether the value is 1.',
            '`case 2` checks whether the value is 2.',
            'Since the value is 2, Python executes `print("Tuesday")`.',
            'The remaining cases are skipped.',
            '**Result:** The program displays `Tuesday` because the value matches `case 2`.'
        ])}
    }, TDE('Matching String Values', 'A string pattern compares a string variable against specific text values.', 
        {...codeExample(`grade = "A"\n\nmatch grade:
    case "A":\n        print("Excellent")\n
    case "B":\n        print("Very Good")\n
    case "C":\n        print("Good")\n
    case "D":\n        print("Passed")\n
    case _:\n        print("Invalid Grade")`),
        ...outputExample(`Excellent`, [
            '`grade = "A"` assigns the string `"A"` to the variable.',
            '`match grade` evaluates the variable.',
            'Python compares the value against each string pattern.',
            '`case "A"` matches the value.',
            'The program displays `Excellent`.',
            '**Result:** The program executes the statement associated with the matching string pattern.'
        ])
    }), TDE('Using the Wildcard Pattern (`_`)', 'The wildcard pattern is used as a default case that matches any value not matched by the preceding cases. It does not capture or store the matched value.',
        {...codeExample(`number = 10\n\nmatch number:
    case 1:\n        print("One")\n
    case 2:\n        print("Two")\n
    case 3:\n        print("Three")\n
    case _:\n        print("Number not found")`),
        ...outputExample(`Number not found`, [
            '`number = 10` assigns 10 to the variable.',
            'Python checks `case 1`, `case 2`, and `case 3`.',
            'None of the patterns matches 10.',
            'Python executes `case _:`.',
            'The program displays `Number not found`.',
            '**Result:** The wildcard pattern handles values that do not match the specified cases.'
        ])
    }), TDE('Combining Multiple Patterns Using OR (`|`)', 'The OR pattern allows multiple values to share the same code block. The vertical bar (`|`) means that any one of the listed patterns can match.', 
        {...syntax(`case pattern1 | pattern2 | pattern3:\n    statement`), ...codeExample(`day = "Saturday"\n\nmatch day:
    case "Saturday" | "Sunday":\n        print("Weekend")\n
    case "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday":\n        print("Weekday")\n
    case _:\n        print("Invalid day")`),
        ...outputExample(`Weekend`, [
            '`day` contains the value `"Saturday"`.',
            'The first case checks whether the value is `"Saturday"` OR `"Sunday"`.',
            'Since the value is `"Saturday"`, the pattern matches.',
            'Python executes `print("Weekend")`.',
            '**Result:** Multiple values can be handled by one case block without repeating the same statements.'
        ])
    }), TDE('Using Match-Case with an IF Guard', 'A guard is an additional conditional expression placed after a pattern using the `if` keyword. It allows Python to check an extra condition after the pattern matches.', 
        {...syntax(`match expression:\n    case pattern if condition:\n        statement`), ...codeExample(`age = 20\n\nmatch age:
    case age if age < 13:\n        print("Child")\n
    case age if age < 18:\n        print("Teenager")\n
    case age if age >= 18:\n        print("Adult")\n
    case _:\n        print("Invalid age")`),
        ...outputExample(`Adult`, [
            '`match age` evaluates the value of the variable.','`case age if age < 13` checks whether the age is below 13.',
            '`case age if age < 18` checks whether the age is below 18.','`case age if age >= 18` checks whether the age is 18 or above.',
            'Since the value is 20, the third guard evaluates to `True`.','Python displays `Adult`.',
            '**Result:** Guards allow additional conditions to determine whether a matching case should execute.'
        ]), explanation: '**Important:** In this example, `case age` captures the value into a variable named `age`; it does not compare against a constant named `age`. The guard performs the actual numeric comparison.'}
    ), TDE('Matching Tuple Values', 'A tuple pattern allows Python to match multiple values inside a tuple and extract individual elements into variables.', 
        {...syntax(`match expression:\n    case (value1, value2):\n        statement`), ...codeExample(`point = (10, 20)\n\nmatch point:
    case (0, 0):\n        print("Origin")\n
    case (x, 0):\n        print("X-axis:", x)\n
    case (0, y):\n        print("Y-axis:", y)\n
    case (x, y):\n        print("Coordinates:", x, y)`),
        ...outputExample(`Coordinates: 10 20`, [
            '`point = (10, 20)` creates a tuple containing two values.','Python checks whether the tuple matches `(0, 0)`.',
            'It then checks `(x, 0)` and `(0, y)`.','Neither pattern matches because both coordinates are nonzero.',
            'The final pattern `(x, y)` matches the two-element tuple.','Python assigns `10` to `x` and `20` to `y`.',
            'The program displays `Coordinates: 10 20`.','**Result:** Tuple patterns can extract individual values from a collection.'
        ])
    }), TDE('Matching List Values', 'A sequence pattern allows Python to match the structure and elements of a list or another supported sequence.', 
        {...codeExample(`numbers = [10, 20, 30]\n\nmatch numbers:
    case []:\n        print("Empty list")\n
    case [10, 20, 30]:\n        print("Exact match")\n
    case [first, second, third]:\n        print("Numbers:", first, second, third)\n
    case _:\n        print("Other list")`),
        ...outputExample(`Exact match`, [
            '`numbers` contains three elements.',
            '`case []` checks whether the list is empty.',
            '`case [10, 20, 30]` checks whether the list contains exactly those three values.',
            'The second pattern matches.',
            'Python displays `Exact match`.',
            '**Result:** List patterns can check both the contents and the structure of a sequence.'
        ])
    }), TDE('Matching Dictionary Values', 'A mapping pattern allows Python to match key-value structures in dictionaries and extract values associated with specific keys.', 
        {...codeExample(`student = {"name": "Alice", "age": 20}\n\nmatch student:
    case {"name": "Alice", "age": 20}:\n        print("Student identified")\n
    case _:\n        print("Unknown student")`), ...outputExample(`Student identified`, [
        '`student` contains two key-value pairs.',
        'The first case checks whether the dictionary contains the specified `name` and `age` values.',
        'Both values match.',
        'Python executes the first case.',
        'The program displays `Student identified`.',
        '**Result:** Dictionary patterns are useful when checking structured information using specific keys and values.'
    ])}), TDE('Using the `as` Pattern', 'The `as` pattern allows Python to match a pattern while also assigning the entire matched value to a variable.', 
        {...syntax(`case <pattern> as <variable>:\n    # code block`), ...codeExample(`number = 10\n\nmatch number:
    case int() as value:\n        print(f"Integer: {value}")\n
    case _:\n        print("Not an integer")`),
        ...outputExample(`Integer: 10`, [
            '`int()` checks whether the value is an integer.',
            '`as value` captures the entire matched value in the variable `value`.',
            'Since `number` is an integer, the first case matches.',
            'The program displays `Integer: 10`.',
            '**Result:** The `as` pattern combines matching and variable assignment.'
        ])})
    ]    
}, {
    ...TD('Types of Patterns in Python Match-Case', 'Python supports several pattern types for matching different kinds of data.'), ...table(
        ['Pattern type', 'Syntax', 'Purpose'],
        [['Literal pattern', 'case 10:', 'Matches a specific literal value.'],
        ['Wildcard pattern', 'case _:', 'Matches any value without capturing it.'],
        ['OR pattern', 'case 1 | 2:', 'Matches either of multiple patterns.'],
        ['Capture pattern', 'case value:', 'Captures a matched value into a variable.'],
        ['Guard pattern', 'case x if x > 10:', 'Adds an additional condition.'],
        ['Sequence pattern', 'case [a, b]:', 'Matches sequence elements.'],
        ['Mapping pattern', 'case {"name": n}:', 'Matches dictionary keys and values.'],
        ['Class pattern', 'case int():', 'Matches an instance of a particular class.'],
        ['AS pattern', 'case int() as x:', 'Matches a pattern and captures the whole value.']]
    )
}, {
    ...TD('Difference Between Match-Case and If-Else Statements', 'Both statements are used for decision-making, but they have different approaches.'), ...table(
        ['Match-Case', 'If-Else'],
        [['Uses match and case keywords.', 'Uses if, elif, and else.'],
        ['Compares values against patterns.', 'Evaluates Boolean conditions.'],
        ['Supports structural pattern matching.', 'Supports general logical conditions.'],
        ['Can match tuples, lists, dictionaries, and objects.', 'Can check conditions involving these structures manually.'],
        ['Uses case _: as a wildcard default.', 'Uses else: as a default branch.'],
        ['Introduced in Python 3.10.', 'Available in earlier Python versions.']]
    ), lists: [{example: {
        codeExamples: [
            code(`student = {"name": "Alice", "age": 20}\n\nif student.get("name") == "Alice" and student.get("age") == 20:
    print("Student identified")
else:\n    print("Unknown student")`, null, 'If-Else'),
            code(`student = {"name": "Alice", "age": 20}\n\nmatch student:
    case {"name": "Alice", "age": 20}:\n        print("Student identified")
    case _:\n        print("Unknown student")`, null, 'Match-Case')
        ], ...outputExample(`Student identified`, 'Both programs produce the same output. However, match-case is particularly useful when comparing a value against multiple patterns or examining complex data structures.')
    }}]
}, TD('Important Rules and Reminders', [
    '**Python version:** Match-case requires Python 3.10 or newer.',
    '**Indentation:** Statements inside each case must be properly indented.',
    '**Colon:** Each `match` and `case` statement must end with a colon.',
    '**Order matters:** Python checks cases from top to bottom.',
    '**First matching case:** Only the first successful case block executes.',
    '**Wildcard:** `case _:` matches anything and is commonly placed last.',
    '**Optional wildcard:** A match statement does not require a wildcard case.',
    '**Guards:** An `if` condition can be added after a pattern.',
    '**Capturing variables:** A standalone name in a pattern captures a value rather than comparing it with a variable of the same name.',
    '**No fall-through:** Python does not continue executing subsequent cases after a successful match.'
]), links([
    '[Python Official Documentation – The Match Statement](https://docs.python.org/pa/3/reference/compound_stmts.html?utm_source=chatgpt.com) – Complete syntax and pattern-matching rules.',
    '[Python Tutorial – Match Statements](https://docs.python.org/3/tutorial/controlflow.html?authuser=1\&utm_source=chatgpt.com) – Beginner-friendly explanations and examples.',
    '[PEP 636 – Structural Pattern Matching Tutorial](https://peps.python.org/pep-0636/?utm_source=chatgpt.com) – Detailed tutorial with practical examples.',
    '[PEP 634 – Structural Pattern Matching Specification](https://peps.python.org/pep-0634/?utm_source=chatgpt.com) – Technical specification of the feature.',
    '[What\'s New in Python 3.10](https://docs.python.org/3/whatsnew/3.10.html?utm_source=chatgpt.com) – Introduction of structural pattern matching.'
])]

/*
## **8. Summary and Conclusion**
The Python match-case statement is a control flow structure that implements structural pattern matching. It allows programmers to compare values against different patterns and execute corresponding instructions.
Its major components are:
- `match` – Evaluates the subject expression.
- `case` – Defines the patterns to be checked.
- `pattern` – Specifies the value or structure to match.
- `if` guard – Adds an additional condition.
- `case _` – Provides a wildcard or default pattern.

Match-case makes programs easier to organize when handling multiple possible values and complex data structures. It is especially useful for menu-driven programs, status handling, data processing, and applications that require structural comparisons.
*/