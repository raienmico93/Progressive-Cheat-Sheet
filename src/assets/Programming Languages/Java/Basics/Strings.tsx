import { type Components } from "../../../../components/Documentation"
import { codeExample, codeSyntax, java, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaStrings: Components[] = [TDE('What are the Java Strings?', [
    'In Java, a **String** is an object that represents a sequence of characters. It is used to store and manipulate text, such as names, words, sentences, numbers represented as text, and other character-based information.',
    'Java provides the built-in `String` class from the `java.lang` package.',
    'A String can contain letters, numbers, symbols, spaces, and special characters.',
    <>Important characteristics of Java Strings<ol>
        <li><b>Immutable</b> – Once a String object is created, its contents cannot be changed. String operations that appear to modify a string create or return another String instead.</li>
        <li><b>Object-based</b> – String is a class in Java, so String variables hold references to String objects.</li>
        <li><b>Double quotes</b> – String literals are enclosed in double quotation marks.</li>
        <li><b>Built-in methods</b> – Java provides methods for searching, comparing, extracting, and manipulating strings.</li>
        <li><b>String pooling</b> – Java can reuse String literals through a special memory area called the String Pool.</li>
    </ol></>], {...codeExample(`"Hello World"\n"John"\n"Java Programming"\n"12345"`)}
), TDList('Basic Java String Syntax', 'There are two common ways to create a String.', [
    TDSCOE('A. Using a String Literal', 'Creates a String using a sequence of characters enclosed in double quotation marks.', 
        codeSyntax(`String variableName = "text";`, [
        '**`String`** - Declares a variable that references a String object.',
        '**`variableName`** - Name of the variable.',
        '**`=`** - Assignment operator.',
        '**`"text"`** - String literal containing the text.',
        '**`;`** - Terminates the Java statement.'
    ]), `String name = "John";\n\nSystem.out.println(name);`, `John`, [
        '`String` declares a String variable.',
        '`name` is the variable identifier.',
        '`"John"` is the assigned String value.',
        '`System.out.println()` displays the value in the console.'
    ]), TDSCOE('B. Using the `new` Keyword', 'Creates a new String object explicitly using the String class constructor.', 
        codeSyntax(`String variableName = new String("text");`, [
        '**`String`** - String class.',
        '**`variableName`** - Variable that references the String object.',
        '**`new`** - Keyword used to create an object.',
        '**`String()`** - String constructor.',
        '**`"text"`** - Initial character sequence.'
    ]), `String language = new String("Java");\n\nSystem.out.println(language);`, `Java`, [
        'The `new` keyword explicitly creates a String object. The variable `language` references that object.',
        '**Important:** Both approaches produce String values, but they differ in object creation and String Pool behavior. String literals can reuse pooled objects, whereas `new String()` explicitly creates a distinct object.'
    ])
]), TDList('Common Java String Methods and Syntax', 'Java provides several built-in String methods for handling text.', [
    TDSCOE('A. `length()` – Get the Number of Characters', 'Returns the number of characters in a String.', 
        `stringVariable.length();`, 
        `String word = "Programming";\n\nSystem.out.println(word.length());`, `11`, [
        '`word` contains the String `"Programming"`.',
        '`length()` counts the characters.',
        'The result is `11`.',
        'Note: Java\'s `length()` counts UTF-16 code units, not necessarily user-perceived characters.'
    ]), TDSCOE('B. `charAt()` – Get a Character at a Specific Index', 'Returns the character located at a specified index in a String.', 
        `stringVariable.charAt(index);`, `String word = "Java";\nSystem.out.println(word.charAt(0));\nSystem.out.println(word.charAt(2));`, 
        [
            output(`J\nv`, 'Java uses zero-based indexing.'),
            output(`| Character | J | a | v | a |\n| --------- | - | - | - | - |\n| Index     | 0 | 1 | 2 | 3 |`, ['`charAt(0)` returns `J`.', '`charAt(2)` returns `v`.'])
        ]
    ), TDSCOE('C. `toUpperCase()` – Convert to Uppercase', 'Returns a new String with all applicable lowercase letters converted to uppercase.', 
        `stringVariable.toUpperCase();`, `String name = "john";\n\nSystem.out.println(name.toUpperCase());`, 
        `JOHN`, 'The `toUpperCase()` method converts lowercase letters into uppercase letters.'
    ), TDSCOE('D. `toLowerCase()` – Convert to Lowercase', 'Returns a new String with all applicable uppercase letters converted to lowercase.', 
        `stringVariable.toLowerCase();`, `String name = "JAVA PROGRAMMING";\n\nSystem.out.println(name.toLowerCase());`, 
        `java programming`, 'The `toLowerCase()` method converts uppercase letters into lowercase letters.',
    ), TDSCOE('E. `trim()` – Remove Leading and Trailing Whitespace', 'Returns a String with leading and trailing characters recognized as whitespace by `trim()` removed.', 
        `stringVariable.trim();`, `String name = "   John   ";\n\nSystem.out.println(name.trim());`, 
        `John`, 'The `trim()` method removes whitespace from the beginning and end of the String. It does not remove spaces between words.'
    ), TDSCOE('F. `strip()` – Remove Leading and Trailing Unicode Whitespace', 'Removes leading and trailing Unicode whitespace according to Java\'s `Character.isWhitespace()` rules.', 
        `stringVariable.strip();`, `String text = "   Hello Java   ";\n\nSystem.out.println(text.strip());`, 
        `Hello Java`, [
        'Like `trim()`, `strip()` removes whitespace at the beginning and end. However, `strip()` handles a broader range of Unicode whitespace characters.',
        '`strip()` is available starting with Java 11.'
    ]), TDSCOE('G. `substring()` – Extract Part of a String', 'Returns a portion of a String based on specified index positions.', 
        codeSyntax(`stringVariable.substring(beginIndex);\n\nstringVariable.substring(beginIndex, endIndex);`, [
        '`beginIndex` – Starting index, inclusive.',
        '`endIndex` – Ending index, exclusive.'
        ]), `String word = "Programming";\n\nSystem.out.println(word.substring(3));\nSystem.out.println(word.substring(0, 4));`, 
        `gramming\nProg`, [
        '`substring(3)` extracts characters starting at index 3 through the end.',
        '`substring(0, 4)` extracts characters from index 0 up to, but not including, index 4.'
    ]), TDSCOE('H. `contains()` – Check Whether a String Contains Text', 'Checks whether a String contains a specified sequence of characters.', 
        `stringVariable.contains("text");`, `String sentence = "I love Java programming";\n\nSystem.out.println(sentence.contains("Java"));\nSystem.out.println(sentence.contains("Python"));`, 
        `true\nfalse`, [
        'Returns `true` if the specified sequence exists.',
        'Returns `false` if the specified sequence does not exist.',
        'The comparison is case-sensitive.'
    ]), TDSCOE('I. `equals()` – Compare Two Strings', 'Compares two Strings based on their actual character sequences.', 
        `string1.equals(string2);`, `String first = "Java";\nString second = "Java";\nString third = "java";\n
System.out.println(first.equals(second));\nSystem.out.println(first.equals(third));`, 
        `true\nfalse`, [
        '`first.equals(second)` returns `true` because both contain `"Java"`.',
        '`first.equals(third)` returns `false` because uppercase `J` and lowercase `j` are different characters.'
    ]), TDSCOE('J. `equalsIgnoreCase()` – Compare Strings Without Case Sensitivity', 'Compares two Strings without considering differences between uppercase and lowercase letters.', 
        `string1.equalsIgnoreCase(string2);`, `String first = "JAVA";\nString second = "java";\n\nSystem.out.println(first.equalsIgnoreCase(second));`, 
        `true`, [
        'The method considers the two Strings equal because their letters match regardless of capitalization.',
        'The method considers the two Strings equal because their letters match regardless of capitalization.'
    ]), TDSCOE('K. `compareTo()` – Compare Strings Alphabetically', 'Compares two Strings lexicographically based on their character values.', 
        `string1.compareTo(string2);`, `String first = "Apple";\nString second = "Banana";\n\nSystem.out.println(first.compareTo(second));`, 
        `-1`, [
        <>The method returns an integer:<ul>
            <li>Negative value – The first String comes before the second.</li>
            <li>Zero – Both Strings are equal.</li>
            <li>Positive value – The first String comes after the second.</li>
        </ul></>,
        'The exact nonzero integer depends on the character comparison; it is not limited to `-1` and `1`.'
    ]), TDE('L. `concat()` – Combine Two Strings', 'Joins one String to the end of another String.', 
        [{
            ...syntax(`string1.concat(string2);`), 
            ...codeExample(`String first = "Hello";\nString second = "World";\n\nSystem.out.println(first.concat(second));`), 
            ...outputExample(`HelloWorld`, 'The `concat()` method combines the two Strings. It does not automatically insert a space.')
        }, {description: 'To include a space',
            ...codeExample(`System.out.println(first.concat(" ").concat(second));`),
            ...outputExample(`Hello World`)
        }]
    ), TDSCOE('L. `replace()` – Replace Characters or Text', 'Returns a new String in which occurrences of a specified character or character sequence are replaced with another value.', 
        `stringVariable.replace(oldValue, newValue);`, `String sentence = "I like PHP";\n\nSystem.out.println(sentence.replace("PHP", "Java"));`, 
        `I like Java`, [
        '`"PHP"` is the text to be replaced.',
        '`"Java"` is the replacement text.',
        'The original String remains unchanged.'
    ]), TDSCOE('M. `replaceAll()` – Replace Text Using Regular Expressions', 'Replaces every substring that matches a specified regular expression (regex) with a replacement.', 
        `stringVariable.replaceAll("regex", "replacement");`, `String text = "Java123Programming456";\n\nSystem.out.println(text.replaceAll("[0-9]", ""));`, 
        `JavaProgramming`, [
        '`[0-9]` matches any digit from 0 to 9.',
        '`""` represents an empty replacement.',
        'All matching digits are removed.'
    ]), TDSCOE('N. `indexOf()` – Find the Position of Text', 'Returns the index of the first occurrence of a specified character or substring.', 
        `stringVariable.indexOf("text");`, `String word = "Programming";\n\nSystem.out.println(word.indexOf("g"));`, 
        `3`, [
        'The first occurrence of `g` is at index 3.',
        'If the specified character or substring is not found, the method returns `-1`.'
    ]), TDSCOE('O. `lastIndexOf()` – Find the Last Occurrence', 'Returns the index of the last occurrence of a specified character or substring.', 
        `stringVariable.lastIndexOf("text");`, `String word = "Programming";\n\nSystem.out.println(word.lastIndexOf("g"));`, 
        `10`, 'The last occurrence of `g` is at index 10.'
    ), TDSCOE('P. `startsWith()` – Check the Beginning of a String', 'Checks whether a String begins with a specified prefix.', 
        `stringVariable.startsWith("prefix");`, `String website = "www.google.com";\n\nSystem.out.println(website.startsWith("www"));`, 
        `true`, 'The String begins with `"www"`, so the method returns `true`.'
    ), TDSCOE('Q. `endsWith()` – Check the Ending of a String', 'Checks whether a String ends with a specified suffix.', 
        `stringVariable.endsWith("suffix");`, `String filename = "document.pdf";\n\nSystem.out.println(filename.endsWith(".pdf"));`, 
        `true`, 'The filename ends with `.pdf`, so the method returns `true`.'
    ), TDSCOE('R. `isEmpty()` – Check Whether a String Is Empty', 'Checks whether a String has a length of zero.', 
        `stringVariable.isEmpty();`, `String text = "";\n\nSystem.out.println(text.isEmpty());`, 
        `true`, [
        'An empty String contains zero characters. Therefore, `isEmpty()` returns `true`.',
        'A String containing spaces, such as `"   "`, is not considered empty.'
    ]), TDSCOE('S. `isBlank()` – Check Whether a String Is Blank', 'Checks whether a String is empty or contains only whitespace characters recognized by Java\'s `Character.isWhitespace()`.', 
        `stringVariable.isBlank();`, `String text = "   ";\n\nSystem.out.println(text.isBlank());`, 
        `true`, [
        'The String contains spaces but no non-whitespace characters, so `isBlank()` returns `true`.',
        '`isBlank()` is available starting with Java 11.'
    ]), TDSCOE('T. `split()` – Divide a String into an Array', 'Divides a String into multiple parts based on a specified regular expression delimiter.', 
        `stringVariable.split("delimiter");`, `String names = "John,Peter,Mary";

String[] result = names.split(",");

for (String name : result) {
    System.out.println(name);
}`, 
        `John\nPeter\nMary`, [
        '`split(",")` divides the String whenever it encounters a comma.',
        '`String[]` stores the resulting values in an array.',
        'The enhanced `for` loop displays each array element.'
    ]), TDSCOE('U. `join()` – Join Multiple Strings', 'Combines multiple character sequences using a specified delimiter.', 
        `String.join("delimiter", value1, value2, value3);`, `String result = String.join("-", "2026", "12", "30");\n\nSystem.out.println(result);`, 
        `2026-12-30`, 'The `join()` method combines the supplied values and inserts a hyphen between each value.'
    ), TDSCOE('V. `repeat()` – Repeat a String', 'Returns a String containing the original character sequence repeated a specified number of times.', 
        `stringVariable.repeat(count);`, `String word = "Java ";\n\nSystem.out.println(word.repeat(3));`, 
        `Java Java Java`, [
        'The `repeat(3)` method repeats the String three times.',
        'This method is available starting with Java 11.'
    ]), TDSCOE('W. `valueOf()` – Convert Other Data Types into Strings', 'Converts different data types and objects into their String representations.', 
        `String.valueOf(value);`, `int age = 20;\ndouble price = 99.50;\nboolean active = true;\n
System.out.println(String.valueOf(age));\nSystem.out.println(String.valueOf(price));\nSystem.out.println(String.valueOf(active));`, 
        `20\n99.5\ntrue`, [
        '`String.valueOf(age)` converts an integer into a String.',
        '`String.valueOf(price)` converts a double into a String.',
        '`String.valueOf(active)` converts a Boolean into a String.'
    ])
]), TDList('String Concatenation in Java', 'String concatenation is the process of combining two or more Strings into one String. Java provides two common ways to concatenate Strings.', [
    TDSCOE('A. Using the `+` Operator', '', 
        `String result = string1 + string2;`, `String firstName = "John";
String lastName = "Smith";\n
String fullName = firstName + " " + lastName;\n
System.out.println(fullName);`, 
        `John Smith`, [
        '`firstName` contains `"John"`.', '`lastName` contains `"Smith"`.', 'The `+` operator combines both Strings.',
        '`" "` adds a space between the names.', '`fullName` stores the resulting String.'
    ]), TDSCOE('B. Using the `+=` Operator', 'The `+=` operator appends additional text to an existing String variable by assigning the concatenated result back to it.', 
        `stringVariable += "additional text";`, `String message = "Hello";\n\nmessage += " Java";\n\nSystem.out.println(message);`, 
        `Hello Java`, 'The `+=` operator combines the original String with the additional text and assigns the result back to `message`.'
    )
]), {
    ...TD('Java String Escape Sequences', 'Escape sequences are special character combinations that begin with a backslash (`\`). They represent characters that have special meanings or are difficult to write directly in a String.'),
    ...table(
        ['Escape sequence', 'Description'],
        [['\\n', 'New line'], ['\\t', 'Horizontal tab'], ['\\"', 'Double quotation mark'], ['\\\'', 'Single quotation mark'], ['\\\\', 'Backslash'], ['\\r', 'Carriage return'], ['\\b', 'Backspace'], ['\\f', 'Form feed']],
        '', 'Common escape sequences'
    ), lists: [{examples: [{description: 'New Line (**`\\n`**)', 
        ...codeExample(`System.out.println("Hello\\nWorld");`),
        ...outputExample(`Hello\nWorld`, 'The `\n` escape sequence moves the following text to a new line.')
    }, {description: 'Tab (**`\\t`**)', 
        ...codeExample(`System.out.println("Name:\\tJohn");`),
        ...outputExample(`Name:    John`, 'The `\t` escape sequence inserts a horizontal tab.')
    }, {description: 'Single Quotation Mark (**`\\\'`**)', 
        ...codeExample(`System.out.println("It\\'s a sunny day.");`),
        ...outputExample(`It's a sunny day.`, 'The `\\\'` escape sequence inserts a single quote (especially useful in `char` literals like `\'\\\'\'`).')
    }, {description: 'Double Quotation Mark (**`\\"`**)', 
        ...codeExample(`System.out.println("He said, \\"Hello!\\"");`),
        ...outputExample(`He said, "Hello!"`, 'The `\\"` escape sequence allows double quotation marks to appear inside a String literal.')
    }, {description: 'Backslash (**`\\\\`**)', 
        ...codeExample(`System.out.println("C:\\\\Users\\\\Documents");`),
        ...outputExample(`C:\\Users\\Documents`, 'The `\\\\` escape sequence prints a single literal backslash.')
    }, {description: 'Backslash (**`\\\\`**)', 
        ...codeExample(`System.out.println("C:\\\\Users\\\\John");`),
        ...outputExample(`C:\\Users\\John`, 'The `\\` escape sequence displays a literal backslash.')
    }, {description: 'Carriage Return (**`\\r`**)', 
        ...codeExample(`System.out.println("Hello\\rWorld");`),
        ...outputExample(`World`, 'The `\\r` escape sequence moves the cursor back to the start of the line, overwriting previous text.')
    }, {description: 'Backspace (**`\\b`**)', 
        ...codeExample(`System.out.println("Hello\\b World");`),
        ...outputExample(`Hell World`, 'The `\\b` escape sequence moves the cursor back one space, deleting the preceding character.')
    }, {description: 'Form Feed (**`\\f`**)', 
        ...codeExample(`System.out.println("Page 1\\fPage 2");`),
        ...outputExample(`Page 1\fPage 2`, 'The `\\f` escape sequence inserts a page break (primarily used for older printers; consoles often display a symbol or whitespace).')
    }]}]
}, TDSCOE('String Immutability in Java', [
    'Immutability means that a String object cannot be modified after it has been created.',
    'When a String operation changes the apparent contents of a String, Java creates or returns a different String value instead of modifying the original object.'
    ], ``, java(`String name = "John";\n\t\tname.concat(" Smith");\n\t\tSystem.out.println(name);\n\n\t\tname = name.concat(" Smith");\n\t\tSystem.out.println(name);`), 
    output(`John\nJohn Smith`, [
    '`name` initially references the String `"John"`.',
    '`name.concat(" Smith")` creates a resulting String, but the result is not assigned to a variable.',
    'Therefore, `name` still references `"John"`.',
    '`name = name.concat(" Smith")` assigns the resulting String to `name`.',
    'The second output is `"John Smith"`.'
    ]), '**Important:** String immutability helps make String objects safe to share and supports String Pool optimization.'
), TDSCOE('String Pool in Java', 'The String Pool is a special area of the Java heap where String literals are interned so that identical literals can share the same String object.', ``, 
    java(`String first = "Java";\n\t\tString second = "Java";\n\n\t\tString third = new String("Java");\n
\t\tSystem.out.println(first == second);\n\t\tSystem.out.println(first == third);\n\t\tSystem.out.println(first.equals(third));`), 
    output(`true\nfalse\ntrue`, [
    '`first` and `second` refer to the same pooled String object.',
    '`third` explicitly creates a separate String object using `new`.',
    '`==` checks whether two references point to the same object.',
    '`equals()` checks whether two Strings contain the same characters.'
    ]), 'This demonstrates why `equals()` is generally preferred when comparing String contents.'
), {
    ...TDE('String Formatting in Java', [
    'String formatting allows developers to create organized text by inserting values into specified positions within a formatted String.',
    'Java provides the `String.format()` method for this purpose.'
    ], {...syntax(`String.format("format specifier", values);`)}), ...table(
        ['Specifier', 'Description', 'Example'],
        [['%s', 'String', '"John"'],
        ['%d', 'Integer', '20'],
        ['%f', 'Floating-point number', '99.50'],
        ['%.2f', 'Floating-point number with two decimal places', '99.50'],
        ['%c', 'Character', "'A'"],
        ['%b', 'Boolean', 'true']], '', 'Common format specifiers'
    ), lists: [{example: {
        ...codeExample(java(`String name = "John";\n\t\tint age = 20;\n\t\tdouble grade = 95.50;\n
\t\tString result = String.format(\n\t\t\t"Name: %s%nAge: %d%nGrade: %.2f",\n\t\t\tname, age, grade\n\t\t);\n
\t\tSystem.out.println(result);`)),
        ...outputExample(`Name: John\nAge: 20\nGrade: 95.50`, [
        '`%s` inserts the name.',
        '`%d` inserts the integer age.',
        '`%.2f` inserts the grade with two decimal places.',
        '`%n` inserts a platform-specific line separator.',
        '`String.format()` returns the formatted String.'
        ])
    }}]
}, TDList(
    'StringBuilder and StringBuffer', [
    'Java also provides `StringBuilder` and `StringBuffer` for situations where text needs to be modified repeatedly.',
    'Unlike String objects, these classes are mutable.'], [
    {...TDSCOE('StringBuilder', '`StringBuilder` is a mutable character sequence that allows developers to modify text without creating a new String object for every modification.', 
        `StringBuilder variableName = new StringBuilder("text");`, 
        java(`StringBuilder text = new StringBuilder("Hello");\n\t\ttext.append(" Java");\n\t\tSystem.out.println(text);\n
\t\ttext.reverse();\n\t\tSystem.out.println(text);`),
        `Hello Java\navaJ olleH`, [
        '`new StringBuilder("Hello")` creates a mutable character sequence.',
        '`append(" Java")` adds text to the end.',
        'The first `println()` displays `"Hello Java"`.',
        '`reverse()` reverses the character sequence.',
        'The second `println()` displays `"avaJ olleH"`.'
        ]
    ), ...table(
        ['Method', 'Description'],
        [['append()', 'Adds text to the end.'],
        ['insert()', 'Inserts text at a specified index.'],
        ['replace()', 'Replaces a specified portion.'],
        ['delete()', 'Removes a portion.'],
        ['reverse()', 'Reverses the character sequence.'],
        ['toString()', 'Converts the StringBuilder into a String.'],
        ['length()', 'Returns the number of characters.'],]
    )}, {...TDSCOE('StringBuffer', '`StringBuffer` is a mutable character sequence similar to StringBuilder, but its methods are synchronized for thread-safe access.', 
            `StringBuffer variableName = new StringBuffer("text");`, java(`StringBuffer message = new StringBuffer("Hello");\n\n\t\tmessage.append(" World");\n\n\t\tSystem.out.println(message);`),
        `Hello World`, [
        '`StringBuffer` creates a mutable character sequence.',
        '`append()` adds `" World"` to the existing content.',
        '`println()` displays the modified character sequence.',
        ]
    )}, {title: 'String vs. StringBuilder vs. StringBuffer', ...table(
        ['Feature', 'String', 'StringBuilder', 'StringBuffer'],
        [['Mutability', 'Immutable', 'Mutable', 'Mutable'],
        ['Thread-safe methods', 'Not applicable to mutation', 'No synchronization', 'Synchronized'],
        ['Modification', 'Creates or returns new Strings', 'Modifies existing sequence', 'Modifies existing sequence'],
        ['Typical use', 'Storing text', 'Repeated text modifications', 'Shared mutable text requiring synchronization']], [ //Practical guide:
        'Use `String` for ordinary text storage.',
        'Use `StringBuilder` for repeated modifications, especially within loops.',
        'Use `StringBuffer` when synchronized mutable character-sequence operations are needed.'
        ]
    )}]
), {
    ...TD('Java String Methods Cheat Sheet Summary', 'This table provides a quick reference to the most commonly used Java String methods.'),
    ...table(['Method', 'Syntax', 'Purpose'],
        [['length()', 'str.length()', 'Get String length'],
        ['charAt()', 'str.charAt(0)', 'Get character at index'],
        ['toUpperCase()', 'str.toUpperCase()', 'Convert to uppercase'],
        ['toLowerCase()', 'str.toLowerCase()', 'Convert to lowercase'],
        ['trim()', 'str.trim()', 'Remove leading/trailing characters recognized by trim()'],
        ['strip()', 'str.strip()', 'Remove leading/trailing Unicode whitespace'],
        ['substring()', 'str.substring(0, 3)', 'Extract part of a String'],
        ['contains()', 'str.contains("Java")', 'Check whether text exists'],
        ['equals()', 'str.equals(str2)', 'Compare String contents'],
        ['equalsIgnoreCase()', 'str.equalsIgnoreCase(str2)', 'Compare without case sensitivity'],
        ['compareTo()', 'str.compareTo(str2)', 'Lexicographical comparison'],
        ['concat()', 'str.concat(str2)', 'Combine Strings'],
        ['replace()', 'str.replace("a", "b")', 'Replace characters or sequences'],
        ['replaceAll()', 'str.replaceAll("[0-9]", "")', 'Replace regex matches'],
        ['indexOf()', 'str.indexOf("a")', 'Find first occurrence'],
        ['lastIndexOf()', 'str.lastIndexOf("a")', 'Find last occurrence'],
        ['startsWith()', 'str.startsWith("Ja")', 'Check String beginning'],
        ['endsWith()', 'str.endsWith("va")', 'Check String ending'],
        ['isEmpty()', 'str.isEmpty()', 'Check whether length is zero'],
        ['isBlank()', 'str.isBlank()', 'Check whether empty or whitespace-only'],
        ['split()', 'str.split(",")', 'Divide String into an array'],
        ['join()', 'String.join("-", a, b)', 'Join multiple Strings'],
        ['repeat()', 'str.repeat(3)', 'Repeat a String'],
        ['valueOf()', 'String.valueOf(123)', 'Convert a value into a String'],
        ['format()', 'String.format("%s", str)', 'Format text']],
        'Note: `strip()`, `isBlank()`, and `repeat()` require Java 11 or later.'
    )
}, {...TDSCOE('Complete Java String Example', [
    'The following program demonstrates several commonly used String methods in one application.',
    '**Scenario:** A program receives a student\'s name and information, then processes and displays the data.'
    ], ``, java(`// Declare String variables\n\t\tString name = "  john doe  ";\n\t\tString course = "Java Programming";\n
\t\t// Remove unnecessary spaces\n\t\tString cleanName = name.trim();\n
\t\t// Convert to uppercase\n\t\tString upperName = cleanName.toUpperCase();\n
\t\t// Get String length\n\t\tint nameLength = cleanName.length();\n
\t\t// Extract part of a String\n\t\tString subject = course.substring(0, 4);\n
\t\t// Check whether String contains text\n\t\tboolean result = course.contains("Java");\n
\t\t// Combine Strings\n\t\tString message = "Student: " + cleanName;\n
\t\t// Display results
\t\tSystem.out.println("Original Name: [" + name + "]");
\t\tSystem.out.println("Clean Name: " + cleanName);
\t\tSystem.out.println("Uppercase Name: " + upperName);
\t\tSystem.out.println("Name Length: " + nameLength);
\t\tSystem.out.println("Subject: " + subject);
\t\tSystem.out.println("Contains Java: " + result);
\t\tSystem.out.println(message);`),
    `Original Name: [  john doe  ]\nClean Name: john doe\nUppercase Name: JOHN DOE\nName Length: 8
Subject: Java\nContains Java: true\nStudent: john doe`
), ...table(
        ['Method', 'Output', 'Explanation'],
        [ ['trim()', 'john doe', 'Removes leading and trailing spaces.'],
        ['toUpperCase()', 'JOHN DOE', 'Converts letters to uppercase.'],
        ['length()', '8', 'Counts the characters in john doe, including the space.'],
        ['substring(0, 4)', 'Java', 'Extracts the first four characters.'],
        ['contains("Java")', 'true', 'Checks whether the course contains Java.'],
        ['+ operator', 'Student: john doe', "Combines the message with the student's name."]],
        '**Overall explanation:** This program demonstrates how Java String methods can process text, extract information, perform comparisons, and display formatted results.'
    )
}, keyTakeways([ // Important Concepts to Remember
    'A String is a sequence of characters represented by the Java `String` class.',
    'String literals use double quotation marks.',
    'Java Strings are immutable.',
    'Java uses zero-based indexing when accessing String characters.',
    'The `length()` method returns the number of UTF-16 code units.',
    'The `equals()` method compares String contents.',
    'The `==` operator compares object references.',
    'The `substring()` method extracts a portion of a String.',
    'The `split()` method converts a String into an array of Strings.',
    'The `replace()` method returns a new String with replacements.',
    'The String Pool can reuse identical String literals.',
    '`StringBuilder` is useful for repeated String modifications.',
    '`StringBuffer` provides synchronized methods for mutable text operations.',
    'String methods generally return a new String rather than modifying the original String.'
]), links([
    '[Oracle Java String API Documentation](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/String.html?utm_source=chatgpt.com) - Detailed documentation of String constructors, methods, properties, and behavior.',
    '[Official Java Strings Tutorial](https://dev.java/learn/language/constructs/numbers-strings/strings/?utm_source=chatgpt.com) - Java learning materials covering String creation, manipulation, and comparison.',
    '[Oracle String Comparison Tutorial](https://docs.oracle.com/javase/tutorial/java/data/comparestrings.html?utm_source=chatgpt.com) - Comparing Strings and Portions of Strings',
    '[Oracle String Manipulation Tutorial](https://docs.oracle.com/javase/tutorial/java/data/manipstrings.html?utm_source=chatgpt.com) - Manipulating Characters in a String'
])]
