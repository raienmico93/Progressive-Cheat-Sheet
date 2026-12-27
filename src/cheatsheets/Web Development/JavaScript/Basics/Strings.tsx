import type { Components } from "../../../../components/Documentation";

export const JSStrings: Components[] = [
    {
        title: 'What are JavaScript Strings?', definitions: [
            'A **String** in JavaScript is a primitive data type used to represent and store textual information, such as letters, words, sentences, numbers represented as text, and special characters.',
            <ul>Strings are commonly used for:
                <li>Storing names and personal information.</li>
                <li>Displaying messages and notifications.</li>
                <li>Processing user input.</li>
                <li>Combining words and sentences.</li>
                <li>Searching and replacing text.</li>
                <li>Formatting information.</li>
                <li>Working with data received from forms and APIs.</li>
            </ul>
        ], example: {
            syntax: {description: 'Components of JavaScript String Syntax', codeSyntax: `let studentName = "John";`,
                explanation: 'JavaScript strings must use matching quotation marks. For example, `"Hello"` and `\'Hello\'` are valid, but `"Hello\'` is invalid.'
            },
            codeExample: {code: `let name = "John";\nlet message = "Hello, World!";\nlet address = "Angeles City";`},
            outputExample: {outputCode: `John\nHello, World!\nAngeles City`, explanations: [
                '`let` declares a variable.',
                '`name`, `message`, and `address` are variable names.',
                'The text enclosed in quotation marks represents string values.',
                'JavaScript stores these values as strings.'
            ]}, explanation: 'According to MDN, JavaScript strings represent sequences of characters and provide built-in properties and methods for manipulating text.'
        }
    }, {
        title: 'Types of JavaScript String Creation', definition: 'JavaScript supports three common ways of creating string literals.', lists: [
            {
                title: 'A. Single Quotes (`\' \'`)', definition: 'Creates a string by enclosing text within single quotation marks.', example: {
                    syntax: {codeSyntax: `let variableName = 'string value';`}, 
                    codeExample: {code: `let name = 'Maria';\n\nconsole.log(name);`},
                    outputExample: {outputCode: `Maria`}, 
                    explanations: [
                        '`let` declares a variable.',
                        '`name` is the variable identifier.',
                        '`\'Maria\'` is the string value.',
                        '`console.log()` displays the value in the console.'
                    ]
                }
            }, {
                title: 'B. Double Quotes (`" "`)', definition: 'Creates a string by enclosing text within double quotation marks.', example: {
                    syntax: {codeSyntax: `let variableName = "string value";`}, 
                    codeExample: {code: `let greeting = "Good morning!";\n\nconsole.log(greeting);`},
                    outputExample: {outputCode: `Good morning!`}, 
                    explanation: 'The double quotation marks define the beginning and end of the string. Single and double quotation marks work similarly.'
                }
            }, {
                title: 'C. Template Literals (` ` ` `)', definition: 'Template literals are strings enclosed in backticks. They allow developers to insert variables and expressions directly into strings and create multiline text.', example: {
                    syntax: {codeSyntax: `let variableName = \`string value\`;`}, 
                    codeExample: {code: `let name = "Maria";\n\nlet message = \`Hello, \${name}!\`;\n\nconsole.log(message);`},
                    outputExample: {outputCode: `Hello, Maria!`, explanations: [
                        'Backticks (`` ` ``) enclose the string.',
                        '`${name}` inserts the value of the `name` variable.',
                        'The resulting string is displayed using `console.log()`.'
                    ]}, explanation: 'Template literals also support multiline strings and expressions.'
                }
            }
        ]
    }
]
/*
## **4. JavaScript String Properties**

String properties provide information about a string.

### **A. `length` – Determine String Length**

**Definition:** Returns the number of UTF-16 code units in a string.

**Syntax:**

```
stringVariable.length;
```

**Example:**

```
let word = "JavaScript";

console.log(word.length);
```

**Output:**

```
10
```

**Explanation:**

The `length` property counts the string's UTF-16 code units. In this example, `JavaScript` contains 10 code units.

Spaces are also counted.

```
let message = "Hello World";

console.log(message.length);
```

**Output:**

```
11
```

## **5. JavaScript String Methods**

String methods are built-in functions that allow developers to manipulate, examine, and transform string values.

### **A. `toUpperCase()` – Convert to Uppercase**

**Definition:** Converts all lowercase letters in a string to uppercase.

**Syntax:**

```
stringVariable.toUpperCase();
```

**Example:**

```
let name = "john";

console.log(name.toUpperCase());
```

**Output:**

```
JOHN
```

**Explanation:**

The `toUpperCase()` method converts the letters in `john` into uppercase letters.

### **B. `toLowerCase()` – Convert to Lowercase**

**Definition:** Converts all uppercase letters in a string to lowercase.

**Syntax:**

```
stringVariable.toLowerCase();
```

**Example:**

```
let message = "HELLO WORLD";

console.log(message.toLowerCase());
```

**Output:**

```
hello world
```

**Explanation:**

The method changes uppercase letters into lowercase letters.

### **C. `charAt()` – Retrieve a Character**

**Definition:** Returns the character at a specified position in a string.

**Syntax:**

```
stringVariable.charAt(index);
```

**Example:**

```
let word = "JavaScript";

console.log(word.charAt(0));
console.log(word.charAt(4));
```

**Output:**

```
J
S
```

**Explanation:**

- `charAt(0)` retrieves the first character.
- `charAt(4)` retrieves the fifth character.

JavaScript string indexing starts at zero.

### **D. `at()` – Retrieve a Character Using an Index**

**Definition:** Returns the character at a specified index. Unlike `charAt()`, it also supports negative indexes.

**Syntax:**

```
stringVariable.at(index);
```

**Example:**

```
let word = "JavaScript";

console.log(word.at(0));
console.log(word.at(-1));
```

**Output:**

```
J
t
```

**Explanation:**

- `at(0)` retrieves the first character.
- `at(-1)` retrieves the last character.

### **E. `indexOf()` – Find a Character or Substring**

**Definition:** Returns the index of the first occurrence of a specified value in a string.

**Syntax:**

```
stringVariable.indexOf(searchValue);
```

**Example:**

```
let message = "Hello World";

console.log(message.indexOf("World"));
```

**Output:**

```
6
```

**Explanation:**

The word `World` begins at index 6. If the specified value does not exist, `indexOf()` returns `-1`.

### **F. `lastIndexOf()` – Find the Last Occurrence**

**Definition:** Returns the index of the last occurrence of a specified value in a string.

**Syntax:**

```
stringVariable.lastIndexOf(searchValue);
```

**Example:**

```
let text = "Hello Hello";

console.log(text.lastIndexOf("Hello"));
```

**Output:**

```
6
```

**Explanation:**

The second occurrence of `Hello` begins at index 6, so the method returns `6`.

### **G. `includes()` – Check Whether Text Exists**

**Definition:** Checks whether a specified sequence of characters exists in a string.

**Syntax:**

```
stringVariable.includes(searchValue);
```

**Example:**

```
let message = "Welcome to JavaScript";

console.log(message.includes("JavaScript"));
console.log(message.includes("Python"));
```

**Output:**

```
true
false
```

**Explanation:**

- `true` means the specified text exists.
- `false` means the specified text does not exist.

### **H. `startsWith()` – Check the Beginning of a String**

**Definition:** Determines whether a string begins with a specified sequence of characters.

**Syntax:**

```
stringVariable.startsWith(searchValue);
```

**Example:**

```
let message = "Hello World";

console.log(message.startsWith("Hello"));
```

**Output:**

```
true
```

**Explanation:**

The string begins with `Hello`, so the method returns `true`.

### **I. `endsWith()` – Check the Ending of a String**

**Definition:** Determines whether a string ends with a specified sequence of characters.

**Syntax:**

```
stringVariable.endsWith(searchValue);
```

**Example:**

```
let filename = "document.pdf";

console.log(filename.endsWith(".pdf"));
```

**Output:**

```
true
```

**Explanation:**

The filename ends with `.pdf`, so the method returns `true`.

### **J. `slice()` – Extract Part of a String**

**Definition:** Extracts a portion of a string and returns it as a new string without modifying the original.

**Syntax:**

```
stringVariable.slice(startIndex, endIndex);
```

**Example:**

```
let word = "JavaScript";

console.log(word.slice(0, 4));
```

**Output:**

```
Java
```

**Explanation:**

- `0` is the starting index.
- `4` is the ending index, but the character at index 4 is excluded.
- Therefore, the result is `Java`.

### **K. `substring()` – Extract a Portion of a String**

**Definition:** Returns the characters between two specified indexes.

**Syntax:**

```
stringVariable.substring(startIndex, endIndex);
```

**Example:**

```
let word = "JavaScript";

console.log(word.substring(4, 10));
```

**Output:**

```
Script
```

**Explanation:**

The method extracts characters starting at index 4 and ending before index 10.

### **L. `replace()` – Replace Text**

**Definition:** Replaces the first matching occurrence of a specified value with another value.

**Syntax:**

```
stringVariable.replace(searchValue, newValue);
```

**Example:**

```
let message = "Hello World";

console.log(message.replace("World", "JavaScript"));
```

**Output:**

```
Hello JavaScript
```

**Explanation:**

The method searches for `World` and replaces it with `JavaScript`.

### **M. `replaceAll()` – Replace All Matching Text**

**Definition:** Replaces all matching occurrences of a specified value.

**Syntax:**

```
stringVariable.replaceAll(searchValue, newValue);
```

**Example:**

```
let text = "Apple Apple Apple";

console.log(text.replaceAll("Apple", "Mango"));
```

**Output:**

```
Mango Mango Mango
```

**Explanation:**

Unlike `replace()`, `replaceAll()` replaces every matching occurrence.

### **N. `trim()` – Remove Whitespace**

**Definition:** Removes whitespace from the beginning and end of a string.

**Syntax:**

```
stringVariable.trim();
```

**Example:**

```
let name = "   John   ";

console.log(name.trim());
```

**Output:**

```
John
```

**Explanation:**

The method removes the extra spaces before and after `John`. Spaces between words are not removed.

### **O. `concat()` – Combine Strings**

**Definition:** Combines two or more strings and returns a new string.

**Syntax:**

```
string1.concat(string2);
```

**Example:**

```
let firstName = "John";
let lastName = "Smith";

console.log(firstName.concat(" ", lastName));
```

**Output:**

```
John Smith
```

**Explanation:**

The `concat()` method combines the first name, a space, and the last name.

### **P. `repeat()` – Repeat a String**

**Definition:** Returns a new string containing the original string repeated a specified number of times.

**Syntax:**

```
stringVariable.repeat(count);
```

**Example:**

```
let word = "Hello ";

console.log(word.repeat(3));
```

**Output:**

```
Hello Hello Hello
```

**Explanation:**

The string `Hello ` is repeated three times.

### **Q. `split()` – Convert a String into an Array**

**Definition:** Divides a string into an array of substrings using a specified separator.

**Syntax:**

```
stringVariable.split(separator);
```

**Example:**

```
let fruits = "Apple,Banana,Mango";

console.log(fruits.split(","));
```

**Output:**

```
["Apple", "Banana", "Mango"]
```

**Explanation:**

The comma separates the string into three individual array elements.

### **R. `padStart()` – Add Characters at the Beginning**

**Definition:** Adds characters to the beginning of a string until it reaches a specified length.

**Syntax:**

```
stringVariable.padStart(targetLength, padString);
```

**Example:**

```
let number = "5";

console.log(number.padStart(3, "0"));
```

**Output:**

```
005
```

**Explanation:**

The original string has one character. The method adds two zeros at the beginning to reach a total length of three.

### **S. `padEnd()` – Add Characters at the End**

**Definition:** Adds characters to the end of a string until it reaches a specified length.

**Syntax:**

```
stringVariable.padEnd(targetLength, padString);
```

**Example:**

```
let number = "5";

console.log(number.padEnd(3, "0"));
```

**Output:**

```
500
```

**Explanation:**

The method adds two zeros after the original string until it reaches three characters.

### **T. `repeat()` and `split()` Summary**

These methods are particularly useful for manipulating text:

| Method       | Function                          |
| ------------ | --------------------------------- |
| `repeat()`   | Repeats a string.                 |
| `split()`    | Divides a string into an array.   |
| `padStart()` | Adds characters at the beginning. |
| `padEnd()`   | Adds characters at the end.       |

## **6. JavaScript String Operators**

String operators are symbols used to combine or compare string values.

### **A. Concatenation Operator (**`+`**)**

**Definition:** Combines two or more strings into one string.

**Syntax:**

```
string1 + string2;
```

**Example:**

```
let firstName = "John";
let lastName = "Smith";

let fullName = firstName + " " + lastName;

console.log(fullName);
```

**Output:**

```
John Smith
```

**Explanation:**

- `+` combines the strings.
- `" "` adds a space between the names.
- `fullName` stores the combined string.

### **B. Addition Assignment Operator (**`+=`**)**

**Definition:** Adds another string to an existing string variable and assigns the combined result back to that variable.

**Syntax:**

```
stringVariable += additionalString;
```

**Example:**

```
let message = "Hello";

message += " World";

console.log(message);
```

**Output:**

```
Hello World
```

**Explanation:**

The `+=` operator appends `" World"` to the existing value of `message`.

### **C. Strict Equality Operator (**`===`**)**

**Definition:** Checks whether two values are equal in both value and data type.

**Syntax:**

```
value1 === value2;
```

**Example:**

```
let word1 = "Hello";
let word2 = "Hello";
let word3 = "hello";

console.log(word1 === word2);
console.log(word1 === word3);
```

**Output:**

```
true
false
```

**Explanation:**

- `word1` and `word2` contain identical strings.
- `word1` and `word3` differ in capitalization.
- JavaScript string comparisons are case-sensitive.

### **D. Inequality Operator (**`!==`**)**

**Definition:** Checks whether two values are not equal in value or data type.

**Syntax:**

```
value1 !== value2;
```

**Example:**

```
let name1 = "John";
let name2 = "Maria";

console.log(name1 !== name2);
```

**Output:**

```
true
```

**Explanation:**

The two strings contain different values, so the expression returns `true`.

## **7. String Conversion in JavaScript**

String conversion means changing another data type into a string.

### **A. `String()` – Convert a Value into a String**

**Definition:** Converts a given value into a primitive string.

**Syntax:**

```
String(value);
```

**Example:**

```
let age = 20;
let result = String(age);

console.log(result);
console.log(typeof result);
```

**Output:**

```
20
string
```

**Explanation:**

- `String(age)` converts the number `20` into the string `"20"`.
- `typeof` identifies the data type.
- The resulting data type is `string`.

### **B. `toString()` – Convert a Value into a String**

**Definition:** Converts a value into its string representation.

**Syntax:**

```
value.toString();
```

**Example:**

```
let number = 100;

let result = number.toString();

console.log(result);
console.log(typeof result);
```

**Output:**

```
100
string
```

**Explanation:**

The `toString()` method converts the number `100` into a string.

**Difference between `String()` and `toString()`**:**

| `String()`                          | `toString()`                                                  |
| ----------------------------------- | ------------------------------------------------------------- |
| Converts a value into a string.     | Calls the value's conversion method.                          |
| Can convert `null` and `undefined`. | Calling it directly on `null` or `undefined` causes an error. |
| Syntax: `String(value)`             | Syntax: `value.toString()`                                    |

For general type conversion, `String()` is useful because it can also handle `null` and `undefined`.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1



## **8. JavaScript Escape Characters**

**Definition:** Escape characters are special character sequences beginning with a backslash (`\`). They allow developers to include special formatting or characters inside strings.

| Escape sequence | Description           |
| --------------- | --------------------- |
| `\n`            | New line              |
| `\t`            | Horizontal tab        |
| `\\`            | Backslash             |
| `\'`            | Single quotation mark |
| `\"`            | Double quotation mark |
| `\r`            | Carriage return       |
| `\b`            | Backspace             |
| `\f`            | Form feed             |

### **Example 1: New Line (**`\n`**)**

```
let message = "Hello\nWorld";

console.log(message);
```

**Output:**

```
Hello
World
```

**Explanation:**

The `\n` escape sequence moves the following text to a new line.

### **Example 2: Tab (**`\t`**)**

```
let message = "Name:\tJohn";

console.log(message);
```

**Output:**

```
Name:   John
```

**Explanation:**

The `\t` escape sequence inserts a horizontal tab.

### **Example 3: Single Quotation Mark (**`\'`**)**

```
let message = 'It\'s a beautiful day';

console.log(message);
```

**Output:**

```
It's a beautiful day
```

**Explanation:**

The backslash allows a single quotation mark to appear inside a string enclosed in single quotes.

### **Example 4: Backslash (**`\\`**)**

```
let path = "C:\\Users\\John";

console.log(path);
```

**Output:**

```
C:\Users\John
```

**Explanation:**

The `\\` sequence represents one literal backslash.

## **9. String Immutability**

**Definition:** JavaScript strings are immutable, meaning their original characters cannot be directly modified after the string has been created.

**Example:**

```
let word = "Hello";

word[0] = "Y";

console.log(word);
```

**Output:**

```
Hello
```

**Explanation:**

The first character remains `H` because individual characters in a string cannot be reassigned.

To create a modified string, assign a new string value:

```
let word = "Hello";

word = "Y" + word.slice(1);

console.log(word);
```

**Output:**

```
Yello
```

**Explanation:**

- `slice(1)` retrieves the string starting from index 1.
- `"Y" +` adds the new first character.
- The resulting string is assigned back to `word`.

## **10. JavaScript String Cheat Sheet**

This table summarizes the commonly used string properties, methods, and operators.

| Property / Method / Operator | Syntax                     | Purpose                                        |
| ---------------------------- | -------------------------- | ---------------------------------------------- |
| `length`                     | `str.length`               | Get string length                              |
| `toUpperCase()`              | `str.toUpperCase()`        | Convert to uppercase                           |
| `toLowerCase()`              | `str.toLowerCase()`        | Convert to lowercase                           |
| `charAt()`                   | `str.charAt(0)`            | Get character by index                         |
| `at()`                       | `str.at(-1)`               | Get character using positive or negative index |
| `indexOf()`                  | `str.indexOf("a")`         | Find first occurrence                          |
| `lastIndexOf()`              | `str.lastIndexOf("a")`     | Find last occurrence                           |
| `includes()`                 | `str.includes("Hello")`    | Check if text exists                           |
| `startsWith()`               | `str.startsWith("Hi")`     | Check beginning                                |
| `endsWith()`                 | `str.endsWith("!")`        | Check ending                                   |
| `slice()`                    | `str.slice(0, 4)`          | Extract part of a string                       |
| `substring()`                | `str.substring(0, 4)`      | Extract characters                             |
| `replace()`                  | `str.replace("A", "B")`    | Replace first match                            |
| `replaceAll()`               | `str.replaceAll("A", "B")` | Replace all matches                            |
| `trim()`                     | `str.trim()`               | Remove surrounding whitespace                  |
| `concat()`                   | `str.concat(" World")`     | Combine strings                                |
| `repeat()`                   | `str.repeat(3)`            | Repeat string                                  |
| `split()`                    | `str.split(",")`           | Convert string into an array                   |
| `padStart()`                 | `str.padStart(5, "0")`     | Add characters at beginning                    |
| `padEnd()`                   | `str.padEnd(5, "0")`       | Add characters at end                          |
| `String()`                   | `String(value)`            | Convert value to string                        |
| `toString()`                 | `value.toString()`         | Convert value to string                        |
| `+`                          | `str1 + str2`              | Concatenate strings                            |
| `+=`                         | `str += "Text"`            | Append string                                  |
| `===`                        | `str1 === str2`            | Strict equality comparison                     |
| `!==`                        | `str1 !== str2`            | Strict inequality comparison                   |

## **11. Practical Example: JavaScript String Manipulation**

**Scenario:** A student information system needs to display a student's full name, convert it to uppercase, count its characters, and check whether a particular name exists.

### **Complete JavaScript Program**

```
let firstName = "John";
let lastName = "Smith";

// Combine strings
let fullName = firstName + " " + lastName;

// Convert to uppercase
let upperName = fullName.toUpperCase();

// Get string length
let nameLength = fullName.length;

// Check if the name contains John
let hasName = fullName.includes("John");

// Display results
console.log("Full Name: " + fullName);
console.log("Uppercase: " + upperName);
console.log("Length: " + nameLength);
console.log("Contains John: " + hasName);
```

### **Expected Output**

```
Full Name: John Smith
Uppercase: JOHN SMITH
Length: 10
Contains John: true
```

### **Explanation**

| Code                         | Explanation                                 |
| ---------------------------- | ------------------------------------------- |
| `firstName + " " + lastName` | Combines the first and last names.          |
| `toUpperCase()`              | Converts the full name into uppercase.      |
| `length`                     | Counts the characters, including the space. |
| `includes("John")`           | Checks whether the full name contains John. |
| `console.log()`              | Displays the results.                       |

This example demonstrates how JavaScript string operators, properties, and methods can work together in a single program.

## **12. Important Notes About JavaScript Strings**

1. Strings can be enclosed in single quotes, double quotes, or backticks.
2. JavaScript string indexing starts at `0`.
3. The `length` property counts UTF-16 code units, not necessarily the number of visible characters. Some emojis, for example, use multiple code units.
4. String methods generally return new values instead of modifying the original string.
5. String comparisons are case-sensitive.
6. Template literals support variable interpolation using `${}`.
7. JavaScript automatically allows string methods to be used on primitive string values through temporary object wrapping.
8. Avoid using `new String()` for ordinary string creation. Prefer primitive strings.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+2

## **13. References and Further Reading**

The following sources provide additional explanations, syntax references, and examples:

1. **MDN Web Docs – JavaScript String:** [String Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String?utm_source=chatgpt.com)
2. **MDN Web Docs – JavaScript String Constructor:** [String() Constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/String?utm_source=chatgpt.com)
3. **MDN Web Docs – Template Literals:** [Template Literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals?source=post_page-----d2d67972a539---------------------------------------\&utm_source=chatgpt.com)
4. **MDN Web Docs – Handling Text:** [JavaScript Strings Tutorial](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Strings?utm_source=chatgpt.com)
5. **MDN Web Docs – String.raw():** [String.raw() Method](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/raw?utm_source=chatgpt.com)

**Recommended next topic:** JavaScript Arrays — including definitions, syntax, components, array methods, examples, outputs, and explanations. This is a natural follow-up to JavaScript Strings because both are fundamental to handling and manipulating data in JavaScript.
*/