import { type Components } from "../../../../components/Documentation"

export const CSMethods: Components[] = [
    {
        title: 'What is Methods?', definitions: [
            'A method is a code block containing a series of statements that executes a specific task.',
            'Methods help you break down your program into reusable, modular, and readable pieces.'
        ]
    }, {
        title: 'The Anatomy of a Method', definition: 'Before diving into the types, here is the structure of a standard C# method signature:', example: {
            syntax: {codeSyntax: `[AccessModifier] [Modifiers] [ReturnType] [MethodName]([Parameters])\n{\n    // Method body\n    return value; \n}`}
        }
    }, {
        title: 'Instance Method (Void vs. Value-Returning)', definitions: [
            `An instance method requires an object of the class to be created before it can be called.`,
            `A Void method performs an action but returns no data.`,
            `A Value-Returning method performs a calculation and sends a specific data type back to the caller using the return keyword.`
        ], example: {
            codeExamples: [
                {code: `public class Calculator\n{\n    // Void Method
    public void PrintWelcome()\n    {\n        Console.WriteLine("Welcome to the Calculator Application.");\n    }\n
    // Value-Returning Method\n    public int Add(int a, int b)\n    {\n        return a + b;\n    }\n}`},
                {description: 'Usage', code: `Calculator calc = new Calculator();\n\ncalc.PrintWelcome();          // Outputs text\nint result = calc.Add(5, 10); // Returns 15`}
            ],
            explanations: [
                'PrintWelcome uses the void return type, meaning it finishes its task without sending a value back.',
                'Add specifies int as its return type. The code must conclude with a return statement followed by an integer, or the compiler will throw an error.'
            ]
        }
    }, {
        title: 'Static Method', definitions: [
            'A method declared with the static modifier belongs to the class itself rather than a specific object instance.',
            'You call it directly using the class name, without using the new keyword to instantiate an object.'
        ], example: {
            codeExamples: [
                {code: `public class MathSquare\n{\n    // Static Method\n    public static int Calculate(int number)\n    {\n        return number * number;\n    }\n}`},
                {description: 'Usage', code: `int squared = MathSquare.Calculate(6); // Returns 36 (No object instantiated!)\n\nConsole.WriteLine(squared);`}
            ],
            outputExample: {outputCode: `36`},
            explanations: [
                'Because Calculate is marked as static, it lives at the class level.',
                'Static methods cannot access non-static fields or non-static methods of the class directly because they do not operate on an object instance.'
            ]
        }
    }, {
        title: 'Value Parameters (Default)', definitions: [`Passes a copy of the data to the method.`,`Changes inside the method do not affect the original variable.`], example: {
            codeExamples: [
                {code: `public static void SquareNumber(int number) // Parameter\n{\n    number = number * number;\n}`},
                {description: 'Usage', code: `int myNum = 5;\n\nSquareNumber(myNum); // Argument\nConsole.WriteLine(myNum); // Outputs 5`}
            ],
            outputExample: {outputCode: `5`},
            explanations: [
                'myNum is passed by value.',
                'The method copies the value 5 into a new memory location for number.',
                `Modifying number inside the method leaves myNum untouched.`
            ]
        }
    }, {
        title: 'Reference Parameters (ref)', definitions: [
            `Passes a reference to the original variable.`,
            `Changes inside the method directly change the original variable.`,
            `The variable must be initialized before it is passed.`
        ], example: {
            codeExamples: [
                {code: `public static void DoubleNumber(ref int number) // Parameter\n{\n    number = number * 2;\n}`},
                {description: 'Usage', code: `int myNum = 5;\n\nDoubleNumber(ref myNum); // Argument\nConsole.WriteLine(myNum); // Outputs 10`}
            ],
            outputExample: {outputCode: `10`},
            explanations: [
                'The ref keyword forces the method to point to the exact same memory address as myNum',
                'Doubling number alters myNum directly.'
            ]
        }
    }, {
        title: 'Output Parameters (out)', definitions: [
            `Used to pass a reference to a variable, typically to return multiple values from a method.`,
            `The variable does not need initialization before passing, but the method must assign a value to it before exiting.`
        ], example: {
            codeExamples: [
                {code: `public static void GetPlayerStats(out int score, out string rank) // Parameters\n{\n    score = 100;\n    rank = "Gold";\n}`},
                {description: 'Usage', code: `GetPlayerStats(out int playerScore, out string playerRank); // Arguments\nConsole.WriteLine($"{playerScore} - {playerRank}"); // Outputs: 100 - Gold`}
            ],
            outputExample: {outputCode: `100 - Gold`},
            explanations: [
                'The out parameters allow a method to send back multiple pieces of data.',
                'C# allows you to declare the variables inline (out int playerScore) directly inside the method call.'
            ]
        }
    }, {
        title: 'Read-Only Reference Parameters (in)', definitions: [
            `Passes a reference to the variable to improve performance with large structures, but prevents the method from modifying the value.`,
        ], example: {
            codeExamples: [
                {code: `struct LargeData { public int ID; }\n\npublic static void DisplayData(in LargeData data) // Parameter\n{
    // data.ID = 101; // Compile error: Cannot modify members of 'in' parameter\n    Console.WriteLine(data.ID);\n}`},
                {description: 'Usage', code: `LargeData myData = new LargeData { ID = 50 };\nDisplayData(myData); // Argument (in keyword is optional here)`}
            ],
            explanations: ['The in keyword ensures myData is passed by reference to avoid copying overhead, but protects the data from being changed inside the method.',]
        }
    }, {
        title: 'Parameter Arrays (params)', definitions: [`Allows a method to accept a variable number of arguments of a specific type.`,`It must be the last parameter in the method signature.`], 
        example: {
            codeExamples: [
                {code: `public static int SumNumbers(params int[] numbers) // Parameter\n{\n    int sum = 0;\n    foreach (int n in numbers) sum += n;\n    return sum;\n}`},
                {description: 'Usage', code: `int total1 = SumNumbers(1, 2, 3); // Arguments as list\nint total2 = SumNumbers(new int[] { 4, 5 }); // Arguments as array\n
Console.WriteLine(total1);\nConsole.WriteLine(total2);`},
            ],
            outputExample: {outputCode: `6\n9`},
            explanations: ['The params keyword lets you pass individual comma-separated values or a whole array.','The compiler automatically bundles individual arguments into an array inside the method.']
        }
    }, {
        title: 'Optional Parameters (Default Values)', definitions: [
            `Allows parameters to be omitted when calling a method by assigning a default value in the signature.`,
            `Optional parameters must appear after all required parameters.`
        ], example: {
            codeExamples: [
                {code: `public static void PrintMessage(string message, int repeats = 1) // Parameter with default\n{\n    for (int i = 0; i < repeats; i++) {
        Console.WriteLine(message);\n    }\n}`},
                {description: 'Usage', code: `PrintMessage("Hello"); // Uses default (repeats = 1)\nPrintMessage("Hi", 3); // Overrides default`}
            ],
            explanations: ['If you do not provide a second argument, the compiler automatically substitutes 1 for the repeats variable.',]
        }
    }, {
        title: 'Named Arguments', definitions: [`Allows you to pass arguments by matching the parameter name rather than its position in the method signature.`,], example: {
            codeExamples: [
                {code: `public static void SetupProfile(string name, int age, string City)\n{\n    Console.WriteLine($"{name}, {age} from {City}");\n}`},
                {description: 'Usage', code: `SetupProfile(\n    City: "Manila", \n    name: "Nikolai",\n    age: 20\n); // Named arguments`}
            ],
            outputExample: {outputCode: `Nikolai, 20 from Manila`},
            explanations: [
                'By prefixing the arguments with parameterName:, the order of the inputs no longer matters.',
                'This is highly useful for improving readability in methods with many optional parameters.'
            ]
        }
    }, {
        title: 'Method Overloading', definitions: [
            'A feature that allows a class to have multiple methods with the same name, provided their parameter lists (signatures) are different.',
            'C# differentiates them based on the number, types, or order of parameters.'
        ], example: {
            codeExamples: [
                {code: `public class Logger\n{
    // Version 1: Takes a string\n    public void LogMessage(string message)\n    {\n        Console.WriteLine($"Log: {message}");\n    }\n
    // Version 2: Overloaded to take an error code and a string\n    public void LogMessage(int errorCode, string message)
    {\n        Console.WriteLine($"Error {errorCode}: {message}");\n    }\n}`},
                {description: 'Usage', code: `Logger logger = new Logger();\n
logger.LogMessage("System started.");          // Calls Version 1\nlogger.LogMessage(404, "Page not found.");     // Calls Version 2`}
            ],
            outputExample: {outputCode: `System started.\nErrpr 404: Page not found`},
            explanations: [
                `Both methods share the exact name LogMessage.`,
                `The C# compiler checks the arguments you pass at runtime to determine which version to execute.`,
                `Changing only the return type does not count as overloading and will cause a compiler error.`
            ]
        }
    }, {
        title: 'Expression-Bodied Methods', definitions: [
            `A condensed syntax pattern used for writing methods that contain only a single expression.`,
            `It replaces traditional curly brackets { } and return statements with the lambda operator =>.`
        ], example: {
            codeExamples: [
                {code: `private string _firstName = "John";\nprivate string _lastName = "Doe";\n\n// Expression-bodied method\npublic string GetFullName() => $"{_firstName} {_lastName}";`},
                {description: `Usage`, code: `UserProfile user = new UserProfile();\n\nstring name = user.GetFullName(); // Returns "John Doe"\nConsole.WriteLine(name);`}
            ],
            outputExample: {outputCode: `John Doe`},
            explanations: [
                `The => syntax cleanly translates to "evaluate this expression and return the outcome."`,
                `This does not alter how the method runs under the hood; it is purely syntactic sugar designed to eliminate boilerplate markup.`
            ]
        }
    }
]

/*
*/