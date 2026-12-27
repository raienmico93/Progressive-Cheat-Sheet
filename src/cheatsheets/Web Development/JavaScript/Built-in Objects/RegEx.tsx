import { type Components } from "../../../../components/Documentation"

export const JSRegEx: Components[] = [
    {
        title: ''
    }
]
/*
# **JavaScript Regular Expressions (RegEx) – Research and Cheat Sheet**

## **1. Definition of JavaScript Regular Expressions**

A **Regular Expression (RegEx or RegExp)** is a sequence of characters that defines a search pattern used to find, match, validate, extract, split, or replace specific text within a string.

In JavaScript, regular expressions are represented by the built-in `RegExp` object.

They are commonly used for:

- Searching for specific words or characters.
- Validating user input.
- Checking whether a string follows a particular format.
- Extracting numbers, letters, or other patterns.
- Replacing specific portions of a string.
- Splitting strings based on a particular pattern.

**Example applications:**

- Checking whether an email address follows a particular format.
- Checking whether a password meets specified requirements.
- Finding all numbers in a sentence.
- Replacing spaces with hyphens.
- Extracting specific words from a paragraph.

According to MDN, JavaScript regular expressions work with the `RegExp` object's methods and several String methods, including `match()`, `replace()`, `search()`, and `split()`.


## **2. Basic JavaScript Regular Expression Syntax**

There are two primary ways to create a regular expression in JavaScript.

### **A. Regular Expression Literal**

**Definition:** Creates a regular expression by enclosing a pattern between forward slashes.

**Syntax:**

```
const variableName = /pattern/flags;
```

**Example:**

```
const pattern = /hello/i;

const text = "Hello World";

console.log(pattern.test(text));
```

**Output:**

```
true
```

**Explanation:**

- `/hello/` searches for the word `hello`.
- `i` makes the search case-insensitive.
- `test()` checks whether the pattern exists in the string.
- Since `"Hello World"` contains `"Hello"`, the result is `true`.

### **B. RegExp Constructor**

**Definition:** Creates a regular expression using JavaScript's built-in `RegExp` constructor.

**Syntax:**

```
const variableName = new RegExp("pattern", "flags");
```

**Components:**

| Component   | Description                                |
| ----------- | ------------------------------------------ |
| `const`     | Declares a variable.                       |
| `new`       | Creates a new object.                      |
| `RegExp`    | JavaScript regular expression constructor. |
| `"pattern"` | Pattern to search for.                     |
| `"flags"`   | Optional modifiers.                        |

**Example:**

```
const pattern = new RegExp("hello", "i");

const text = "HELLO WORLD";

console.log(pattern.test(text));
```

**Output:**

```
true
```

**Explanation:**

The constructor creates a regular expression that searches for `"hello"` without considering uppercase or lowercase differences.

**Difference between the two syntaxes:**

| Regular Expression Literal        | RegExp Constructor                                  |
| --------------------------------- | --------------------------------------------------- |
| `/hello/i`                        | `new RegExp("hello", "i")`                          |
| Uses forward slashes.             | Uses the `RegExp` constructor.                      |
| Suitable for fixed patterns.      | Useful when constructing patterns dynamically.      |
| Backslashes are written directly. | Backslashes inside strings generally need escaping. |


## **3. JavaScript Regular Expression Components**

A regular expression is made up of different characters and symbols that define what should be matched.

### **A. Literal Characters**

**Definition:** Ordinary characters that match the exact characters written in the pattern.

**Syntax:**

```
/pattern/
```

**Example:**

```
const pattern = /cat/;

console.log(pattern.test("I have a cat."));
console.log(pattern.test("I have a dog."));
```

**Output:**

```
true
false
```

**Explanation:**

- `/cat/` searches for the exact sequence of characters `cat`.
- The first string contains `cat`.
- The second string does not contain `cat`.

### **B. Character Classes `[ ]`

**Definition:** Character classes specify a set or range of characters. They match any single character belonging to that set.

**Syntax:**

```
/[characters]/
```

**Example 1:**

```
const pattern = /[abc]/g;

console.log("apple".match(pattern));
```

**Output:**

```
["a", "p", "p"]
```

Correction to the matching result: the pattern `[abc]` matches only `a` in `"apple"`.

The actual output is:

```
["a"]
```

**Explanation:**

- `[abc]` matches either `a`, `b`, or `c`.
- `g` searches throughout the entire string.
- Only `a` occurs in `"apple"`.

**Example 2: Character range**

```
const pattern = /[0-9]/g;

console.log("Room 25 has 3 chairs.".match(pattern));
```

**Output:**

```
["2", "5", "3"]
```

**Explanation:**

- `[0-9]` matches any digit from 0 to 9.
- `g` finds every matching digit.
- The result contains `2`, `5`, and `3`.

**Common character classes:**

| Syntax     | Description                                     | Example      |
| ---------- | ----------------------------------------------- | ------------ |
| `[abc]`    | Matches a, b, or c.                             | `/[abc]/`    |
| `[a-z]`    | Matches lowercase letters.                      | `/[a-z]/`    |
| `[A-Z]`    | Matches uppercase letters.                      | `/[A-Z]/`    |
| `[0-9]`    | Matches digits.                                 | `/[0-9]/`    |
| `[a-zA-Z]` | Matches uppercase or lowercase English letters. | `/[a-zA-Z]/` |
| `[^abc]`   | Matches any character except a, b, or c.        | `/[^abc]/`   |

### **C. Metacharacters**

**Definition:** Metacharacters are special symbols that represent particular matching rules rather than ordinary characters.

**Common metacharacters:**

| Symbol | Description                                                   | Example     |
| ------ | ------------------------------------------------------------- | ----------- |
| `.`    | Matches any character except line terminators by default.     | `/a.c/`     |
| `\d`   | Matches a digit.                                              | `/\d/`      |
| `\D`   | Matches a non-digit.                                          | `/\D/`      |
| `\w`   | Matches a word character (ASCII letters, digits, underscore). | `/\w/`      |
| `\W`   | Matches a non-word character.                                 | `/\W/`      |
| `\s`   | Matches whitespace.                                           | `/\s/`      |
| `\S`   | Matches non-whitespace.                                       | `/\S/`      |
| `\b`   | Matches a word boundary.                                      | `/\bcat\b/` |
| `\B`   | Matches a position that is not a word boundary.               | `/\Bcat/`   |

**Example:**

```
const text = "My age is 18.";

console.log(text.match(/\d/g));
```

**Output:**

```
["1", "8"]
```

**Explanation:**

- `\d` identifies digits.
- `g` finds all digits.
- The result contains `1` and `8`.

### **D. Quantifiers**

**Definition:** Quantifiers specify how many times a character, character class, or group must occur for a match.

**Common quantifiers:**

| Symbol  | Description                  | Example    |
| ------- | ---------------------------- | ---------- |
| `*`     | Zero or more occurrences.    | `/ab*
/`    |
| `+`     | One or more occurrences.     | `/ab+/`    |
| `?`     | Zero or one occurrence.      | `/ab?/`    |
| `{n}`   | Exactly n occurrences.       | `/a{3}/`   |
| `{n,}`  | At least n occurrences.      | `/a{2,}/`  |
| `{n,m}` | Between n and m occurrences. | `/a{2,4}/` |

**Example 1: Plus `+`

```
const pattern = /a+/g;

console.log("caaat".match(pattern));
```

**Output:**

```
["aaa"]
```

**Explanation:**

The `+` symbol matches one or more consecutive occurrences of `a`.

**Example 2: Asterisk `*`

```
const pattern = /ab*
/g;

console.log("ab abb abbb".match(pattern));
```

**Output:**

```
["ab", "abb", "abbb"]
```

**Explanation:**

The `*` symbol allows zero or more occurrences of `b` after `a`.

**Example 3: Exact number `{n}`

```
const pattern = /\d{3}/g;

console.log("123 45 678".match(pattern));
```

**Output:**

```
["123", "678"]
```

**Explanation:**

`\d{3}` searches for exactly three consecutive digits.

### **E. Anchors and Assertions**

**Definition:** Anchors and assertions identify positions within a string or check whether a particular pattern is present without necessarily consuming characters.

**Common symbols:**

| Symbol     | Description                           |
| ---------- | ------------------------------------- |
| `^`        | Matches the beginning of the input.   |
| `$`        | Matches the end of the input.         |
| `\b`       | Matches a word boundary.              |
| `\B`       | Matches a non-word-boundary position. |
| `(?=...)`  | Positive lookahead.                   |
| `(?!...)`  | Negative lookahead.                   |
| `(?<=...)` | Positive lookbehind.                  |
| `(?<!...)` | Negative lookbehind.                  |

**Example 1: Beginning of a string**

```
const pattern = /^Hello/;

console.log(pattern.test("Hello World"));
console.log(pattern.test("Say Hello"));
```

**Output:**

```
true
false
```

**Explanation:**

The `^` symbol requires `Hello` to appear at the beginning of the string.

**Example 2: End of a string**

```
const pattern = /world$/;

console.log(pattern.test("Hello world"));
console.log(pattern.test("world today"));
```

**Output:**

```
true
false
```

**Explanation:**

The `$` symbol requires `world` to appear at the end of the string.

### **F. Groups and Alternation**

**Definition:** Groups combine multiple regular expression components into one unit, while alternation allows a pattern to match one choice among several alternatives.

**Common syntax:**

| Syntax         | Description                          |
| -------------- | ------------------------------------ |
| `(abc)`        | Capturing group.                     |
| `(?:abc)`      | Non-capturing group.                 |
| `(?<name>abc)` | Named capturing group.               |
| `a\\|b`        | Matches either a or b.               |
| `\1`           | Refers to the first capturing group. |

**Example 1: Capturing group**

```
const pattern = /(hello) (world)/;

const result = "hello world".match(pattern);

console.log(result[0]);
console.log(result[1]);
console.log(result[2]);
```

**Output:**

```
hello world
hello
world
```

**Explanation:**

- `(hello)` captures the first group.
- `(world)` captures the second group.
- `result[0]` contains the entire match.
- `result[1]` contains the first captured group.
- `result[2]` contains the second captured group.

**Example 2: Alternation**

```
const pattern = /cat|dog/;

console.log(pattern.test("I have a dog."));
console.log(pattern.test("I have a bird."));
```

**Output:**

```
true
false
```

**Explanation:**

The `|` symbol means OR. The pattern matches either `cat` or `dog`.

### **G. Escaping Special Characters**

**Definition:** Escaping allows special regular expression characters to be treated as ordinary characters.

A backslash (`\`) is used to escape special characters.

**Syntax:**

```
/\specialCharacter/
```

**Example:**

```
const pattern = /\$/;

console.log(pattern.test("Price: $50"));
console.log(pattern.test("Price: 50"));
```

**Output:**

```
true
false
```

**Explanation:**

- `$` normally represents the end of a string.
- `\$` searches for the actual dollar sign.
- The first string contains `$`, while the second does not.

Other characters that commonly need escaping include:

```
.  *  +  ?  ^  $  { }  ( )  |  [ ]  \
```

## **4. JavaScript Regular Expression Flags**

**Definition:** Flags are optional modifiers that change how a regular expression searches or matches text.

**Syntax:**

```
/pattern/flags
```

### **Common regular expression flags**

| Flag | Name             | Description                                                 |
| ---- | ---------------- | ----------------------------------------------------------- |
| `g`  | Global           | Finds all matches instead of stopping after the first.      |
| `i`  | Case-insensitive | Ignores uppercase and lowercase differences.                |
| `m`  | Multiline        | Makes `^` and `$` work with individual lines.               |
| `s`  | DotAll           | Allows `.` to match line terminators.                       |
| `u`  | Unicode          | Enables Unicode-aware matching.                             |
| `v`  | Unicode Sets     | Enables advanced Unicode character set matching.            |
| `y`  | Sticky           | Requires matching at the current search position.           |
| `d`  | Indices          | Provides the start and end positions of matched substrings. |

### **Example 1: Global flag (**`g`**)**

```
const pattern = /apple/g;

const text = "apple banana apple";

console.log(text.match(pattern));
```

**Output:**

```
["apple", "apple"]
```

**Explanation:**

The `g` flag finds every occurrence of `apple` in the string.

### **Example 2: Case-insensitive flag (**`i`**)**

```
const pattern = /hello/i;

console.log(pattern.test("HELLO"));
console.log(pattern.test("hello"));
console.log(pattern.test("HeLLo"));
```

**Output:**

```
true
true
true
```

**Explanation:**

The `i` flag ignores differences in letter capitalization.

### **Example 3: Multiline flag (**`m`**)**

```
const text = `Apple
Banana
Orange`;

const pattern = /^Banana/m;

console.log(pattern.test(text));
```

**Output:**

```
true
```

**Explanation:**

The `m` flag allows `^` to match the beginning of each line rather than only the beginning of the entire string.

### **Example 4: DotAll flag (**`s`**)**

```
const pattern = /hello.world/s;

console.log(pattern.test("hello\nworld"));
```

**Output:**

```
true
```

**Explanation:**

Normally, `.` does not match a newline character. The `s` flag allows it to match the newline between `hello` and `world`.


## **5. JavaScript Regular Expression Methods**

JavaScript provides two main categories of methods for working with regular expressions:

1. `RegExp` methods – Methods belonging to the regular expression object.
2. `String` methods – String methods that accept regular expressions as arguments.

### **A. `test()` – Check Whether a Pattern Exists**

**Definition:** Determines whether a regular expression matches a specified string. It returns a Boolean value.

**Syntax:**

```
regex.test(string);
```

**Example:**

```
const pattern = /JavaScript/;

console.log(pattern.test("I am learning JavaScript."));
console.log(pattern.test("I am learning Python."));
```

**Output:**

```
true
false
```

**Explanation:**

The `test()` method returns `true` if a match is found and `false` otherwise.

### **B. `exec()` – Retrieve a Match**

**Definition:** Executes a regular expression against a string and returns information about the first match.

**Syntax:**

```
regex.exec(string);
```

**Example:**

```
const pattern = /\d+/;

const result = pattern.exec("My number is 12345");

console.log(result[0]);
console.log(result.index);
```

**Output:**

```
12345
13
```

**Explanation:**

- `\d+` searches for one or more consecutive digits.
- `result[0]` contains the matched text.
- `result.index` contains the starting position of the match.

If no match is found, `exec()` returns `null`.

### **C. `match()` – Find Matching Text**

**Definition:** Searches a string for matches against a regular expression and returns the matching results.

**Syntax:**

```
string.match(regex);
```

**Example:**

```
const text = "I have 2 cats and 3 dogs.";

const result = text.match(/\d/g);

console.log(result);
```

**Output:**

```
["2", "3"]
```

**Explanation:**

The `match()` method retrieves all digits because the regular expression uses the global flag `g`.

Without `g`, `match()` returns information about only the first match.

### **D. `matchAll()` – Retrieve All Matches and Their Details**

**Definition:** Returns an iterator containing all matches and their associated information, including captured groups.

**Syntax:**

```
string.matchAll(regex);
```

**Example:**

```
const text = "cat dog cat";

const result = [...text.matchAll(/cat/g)];

console.log(result.map(item => item[0]));
```

**Output:**

```
["cat", "cat"]
```

**Explanation:**

- `matchAll()` finds all occurrences.
- The spread operator (`...`) converts the iterator into an array.
- `map()` extracts the complete matched text from each result.

Note: `matchAll()` requires a global regular expression.

### **E. `replace()` – Replace Matching Text**

**Definition:** Searches for a matching pattern and replaces the matched portion with another value.

**Syntax:**

```
string.replace(regex, replacement);
```

**Example:**

```
const text = "I like Java.";

const result = text.replace(/Java/, "JavaScript");

console.log(result);
```

**Output:**

```
I like JavaScript.
```

**Explanation:**

The `replace()` method searches for `Java` and replaces it with `JavaScript`.

By default, only the first match is replaced unless the regular expression uses the global flag.

### **F. `replaceAll()` – Replace All Matching Text**

**Definition:** Replaces every occurrence of a specified pattern or substring in a string.

**Syntax:**

```
string.replaceAll(regex, replacement);
```

**Example:**

```
const text = "red blue red green red";

const result = text.replaceAll(/red/g, "yellow");

console.log(result);
```

**Output:**

```
yellow blue yellow green yellow
```

**Explanation:**

Every occurrence of `red` is replaced with `yellow`.

When using a regular expression with `replaceAll()`, the expression must have the global flag.

### **G. `search()` – Find the Position of a Match**

**Definition:** Searches a string for a matching regular expression and returns the index of the first match.

**Syntax:**

```
string.search(regex);
```

**Example:**

```
const text = "I love JavaScript.";

const result = text.search(/JavaScript/);

console.log(result);
```

**Output:**

```
7
```

**Explanation:**

The first character of a string has index `0`. The word `JavaScript` begins at index `7`.

If no match is found, `search()` returns `-1`.

### **H. `split()` – Divide a String Using a Pattern**

**Definition:** Divides a string into an array of substrings based on a specified regular expression.

**Syntax:**

```
string.split(regex);
```

**Example:**

```
const text = "apple,banana;orange mango";

const result = text.split(/[,; ]+/);

console.log(result);
```

**Output:**

```
["apple", "banana", "orange", "mango"]
```

**Explanation:**

- `[,]` matches a comma.
- `[;]` matches a semicolon.
- A space is also included in the character class.
- `+` matches one or more consecutive separators.
- `split()` uses those separators to divide the string.

### **Method summary**

| Method         | Purpose                         | Return value    |
| -------------- | ------------------------------- | --------------- |
| `test()`       | Checks whether a match exists.  | Boolean         |
| `exec()`       | Retrieves match information.    | Array or `null` |
| `match()`      | Finds matching text.            | Array or `null` |
| `matchAll()`   | Retrieves all match details.    | Iterator        |
| `replace()`    | Replaces matching text.         | String          |
| `replaceAll()` | Replaces all matching text.     | String          |
| `search()`     | Finds the first match position. | Number          |
| `split()`      | Divides a string by a pattern.  | Array           |

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

## **6. Practical JavaScript Regular Expression Examples**

The following examples demonstrate how regular expressions can be applied to common programming tasks.

### **A. Validate a Username**

**Objective:** Check whether a username contains only letters and numbers and has a length of 5–12 characters.

**Code:**

```
const usernamePattern = /^[a-zA-Z0-9]{5,12}$/;

console.log(usernamePattern.test("John123"));
console.log(usernamePattern.test("Jo1"));
console.log(usernamePattern.test("John@123"));
```

**Output:**

```
true
false
false
```

**Explanation:**

- `^` requires the match to begin at the start.
- `[a-zA-Z0-9]` allows uppercase letters, lowercase letters, and digits.
- `{5,12}` requires between 5 and 12 characters.
- `$` requires the match to end at the end of the string.

### **B. Validate an Email Format**

**Objective:** Check whether an email address follows a basic email format.

**Code:**

```
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

console.log(emailPattern.test("john@gmail.com"));
console.log(emailPattern.test("john@gmail"));
console.log(emailPattern.test("john gmail.com"));
```

**Output:**

```
true
false
false
```

**Explanation:**

| Component | Meaning                                              |
| --------- | ---------------------------------------------------- |
| `^`       | Beginning of the string.                             |
| `[^\s@]+` | One or more characters other than whitespace or `@`. |
| `@`       | Requires an at sign.                                 |
| `\.`      | Requires an actual period.                           |
| `[^\s@]+` | Requires characters after the period.                |
| `$`       | End of the string.                                   |

Note: This is a basic format check, not a complete implementation of email address validation.

### **C. Extract All Numbers From a String**

**Objective:** Retrieve all numbers from a sentence.

**Code:**

```
const text = "I bought 5 books for 250 pesos.";

const result = text.match(/\d+/g);

console.log(result);
```

**Output:**

```
["5", "250"]
```

**Explanation:**

- `\d` matches digits.
- `+` matches one or more consecutive digits.
- `g` searches throughout the string.
- `match()` returns the matching numbers in an array.

### **D. Remove Extra Spaces**

**Objective:** Replace consecutive whitespace characters with a single space.

**Code:**

```
const text = "Hello     World";

const result = text.replace(/\s+/g, " ");

console.log(result);
```

**Output:**

```
Hello World
```

**Explanation:**

- `\s` matches whitespace.
- `+` matches one or more consecutive whitespace characters.
- `g` finds all occurrences.
- `replace()` replaces each matching sequence with one space.

### **E. Extract All Words From a Sentence**

**Objective:** Retrieve individual words from a sentence.

**Code:**

```
const text = "Learning JavaScript is fun!";

const result = text.match(/\b\w+\b/g);

console.log(result);
```

**Output:**

```
["Learning", "JavaScript", "is", "fun"]
```

**Explanation:**

- `\b` identifies word boundaries.
- `\w+` matches one or more word characters.
- `g` retrieves all matching words.

Note that `\w` primarily covers ASCII letters, digits, and underscores, not every letter in every language.

## **7. Complete JavaScript Regular Expression Example**

**Scenario:** A student registration form requires a username, email address, and age. JavaScript regular expressions will be used to check the submitted information.

### **Complete HTML and JavaScript code**

```
<!DOCTYPE html>
<html>
<head>
    <title>Student Registration</title>
</head>
<body>

    <h2>Student Registration</h2>

    <form id="registrationForm">

        <label>Username:</label>
        <input type="text" id="username">

        <br><br>

        <label>Email:</label>
        <input type="text" id="email">

        <br><br>

        <label>Age:</label>
        <input type="text" id="age">

        <br><br>

        <button type="submit">Register</button>

    </form>

    <p id="result"></p>

    <script>

        const form = document.getElementById("registrationForm");

        form.addEventListener("submit", function(event) {

            event.preventDefault();

            const username =
                document.getElementById("username").value;

            const email =
                document.getElementById("email").value;

            const age =
                document.getElementById("age").value;

            const usernamePattern = /^[a-zA-Z0-9]{5,12}$/;

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            const agePattern = /^\d{1,3}$/;

            if (!usernamePattern.test(username)) {

                document.getElementById("result").textContent =
                    "Invalid username.";

            } else if (!emailPattern.test(email)) {

                document.getElementById("result").textContent =
                    "Invalid email.";

            } else if (!agePattern.test(age)) {

                document.getElementById("result").textContent =
                    "Invalid age.";

            } else {

                document.getElementById("result").textContent =
                    "Registration successful!";

            }

        });

    </script>

</body>
</html>
```

### **Sample input and output**

## **Student Registration Demo**

Username

Email

Age

**Validation results**

Username

Valid

Email

Valid

Age

Valid

Registration successful!

Interactive demonstration of the regular expression rules. No information is submitted or stored.

### **Explanation of the program**

1. `getElementById()` retrieves the form and its input fields.
2. `addEventListener()` detects when the form is submitted.
3. `preventDefault()` prevents the browser from submitting and reloading the page.
4. `.value` retrieves the values entered by the user.
5. Three regular expressions define the username, email, and age formats.
6. `test()` checks whether each value matches its corresponding pattern.
7. Conditional statements determine whether the information is valid.
8. `textContent` displays the appropriate result.

**Important:** Client-side validation improves user experience, but it must not replace server-side validation. Data should also be validated on the server before being stored or processed.

## **8. JavaScript Regular Expression Cheat Sheet**

This section summarizes the most important syntax for quick reference.

### **Symbols and operators**

| Syntax    | Meaning                                          |
| --------- | ------------------------------------------------ |
| `.`       | Any character except line terminators by default |
| `^`       | Beginning of input                               |
| `$`       | End of input                                     |
| `*`       | Zero or more                                     |
| `+`       | One or more                                      |
| `?`       | Zero or one                                      |
| `{n}`     | Exactly n occurrences                            |
| `{n,}`    | At least n occurrences                           |
| `{n,m}`   | Between n and m occurrences                      |
| `[abc]`   | Any character in the set                         |
| `[^abc]`  | Any character outside the set                    |
| `(abc)`   | Capturing group                                  |
| `(?:abc)` | Non-capturing group                              |
| `a\\|b`   | Either a or b                                    |
| `\`       | Escape character                                 |
| `\d`      | Digit                                            |
| `\w`      | Word character                                   |
| `\s`      | Whitespace                                       |

### **Flags**

| Flag | Function                  |
| ---- | ------------------------- |
| `g`  | Global matching           |
| `i`  | Case-insensitive matching |
| `m`  | Multiline matching        |
| `s`  | DotAll matching           |
| `u`  | Unicode mode              |
| `v`  | Unicode Sets mode         |
| `y`  | Sticky matching           |
| `d`  | Match indices             |

### **Common ready-to-use patterns**

| Purpose                    | Regular expression             |
| -------------------------- | ------------------------------ |
| Find digits                | `/\d+/g`                       |
| Find letters               | `/[a-zA-Z]/g`                  |
| Find lowercase letters     | `/[a-z]/g`                     |
| Find uppercase letters     | `/[A-Z]/g`                     |
| Find whitespace            | `/\s/g`                        |
| Find a specific word       | `/hello/i`                     |
| Match a word exactly       | `/\bhello\b/`                  |
| Match three digits         | `/^\d{3}$/`                    |
| Match a basic username     | `/^[a-zA-Z0-9]{5,12}$/`        |
| Match a basic email format | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |

## **9. Important Takeaways**

1. Regular Expressions are patterns used to search, match, extract, validate, and replace text.
2. JavaScript provides the built-in `RegExp` object for creating regular expressions.
3. Regular expressions can be created using literal syntax or the `RegExp` constructor.
4. Character classes identify specific sets or ranges of characters.
5. Metacharacters represent special matching rules.
6. Quantifiers determine how many times a character or pattern should occur.
7. Anchors identify positions within strings.
8. Groups combine patterns and capture matching information.
9. Flags modify how regular expressions perform searches.
10. `test()` checks whether a match exists.
11. `exec()` retrieves detailed matching information.
12. String methods such as `match()`, `replace()`, `search()`, and `split()` work with regular expressions.
13. Regular expressions are useful for form validation, text processing, and data extraction.

## **10. References and Further Reading**

The following references provide additional explanations, syntax descriptions, and practical examples.

1. MDN Web Docs – [JavaScript Regular Expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions?redirectslug=javascript%2Fguide%2Fregular_expressions\&utm_source=chatgpt.com)
2. MDN – [Regular Expression Syntax Cheat Sheet](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Cheatsheet?utm_source=chatgpt.com)
3. MDN – [Regular Expression Quantifiers](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Quantifiers?utm_source=chatgpt.com)
4. MDN – [Regular Expression Character Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Character_classes?utm_source=chatgpt.com)
5. MDN – [Regular Expression Flags](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions?utm_source=chatgpt.com)
6. W3Schools – [JavaScript RegExp Tutorial](https://www.w3schools.com/jS/js_regexp.asp?utm_source=chatgpt.com)

**Documentation note:** This research covers standard JavaScript RegExp functionality, including modern Unicode features. Some advanced features may depend on browser or JavaScript runtime support.

**Recommended next topic:** JavaScript Form Validation – combining Regular Expressions, HTML forms, conditional statements, and event listeners to validate user input in practical web applications.
*/