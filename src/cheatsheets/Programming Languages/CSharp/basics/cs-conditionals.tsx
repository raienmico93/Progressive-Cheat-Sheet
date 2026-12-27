import { type Components } from "../../../../components/Documentation"

export const CSConditionals: Components[] = [
    {
        title: 'What is Java?'
    }
]

export const CSIfandIfElse: Components[] = [
    {
        title: 'If Statement', definition: 'The most basic conditional. It executes a block of code strictly if a specified boolean expression evaluates to `true`.', example: {
            syntax: {codeSyntax: `if (condition)\n{\n    // Code to execute if condition is true\n}`},
            codeExample: {code: `int age = 20;\n\nif (age >= 18)\n{\n    Console.WriteLine("You are an adult.");\n}`},
            outputExample: {outputCode: `You are an adult.`}, explanations: [
                'The program evaluates `age >= 18`. Because 20 is greater than 18, the condition is `true`, and the string "You are an adult." is printed to the console.',
                'If `age` were 15, the code inside the braces would be skipped entirely.'
            ]
        }
    }, {
        title: 'If else Stateiemt', definition: 'Paired with an `if` statement, it executes a block of code when the `if` condition evaluates to `false`. It acts as the default fallback.', example: {
            syntax: {codeSyntax: `if (condition)\n{\n    // Code runs if condition is true\n}\nelse\n{\n    // Code runs if condition is false\n}`},
            codeExample: {code: `bool hasTicket = false;\n\nif (hasTicket)\n{\n    Console.WriteLine("Welcome to the show!");\n}\nelse\n{\n    Console.WriteLine("You must purchase a ticket.");\n}`},
            outputExample: {outputCode: `You must purchase a ticket.`}, explanations: [
                'Since `hasTicket` is `false`, the initial `if` block is skipped.',
                'The program automatically routes to the `else` block and prints "You must purchase a ticket."'
            ]
        }
    }, {
        title: 'else If Ladder (if-else if-else)', 
        definition: 'Used to specify a new condition to test if the preceding `if` (or `else if`) condition evaluates to `false`. It allows you to chain multiple distinct conditions together.', example: {
            syntax: {codeSyntax: `if (condition1)\n{\n    // Code runs if condition1 is true\n}\nelse if (condition2)\n{\n    // Code runs if condition2 is true\n}
else\n{\n    // Code runs if all previous conditions are false\n}`},
            codeExample: {code: `int score = 75;\n\nif (score >= 90)\n{\n    Console.WriteLine("Grade: A");\n}\nelse if (score >= 80)\n{\n    Console.WriteLine("Grade: B");\n}
else if (score >= 70)\n{\n    Console.WriteLine("Grade: C");\n}\nelse\n{\n    Console.WriteLine("Grade: F");\n}`},
            outputExample: {outputCode: `Grade: C`}, explanations: [
                'The program checks from top to bottom. `score >= 90` is false. `score >= 80` is false. `score >= 70` is `true`, so it prints "Grade: C".',
                'Once a true condition is met, the rest of the chain is completely ignored.'
            ]
        }
    }, {
        title: 'Nested if Statements', 
        definition: 'An if statement placed inside another if or else block. This is used for complex, multi-layered decisions where the second condition depends entirely on the success of the first one.', example: {
            syntax: {codeSyntax: `if (firstCondition)\n{\n    if (secondCondition)\n    {\n        // Code runs only if BOTH conditions are true\n    }\n}`},
            codeExample: {code: `bool hasId = true;\nint age = 20;\n
if (hasId)\n{\n    if (age >= 21)\n    {\n        Console.WriteLine("Entry granted.");\n    }\n    else\n    {\n        Console.WriteLine("Underage. Entry denied.");\n    }\n}
else\n{\n    Console.WriteLine("No ID. Entry denied.");\n}`},
            outputExample: {outputCode: ``}, explanations: [
                'The program first evaluates the outer condition hasId. Because it\'s true, it steps inside the block and encounters the second condition: age >= 21.',
                'Since 20 is less than 21, it triggers the inner else block, printing "Underage. Entry denied.".'
            ]
        }
    }
]

export const CSShorthandConditionals: Components[] = [
    {
        title: 'The Ternary Operator (`?:`)', 
        definition: 'The ternary operator is a compact, single-line alternative to the traditional `if-else` statement. It evaluates a boolean condition and returns one of two values depending on whether the condition is true or false.', example: {
            //syntax: {codeSyntax: ``},
            codeExample: {code: `int score = 85;\nstring result = (score >= 50) ? "Pass" : "Fail";\n\nConsole.WriteLine(result);`},
            outputExample: {outputCode: `Pass`}, explanations: [
                <><strong>The Condition</strong>: `(score &gt;= 50)` is checked first.</>,
                <><strong>The True Outcome</strong>: If the condition is true, the value immediately after the `?` (`"Pass"`) is returned.</>,
                <><strong>The False Outcome</strong>: If the condition is false, the value after the `:` (`"Fail"`) is returned.</>
            ]
        }
    }, {
        title: 'The Null-Coalescing Operator (`??`)', 
        definition: 'This operator is used to provide a fallback value for nullable value types or reference types. It returns the left-hand operand if it is not null; otherwise, it evaluates and returns the right-hand operand.', example: {
            //syntax: {codeSyntax: ``},
            codeExample: {code: `string? inputName = null;\nstring displayName = inputName ?? "Anonymous Guest";\n\nConsole.WriteLine(displayName);`},
            outputExample: {outputCode: `Anonymous Guest`}, explanations: [
                'The operator checks `inputName`.',
                'Because `inputName` is `null` in this scenario, the operator "falls back" to the right side and assigns `"Anonymous Guest"` to `displayName`.',
                'If `inputName` had been `"Alice"`, `displayName` would have been `"Alice"`.'
            ]
        }
    }, {
        title: 'The Null-Coalescing Assignment Operator (`??=`)', 
        definition: 'Introduced in C# 8.0, this operator assigns the value of the right-hand operand to the left-hand operand only if the left-hand operand evaluates to `null`. If the left-hand variable already has a value, nothing changes.', example: {
            //syntax: {codeSyntax: ``},
            codeExample: {code: `List<string>? highScores = null;\nhighScores ??= new List<string>();\nhighScores.Add("JohnDoe");`},
            outputExample: {outputCode: ``}, explanations: [
                'Before this line, `highScores` is `null`.',
                'The `??=` operator sees the `null`, instantiates a `new List<string>()`, and assigns it to `highScores`.',
                'This safely prevents a `NullReferenceException` when `Add()` is called on the next line. If the list had already existed, the instantiation would have been skipped entirely.'
            ]
        }
    }, {
        title: 'The Null-Conditional Operator (`?.` or `?[]`)', 
        definitions: ['Affectionately known as the "safe navigation operator," this allows you to access members (properties, methods) or elements of an object only if that object is not null.',
            'If the object is null, the operation instantly short-circuits and returns `null` instead of crashing.'], example: {
            //syntax: {codeSyntax: ``},
            codeExample: {code: `Customer? customer = GetCustomerFromDatabase();\nint? nameLength = customer?.Name?.Length;\n\nConsole.WriteLine(nameLength);`},
            outputExample: {outputCode: ``}, explanations: [
                'Without this operator, if `customer` or `customer.Name` were null, accessing `.Length` would throw a crash-inducing `NullReferenceException`.',
                'With `?.`, C# checks if `customer` is null. If it is, the evaluation stops, and `nameLength` becomes `null`.',
                'If `customer` is valid, it checks `customer.Name`. If that is valid, it finally grabs the `.Length`.',
                'Note: Because the result could be null, the receiving variable (`nameLength`) must be a nullable type (`int?`).'
            ]
        }
    },
]

export const CSSwitchStatement: Components[] = [
    {
        title: 'What is switch Statement?', definitions: [
            'The `switch` statement in C# is a control flow structure used to execute one block of code out of multiple possibilities based on the value of a match expression.',
            'It’s a cleaner, more readable alternative to a massive chain of `if-else if` statements.'
        ]
    }, {
        title: 'The Classic Switch Statement', definition: 'The traditional `switch` statement evaluates a single variable or expression against a list of literal values (`case`). If a match is found, the corresponding code block runs until it hits a jump statement (usually `break`).', example: {
            //syntax: {codeSyntax: ``},
            codeExample: {code: `int dayNumber = 3;\n\nswitch (dayNumber)\n{
    case 1:\n        Console.WriteLine("Monday");\n        break;\n    case 2:\n        Console.WriteLine("Tuesday");\n        break;
    case 3:\n        Console.WriteLine("Wednesday");\n        break;\n    default:\n        Console.WriteLine("Another day");\n        break;\n}`},
            outputExample: {outputCode: `Wednesday`}, explanations: [
                <><strong>switch (dayNumber)</strong>: Specifies the variable being evaluated.</>,
                <><strong>case 3:</strong>: C# checks if `dayNumber == 3`. Since it does, it executes the code below it.</>,
                <><strong>break;</strong>: Prevents the code from "falling through" to the next case. C# strictly requires a jump statement (`break`, `return`, or `throw`) for non-empty cases.</>,
                <><strong>default:</strong>: The fallback block. If no cases match, this runs. (Think of it as the final `else`).</>
            ]
        }
    }, {
        title: 'Grouped Cases (Multi-Case Match)', definition: 'When multiple cases need to execute the exact same logic, you can stack `case` labels on top of each other without a `break` between them.', example: {
            //syntax: {codeSyntax: ``},
            codeExample: {code: `char grade = 'B';\n\nswitch (char.ToUpper(grade))\n{\n    case 'A':\n    case 'B':\n    case 'C':\n        Console.WriteLine("Passed!");\n        break;
    case 'D':\n    case 'F':\n        Console.WriteLine("Failed.");\n        break;\n    default:\n        Console.WriteLine("Invalid Grade.");\n        break;\n}`},
            outputExample: {outputCode: `Passed!`}, explanations: [
                "Because `case 'A'` and `case 'B'` are empty, C# allows them to fall through to `case 'C'`.",
                "If `grade` is 'A', 'B', or 'C', the console will print `\"Passed!\"`"
            ]
        }
    }, {
        title: 'Pattern Matching (Type Patterns)', definition: 'Introduced in C# 7, this allows the `switch` statement to evaluate the **data type** of an object rather than just its value.', example: {
            //syntax: {codeSyntax: ``},
            codeExample: {code: `object vehicle = new Car { Passengers = 4 };\n\nswitch (vehicle)\n{
    case Car c:\n        Console.WriteLine($"It's a car with {c.Passengers} passengers.");\n        break;
    case Truck t:\n        Console.WriteLine($"It's a truck with a load capacity of {t.LoadCapacity} tons.");\n        break;
    case null:\n        Console.WriteLine("No vehicle provided.");\n        break;
    default:\n        Console.WriteLine("Unknown vehicle type.");\n        break;\n}`},
            outputExample: {outputCode: `It's a car with 4 passengers`}, explanations: [
                <><strong>case Car c:</strong>: Checks if the `vehicle` object is an instance of the `Car` class.</>,
                'If it is, C# automatically casts it and assigns it to a new local variable `c`, which you can immediately use within that case block.'
            ]
        }
    }, {
        title: 'Case Guarding with the `when` Clause', definition: 'You can add a `when` clause to a case to specify an additional condition (a "guard") that must be true for the case to match.', example: {
            //syntax: {codeSyntax: ``},
            codeExample: {code: `int age = 21;\n\nswitch (age)\n{
    case int a when a < 13:\n        Console.WriteLine("Child");\n        break;\n    case int a when a >= 13 && a < 20:\n        Console.WriteLine("Teenager");\n        break;
    case int a when a >= 20:\n        Console.WriteLine("Adult");\n        break;\n    default:\n        Console.WriteLine("Invalid age");\n        break;\n}`},
            outputExample: {outputCode: `Adult`}, explanations: [
                'The code doesn\'t just check if `age` is an integer; the `when` clause applies extra boolean logic.',
                'Even though `age` matches `int a`, the case won\'t execute unless the condition after `when` is also met.'
            ]
        }
    }, {
        title: 'Modern Switch Expressions (C# 8+)', 
        definition: 'A streamlined, more concise version of the switch statement that **returns a value**. It eliminates the verbose `case`, `break`, and `switch` block syntax in favor of a clean, lambda-like (`=>`) arrow syntax.', example: {
            //syntax: {codeSyntax: ``},
            codeExample: {code: `int position = 2;\n\nstring medal = position switch\n{
    1 => "Gold",\n    2 => "Silver",\n    3 => "Bronze",\n    _ => "No Medal" // The discard pattern acts as the 'default'\n};\n\nConsole.WriteLine($"You won a {medal} medal!");`},
            outputExample: {outputCode: `Silver`}, explanations: [
                <><strong>position switch</strong>: The variable comes *before* the keyword `switch`.</>,
                <><strong>2 =&gt; "Silver"</strong>: If `position` is 2, the expression evaluates to and returns `"Silver"`.</>,
                <><strong>`_` (Discard)</strong>: Acts exactly like the `default` keyword in classic switch statements.</>,
                <><strong>Semicolon ;</strong>: Because this is an assignment expression, the entire block ends with a semicolon.</>
            ]
        }
    }, {
        title: 'Relational & Logical Patterns (C# 9+)', 
        definition: 'Modern C# allows you to use relational operators (`<`, `>`, `<=`, `>=`) and logical operators (`and`, `or`, `not`) directly inside both switch statements and expressions.', example: {
            //syntax: {codeSyntax: ``},
            codeExample: {code: `int temperature = 28;\n\nstring weatherAdvice = temperature switch\n{
    <= 0 => "Freezing! Wear a heavy coat.",\n    > 0 and <= 15 => "Chilly. Wear a jacket.",\n    > 15 and <= 30 => "Perfect weather.",
    > 30 or 100 => "It's scorching hot!",\n    _ => "Unknown anomaly"\n};`},
            //outputExample: {outputCode: ``}, 
            explanations: [
                <><strong>{`<= 0 =>`}</strong>: Checks if the input is less than or equal to 0. You no longer need the clunky `when` clause for basic range checks.</>,
                <><strong>and / or</strong>: You can combine conditions elegantly using natural language keywords instead of `&&` or `||`.</>
            ]
        }
    }, 
]