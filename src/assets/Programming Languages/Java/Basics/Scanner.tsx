import { type Components } from "../../../../components/Documentation"
import { code, codeExample, codeSyntax, java, links, output, outputExample, syntax, table, TD, TDE } from "../../../../components/Reusable"

export const JavaScanner: Components[] = [TDE('What is Java Scanner?', [
    'The **Scanner class** in Java is a built-in class used to read and retrieve input from different sources, such as keyboard input, files, and strings.',
    <>It belongs to the `java.util` package and provides methods for reading different data types, including:<ul>
        <li>String</li><li>Integer (`int`)</li><li>Double (`double`)</li><li>Float (`float`)</li>
        <li>Long (`long`)</li><li>Boolean (`boolean`)</li><li>Short (`short`)</li><li>Byte (`byte`)</li>
    </ul></>,
    'The Scanner class divides input into smaller pieces called **tokens**. By default, tokens are separated by whitespace characters, such as spaces, tabs, and newlines.',
    'It also provides methods for reading an entire line of text.',
    '**Main purpose:** The Scanner class allows Java programs to accept user input and use that information in program operations.'], {
        syntaxes: [ // **Java Scanner Syntax** Before using Scanner, you must import the Scanner class.
            codeSyntax(`import java.util.Scanner;`, [
                '**`import`** - Java keyword used to access a class from a package.',
                '**`java.util`** - Package containing utility classes.',
                '**`Scanner`** - Name of the class being imported.',
                '**`;`** - Terminates the statement.'
            ], 'A. Import syntax'), codeSyntax(`Scanner sc = new Scanner(System.in);`, [
                '**`Scanner`** - Data type or class name.',
                '**`sc`** - Variable name that holds the Scanner object.',
                '**`new`** - Keyword used to create an object.',
                '**`Scanner()`** - Constructor used to initialize the Scanner object.',
                '**`System.in`** - Standard input stream, usually connected to keyboard input.',
                '**`;`** - Terminates the statement.',
                'This statement creates a Scanner object named `sc`, which allows the program to receive input from the keyboard.'
            ], 'B. Scanner object declaration syntax'), codeSyntax(`Scanner variableName = new Scanner(System.in);\n\ndataType variableName = scannerObject.inputMethod();`, '', 'C. General syntax'), 
        ], ...codeExample(`Scanner sc = new Scanner(System.in);\n\nString name = sc.nextLine();`, 'The program creates a Scanner object and uses `nextLine()` to read a line of text.')
    }
), {
    ...TD('Common Java Scanner Methods', 'The following methods are commonly used when accepting user input.'), lists: [
        TDE('A. `next()` – Read a Single Word', 'Reads the next token from the input and returns it as a String. It stops reading at whitespace.', {
            ...syntax(`scannerObject.next();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter your name: ");
\t\tString name = sc.next();\n
\t\tSystem.out.println("Hello, " + name);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`John Smith`, null, 'Sample input'),
                output(`Enter your name: John\nHello, John`, [
                    '`next()` reads only the next token.', 'Since whitespace separates tokens, it reads `John` and leaves `Smith` unread.',
                    'The variable `name` stores `John`.', '`println()` displays the greeting.'
                ]),
            ]
        }), TDE('B. `nextLine()` – Read an Entire Line', 'Reads the remaining text on the current line and returns it as a String, including spaces.', {
            ...syntax(`scannerObject.nextLine();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter your full name: ");
\t\tString name = sc.nextLine();\n
\t\tSystem.out.println("Your name is " + name);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`John Smith`, null, 'Sample input'),
                output(`Enter your full name: John Smith\nYour name is John Smith`, 'Unlike `next()`, the `nextLine()` method reads the entire line, including spaces between words.'),
            ]
        }), TDE('C. `nextInt()` – Read an Integer', 'Reads the next input token and converts it into an integer value.', {
            ...syntax(`int variableName = scannerObject.nextInt();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter your age: ");
\t\tint age = sc.nextInt();\n
\t\tSystem.out.println("Your age is " + age);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`18`, null, 'Sample Input'),
                output(`Enter your age: 18\nYour age is 18`, [
                    '`int` declares an integer variable.', '`nextInt()` retrieves the entered integer.', 'The value `18` is stored in `age`.', '`println()` displays the stored value.'
                ]),
            ]
        }), TDE('D. `nextDouble()` – Read a Decimal Number', 'Reads the next input token and converts it into a double-precision decimal number.', {
            ...syntax(`double variableName = scannerObject.nextDouble();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter your grade: ");
\t\tdouble grade = sc.nextDouble();\n
\t\tSystem.out.println("Your grade is " + grade);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`95.75`, null, 'Sample Input'),
                output(`Enter your grade: 95.75\nYour grade is 95.75`, [
                    '`double` declares a variable that can store decimal numbers.',
                    '`nextDouble()` reads the decimal input.',
                    'The value `95.75` is stored in `grade`.'
                ]),
            ]
        }), TDE('E. `nextFloat()` – Read a Float Number', 'Reads the next input token and converts it into a single-precision floating-point number.', {
            ...syntax(`float variableName = scannerObject.nextFloat();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter a price: ");
\t\tfloat price = sc.nextFloat();\n
\t\tSystem.out.println("Price: " + price);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`49.99`, null, 'Sample Input'),
                output(`Enter a price: 49.99\nPrice: 49.99`, 'The `nextFloat()` method reads a decimal number and stores it in a `float` variable.'),
            ]
        }), TDE('F. `nextBoolean()` – Read a Boolean Value', 'Reads the next input token and converts it into a Boolean value (`true` or `false`).', {
            ...syntax(`boolean variableName = scannerObject.nextBoolean();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Are you a student? ");
\t\tboolean student = sc.nextBoolean();\n
\t\tSystem.out.println("Student: " + student);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`true`, null, 'Sample Input'),
                output(`Are you a student? true\nStudent: true`, [
                    '`boolean` declares a variable that stores either `true` or `false`.',
                    '`nextBoolean()` reads the Boolean input.',
                    'The entered value is stored in `student`.'
                ]),
            ]
        }), TDE('G. `nextLong()` – Read a Long Integer', 'Reads the next input token and converts it into a 64-bit integer (`long`).', {
            ...syntax(`long variableName = scannerObject.nextLong();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter a number: ");
\t\tlong number = sc.nextLong();\n
\t\tSystem.out.println("Number: " + number);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`9876543210`, null, 'Sample Input'),
                output(`Enter a number: 9876543210\nNumber: 9876543210`, 'The `nextLong()` method reads a whole number and stores it in a `long` variable. It supports a larger range of integer values than `int`.'),
            ]
        }), TDE('H. `nextShort()` – Read a Short Integer', 'Reads the next input token and converts it into a 16-bit integer (`short`).', {
            ...syntax(`short variableName = scannerObject.nextShort();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter a number: ");
\t\tshort number = sc.nextShort();\n
\t\tSystem.out.println("Number: " + number);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`100`, null, 'Sample Input'),
                output(`Enter a number: 100\nNumber: 100`, 'The `nextShort()` method reads an integer that must fit within the range of the Java `short` data type (-32,768 to 32,767).'),
            ]
        }), TDE('I. `nextByte()` – Read a Byte Integer', 'Reads the next input token and converts it into an 8-bit integer (`byte`).', {
            ...syntax(`byte variableName = scannerObject.nextByte();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter a number: ");
\t\tbyte number = sc.nextByte();\n
\t\tSystem.out.println("Number: " + number);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`100`, null, 'Sample Input'),
                output(`Enter a number: 100\nNumber: 100`, 'The `nextByte()` method reads an integer within the range of the Java `byte` data type (-128 to 127).'),
            ]
        }) 
    ]
}, {
    ...TD('Scanner Checking Methods', 'These methods check whether the next input is available or whether it matches a particular data type.'), lists: [
        TDE('A. `hasNext()` – Check for Available Input', 'Checks whether another token is available in the input.', {
            ...syntax(`scannerObject.hasNext();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter a word: ");
\t\tboolean result = sc.hasNext();\n
\t\tSystem.out.println("Input available: " + result);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`Hello`, null, 'Sample Input'),
                output(`Enter a word: Hello\nInput available: true`, 'The `hasNext()` method returns `true` when another token is available. Otherwise, it returns `false` when the input source has no more tokens.'),
            ]
        }), TDE('B. `hasNextInt()` – Check for an Integer', 'Checks whether the next input token can be interpreted as an integer.', {
            ...syntax(`scannerObject.hasNextInt();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter a number: ");
\t\tboolean result = sc.hasNextInt();\n
\t\tSystem.out.println("Is integer: " + result);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`25`, null, 'Sample Input'),
                output(`Enter a number: 25\nIs integer: true`, 'The `hasNextInt()` method checks whether the next token is a valid integer without consuming that token.'),
            ]
        }), TDE('C. `hasNextDouble()` – Check for a Double', 'Checks whether the next input token can be interpreted as a double value.', {
            ...syntax(`scannerObject.hasNextDouble();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter a decimal: ");
\t\tboolean result = sc.hasNextDouble();\n
\t\tSystem.out.println("Is decimal: " + result);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`85.50`, null, 'Sample Input'),
                output(`Enter a decimal: 85.50\nIs decimal: true`, 'The `hasNextDouble()` method checks whether the next token can be converted into a double value.'),
            ]
        }), TDE('D. `hasNextLine()` – Check for Another Line', 'Checks whether another line of input is available.', {
            ...syntax(`scannerObject.hasNextLine();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.print("Enter a sentence: ");
\t\tboolean result = sc.hasNextLine();\n
\t\tSystem.out.println("Line available: " + result);\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            outputExamples: [
                output(`Java Programming`, null, 'Sample Input'),
                output(`Enter a sentence: Java Programming\nLine available: true`, 'The `hasNextLine()` method checks whether another line is available without consuming that line.'),
            ]
        })
    ]
}, {
    title: 'Other Important Scanner Methods', lists: [
        TDE('A. `close()` – Close the Scanner', 'Closes the Scanner object and its underlying input source if that source is also closeable.', {
            ...syntax(`scannerObject.close();`),
            ...codeExample(java(`Scanner sc = new Scanner(System.in);\n
\t\tSystem.out.println("Scanner created.");\n
\t\tsc.close();\n
\t\tSystem.out.println("Scanner closed.");`, `import java.util.Scanner;`)),
            ...outputExample(`Scanner created.\nScanner closed.`, 
                'The `close()` method releases resources associated with the Scanner. Closing a Scanner connected to `System.in` also closes the standard input stream, so avoid doing this if other parts of the program still need keyboard input.'),
        }), TDE('B. `useDelimiter()` – Change the Input Separator', 'Changes the pattern used by Scanner to separate input tokens.', {
            ...syntax(`scannerObject.useDelimiter("pattern");`),
            ...codeExample(java(`Scanner sc = new Scanner("John,20,Student");\n
\t\tsc.useDelimiter(",");\n
\t\tSystem.out.println(sc.next());
\t\tSystem.out.println(sc.next());
\t\tSystem.out.println(sc.next());\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            ...outputExample(`John\n20\nStudent`, 'By default, Scanner separates tokens using whitespace. The `useDelimiter(",")` method changes the separator to a comma.')
        }), TDE('C. `skip()` – Skip Matching Input', 'Skips input that matches a specified regular expression pattern.', {
            ...syntax(`scannerObject.skip("pattern");`),
            ...codeExample(java(`Scanner sc = new Scanner("ABC123");\n
\t\tsc.skip("ABC");\n
\t\tSystem.out.println(sc.next());\n
\t\tsc.close();`, `import java.util.Scanner;`)),
            ...outputExample(`123`, 'The `skip("ABC")` method skips the characters matching `ABC`. The remaining token is `123`.')
        }), 
    ]
}, {
    ...TD('Java Scanner Methods Cheat Sheet', 'This table summarizes the most useful Scanner methods.'), ...table(
        ['Method', 'Purpose', 'Return type'],
        [['next()', 'Reads one token', 'String'], ['nextLine()', 'Reads a line', 'String'], ['nextInt()', 'Reads an integer', 'int'],
        ['nextDouble()', 'Reads a decimal number', 'double'], ['nextFloat()', 'Reads a float number', 'float'], ['nextBoolean()', 'Reads a Boolean', 'boolean'],
        ['nextLong()', 'Reads a long integer', 'long'], ['nextShort()', 'Reads a short integer', 'short'], ['nextByte()', 'Reads a byte integer', 'byte'],
        ['hasNext()', 'Checks for another token', 'boolean'], ['hasNextLine()', 'Checks for another line', 'boolean'], ['hasNextInt()', 'Checks for an integer', 'boolean'],
        ['hasNextDouble()', 'Checks for a double', 'boolean'], ['close()', 'Closes Scanner', 'void'], ['useDelimiter()', 'Changes token separator', 'Scanner'],
        ['skip()', 'Skips matching input', 'Scanner']]
    )
}, {
    ...TD('Differences Between Common Scanner Methods', 'Some Scanner methods have similar functions but produce different results.'), ...table(
        ['Methods', 'Difference'],
        [
        ['next() vs. nextLine()', 'next() reads one token; nextLine() reads an entire line.'],
        ['nextInt() vs. nextDouble()', 'nextInt() reads whole numbers; nextDouble() reads decimal or whole numeric values.'],
        ['nextFloat() vs. nextDouble()', 'Both read decimal values, but they use different precision.'],
        ['hasNext() vs. next()', 'hasNext() checks for a token; next() retrieves it.'],
        ['hasNextInt() vs. nextInt()', 'hasNextInt() checks whether a token is an integer; nextInt() retrieves it as an integer.'],
        ['hasNextLine() vs. nextLine()', 'hasNextLine() checks for another line; nextLine() reads it.'],
        ['close() vs. useDelimiter()', 'close() closes Scanner; useDelimiter() changes how input is separated.']
        ]
    )
}, TDE('Complete Java Scanner Example', '**Scenario:** Create a simple program that asks the user to enter their name, age, and grade, then displays the information.', {
    ...codeExample(`// Create Scanner object
        Scanner sc = new Scanner(System.in);\n
        // Ask for user's name
        System.out.print("Enter your name: ");
        String name = sc.nextLine();\n
        // Ask for user's age
        System.out.print("Enter your age: ");
        int age = sc.nextInt();\n
        // Ask for user's grade
        System.out.print("Enter your grade: ");
        double grade = sc.nextDouble();\n
        // Display information
        System.out.println("\n--- USER INFORMATION ---");
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Grade: " + grade);\n
        // Close Scanner
        sc.close();`, null, 'Step 1: Complete Java program'), 
        outputExamples: [
        output(`Enter your name: John Smith\nEnter your age: 18\nEnter your grade: 95.75`, null, 'Step 2: Sample input'),
        output(`Enter your name: John Smith\nEnter your age: 18\nEnter your grade: 95.75\n
--- USER INFORMATION ---\nName: John Smith\nAge: 18\nGrade: 95.75`, [
        '`import java.util.Scanner;` imports the Scanner class.',
        '`Scanner sc = new Scanner(System.in);` creates a Scanner object.',
        '`nextLine()` reads the user\'s complete name.',
        '`nextInt()` reads the user\'s age as an integer.',
        '`nextDouble()` reads the user\'s grade as a decimal number.',
        '`System.out.println()` displays the collected information.',
        '`sc.close()` closes the Scanner object.'
    ], 'Step 3: Expected output and Explanation of the program'),
    ], explanation: 'The program demonstrates how Scanner accepts different data types and stores them in variables for later use.'
}), {
    title: 'Important Notes and Common Errors', lists: [
    TDE('A. Difference between `next()` and **`nextLine()`', 'One common beginner mistake is assuming that both methods read an entire sentence.', [{
        ...codeExample(`String name = sc.next();`),
        outputExamples: [
            output(`John Smith`, null, 'Input'),
            output(`John`, null, 'Output'),
        ]
    }, {description: 'However',
        ...codeExample(`String name = sc.nextLine();`),
        outputExamples: [
            output(`John Smith`, null, 'Input'),
            output(`John Smith`, null, 'Output'),
        ]
    }]), TDE('B. The `nextInt()` and `nextLine()` issue', 'When using `nextInt()` followed by `nextLine()`, the newline remaining after the integer input can cause `nextLine()` to return an empty string.', [{
        codeExamples: [
            code(`int age = sc.nextInt();\nString name = sc.nextLine();`, null, 'Problematic example'),
            code(`int age = sc.nextInt();\nsc.nextLine(); // Consume remaining newline\n\nString name = sc.nextLine();`, null, 'Corrected example'),
        ], explanation: 'The additional `nextLine()` consumes the leftover line ending so that the following `nextLine()` can read the user\'s actual text.'
    }]), TDE('C. InputMismatchException', 'An exception that occurs when the entered input does not match the expected data type.', [{
        ...codeExample(`int age = sc.nextInt();`),
        outputExamples: [
            output(`John`, null, 'If the user enters'),
            output(`InputMismatchException`, 'The `nextInt()` method expects an integer, but the user entered text. Therefore, Scanner cannot convert the token into an integer.', 'The program throws', ),
        ]
    }, {
        ...codeExample(`if (sc.hasNextInt()) {\n    int age = sc.nextInt();\n    System.out.println("Age: " + age);\n} else {\n    System.out.println("Invalid input.");\n}`, null, 'You can prevent this by checking the input first'),
    }])]
}, links([
    '[Oracle Java 26 – Scanner Class API](https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Scanner.html?utm_source=chatgpt.com) – Class definition, constructors, methods, and examples.',
    '[Oracle Java 17 – Scanner Class API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Scanner.html?utm_source=chatgpt.com) – Scanner documentation for Java 17.',
    '[Oracle Java 22 – Scanner Class API](https://docs.oracle.com/en/java/javase/22/docs/api/java.base/java/util/Scanner.html?utm_source=chatgpt.com) – Additional Scanner functionality and examples.'
])]
/*
**Research conclusion:**

The Java Scanner class is an important input-handling tool that allows programs to receive information from users and other input sources. Its methods make it possible to read different data types, check input validity, separate tokens, and process complete lines of text.
Understanding Scanner is essential when learning Java fundamentals, particularly variables, data types, conditional statements, loops, and user interaction.
*/