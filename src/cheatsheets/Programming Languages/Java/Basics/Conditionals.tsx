import { type Components } from "../../../../components/Documentation"
import { code, codeExample, java, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDSCOE } from "../../../../components/Reusable"

const IF = `if (condition) {\n    // Statements executed if condition is true\n}`;
const IFELSE = `if (condition) {\n\t// Statements if condition is true\n} else {\n\t// Statements if condition is false\n}`;
const IFELSEIF = `if (condition1) {\n\t// Statements if condition1 is true
} else if (condition2) {\n\t// Statements if condition2 is true
} else if (condition3) {\n\t// Statements if condition3 is true
} else {\n\t// Statements if all conditions are false\n}`;
const NESTEDIF = `if (condition1) {\n\n    if (condition2) {\n        // Statements if both conditions are true\n    }\n\n}`
const SWITCH = `switch (expression) {\n
\tcase value1:\n\t\t// Statements\n\t\tbreak;\n
\tcase value2:\n\t\t// Statements\n\t\tbreak;\n
\tcase value3:\n\t\t// Statements\n\t\tbreak;\n
\tdefault:\n\t\t// Statements if no case matches\n}`
const switchComponents = [
    '**`switch`** - Keyword that begins the selection structure.',
    '**`(expression)`** - Value evaluated by the switch statement.',
    '**`case`** - Defines a possible matching value.',
    '**`value`** - A constant or permitted case label.',
    '**`:`** - Separates the case label from its statements.',
    '**`break`** - Terminates the switch statement.',
    '**`default`** - Executes when no case matches.  ',
    '**`{ }`** - Encloses the switch statement.  '
]
const TERNARY = `variable = (condition) ? valueIfTrue : valueIfFalse;`

export const JavaConditionals: Components[] = [TD(
    'What are Java Conditional Statements?', [
        '**Java Conditional Statements** are programming statements that allow a program to make decisions and execute different blocks of code depending on whether a given condition is `true` or `false`.',
        'They control the flow of program execution by allowing the computer to choose which instructions should be performed based on specific conditions.',
        <>Conditional statements are commonly used in:<ul>
            <li>Checking whether a number is positive or negative.</li>
            <li>Determining whether a student passed or failed.</li>
            <li>Checking whether a user is eligible for a particular activity.</li>
            <li>Comparing two numbers.</li>
            <li>Selecting an option from multiple choices.</li>
        </ul></>,
        '**Main purpose:** Conditional statements make Java programs capable of making decisions instead of executing every instruction in a fixed sequence.',
        <>Java has four commonly taught conditional statement structures:<ol>
            <li>`if` statement</li><li>`if-else` statement</li><li>`if-else-if` ladder</li><li>`switch` statement</li>
        </ol></>,
        'Java also provides the **ternary operator (**`?:`**)**, which is a conditional expression used as a shorter alternative to simple `if-else` logic.'
    ]
), {
    ...TD('Basic Components of Java Conditional Statements', 'Before studying the different conditional statements, it is important to understand their components.'), ...table(
        ['Component', 'Definition'],
        [['if', 'Keyword used to test a condition.'],
        ['else', 'Keyword that executes code when the preceding if condition is false.'],
        ['else if', 'Keyword used to test another condition when the previous condition is false.'],
        ['switch', 'Keyword used to select an execution path based on a given value.'],
        ['case', 'Defines a possible matching value in a switch statement.'],
        ['default', 'Defines what happens when no switch case matches.'],
        ['condition', 'An expression that evaluates to either true or false.'],
        ['{ }', 'Curly braces that enclose a block of code.'],
        ['break', 'Ends a traditional switch case or exits the switch statement.'],
        [':', 'Separates a case label from its statements in traditional switch syntax.']]
    ), lists:[{...TD('Relational Operators', 'Relational operators compare two values and produce a Boolean result (`true` or `false`).'), ...table(
            ['Operator', 'Meaning', 'Example'],
            [['>', 'Greater than', '10 > 5 → true'],
            ['<', 'Less than', '5 < 10 → true'],
            ['>=', 'Greater than or equal to', '10 >= 10 → true'],
            ['<=', 'Less than or equal to', '5 <= 10 → true'],
            ['==', 'Equal to', '5 == 5 → true'],
            ['!=', 'Not equal to', '5 != 10 → true']]
        )
    }, {...TD('Logical Operators', 'Logical operators combine or reverse Boolean conditions.'), ...table(
            ['Operator', 'Name', 'Meaning', 'Example'],
            [['&&', 'AND', 'Both conditions must be true.', 'age >= 18 && age <= 60'],
            ['||', 'OR', 'At least one condition must be true.', 'grade >= 90 || grade == 100'],
            ['!', 'NOT', 'Reverses a Boolean value.', '!(age >= 18)']]
        )
    }, {example: {
        ...codeExample(`int age = 20;\n\nSystem.out.println(age >= 18 && age <= 60);`), ...outputExample(`true`, [
            '`age >= 18` evaluates to `true`.', '`age <= 60` evaluates to `true`.',
            'Since both conditions are true, the AND (`&&`) operator returns `true`.'
        ]), explanation: 'Java\'s `&&` and `||` operators use short-circuit evaluation, meaning the second condition may not need to be evaluated if the first condition already determines the result.'
    }}]
}, {
    title: 'Types of Java Conditional Statements', lists: [
        TDE('A. `if` Statement', 
        'The `if` statement executes a specific block of code only when its condition evaluates to `true`. If the condition is false, the block is skipped.', {
            ...syntax(IF, [
                '**`if`** - Keyword that starts the conditional statement.',
                '**`(condition)`** - Boolean expression being evaluated.',
                '**`{ }`** - Defines the block of code to execute.',
                '**Statements** - Instructions performed when the condition is true.'
            ]), ...codeExample(java(`\t\tint age = 20;\n\n\t\tif (age >= 18) {\n\t\t\tSystem.out.println("You are an adult.");\n\t\t}`)),
            ...outputExample(`You are an adult.`, [
                'The variable `age` is assigned a value of `20`.',
                'The `if` statement checks whether `age >= 18`.',
                'Since `20` is greater than or equal to `18`, the condition evaluates to `true`.',
                'Java executes the statement inside the curly braces.',
                'The program displays `You are an adult.`'
            ]), explanation: '**Important:** If the condition is false, Java skips the statements inside the `if` block.'
        }
    ), TDE('B. `if-else` Statement', 
        'The `if-else` statement allows a program to choose between two possible execution paths. The `if` block executes when the condition is true, while the `else` block executes when the condition is false.', {
            ...syntax(IFELSE, [
                '**`if`** - Tests the condition.',
                '**`(condition)`** - Expression that evaluates to true or false.',
                '**First `{ }`** - Contains statements executed when the condition is true.',
                '**`else`** - Specifies the alternative execution path.',
                '**Second `{ }`** - Contains statements executed when the condition is false.'
            ]), ...codeExample(java(`\t\tint number = 7;\n
        if (number % 2 == 0) {\t\t\tSystem.out.println("The number is even.");\t\t} else {\t\t\tSystem.out.println("The number is odd.");\t\t}`)),
            ...outputExample(`The number is odd.`, [
                'The variable `number` contains the value `7`.',
                'The modulo operator (`%`) calculates the remainder after division.',
                '`7 % 2` produces `1`.',
                'The condition `number % 2 == 0` evaluates to `false`.',
                'Therefore, Java executes the `else` block.',
                'The program displays `The number is odd.`'
            ]), explanation: '**Important:** Only one of the two blocks executes.'
        }
    ), TDE('C. `if-else-if` Ladder', [
        'The `if-else-if` ladder is used when a program needs to evaluate multiple conditions. ',
        'Java checks each condition in order and executes the block associated with the first condition that evaluates to true.',
        'If none of the conditions are true, the `else` block executes, if provided.'
    ], {
            ...syntax(IFELSEIF, [
                '**`if`** - Checks the first condition.',
                '**`else if`** - Checks another condition if the previous one is false.',
                '**`condition1`, `condition2`, `condition3`** - Boolean expressions evaluated in order.',
                '**`else`** - Executes when all preceding conditions are false.',
                '**`{ }`** - Encloses the statements for each condition.'
            ]), ...codeExample(java(`        int grade = 85;\n
\t\tif (grade >= 90) {\n\t\t\tSystem.out.println("Excellent");
\t\t} else if (grade >= 80) {\n\t\t\tSystem.out.println("Very Good");
\t\t} else if (grade >= 75) {\n\t\t\tSystem.out.println("Passed");
\t\t} else {\n\t\t\tSystem.out.println("Failed");\n\t\t}`)),
            ...outputExample(`Very Good`, [
                'The variable `grade` is assigned `85`.',
                'Java checks `grade >= 90`. This is false.',
                'Java checks `grade >= 80`. This is true.',
                'Java executes the corresponding block and displays `Very Good`.',
                'The remaining conditions are skipped.'
            ]), explanations: [
                '**Important:** The order of conditions matters because Java executes only the first matching branch.',
                'For example, placing `grade >= 75` before `grade >= 90` would cause a grade of 95 to match the 75 condition first.'
            ]
        }
    ), TDE('D. Nested `if` Statement', 
        'A nested `if` statement is an `if` statement placed inside another `if` statement. It allows a program to evaluate an additional condition after an outer condition has been satisfied.', {
            ...syntax(NESTEDIF, [
                '**Outer `if`** - Checks the first condition.',
                '**Inner `if`** - Checks another condition inside the outer block.',
                '**`condition1`** - First Boolean expression.',
                '**`condition2`** - Second Boolean expression.',
                '**Inner `{ }`** - Contains statements executed when the inner condition is true.',
                '**Outer `{ }`** - Contains the nested conditional structure.'
            ]), ...codeExample(java(`\t\tint age = 20;
\t\tboolean hasID = true;\n
\t\tif (age >= 18) {\n
\t\t\tif (hasID) {
\t\t\t\tSystem.out.println("Requirements satisfied.");
\t\t\t}\n
\t\t}`)),
            ...outputExample(`Requirements satisfied.`, [
                'The variable `age` contains `20`.',
                'The variable `hasID` contains `true`.',
                'Java evaluates the outer condition `age >= 18`.',
                'Since the outer condition is true, Java enters the outer block.',
                'Java evaluates the inner condition `hasID`.',
                'Since the inner condition is also true, the program displays `Requirements satisfied.`'
            ]), explanation: '**Important:** The inner `if` statement is evaluated only when execution enters the outer `if` block.'
        }
    ), TDE('E. `switch` Statement', [
        'The `switch` statement is a conditional structure that allows a program to select one execution path from several possible alternatives based on the value of an expression.',
        'It is especially useful when comparing one variable against several specific values.'
    ], {
            ...syntax(SWITCH, switchComponents), ...codeExample(java(`\t\tint day = 3;\n\n\t\tswitch (day) {\n
\t\t\tcase 1:\n\t\t\t\tSystem.out.println("Monday");\n\t\t\t\tbreak;\n
\t\t\tcase 2:\n\t\t\t\tSystem.out.println("Tuesday");\n\t\t\t\tbreak;\n
\t\t\tcase 3:\n\t\t\t\tSystem.out.println("Wednesday");\n\t\t\t\tbreak;\n
\t\t\tcase 4:\n\t\t\t\tSystem.out.println("Thursday");\n\t\t\t\tbreak;\n
\t\t\tcase 5:\n\t\t\t\tSystem.out.println("Friday");\n\t\t\t\tbreak;\n
\t\t\tdefault:\n\t\t\t\tSystem.out.println("Invalid day");\n\t\t}`)),
            ...outputExample(`Wednesday`, [
                'The variable `day` is assigned the value `3`.',
                'The `switch` statement evaluates the value of `day`.',
                'Java compares the value against the available cases.',
                '`case 3` matches the value.',
                'Java executes `System.out.println("Wednesday");`.',
                'The `break` statement terminates the switch structure.'
            ]), explanation: '**Important:** In traditional switch statements, `break` prevents execution from continuing into the following cases. Without it, execution can fall through to subsequent case statements. '
        }
    ), TDE('F. Ternary Operator (`?:`)', [
        'The ternary operator is a conditional expression that provides a shorter way to represent a simple `if-else` decision.',
        'It is called a ternary operator because it uses three operands.'
    ], {
            ...syntax(TERNARY, [
                '**`variable`** - Stores the resulting value.',
                '**`(condition)`** - Boolean expression being evaluated.',
                '**`?`** - Separates the condition from the true result.',
                '**`valueIfTrue`** - Value selected when the condition is true.',
                '**`:`** - Separates the true and false results.',
                '**`valueIfFalse`** - Value selected when the condition is false.'
            ]), codeExamples: [code(java(`\t\tint age = 20;\n
\t\tString result = (age >= 18)
\t\t                ? "Adult"
\t\t                : "Minor";\n
\t\tSystem.out.println(result);`)), code(`int age = 20;\nString result;\n
if (age >= 18) {\n    result = "Adult";
} else {\n    result = "Minor";\n}\n
System.out.println(result);`, null, 'Equivalent `if-else` version')],
            ...outputExample(`Adult`, [
                'The variable `age` contains `20`.', 'Java checks whether `age >= 18`.', 'The condition evaluates to `true`.',
                'The ternary operator selects `"Adult"`.', 'The selected value is stored in `result`.', 'The program displays `Adult`.'
            ]), explanation: [
                'Both examples produce the same output.',
                '**Important:** Use the ternary operator for simple decisions. For complicated conditions or multiple instructions, an ordinary `if-else` structure is usually easier to read.'
            ]
        }
    )]
}, {
    ...TD('Comparison of Java Conditional Statements', 'The following table summarizes the differences between the conditional structures.'), ...table(
        ['Type', 'Main purpose', 'Number of possible paths'],
        [['if', 'Executes code when a condition is true.', 'One'],
        ['if-else', 'Chooses between two alternatives.', 'Two'],
        ['if-else-if', 'Evaluates multiple conditions.', 'Multiple'],
        ['Nested if', 'Checks a condition inside another condition.', 'Multiple, depending on nesting'],
        ['switch', 'Selects an action based on matching values.', 'Multiple'],
        ['Ternary ?:', 'Shorter conditional expression.', 'Two']]
    )
}, TDE('Additional Example: Student Grading System', [
        'This example combines conditional statements to demonstrate how Java makes decisions in a practical program.',
        '**Scenario:** A program evaluates a student\'s numerical grade and displays the corresponding remark.'
    ], {
        ...codeExample(java(`\t\tint grade = 92;\n
\t\tif (grade >= 90 && grade <= 100) {\n\t\t    System.out.println("Grade: A\\nRemark: Excellent");
\t\t} else if (grade >= 80 && grade < 90) {\n\t\t    System.out.println("Grade: B\\nRemark: Very Good");
\t\t} else if (grade >= 75 && grade < 80) {\n\t\t    System.out.println("Grade: C\\nRemark: Passed");
\t\t} else if (grade >= 0 && grade < 75) {\n\t\t    System.out.println("Grade: F\\nRemark: Failed");
\t\t} else {\n\t\t\tSystem.out.println("Invalid grade.");\n\t\t}`)),
        ...outputExample(`Grade: A\nRemark: Excellent`, [
            'The program initializes the `grade` variable with a value of `92`.',
            'The first condition checks whether the grade is between 90 and 100.',
            'Both conditions are true.',
            'Java executes the first conditional block.',
            'The program displays `Grade: A` and `Remark: Excellent`.',
            'The remaining conditions are skipped.'
        ]), explanation: 'This example demonstrates how `if`, `else if`, `else`, relational operators, and logical operators work together.'
    }
), TD('Important Reminders When Using Java Conditional Statements', [
    '**Conditions must produce Boolean values.** Java conditional statements require conditions that evaluate to `true` or `false`.',
    '**Use double equal signs (**`==`**) for comparison.** A single equal sign (`=`) is an assignment operator.',
    '**Use curly braces (**`{ }`**) to organize code blocks.** They identify which statements belong to a particular condition.',
    '**Condition order matters.** In an `if-else-if` ladder, Java executes the first condition that evaluates to true.',
    '**The `else` statement is optional.** You can use an `if` statement without an `else` statement.',
    '**Use `break` in traditional switch statements when appropriate.** It prevents unwanted fall-through.',
    '**The `default` case is optional.** It provides an alternative when no switch case matches.',
    '**Use the ternary operator for simple decisions.** Avoid making complicated nested ternary expressions that are difficult to understand.',
    '**Java is case-sensitive.** Write `if`, `else`, and `switch` in lowercase.',
    '**Use `&&`**, `||`**, and `!` to combine conditions.** These operators help create more specific decision-making logic.'
]), TDE(`Java Conditional Statements Cheat Sheet`, 'Quick syntax reference', {
    codeExamples: [
        code(IF, null, '1. If statement'),    code(IFELSE, null, '2. If-else statement'), code(IFELSEIF, null, '3. If-else-if ladder'),
        code(NESTEDIF, null, '4. Nested if'), code(SWITCH, null, '5. Switch statement'),  code(TERNARY, null, '6. Ternary operator'),
    ]
}), links([
    '[Oracle Java Tutorials – The if-then and if-then-else Statements](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/if.html?utm_source=chatgpt.com) – Explains the basic `if` and `if-else` structures.',
    '[Oracle Java Tutorials – The switch Statement](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html?utm_source=chatgpt.com) – Explains switch cases, default cases, and break statements.',
    '[Oracle Java Tutorials – Equality, Relational, and Conditional Operators](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html?utm_source=chatgpt.com) – Discusses comparison, logical, and ternary operators.',
    '[Oracle Java Tutorials – Summary of Control Flow Statements](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flowsummary.html?utm_source=chatgpt.com) – Provides an overview of Java control flow.',
    '[Java Language Specification – The if Statement](https://download.java.net/java/early_access/jdk26/docs/specs/jls/jls-14.html?utm_source=chatgpt.com) – Provides the formal Java language rules.'
])]
/*
## **9. Conclusion**
Java Conditional Statements are essential programming structures that allow applications to make decisions based on specific conditions. They help programmers control the execution of code and determine which instructions should be performed.
The `if`, `if-else`, `if-else-if`, nested `if`, and `switch` statements provide different ways to implement decision-making. Meanwhile, the ternary operator offers a shorter alternative for simple conditional expressions.
Understanding these structures is important for developing logical, interactive, and efficient Java programs.
**Suggested next topic:** Java Loops (`for`, `while`, and `do-while`) using the same research format, including definitions, syntax components, examples, outputs, and explanations.
*/

export const JavaSwitch: Components[] = [TDE('What is Java Switch Statement?', [
    'A **switch statement** in Java is a decision-making control structure that allows a program to select and execute one block of code from multiple possible alternatives based on the value of an expression.',
    'It is commonly used when a program needs to compare one variable or expression against several possible values.',
    'Instead of writing multiple `if-else if` statements, a switch statement provides a more organized and readable way to handle multiple choices.',
    <>Purpose of a switch statement:<ul>
        <li>To execute different instructions depending on a given value.</li><li>To simplify programs with multiple possible conditions.</li>
        <li>To improve code readability.</li><li>To handle menu selections, days of the week, grades, and other fixed choices.</li>
    </ul></>,
    <><b>Example of a real-life application:</b> A program displays a different message depending on the selected day:<ul>
        <li>1 = Monday</li><li>2 = Tuesday</li><li>3 = Wednesday</li><li>4 = Thursday</li><li>5 = Friday</li>
    </ul></>, 'The switch statement checks the selected number and executes the corresponding instruction.'
    ], {
        description: 'Basic Syntax of Java Switch Statement',
        ...syntax(SWITCH, switchComponents),
        explanation: <>How Java Switch Statement Works<ol>
            <li>The program evaluates the expression inside `switch()`.</li>
            <li>Java compares its value with the available `case` labels.</li>
            <li>If a matching case is found, its statements are executed.</li>
            <li>The `break` statement exits the switch block.</li>
            <li>If no case matches, the `default` block is executed, if provided.</li>
            <li>The program continues with the statement following the switch block.</li>
        </ol></>
    }
), {
    title: 'Examples of Java Switch Statement', lists: [TDSCOE(
        'Simple Switch Statement', 'A simple switch statement checks a variable against several possible values and executes the matching case.', ``,
        java(`\t\tint number = 2;\n\n\t\tswitch (number) {
\t\t\tcase 1:\n\t\t\t\tSystem.out.println("One");\n\t\t\t\tbreak;\n
\t\t\tcase 2:\n\t\t\t\tSystem.out.println("Two");\n\t\t\t\tbreak;\n
\t\t\tcase 3:\n\t\t\t\tSystem.out.println("Three");\n\t\t\t\tbreak;\n
\t\t\tdefault:\n\t\t\t\tSystem.out.println("Invalid number");\n\t\t}`), `Two`, [
            'The variable `number` is assigned the value `2`.',
            'The switch statement evaluates `number`.',
            'Java compares `2` with each case value.',
            '`case 2` matches the value of the variable.',
            '`System.out.println("Two")` displays `Two`.',
            '`break` terminates the switch statement.',
            'Therefore, the output is `Two`.'
        ]
    ), TDSCOE(
        'Switch Statement with Default Case', 'The `default` case executes when none of the specified case values matches the expression.', ``,
        java(`\t\tint number = 5;\n\n\t\tswitch (number) {
\t\t\tcase 1:\n\t\t\t\tSystem.out.println("Monday");\n\t\t\t\tbreak;\n
\t\t\tcase 2:\n\t\t\t\tSystem.out.println("Tuesday");\n\t\t\t\tbreak;\n
\t\t\tcase 3:\n\t\t\t\tSystem.out.println("Wednesday");\n\t\t\t\tbreak;\n
\t\t\tdefault:\n\t\t\t\tSystem.out.println("Invalid day");\n\t\t}`), `Invalid day`, [
            'The variable `number` contains `5`.',
            'Java checks the available cases.',
            'There is no case with the value `5`.',
            'The `default` block executes.',
            'The program displays `Invalid day`.'
        ]
    ), TDSCOE(
        'Switch Statement Using String', 'A switch statement can evaluate a `String` variable and compare it with different text values.', ``,
        java(`\t\tString grade = "A";\n\n\t\tswitch (grade) {
\t\t\tcase "A":\n\t\t\t\tSystem.out.println("Excellent");\n\t\t\t\tbreak;\n
\t\t\tcase "B":\n\t\t\t\tSystem.out.println("Very Good");\n\t\t\t\tbreak;\n
\t\t\tcase "C":\n\t\t\t\tSystem.out.println("Good");\n\t\t\t\tbreak;\n
\t\t\tcase "D":\n\t\t\t\tSystem.out.println("Needs Improvement");\n\t\t\t\tbreak;\n
\t\t\tdefault:\n\t\t\t\tSystem.out.println("Invalid Grade");\n\t\t}`), `Excellent`, [
            'The variable `grade` contains the string `"A"`.',
            'Java compares the string with each case.',
            '`case "A"` matches the variable\'s value.',
            'The program displays `Excellent`.',
            'The `break` statement exits the switch block.',
            '**Note:** Java added support for `String` expressions in switch statements in Java 7.'
        ]
    ), TDSCOE(
        'Switch Statement Using Character', 'A switch statement can evaluate a `char` variable and execute a case that matches its character value.', ``,
        java(`\t\tchar letter = 'B';\n\n\t\tswitch (letter) {
\t\t\tcase 'A':\n\t\t\t\tSystem.out.println("Apple");\n\t\t\t\tbreak;\n
\t\t\tcase 'B':\n\t\t\t\tSystem.out.println("Banana");\n\t\t\t\tbreak;\n
\t\t\tcase 'C':\n\t\t\t\tSystem.out.println("Cherry");\n\t\t\t\tbreak;\n
\t\t\tdefault:\n\t\t\t\tSystem.out.println("Unknown letter");\n\t\t}`), `Banana`, [
            'The variable `letter` is assigned the character `\'B\'`.',
            'The switch statement evaluates the character.',
            '`case \'B\'` matches the value.',
            'The program displays `Banana`.',
            '`break` exits the switch statement.',
            '**Important:** A Java `char` uses single quotation marks, while a `String` uses double quotation marks.'
        ]
    ), TDSCOE(
        'Switch Statement with Multiple Cases', 'Multiple case labels can share the same statements when different values should produce the same result.', ``,
        java(`\t\tint day = 6;\n\n\t\tswitch (day) {
\t\t\tcase 1:\n\t\t\tcase 2:\n\t\t\tcase 3:\n\t\t\tcase 4:\n\t\t\tcase 5:\n\t\t\t\tSystem.out.println("Weekday");\n\t\t\t\tbreak;\n
\t\t\tcase 6:\n\t\t\tcase 7:\n\t\t\t\tSystem.out.println("Weekend");\n\t\t\t\tbreak;\n
\t\t\tdefault:\n\t\t\t\tSystem.out.println("Invalid day");\n\t\t}`), `Weekend`, [
            'The variable `day` contains `6`.',
            'Java checks the case labels.',
            '`case 6` matches the value.',
            'The statements shared by cases 6 and 7 are executed.',
            'The program displays `Weekend`.',
            '**Important concept:** This example uses *fall-through behavior*. Multiple case labels can appear consecutively without statements between them. They share the statements following the last label.'
        ]
    ), TDSCOE(
        'Switch Statement Without Break', 'A switch statement without a `break` may continue executing the statements under subsequent case labels. This behavior is called *fall-through*.', ``,
        java(`\t\tint number = 1;\n\n\t\tswitch (number) {
\t\t\tcase 1:\n\t\t\t\tSystem.out.println("One");\n
\t\t\tcase 2:\n\t\t\t\tSystem.out.println("Two");\n
\t\t\tcase 3:\n\t\t\t\tSystem.out.println("Three");\n
\t\t\tdefault:\n\t\t\t\tSystem.out.println("Default");\n\t\t}`), `One\nTwo\nThree\nDefault`, [
            'The variable `number` contains `1`.',
            'Java finds a match at `case 1`.',
            'It displays `One`.',
            'Since there is no `break`, execution continues into `case 2`.',
            'It displays `Two` and then `Three`.',
            'Execution reaches `default` and displays `Default`.',
            '**Important:** Fall-through is sometimes intentional, but forgetting `break` can cause unexpected program results.'
        ]
    ), TDE(
        'Switch Statement Using User Input', 'A switch statement can evaluate input entered by a user through the `Scanner` class.', [{
            ...codeExample(`\t\tScanner input = new Scanner(System.in);\n
\t\tSystem.out.print("Enter a number (1-3): ");\n\t\tint choice = input.nextInt();\n\n\t\tswitch (choice) {
\t\t\tcase 1:\n\t\t\t\tSystem.out.println("You selected One");\n\t\t\t\tbreak;\n
\t\t\tcase 2:\n\t\t\t\tSystem.out.println("You selected Two");\n\t\t\t\tbreak;\n
\t\t\tcase 3:\n\t\t\t\tSystem.out.println("You selected Three");\n\t\t\t\tbreak;\n
\t\t\tdefault:\n\t\t\t\tSystem.out.println("Invalid choice");
\t\t}\n\n\t\tinput.close();`, 'import java.util.Scanner;'),
            outputExamples: [
                output(`Enter a number (1-3): 2`, null, 'Sample input'),
                output(`You selected Two`)
            ], explanations: [
                '`Scanner` allows the program to receive user input.', '`nextInt()` reads the integer entered by the user.',
                'The input is stored in the variable `choice`.', 'The switch statement checks the entered number.',
                'Since the user entered `2`, `case 2` executes.', 'The program displays `You selected Two`.'
            ]
        }]
    )]
}, {
    ...TD('Other Forms of Java Switch', 'Modern Java also supports enhanced switch syntax. These forms reduce unnecessary code and can make programs easier to read.'), 
    lists: [TDE('A. Switch Statement Using Arrow Syntax (**`->`**)', 
        'Arrow syntax is a modern form of switch statement that uses `->` instead of `:`. It does not require `break` to prevent fall-through between cases.', {
            ...syntax(`switch (expression) {\n    case value1 -> statement1;\n    case value2 -> statement2;\n    case value3 -> statement3;\n    default -> statement4;\n}`),
            ...codeExample(java(`\t\tint day = 2;\n\n\t\tswitch (day) {
\t\t\tcase 1 -> System.out.println("Monday");
\t\t\tcase 2 -> System.out.println("Tuesday");
\t\t\tcase 3 -> System.out.println("Wednesday");
\t\t\tdefault -> System.out.println("Invalid day");\n\t\t}`)),
            ...outputExample(`Tuesday`, [
                'The variable `day` contains `2`.', 'Java evaluates the switch expression.', '`case 2` matches the value.',
                'The statement following `->` executes.', 'The program displays `Tuesday`.'
            ]), explanations: [
                'Unlike traditional colon-style cases, arrow-style cases do not fall through into the next case.',
                'Arrow-style switch rules are supported in Java 14 and later as a permanent feature.'
            ]
        }
    ), TDE('B. Switch Expression', 
        'A switch expression is a modern form of switch that returns a value. Unlike a traditional switch statement, it can be assigned directly to a variable.', {
            ...syntax(`dataType variable = switch (expression) {\n\tcase value1 -> result1;\n\tcase value2 -> result2;\n\tdefault -> result3;\n};`),
            ...codeExample(java(`\t\tint day = 2;\n\n\t\tString result = switch (day) {
\t\t\tcase 1 -> "Monday";\n\t\t\tcase 2 -> "Tuesday";\n\t\t\tcase 3 -> "Wednesday";\n\t\t\tdefault -> "Invalid day";
\t\t};\n\n\t\tSystem.out.println(result);`)),
            ...outputExample(`Tuesday`, [
                'The variable `day` contains `2`.', 'The switch expression evaluates the value.', '`case 2` matches the expression.',
                'The switch expression returns `"Tuesday"`.', 'The returned value is stored in `result`.', '`System.out.println(result)` displays `Tuesday`.'
            ]), explanation: '**Key difference:** A switch statement performs an action, while a switch expression produces a value.'
        }
    ), TDE('C. Switch Expression Using `yield`', 
        'The `yield` keyword returns a value from a block inside a switch expression.', {
            ...syntax(`dataType variable = switch (expression) {
\tcase value1 -> {\n\t\t// Statements\n\t\tyield result1;\n\t}\n
\tcase value2 -> {\n\t\t// Statements\n\t\tyield result2;\n\t}\n
\tdefault -> {\n\t\tyield result3;\n\t}\n};`),
            ...codeExample(java(`\t\tint number = 2;\n\n\t\tString result = switch (number) {
\t\t\tcase 1 -> {\n\t\t\t\tyield "One";\n\t\t\t}\n
\t\t\tcase 2 -> {\n\t\t\t\tyield "Two";\n\t\t\t}\n
\t\t\tdefault -> {\n\t\t\t\tyield "Unknown";\n\t\t\t}
\t\t};\n\n\t\tSystem.out.println(result);`)),
            ...outputExample(`Two`, [
                'The variable `number` contains `2`.', 'Java evaluates the switch expression.', '`case 2` matches the value.',
                'The `yield` keyword returns `"Two"`.', 'The returned value is stored in `result`.', 'The program displays `Two`.'
            ]), explanation: '`yield` is useful when a case needs multiple statements before returning a value.'
        }
    )]
}, {
    ...TD('Java Switch Statement Data Types', 'Traditional Java switch statements support the following selector types:'), ...table(
        ['Data type', 'Example', 'Description'],
        [['byte', 'byte num = 1;', 'Small integer values'],
        ['short', 'short num = 2;', 'Short integer values'],
        ['int', 'int num = 3;', 'Integer values'],
        ['char', "char letter = 'A';", 'Single characters'],
        ['String', 'String name = "John";', 'Text values'],
        ['enum', 'Day day = Day.MONDAY;', 'Enumerated constants'],
        ['Wrapper types', 'Integer num = 1;', 'Supported corresponding wrapper types']],
        '**Note:** Java\'s switch capabilities have expanded in newer versions, including pattern matching and additional selector types. The table describes the traditional switch types commonly taught in introductory Java programming. '
    )
}, {
    ...TD('Difference Between Switch Statement and If-Else Statement', 'Both are decision-making structures, but they have different purposes.'), ...table(
        ['Switch Statement', 'If-Else Statement'],
        [['Uses switch, case, and default.', 'Uses if, else if, and else.'],
        ['Compares an expression against case labels.', 'Evaluates Boolean conditions.'],
        ['Suitable for multiple fixed choices.', 'Suitable for complex conditions and ranges.'],
        ['Traditional syntax commonly uses break.', 'Does not require break.'],
        ['Can be more readable for multiple fixed values.', 'Can be more flexible for different conditions.']]
    ), lists:[{example: {
        codeExamples: [
            code(`int number = 2;\n\nswitch (number) {\n\tcase 1:\n\t\tSystem.out.println("One");\n\t\tbreak;
\tcase 2:\n\t\tSystem.out.println("Two");\n\t\tbreak;\n\tdefault:\n\ttSystem.out.println("Other");\n}`, null, 'Switch statement'),
            code(`int number = 2;\n\nif (number == 1) {\n\tSystem.out.println("One");\n} else if (number == 2) {\n\tSystem.out.println("Two");\n} else {\n\tSystem.out.println("Other");\n}`, null, 'If-else statement'),
        ], ...outputExample(`Two`, 'Both programs produce the same output, but they use different decision-making structures.', 'Output of both programs')
    }}]
}, {
    ...TD('Java Switch Statement Cheat Sheet', 'Quick syntax reference'), example: {
        codeExamples: [
            code(`switch (value) {\n\tcase 1:\n\t\t// Code\n\t\tbreak;\n\tdefault:\n\t\t// Code\n}`, null, '1. Traditional switch'),
            code(`switch (value) {\n\tcase 1:\n\tcase 2:\n\t\t// Shared code\n\t\tbreak;\n}`, null, '2. Multiple cases'),
            code(`default:\n\t// Code if no case matches`, null, '3. Default case'),
            code(`switch (value) {\n\tcase 1 -> System.out.println("One");\n\tdefault -> System.out.println("Other");\n}`, null, '4. Arrow syntax'),
            code(`String result = switch (value) {\n\tcase 1 -> "One";\n\tdefault -> "Other";\n};`, null, '5. Switch expression'),
            code(`String result = switch (value) {\n\tcase 1 -> {\n\t\tyield "One";\n\t}\n\tdefault -> {\n\t\tyield "Other";\n\t}\n};`, null, '6. Yield keyword'),
        ]
    }
}, keyTakeways([
    'A switch statement is a decision-making structure in Java.',
    'The `switch` keyword begins the selection process.',
    'The expression contains the value being evaluated.',
    'The `case` keyword specifies possible matching values.',
    'The `break` keyword exits the switch block.',
    'The `default` keyword handles unmatched values.',
    'Fall-through occurs when execution continues into subsequent cases without a terminating statement.',
    'Multiple case labels can share the same statements.',
    'String values can be evaluated using switch statements.',
    'Modern Java supports arrow-style switch rules and switch expressions.',
    'A switch expression returns a value, while a switch statement primarily executes instructions.',
    'The `yield` keyword returns a value from a block inside a switch expression.'
]), links([
    '[The switch Statement – Java Tutorials](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html?utm_source=chatgpt.com) — Basic switch syntax, cases, break, and default.',
    '[Switch Expressions and Statements – Oracle](https://docs.oracle.com/en/java/javase/23/language/switch-expressions-and-statements.html?utm_source=chatgpt.com) — Modern switch syntax and arrow cases.',
    '[Java Language Specification – Switch Statement](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html?utm_source=chatgpt.com) — Technical language specifications.',
    '[Java SE 17 – Switch Expressions](https://docs.oracle.com/en/java/javase/17/language/switch-expressions-and-statements.html?trk=public_post_comment-text\&utm_source=chatgpt.com) — Switch expressions and yield.',
    '[Java Language Specification – Switch Expressions](https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-15.html?utm_source=chatgpt.com) — Formal rules for switch expressions.'
])]