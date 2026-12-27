import { type Components } from "../../../../components/Documentation"

export const CSStrings: Components[] = [
    {
        title: 'What is Strings?', definitions: [
            `Strings in C# are immutable reference types representing a sequence of Unicode characters.`,
            `Defined as an alias for the System.String class, they provide rich properties and methods to efficiently handle, extract, and manipulate text in your applications.`
        ]
    }, {
        title: 'String Declaration', lists: [
            {
                title: 'Basic String Literal', definition: 'Assigns hardcoded text enclosed in double quotes directly to a string variable.',
                example: {
                    codeExample: {code: `string greeting = "Hello, World!";`},
                    explanations: [`The string keyword is an alias for the System.String class.`,`The text inside the quotes is directly assigned to the memory location.`]
                }
            }, {
                title: 'The var Keyword (Implicit Typing)', definition: 'Lets the compiler infer the string data type automatically based on the assigned value.',
                example: {
                    codeExample: {code: `var name = "Alice";`},
                    explanations: [
                        `The compiler automatically determines that "Alice" is a string during compilation.`,
                        `It behaves exactly like the explicit string name = "Alice"; approach.`
                    ]
                }
            }, {
                title: 'String Interpolation (`$`)', 
                definition: 'Introduced in C# 6, string interpolation provides a readable, clean syntax to construct strings by embedding C# expressions or variables directly inside the string literal using curly braces `{}`.',
                example: {
                    codeExample: {code: `string item = "Coffee";\ndouble price = 4.50;\n\n// String Interpolation\nstring receipt = $"One {item} costs {price:C}.";\n
Console.WriteLine(receipt); // Outputs: One Coffee costs $4.50.`},
                    outputExample: {outputCode: `One Coffee costs $4.50.`},
                    explanations: [
                        `Prefixed with a \`$\` sign, the string treats anything inside \`{}\` as live code.`,
                        `You can also apply formatting directly inside the expressions, such as \`:C\` to instantly format a double into local currency syntax.`
                    ]
                }
            }, {
                title: 'Verbatim Strings (`@`)', definition: 'A verbatim string literal allows you to use special characters like backslashes `\` or line breaks without C# interpreting them as escape sequences (e.g., `\n`, `\t`).',
                example: {
                    codeExample: {code: `// Without verbatim (Requires escaping)\nstring normalPath = "C:\\Users\\Admin\\Documents";\n
// Verbatim String\nstring verbatimPath = @"C:\Users\Admin\Documents";\n\nstring multiline = @"This is line 1.\nThis is line 2.";`},
                    explanations: [
                        `Prefixed with an \`@\` sign, it tells the compiler: *"Take this string exactly as it is written. Do not parse backslashes."*`,
                        `This is incredibly useful for Windows file paths, Regular Expressions, and keeping multi-line formatting intact.`
                    ]
                }
            }, {
                title: 'Raw String Literals (C# 11+)', definitions: [
                    `The modern way to handle complex text. Raw string literals can contain arbitrary text, including embedded quotes, backslashes, and newlines, without requiring *any* escape sequences.`,
                    'They open and close with a minimum of **three double quotes** (`"""`).'
                ],example: {
                    codeExample: {code: `string name = "John Doe";\n\n// Raw String Literal with Interpolation\nstring jsonPayload = $$"""\n{
    "User": "{{name}}",\n    "Status": "Active"\n}\n""";`},
                    explanations: [
                        'By starting with `"""`, you can use single double-quotes `"` inside the text without breaking the string.',
                        'By prefixing it with double dollar signs `$$`, a single set of curly braces `{}` is treated as literal text (for JSON), while a double set `{{ }}` triggers the string interpolation!'
                    ]
                }
            }, {
                title: 'StringBuilder (Efficient Manipulation)', definitions: [
                    'A mutable class found in the `System.Text` namespace.',
                    'Unlike standard strings, a `StringBuilder` maintains an internal buffer that can expand dynamically, allowing you to modify, append, or delete characters without generating a trail of discarded objects in memory.'
                ], example: {
                    codeExample: {code: `using System.Text;\n\nStringBuilder builder = new StringBuilder("Start");\n\nfor (int i = 1; i <= 3; i++)\n{\n    builder.Append(" -> ").Append(i);\n}\n
string result = builder.ToString();\nConsole.WriteLine(result); // Outputs: Start -> 1 -> 2 -> 3`},
                    explanations: [
                        'Use `StringBuilder` when you are executing loops, concatenating strings iteratively, or handling heavy text parsing.',
                        'Once all modifications are done, you call `.ToString()` to convert it back into a standard, immutable C# string.'
                    ]
                }
            }, {
                title: 'Null vs. Empty vs. Whitespace', definition: 'A string variable can exist in several distinct blank states. C# provides built-in methods to safely evaluate whether a string contains actual readable data.',
                example: {
                    codeExample: {code: `string strNull = null;\nstring strEmpty = "";\nstring strSpace = "   ";\n
Console.WriteLine(string.IsNullOrEmpty(strNull));  // True\nConsole.WriteLine(string.IsNullOrEmpty(strEmpty)); // True\nConsole.WriteLine(string.IsWhiteSpace(strSpace));  // True`},
                    explanations: [
                        <><strong>Null</strong>: The variable does not point to any object in memory. Attempting to call `.Length` on it will throw a `NullReferenceException`.</>,
                        <><strong>Empty</strong>: An actual string object exists in memory, but its length is `0`.</>,
                        <><code>string.IsWhiteSpace()</code> is the safest option for checking user forms, as it catches `null`, empty strings, and strings filled with spaces or tabs.</>
                    ]
                }
            }, 
        ]
    }, {
        title: 'String Immutability', definitions: [
            <>Once a string object is created in memory, <strong>it cannot be altered</strong>.</>,
            `Any operation that appears to modify a string (like appending, replacing, or converting to lowercase) actually creates an entirely brand-new string object in memory and discards the old one if it's no longer referenced.`
        ], example: {
            codeExample: {code: `string message = "Hello";\nmessage += " World"; // Looks like modification, but it's not!\n\nConsole.WriteLine(message); // Outputs: Hello World`},
            outputExample: {outputCode: `Hello World`}, explanations: [
                'When `"Hello"` is declared, a string object is created on the heap.',
                'When `+ " World"` is executed, C# does not modify the original text. Instead, it allocates memory for a new string (`"Hello World"`) and updates the `message` variable to point to this new memory address.',
                'Frequent string manipulation using operators like `+` can heavily impact performance due to excessive memory allocations.'
            ]
        }
    }, {
        title: 'Case-Insensitive Comparisons', definitions: [
            'Comparing strings using standard operators like `==` is case-sensitive and culture-dependent by default.',
            'To compare strings robustly (e.g., matching user input regardless of capitalization), you should pass a explicit `StringComparison` rule.'
        ], example: {
            codeExample: {code: `string input = "ADMIN";\nstring expected = "admin";\n\n// Bad approach: input.ToLower() == expected (creates unnecessary strings)\n\n// Best Practice Approach
bool IsMatch = string.Equals(input, expected, StringComparison.OrdinalIgnoreCase);\n\nConsole.WriteLine(IsMatch); // Outputs: True`},
            outputExample: {outputCode: `True`}, explanations: [
                <><code>StringComparison.OrdinalIgnoreCase</code> compares the underlying byte values of the characters while completely ignoring whether they are uppercase or lowercase.</>,
                <>This method is faster and safer than using <code>.ToLower()</code> or <code>.ToUpper()</code>, as it skips creating intermediate string objects in memory.</>
            ]
        }
    }, 
]

export const CSStringInterpolation: Components[] = [
    {
        title: 'What is String Interpolation?', definitions: [
            'C# string interpolation allows you to embed variables and expressions directly into a string literal by prepending the string with $ and wrapping expressions in curly braces {}.',
            'Introduced in C# 6 and continuously improved in recent versions, string interpolation provides a highly readable, efficient way to format and inject expressions into string literals.',
            'To turn a standard string into an interpolated string, simply prepend it with the $ character.'
        ]
    }, {
        title: 'Basic String Interpolation', definition: 'The most fundamental use case: inserting variable values directly into a string literal using curly braces `{}` as placeholders.', example: {
            codeExample: {code: `string developer = "Alex";\nstring language = "C#";\n\n// Basic Interpolation\nstring message = $"Hello, {developer}! Welcome to the world of {language}.";\n\nConsole.WriteLine(message);`},
            outputExample: {outputCode: `Hello, Alex! Welcome to the world of C#.`},
            explanation: [
                'The `$` sign before the opening quote tells the compiler to interpret everything inside `{}` as C# code.',
                'At runtime, C# evaluates the variables `developer` and `language`, converts their values to strings, and swaps them into the text seamlessly.'
            ]
        }
    }, {
        title: 'Expressions and Operations Inside Braces', definitions: [
            `You aren't limited to just variables inside the curly braces.`,`You can execute inline C# expressions, including arithmetic, property access, method calls, and even ternary operators.`
        ], example: {
            codeExample: {code: `int quantity = 5;\ndouble priceEach = 12.50;\n\n// Math and Method calls inside interpolation\nstring invoice = $"Total for {quantity} items: \${quantity * priceEach}. Today is: {DateTime.Now.ToString("yyyy")}.";\n
Console.WriteLine(invoice);`},
            outputExample: {outputCode: `Total for 5 items: $62.5. Today is: 2026.`},
            explanation: [
                'The expression `quantity * priceEach` is evaluated first, resulting in `62.5`, which is then cast to text.',
                '`DateTime.Now.ToString("yyyy")` executes a method right inside the placeholder.',
                'Note: While handy, keep these expressions short to keep your code readable. If it gets too complex, extract it into a separate variable first.'
            ]
        }
    }, {
        title: 'String Formatting (Currency, Dates, Decimals)', definition: 'You can format numbers, dates, and currency directly inside the placeholder by appending a colon (`:`) followed by a format specifier.', example: {
            codeExample: {code: `double accountBalance = 10500.713;\nDateTime deadline = new DateTime(2026, 12, 31);\n\n// Formatting syntax: {variable:format}\nstring summary = $"Balance: {accountBalance:C2} | Due Date: {deadline:MMMM dd, yyyy}";\n
Console.WriteLine(summary);`},
            outputExample: {outputCode: `Balance: $10,500.71 | Due Date: December 31, 2026`},
            explanation: [
                '{accountBalance:C2}` formats the double as a **Currency** (`C`) rounded to **2 decimal places** (`2`). This automatically respects the machine\'s local culture settings (e.g., adding `$` or `€`).',
                '`{deadline:MMMM dd, yyyy}` applies custom date-time formatting rules directly to the `DateTime` object.'
            ]
        }
    }, {
        title: 'Alignment and Padding', definition: 'To create clean tables or aligned text blocks in console apps or text files, you can control the minimum width of the outputted value by appending a comma (`,`) followed by a positive or negative integer.', example: {
            codeExample: {code: `string item1 = "Widget";\nstring item2 = "SuperGadget";\ndouble cost1 = 19.99;\ndouble cost2 = 149.99;\n
// Alignment syntax: {variable,width}\nConsole.WriteLine($"|{"Item", -15}|{"Price", 10}|");\nConsole.WriteLine($"|{item1, -15}|{cost1, 10:C2}|");\nConsole.WriteLine($"|{item2, -15}|{cost2, 10:C2}|");`},
            outputExample: {outputCode: `|Item           |     Price|\n|Widget         |    $19.99|\n|SuperGadget    |   $149.99|`},
            explanation: [
                <>A <strong>negative width</strong> means <strong>left-aligned</strong> with a minimum width of 15 characters.</>,
                <>A <strong>positive width</strong> means <strong>right-aligned</strong> with a minimum width of 10 characters.</>,
                'You can combine alignment and formatting together: `{cost1, 10:C2}` tells C# to right-align the value to 10 characters *and* format it as currency.'
            ]
        }
    }, {
        title: 'Escaping Curly Braces', definition: 'Because curly braces `{}` signify a code placeholder, you must use a special escape sequence if you want literal curly braces to appear in your final string text (e.g., when outputting JSON or mathematical sets).', example: {
            codeExample: {code: `string category = "Electronics";\n\n// Escaping braces by doubling them\nstring jsonSnippet = $"{{ \"category\": \"{category}\" }}";\n\nConsole.WriteLine(jsonSnippet);`},
            outputExample: {outputCode: `{ "category": "Electronics" }`},
            explanation: [
                'To output a literal `{`, write double braces: `{{`.',
                'To output a literal `}`, write double braces: `}}`.',
                'In the example, the outer double braces become single literals in the output, while `{category}` is evaluated normally as a variable placeholder.'
            ]
        }
    }, {
        title: 'Verbatim and Interpolated Strings Combined', definitions: [
            'Verbatim strings (`@""`) allow you to write multi-line text and ignore escape characters like backslashes (`\`).',
            'You can combine them with interpolation so you can build dynamic paths or multi-line paragraphs effortlessly.',
            'Note: In modern C#, the order does not matter; both `$@""` and `@$""` are perfectly valid.'
        ], example: {
            codeExample: {code: `string userDirectory = "SarahSmith";\nstring fileName = "Report.pdf";\n
// Combining Verbatim (@) and Interpolation ($)\nstring fullPath = $@"C:\Users\{userDirectory}\Documents\Files\{fileName}";\n
string multiLine = $@"Hi {userDirectory},\n    Your file is saved at:\n    {fullPath}";\n\nConsole.WriteLine(multiLine);`},
            outputExample: {outputCode: `Hi SarahSmith,\n    Your file is saved at:\n    C:UsersSarahSmithDocumentsFilesReport.pdf`},
            explanation: [
                'Because of the `@`, backslashes (`\`) inside `fullPath` are treated as literal characters instead of triggering escape errors.',
                'Line breaks inside `multiLine` are preserved exactly as typed in the code editor, while `{userDirectory}` and `{fullPath}` are still replaced dynamically.'
            ]
        }
    }, {
        title: 'Advanced: Raw String Literals with Interpolation (C# 11+)', definitions: [
            'Raw string literals use a minimum of three double quotes (`"""..."""`).',
            'They allow you to write complex JSON, XML, or SQL queries without escaping *anything*.',
            'When combined with multiple `$` signs, you can choose exactly how many braces are required to trigger an evaluation placeholder.'
        ], example: {
            codeExample: {code: `string themeColor = "Dark-Mode";\nint baseFontSize = 14;\n\n// Two '$' signs mean it requires TWO curly braces '{{ }}' to trigger interpolation
string cssSnippet = $$"""\n    body {\n        background-color: var(--{{themeColor}});\n        font-size: {{baseFontSize}}px;\n        content: "Using literal single {braces} safely!";\n    }\n    """;\n
Console.WriteLine(cssSnippet);`},
            //outputExample: {outputCode: ``},
            explanation: [
                'The number of `$` signs specifies how many consecutive curly braces are needed to mark an interpolation expression.',
                'Since we used `$$`, a single set of braces like `body { ... }` is ignored by the compiler and treated as normal text.',
                'Only `{{themeColor}}` is parsed as code. This completely eliminates the need to double-escape every bracket in complex files!'
            ]
        }
    }, {
        title: 'The Ternary Operator Gotcha', definition: 'When using the conditional ternary operator (`condition ? true : false`) inside an interpolated string, the colon (`:`) confuses the compiler because it looks like a format specifier string.', example: {
            codeExample: {code: `bool isCompleted = true;\n\n// WRONG: will throw a compiler error\n// string badState = $"Task status: {isCompleted ? "Done" : "Pending"}";\n
// CORRECT: Wrap the ternary expression in parentheses\nstring goodState = $"Task status: {(isCompleted ? "Done" : "Pending")}";\n
Console.WriteLine(goodState);`},
            outputExample: {outputCode: `Task status: Done`},
            explanation: [
                'Without parentheses, the compiler encounters the `:` and assumes you are trying to apply a custom text format modifier to `isCompleted`.',
                'Wrapping the expression in parentheses `(...)` forces C# to evaluate the conditional logic first before passing the resulting string back to the interpolation engine.'
            ]
        }
    }
]

/*
## Quick Reference Summary Table

| Syntax Feature | Example Blueprint | Best Used For... |
| --- | --- | --- |
| **Basic** | `$"Hello {name}"` | Standard text construction. |
| **Formatting** | `$"Price: {val:C2}"` | Currency, percentages, date layouts. |
| **Alignment** | `$" | {name, -10} |
| **Escaping** | `$"{{ Hello }}"` | Printing literal `{ }` brackets. |
| **Verbatim** | `$@"C:\Folder\{file}"` | Windows file paths and multi-line text blocks. |
| **Raw (C# 11+)** | `$$""" { "id": {{val}} } """` | Embedding raw JSON/XML without escape character mess. |
| **Ternary Logic** | `"{(isValid ? "Yes" : "No")}"` | Swapping text dynamically based on a boolean. |
*/