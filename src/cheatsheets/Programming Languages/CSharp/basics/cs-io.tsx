import { type Components } from "../../../../components/Documentation"

export const CSIO: Components[] = [
    {
        title: 'What is Input/Output?', definitions: [
            'In C#, console Input/Output (I/O) is handled by the static `Console` class, which belongs to the `System` namespace.',
            'It provides standard streams for reading characters in and writing text out.'
        ]
    }, {
        title: 'Console.WriteLine()', definitions: [
            'Writes the specified data, followed by a current line terminator (a newline character), to the standard output stream.',
            'It prints the text and automatically moves the cursor to the next line.'
        ], example: {
            codeExample: {code: `string username = "Nikolai";\nConsole.WriteLine("Hello, World!");\nConsole.WriteLine($"Welcome back, {username}!");`},
            outputExample: {outputCode: `Hellom World!\nWelcome back, Nikolai!`},
            explanations: [
                'The first statement prints `Hello, World!` and drops the cursor down to line two.',
                'The second statement uses **string interpolation** (`$""`) to inject the variable `username` into the string, prints it, and drops the cursor to line three.',
                'Use this whenever you want each output to have its own dedicated line.'
            ]
        }
    }, {
        title: 'Console.Write()', definitions: [
            'Writes the specified data to the standard output stream *without* appending a line terminator.',
            'The cursor remains on the exact same line, right after the last character printed.'
        ], example: {
            codeExample: {code: `Console.Write("Enter your password: ");`},
            outputExample: {outputCode: `Enter your password: `},
            explanations: [
                'The user\'s typing will appear right next to the colon.',
                'Unlike `WriteLine()`, `Write()` keeps the output cursor waiting on the same line.',
                'This is ideal for UI prompts (like `Login: ` or `Age: `) so the user types their input directly next to the question rather than underneath it.'
            ]
        }
    }, {
        title: 'Console.ReadLine()', definitions: [
            'Reads the next line of characters from the standard input stream.',
            <>It pauses program execution and waits for the user to type something and press <strong>Enter</strong>.</>,
            <>It always returns the input as a <strong>string</strong>.</>
        ], example: {
            codeExample: {code: `Console.Write("What is your favorite language? ");\nstring favoriteLanguage = Console.ReadLine();\n\nConsole.WriteLine($"Awesome, {favoriteLanguage} is powerful!");`},
            outputExample: {outputCode: `What is your favorite language? C#\nAwesome, C# is powerful!`},
            explanations: [
                <>`Console.ReadLine()` halts the code until the user hits <strong>Enter</strong>.</>,
                'Whatever they type is captured and stored in the `favoriteLanguage` variable.',
                'If the user presses Enter without typing anything, it returns an empty string (`""`), not `null`.'
            ]
        }
    }, {
        title: 'Console.Read()', definitions: [
            'Reads the next single character from the standard input stream.',
            <>Crucially, it does not return the character itself; it returns the <strong>ASCII/Unicode integer value</strong> of that character.</>,
            'If no more characters are available, it returns `-1`.'
        ], example: {
            codeExample: {code: `Console.Write("Press a key and hit Enter: ");\nint asciiValue = Console.Read();\nchar character = (char)asciiValue;\n
Console.WriteLine($"ASCII Value: {asciiValue}");\nConsole.WriteLine($"Actual Character: {character}");`},
            outputExamples: [
                {description: 'When you type a single character berfore press Enter', outputCode: `Press a key and hit Enter: A`},
                {description: 'When you press Enter', outputCode: `Press a key and hit Enter: AASCII Value: 65\nActual Character: A`}
            ],
            explanations: [
                'If the user types `A` and presses Enter, `Console.Read()` captures the `A` and returns `65` (the integer ASCII value of capital A).',
                'To turn it back into a readable character, you must explicitly cast it using `(char)`.',
                'It still requires the user to press Enter to submit the input buffer to the program.'
            ]
        }
    }, {
        title: 'Console.ReadKey()', definitions: [
            'Obtains the next character or function key pressed by the user.',
            'Unlike `Read()` or `ReadLine()`, it reacts **instantly** the millisecond a key is pressed—no hitting Enter required.',
            'It returns a `ConsoleKeyInfo` object containing details about the exact key pressed (including modifiers like Shift or Alt).'
        ], example: {
            codeExample: {code: `Console.WriteLine("Press [Y] to confirm or [N] to cancel...");\nConsoleKeyInfo keyInfo = Console.ReadKey(intercept: true);\n
if (keyInfo.Key == ConsoleKey.Y)\n{\n    Console.WriteLine("Confirmed!");\n}\nelse\n{\n    Console.WriteLine("Action canceled.");\n}`},
            outputExamples: [
                {description: 'When you press a single character', outputCode: `Press [Y] to confirm or [N] to cancel...\nY`},
                {description: 'When you press Enter', outputCode: `Press [Y] to confirm or [N] to cancel...\nConfirmed!`}
            ],
            explanations: [
                '`Console.ReadKey(intercept: true)` takes an optional boolean parameter. Passing `true` "intercepts" the keypress, meaning the character the user typed won\'t actually display on the screen.',
                '`keyInfo.Key` references the `ConsoleKey` enum, making it incredibly clean to check for non-character keys like `ConsoleKey.Escape`, `ConsoleKey.Enter`, or arrow keys.',
                'This is universally used for "Press any key to exit..." prompts at the end of console applications.'
            ]
        }
    }, {
        title: 'Pro Tip: Data Type Conversion with I/O', definitions: [
            'Because `Console.ReadLine()` strictly returns a `string`, numeric input must be explicitly parsed (converted) into its respective data type before you can perform mathematical calculations.'
        ], example: {
            codeExample: {code: `Console.Write("Enter your birth year: ");\nstring input = Console.ReadLine();\n
// Conversion using int.Parse()\nint birthYear = int.Parse(input);\nint currentAge = 2026 - birthYear;\n\nConsole.WriteLine($"You will turn {currentAge} this year.");`},
            outputExamples: [
                {description: 'Before typing', outputCode: `Enter your birth year: `},
                {description: 'During typing', outputCode: `Enter your birth year: 2006`},
                {description: 'After typing, press Enter', outputCode: `Enter your birth year: 2006\nYou will turn 20 this year.`}
            ],
            explanations: [
                'If the user enters `2000`, it is initially captured as the text `"2000"`. You can\'t subtract a string from a number (`2026 - "2000"` throws a compiler error).',
                '`int.Parse(input)` converts the string `"2000"` into the actual mathematical integer `2000`.',
                'Pro-Tip Warning: If the user types text (like `"banana"`) instead of a number, `int.Parse()` will crash the program with a `FormatException`. For bulletproof production apps, use `int.TryParse()` instead!'
            ]
        }
    }
]