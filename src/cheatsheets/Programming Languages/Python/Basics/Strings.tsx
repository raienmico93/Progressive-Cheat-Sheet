import { type Components } from "../../../../components/Documentation";
import { codeExample, codeSyntax, keyTakeways, links, outputExample, table, TD, TDSCOE } from "../../../../components/Reusable";

export const PythonString: Components[] = [{
    ...TD('What are Python Strings?', [
        'In Python, a **string** is a built-in data type used to store and manipulate textual information, such as letters, words, sentences, numbers represented as text, and special characters.',
        'A string is represented by the `str` data type.',
        <>Strings can contain:<ul><li>Letters (A–Z and a–z)</li><li>Numbers (0–9)</li><li>Symbols and punctuation marks</li><li>Spaces</li><li>Special characters</li>
            <li>Unicode characters, including characters from different languages and emojis</li></ul></>,
        <>Important characteristics of Python strings:<ol>
            <li><b>Immutable</b> – Once a string is created, its individual characters cannot be changed directly.</li>
            <li><b>Ordered</b> – Characters have specific positions within a string.</li>
            <li><b>Indexed</b> – Individual characters can be accessed using indexes.</li>
            <li><b>Iterable</b> – Characters can be accessed one at a time using loops.</li>
            <li><b>Unicode-supported</b> – Strings can represent text from different writing systems.</li>
        </ol></>,'According to Python\'s official documentation, strings are immutable sequences of Unicode code points.'
    ]), example: {...codeExample(`name = "John"\nmessage = "Hello, World!"\nage = "20"\nsymbol = "@#$%"`, 'All four variables contain strings because their values are enclosed in quotation marks.')}
}, {
    ...TD('Python String Syntaxes and Components', 'Python provides several ways to create strings.'), 
    lists: [{...TDSCOE(
        'A. Single Quotation Marks', 'A string enclosed within a pair of single quotation marks (`\' \'`).', `variable_name = 'string'`,
        `name = 'John'\n\nprint(name)`, `John`, ['`name` – Variable name.','`=` – Assignment operator.','`\'John\'` – String value enclosed in single quotation marks.','`print()` – Displays the string.']
    )}, {...TDSCOE(
        'B. Double Quotation Marks', 'A string enclosed within a pair of double quotation marks (`" "`).', `variable_name = "string"`,
        `message = "Welcome to Python"\n\nprint(message)`, `Welcome to Python`, 
        'The double quotation marks indicate that the assigned value is a string. Single and double quotation marks have the same basic purpose.'
    )}, {...TDSCOE(
        'C. Triple Single Quotation Marks', 'A string enclosed within three consecutive single quotation marks (`\'\'\' \'\'\'`). It is commonly used for multiline strings.', 
        `variable_name = ''' \nFirst line\nSecond line\n'''`,`message = '''Welcome\nto\nPython Programming'''\n\nprint(message)`, 
        `Welcome\nto\nPython Programming`, `Triple single quotation marks allow a string to span multiple lines. The line breaks are preserved in the string.`
    )}, {...TDSCOE(
        'D. Triple Double Quotation Marks', 'A string enclosed within three consecutive double quotation marks (`""" """`).', 
        `variable_name = """\nFirst line\nSecond line\n"""`, `description = """\nPython is easy to learn.\nPython is widely used.\n"""\n\nprint(description)`, 
        `Python is easy to learn.\nPython is widely used.`, `Triple double quotation marks also support multiline strings. They are frequently used for documentation strings, also known as docstrings.`
    )}, {...TDSCOE(
        'E. Using the `str()` Function', 'The `str()` function converts a value into its string representation.', `variable_name = str(value)`,
        `age = 20\n\nresult = str(age)\n\nprint(result)\nprint(type(result))`, `20\n<class 'str'>`, 
        ['`age = 20` stores an integer.','`str(age)` converts the integer into a string.','`type(result)` identifies the data type of the converted value.','This is useful when combining numbers with text.']
    )}]
}, {
    ...TD('', '')
}, {
    ...TD('Python String Immutability', 'Immutability means that an existing string cannot be modified by assigning a different value to one of its individual character positions.'), examples: [
        {...codeExample(`word = "Python"\n\nword[0] = "J"print(word)`), ...outputExample(`TypeError: 'str' object does not support item assignment`, [
            'Python raises a `TypeError` because strings are immutable. You cannot directly replace an individual character.', 'However, you can create a new string based on the original string.'
        ])}, {description: 'Correct example', ...codeExample(`word = "Python"\n\nnew_word = "J" + word[1:]\n\nprint(new_word)`), 
            ...outputExample(`Jython`, [
                '`"J"` creates a new first character.',
                '`word[1:]` retrieves the remaining characters.',
                '`+` combines them into a new string.',
                'The original string remains unchanged.'
            ])},
    ]
}, {
    ...TD('Python String Methods Cheat Sheet', 'This table summarizes commonly used Python string methods.'), ...table(
        ['Method', 'Purpose', 'Example'],
        [['upper()', 'Converts to uppercase', '"hello".upper()'],
        ['lower()', 'Converts to lowercase', '"HELLO".lower()'],
        ['capitalize()', 'Capitalizes first character', '"hello".capitalize()'],
        ['title()', 'Capitalizes each word', '"hello world".title()'],
        ['swapcase()', 'Reverses letter cases', '"Hello".swapcase()'],
        ['strip()', 'Removes whitespace from both ends', '" hi ".strip()'],
        ['lstrip()', 'Removes leading whitespace', '" hi".lstrip()'],
        ['rstrip()', 'Removes trailing whitespace', '"hi ".rstrip()'],
        ['replace()', 'Replaces a substring', '"cat".replace("c","b")'],
        ['find()', 'Finds substring position', '"hello".find("e")'],
        ['index()', 'Finds substring position', '"hello".index("e")'],
        ['count()', 'Counts occurrences', '"banana".count("a")'],
        ['startswith()', 'Checks starting characters', '"Python".startswith("Py")'],
        ['endswith()', 'Checks ending characters', '"Python".endswith("on")'],
        ['split()', 'Divides string into a list', '"a,b".split(",")'],
        ['join()', 'Combines iterable elements', '",".join(["a","b"])'],
        ['isalpha()', 'Checks alphabetic characters', '"Hello".isalpha()'],
        ['isdigit()', 'Checks digit characters', '"123".isdigit()'],
        ['isalnum()', 'Checks letters and digits', '"abc123".isalnum()'],
        ['isspace()', 'Checks whitespace', '"  ".isspace()'],
        ['isupper()', 'Checks uppercase characters', '"HELLO".isupper()'],
        ['islower()', 'Checks lowercase characters', '"hello".islower()']]
    )
}, {
    ...TD('Complete Python String Program Example', '**Scenario:** Create a simple student information program that uses different Python string operations.'), example: {
        ...codeExample(`# Student Information

first_name  = "raien"
last_name   = "rivera"
course      = "information technology"

# Convert names to title case
full_name   = first_name.title() + " " + last_name.title()

# Convert course to uppercase
course_name = course.upper()

# Display student information
print("STUDENT INFORMATION")
print("-------------------")
print("Name:", full_name)
print("Course:", course_name)

# Count characters
print("Name Length:", len(full_name))

# Check whether the course contains Python
print("Learning Python:", "Python" in course_name)`, [
            '**`first_name = "raien"`** - Stores the first name.',
            '**`last_name = "rivera"`** - Stores the last name.',
            '**`course = "information technology"`** - Stores the course name.',
            '**`title()`** - Capitalizes the beginning of each word.',
            '**`+`** - Combines the first and last names.',
            '**`upper()`** - Converts the course name into uppercase.',
            '**`len()`** - Counts the characters in the full name.',
            '**`in`** - Checks whether the word Python exists in the course name.',
            '**`print()`** - Displays the results.',
        ], 'Program'),
        ...outputExample(`STUDENT INFORMATION
-------------------
Name: Raien Rivera
Course: INFORMATION TECHNOLOGY
Name Length: 12
Learning Python: False`, 'The output demonstrates how string methods and operators can be combined to process and display information.')
    }
}, {
    ...TD('Practical Applications of Python Strings', 'Python strings are commonly used in different programming applications.'), ...table(
        ['Application', 'Example'],
        [['User input', 'Collecting a person\'s name.'],
        ['Data processing', 'Cleaning and formatting text.'],
        ['Web development', 'Displaying website content.'],
        ['File handling', 'Reading and processing text files.'],
        ['Search functionality', 'Finding specific words or phrases.'],
        ['Data validation', 'Checking whether input contains digits or letters.'],
        ['Report generation', 'Formatting reports and messages.'],
        ['Database applications', 'Processing textual records.']]
    )
}, keyTakeways([
    'A Python string is a data type used to store textual information.',
    'Strings are represented by the `str` data type.',
    'Strings can be created using single, double, and triple quotation marks.',
    'The `str()` function converts values into strings.',
    'The `+` operator combines strings.',
    'The `*` operator repeats strings.',
    'The `len()` function counts characters.',
    'Indexing accesses individual characters.',
    'Slicing extracts portions of strings.',
    'Membership operators check whether a substring exists.',
    'String methods process and manipulate textual information.',
    'String formatting inserts variables and values into text.',
    'Escape characters represent special characters.',
    'Raw strings preserve most backslashes literally.',
    'Python strings are immutable, meaning individual characters cannot be directly changed.'
]), links([
    '**Python Built-in Types – Text Sequence Type (**`str`**)**: [Official Python String Documentation](https://docs.python.org/3/builtins/stdtypes.html?utm_source=chatgpt.com)',
    '**Python String Methods**: [Built-in String Methods](https://docs.python.org/3.14/builtins/stdtypes.html?utm_source=chatgpt.com)',
    '**Python String Module**: [Common String Operations](https://docs.python.org/3/library/string.html?highlight=alignment\&utm_source=chatgpt.com)',
    '**Python Tutorial – Input and Output / String Formatting**: [String Formatting Guide](https://docs.python.org/3.13/tutorial/inputoutput.html?utm_source=chatgpt.com)',
    '**Python Tutorial – Text**: [Introduction to Python Strings](https://docs.python.org/3.13/tutorial/introduction.html?utm_source=chatgpt.com)'
])]

/*
Technical reference: Python 3 documentation. Examples use standard Python syntax and are suitable for Python 3.
**Recommended next study topic:** Python Lists — definitions, syntax, components, indexing, slicing, list methods, examples, outputs, and explanations.
*/

export const PythonStringOperators: Components[] = [{
    ...TD("String Operators", [
        `Python strings are immutable, meaning once created, their individual characters cannot be updated or modified directly in memory.`,
        `Any operation that modifies a string returns a new string instance.`
    ]), lists: [
        TDSCOE('A. String Concatenation (+)', 'Joining two or more separate strings end-to-end to create a brand-new string.', 
        `string1 + string2`, `a = "Hello"\nb = "World"\ncombined = a + " " + b\n\nprint(combined)`, 
        `Hello World`, [
            `The + operator instructs Python to merge string data.`,`a + " " merges "Hello" with a single space character, creating "Hello ".`,
            `Adding + b appends "World" to that intermediate result.`,`The original variables a and b remain completely unchanged.`
        ]
    ), TDSCOE('B. String Repetition (*)', 'Repeating a specific string a designated number of times to form a longer, repeating string sequence.', 
        `string * number`, `repeated = "Py!" * 3\nprint(repeated)`, `Py!Py!Py!`, 'The multiplication operator repeats the string three times.'
    ), TDSCOE('C. String Length (`len()`)', 'The `len()` function returns the total number of characters in a string, including spaces and punctuation.', 
        `len(string)`, `message = "Hello World"\n\nprint(len(message))`, 
        `11`, 'The string contains 11 characters, including the space between `Hello` and `World`.'
    ), TDSCOE('D. Membership Operators (in / not in)', 'Boolean operations used to check if a specific character or substring exists inside another target string.', 
        `substring in string\n\nsubstring not in string`, `message = "I love Python"\n\nprint("Python" in message)\nprint("Java" not in message)`, 
        `True\nTrue`, [
            '`"Python" in message` checks whether Python exists in the string.',
            '`"Java" not in message` checks whether Java does not exist in the string.',
            'Both expressions return Boolean values (`True` or `False`).'
        ]
    ), TDSCOE('E. String Comparison', 'String comparison determines whether two strings are equal or which string comes first according to lexicographical (Unicode code point) ordering.', 
        `string1 == string2\nstring1 != string2\nstring1 < string2\nstring1 > string2`, `a = "Apple"\nb = "Banana"\n\nprint(a == b)\nprint(a != b)\nprint(a < b)`, 
        `False\nTrue\nTrue`, [
            '`==` checks whether the strings are equal.', '`!=` checks whether the strings are different.',
            '`<` checks whether the first string comes before the second in lexicographical ordering.', 'String comparisons are case-sensitive.'
        ]
    ), ]
}]

export const PythonStringIndexing: Components[] = [{
    ...TD("String Indexing", [
        `Indexing allows you to access a single character from a string using its position number inside square brackets [].`,
        `Python uses zero-based indexing (counting starts at 0) and supports negative indexing (counting backwards from the end).`
    ]), lists: [TDSCOE('Positive Indexing', ['Accesses characters starting from the beginning of the string (left to right).','The first character is at index 0.'], 
        `string[index]`, `word = "PYTHON"\n\nprint(word[0])\nprint(word[2])\nprint(word[5])`, 
        `P\nT\nN`, [`The index identifies which character Python retrieves.`, <><ul>
            <li>P ={'>'} 0</li><li>Y ={'>'} 1</li><li>T ={'>'} 2</li>
            <li>H ={'>'} 3</li><li>O ={'>'} 4</li><li>N ={'>'} 5</li>
        </ul></>]
    ), TDSCOE('Negative Indexing', 'Accesses characters starting from the end of the string (right to left). The last character is at index -1.', 
        `string[-index]`, `word = "PYTHON"\n\nprint(word[-1])\nprint(word[-2])\nprint(word[-6])`, 
        `N\nO\nP`, ['P => -6', 'Y => -5', 'T => -4', 'H => -3', 'O => -2', 'N => -1']
    )]
}]

export const PythonStringSlicing: Components[] = [{
    title: "String Slicing", definition: "Slicing allows you to extract a substring (range of characters) from a string. It uses the syntax string[start:stop:step].", definitions: [
        `**start**: The beginning index (inclusive). Defaults to 0.`,
        `**stop**: The ending index (exclusive – it stops before this index). Defaults to the end of the string.`,
        `**step**: The stride or increment value. Defaults to 1.`
    ], lists: [TDSCOE('Basic Slicing (Range Selection)', 'Extracts characters from a specific start index up to, but not including, a stop index.', 
        `string[start:end]`, `s = "PythonCode"sub1 = s[0:6]\nprint(sub1)`, 
        `Python`, `This grabs characters at indices 0, 1, 2, 3, 4, and 5. It stops right before index 6 ('C'), returning the word "Python".`
    ), TDSCOE('Slicing to the End', 'Leaving the stop index empty extracts everything from the start position to the very end of the string.', 
        ``, `s = "PythonCode"\nsub2 = s[6:]\nprint(sub2)`, 
        `Code`, `Python starts extracting at index 6 ('C'). Because no stopping point is provided, it captures all remaining characters to the end, returning "Code".`
    ), TDSCOE('Slicing with a Step', 'Skips characters by a specified step value while extracting a range.', 
        ``, `s = "PythonCode"\nsub3 = s[::2]\nprint(sub3)`, 
        `PtoCde`, [`Leaving start and stop blank defaults the slice to the entire string. `,
                `A step of 2 tells Python to select every second character: index 0 (P), index 2 (t), index 4 (o), index 6 (C), index 8 (d), and index 10 (e).`]
    ), TDSCOE('Reversing a String via Slicing', 'Using a negative step value (-1) traverses the string backwards from right to left.', 
        `string[::-1]`, `s = "PythonCode"\nreversed_s = s[::-1]\nprint(reversed_s)`, 
        `edoCnohtyP`, [`Omitting start and stop tells Python to look at the whole string.`,`The step of -1 forces it to step backward one character at a time, effectively flipping the string completely.`]
    )]
}]

export const PythonStringFormatting: Components[] = [{
    ...TD("String Formatting", "Modern Python supports three primary methods for embedding variable values inside strings."), lists: [
    TDSCOE('f-Strings (Formatted String Literals)', 'Introduced in Python 3.6, f-strings are the modern, readable, and fastest way to format strings.', 
        `f"text {variable}"`, `name = "Alice"\nage = 30\nscore = 95.678\n\nf_string = f"Name: {name}, Age: {age}, Score: {score:.2f}"\nprint(f_string)`, 
        `Name: Alice, Age: 30, Score: 95.68`, [
            `f"...": Prefixing the string with f or F tells Python to look for placeholders.`,`{name} and {age}: Directly embeds the variables into the string.`,
            `{score:.2f}: The colon : introduces formatting options. .2f rounds the float to 2 decimal places.`
        ]
    ), TDSCOE('The .format() Method', 'The standard formatting method used extensively in Python 3.', 
        `"text {}".format(value)`, `name = "Alice"\nage = 30\nscore = 95.678\n\nformat_method = "Name: {}, Age: {}, Score: {:.2f}".format(name, age, score)\nprint(format_method)`, 
        `Name: Alice, Age: 30, Score: 95.68`, [
            `{}: Empty curly braces act as positional placeholders.`,`.format(...): Passes arguments in order.`,
            `The first {} gets name, the second gets age, and the third gets score.`,`{:.2f}: Just like f-strings, applies 2 decimal place formatting to the third argument.`
        ]
    ), TDSCOE('Positional Formatting', 'Uses numerical indexes inside curly braces to identify which argument should be inserted.', 
        `"{0} {1}".format(value1, value2)`, `print(\n    "{1} is learning {0}".format("Python", "John")\n)`, 
        `John is learning Python`, '`{0}` refers to the first argument, `"Python"` and `{1}` refers to the second argument, `"John"`.'
    ), TDSCOE('Named Placeholders', 'A variation of the .format() method that improves clarity when dealing with many variables.', 
        `"{name}".format(name=value)`, `name = "Alice"\nage = 30\n\nnamed = "Name: {n}, Age: {a}".format(n=name, a=age)\nprint(named)`, 
        `Name: Alice, Age: 30`, [
            `{n} and {a}: Explicitly named tags inside the string template.`, `format(n=name, a=age): Maps specific variables to those explicit tags.`,
            `Order of arguments inside format() no longer matters here.`
        ]
    ), TDSCOE('Numeric Formatting', 'Controls how numeric values are displayed inside formatted strings.', 
        `f"{value:.2f}"`, `price = 99.5678\n\nprint(f"Price: {price:.2f}")`, 
        `Price: 99.57`, [
            '`:` introduces the formatting specification.',
            '`.2f` means display a floating-point number with two digits after the decimal point.',
            'The displayed number is rounded according to Python\'s formatting rules.'
        ]
    ), {
        title: "% Formatting (Old Style)", definition: "The original C-style formatting tool. It is mostly used in legacy code bases.", example: {
            codeExample:{code: `name = "Alice"\nage = 30\n\npercent = "Name: %s, Age: %d" % (name, age)\nprint(percent)`}, outputExample:{outputCode: `Name: Alice, Age: 30`}, 
            explanations: [
                `%s: Placeholder specifying that a string value will be inserted.`,`%d: Placeholder specifying that a decimal integer will be inserted.`,
                `% (name, age): The % operator links the string template to a tuple containing data.`
            ]
        }
    }, {
        title: "Alignment and Padding", definition: "Options to structure string layouts, modify widths, and create clean text tables.", example: {
            codeExample:{code: `name = "Alice"\nage = 30\nscore = 95.678\n\naligned = f"|{name:<10}|{age:^5}|{score:>8.2f}|"\nprint(aligned)`}, 
            outputExample:{outputCode: `|Alice     | 30  |   95.68|`}, explanations: [
                `<10: Left-aligns name inside a fixed width box of 10 characters.`,`^5: Centers age inside a fixed width box of 5 characters.`,
                `>8.2f: Right-aligns score inside an 8-character box while rounding it to 2 decimal spots.`
            ]
        }
    }, {
        title: "f-String Expressions", definition: "f-strings can run inline Python operations directly inside the brackets.", example: {
            codeExample:{code: `age = 30\n\ncalc = f"Double age: {age * 2}, Next year: {age + 1}"\nprint(calc)`}, outputExample:{outputCode: `Double age: 60, Next year: 31`}, 
            explanations: [
                `{age * 2}: Python evaluates the multiplication math first, then places the final string result (60).`,
                `{age + 1}: Runs addition code dynamically before creating the finished text output (31).`
            ]
        }
    }]
}]

export const PythonStringMethods: Components[] = [{
    ...TD('Python Built-in String Methods', 'String methods are built-in operations used to modify, search, examine, and format string values.'), example: {
        syntaxes: [codeSyntax(`General syntax`, null, 'string.method()'), codeSyntax(`string.method(argument)`, null, 'Some methods require additional arguments')]
    }
}, {
    title: "Case Conversion Methods", lists: [{
        title: "casefold()", definition: "Converts the string into lowercase for caseless string comparisons. It is more aggressive than `lower()`.", example: {
            codeExample:{code: `text = "Straße"  # German sharp S (ß)\nresult = text.casefold()\nprint(result)`}, outputExample:{outputCode: `strasse`},
            explanation: "While `lower()` converts `'ß'` to `'ß'`, `casefold()` converts `'ß'` to `'ss'`, making it ideal for Unicode-aware, case-insensitive comparisons."
        }
    }, TDSCOE('A. upper() – Convert to Uppercase', 'Converts all lowercase characters in the string to uppercase.', 
        `string.upper()`, `text = "hello world"\nresult = text.upper()\nprint(result)`, 
        `HELLO WORLD`, `Every lowercase letter is changed to its uppercase equivalent.`
    ), TDSCOE('B. lower() - Convert to Lowercase', 'Converts all uppercase characters in the string to lowercase.', 
        `string.lower()`, `text = "PyThOn 123"\nresult = text.lower()\nprint(result)`, 
        `python 123`, "All uppercase letters (`'P'`, `'T'`, `'O'`) are converted to lowercase. Numbers and punctuation remain unchanged."
    ), TDSCOE('C. capitalize() – Capitalize the First Character', 'Converts the first character of the string to uppercase and turns all remaining characters to lowercase.', 
        `string.capitalize()`, `text = "hello WORLD"\nresult = text.capitalize()\nprint(result)`, 
        `Hello world`, "The first letter `'h'` becomes `'H'`, while `'WORLD'` is converted to lowercase `'world'`."
    ), TDSCOE('D. title() – Convert to Title Case', 'Converts the first character of each word to uppercase and the rest to lowercase.', 
        `string.title()`, `text = "python programming language"\nresult = text.title()\nprint(result)`, 
        `Python Programming Language`, "Every word separated by whitespace or punctuation gets its first letter capitalized."
    ), TDSCOE('E. swapcase() – Reverse Letter Cases', 'Swaps cases: uppercase characters become lowercase, and lowercase characters become uppercase.', 
        `string.swapcase()`, `text = "Python 3.12"\nresult = text.swapcase()\nprint(result)`, 
        `pYTHON 3.12`, "`'P'` becomes `'p'`, while `'ython'` becomes `'YTHON'`. Non-alphabetic characters remain unaffected."
    ), ]
}, {
    title: "Searching & Counting Methods", lists: [
    TDSCOE('A. `count()` – Count Substring Occurrences', 'Returns the number of non-overlapping occurrences of substring `sub` in the range `[start, end]`.', 
        `count(sub, start=0, end=len(string))`, `text = "banana"\nresult = text.count("an")\nprint(result)`, 
        `2`, 'Finds two non-overlapping instances of `"an"` inside `"banana"` (indices 1–3 and 3–5).'
    ), TDSCOE('B. `find()` – Find a Substring', 'Returns the lowest index where substring `sub` is found. Returns `-1` if the substring is not found.', 
        `find(sub, start=0, end=len(string))`, `text = "hello world"\n\nprint(text.find("world"))\nprint(text.find("python"))`, 
        `6\n-1`, '`"world"` starts at index `6`. Since `"python"` isn\'t in the string, it safely returns `-1` without raising an error.'
    ), {
        title: "rfind(sub, start=0, end=len(string))", definition: "Returns the highest (rightmost) index where substring `sub` is found. Returns `-1` if not found.", example: {
            codeExample:{code: `text = "banana"\nprint(text.rfind("ana"))`}, outputExample:{outputCode: `3`},
            explanation: 'Reads from right to left to find the last start index of `"ana"`, which begins at index `3`.'
        }
    }, TDSCOE('D. index()` – Find the Position of a Substring', 'Similar to `find()`, but raises a `ValueError` if the substring is not found.', 
        `index(sub, start=0, end=len(string))`, `text = "hello world"\nprint(text.index("world"))  # Output: 6\n# text.index("python")      # Raises ValueError`, 
        `6`, ['Returns `6` for `"world"`. If searching for a missing string, it throws an exception instead of returning `-1`.', '**Important difference:** Unlike `find()`, `index()` raises a `ValueError` if the specified substring cannot be found.']
    ), {
        title: "rindex(sub, start=0, end=len(string))", definition: "Returns the highest (rightmost) index of substring `sub`. Raises `ValueError` if not found.", example: {
            codeExample:{code: `text = "data science"\nprint(text.rindex("e"))`}, outputExample:{outputCode: `11`},
            explanation: "Locates the last occurrence of letter `'e'`, which is at index `11`."
        }
    }, TDSCOE('`F. startswith()` – Check the Beginning of a String', 'Returns `True` if the string starts with the specified prefix (or tuple of prefixes), otherwise `False`.', 
        `startswith(prefix, start=0, end=len(string))`, `filename = "document.pdf"\n\nprint(filename.startswith("doc"))\nprint(filename.startswith(("jpg", "pdf")))`, 
        `True\nTrue`, 'Checks if `"document.pdf"` begins with `"doc"` or matches any element in the tuple `("jpg", "pdf")`.'
    ), TDSCOE('G. `endswith()` – Check the Ending of a String', 'Returns `True` if the string ends with the specified suffix (or tuple of suffixes), otherwise `False`.', 
        `endswith(suffix, start=0, end=len(string))`, `filename = "image.png"\nprint(filename.endswith(".png"))`, 
        `True`, 'Verifies whether the string finishes with the target extension `".png"`.'
    )]
}, {
    title: "Inspection & Testing Methods", lists: [
    TDSCOE('A. `isalnum()` – Check Alphanumeric Characters', 'Returns `True` if all characters in the string are alphanumeric (letters or numbers) and there is at least one character.', 
        `string.isalnum()`, `print("User123".isalnum())   # Output: True\nprint("User 123".isalnum())  # Output: False (contains space)`, 
        `True\nFalse`, '`"User123"` has only letters and numbers. The space in `"User 123"` causes `isalnum()` to return `False`.'
    ), TDSCOE('B. `isalpha()` – Check Alphabetic Characters', 'Returns `True` if all characters in the string are alphabetic letters and there is at least one character.', 
        `string.isalpha()`, `print("Python".isalpha())  # Output: True\nprint("Python3".isalpha()) # Output: False`, 
        `True\nFalse`, '`"Python3"` returns `False` because it contains the numeric character `\'3\'`.'
    ), TDSCOE('C. `isdigit()` – Check Numeric Digits', 'Returns `True` if all characters in the string are digits (including subscripts/superscripts).', 
        `string.isdigit()`, `print("12345".isdigit()) # Output: True\nprint("3²".isdigit())    # Output: True`, 
        `True\nTrue`, 'Validates that every character is a digit representation. Superscript digits like `²` count as digits.'
    ), {
        title: "isdecimal()", definition: "Returns `True` if all characters are decimal characters (0–9 only, strictly usable to form base-10 numbers).", example: {
            codeExample:{code: `print("12345".isdecimal()) # Output: True\nprint("3²".isdecimal())    # Output: False`}, outputExample:{outputCode: `True\nFalse`},
            explanation: 'Unlike `isdigit()`, `isdecimal()` returns `False` for exponents (`²`) or Roman numerals because they are not base-10 digits.'
        }
    }, {
        title: "isnumeric()", definition: "Returns `True` if all characters are numeric characters (includes digits, fractions, Roman numerals, superscripts).", example: {
            codeExample:{code: `print("½".isnumeric())`}, outputExample:{outputCode: `True`},
            explanation: 'Broadest check for numerical representation; fraction characters like `"½"` return `True`.'
        }
    }, {
        title: "isidentifier()", definition: "Returns `True` if the string is a valid Python identifier name (variable name rule).", example: {
            codeExample:{code: `print("var_1".isidentifier()) # Output: True\nprint("1var".isidentifier())  # Output: False`}, outputExample:{outputCode: `True\nFalse`},
            explanation: 'Python variables cannot start with a digit, so `"1var"` returns `False`.'
        }
    }, TDSCOE('H. `islower()` – Check Lowercase Characters', 'Returns `True` if all cased characters in the string are lowercase and there is at least one cased character.', 
        `string.islower()`, `print("hello 123".islower()) # Output: True\nprint("Hello".islower())     # Output: False`, 
        `True\nFalse`, 'Non-cased characters (like spaces and numbers) are ignored; as long as all existing letters are lowercase, it returns `True`.'
    ), TDSCOE('I. `isupper()` – Check Uppercase Characters', 'Returns `True` if all cased characters in the string are uppercase and there is at least one cased character.', 
        `string.isupper()`, `print("HTTP 200".isupper())`, 
        `True`, 'All alphabetic letters (`"HTTP"`) are uppercase.'
    ), TDSCOE('J. `isspace()` – Check Whitespace Characters', 'Returns `True` if there are only whitespace characters in the string (spaces, tabs, newlines).', 
        `string.isspace()`, `print(" \t\n".isspace())`, 
        `True`, "Space (`' '`), tab (`'\t'`), and newline (`'\n'`) are all classified as whitespace."
    ), {
        title: "istitle()", definition: "Returns `True` if the string follows title-casing rules (uppercase start for each word, lowercase after).", example: {
            codeExample:{code: `print("Hello World".istitle()) # Output: True\nprint("Hello world".istitle()) # Output: False`}, outputExample:{outputCode: `True\nFalse`},
            explanation: 'Returns `False` on `"Hello world"` because `"world"` does not start with a capital letter.'
        }
    }]
}, {
    title: "Modification & Alignment Methods", lists: [
    TDSCOE('A. replace() – Replace a Substring', 'Returns a copy of the string where occurrences of substring `old` are replaced by `new`.', 
        `string.replace(old, new, count=-1)`, `text = "one one one"\nprint(text.replace("one", "two", 2))`, 
        `two two one`, 'Replaces `"one"` with `"two"`. The optional `count` parameter limits the operation to the first 2 instances.'
    ), {
        title: "center(width, fillchar=' ')", definition: "Centers the string within a field of specified `width`, padded with `fillchar`.", example: {
            codeExample:{code: `text = "Python"\nprint(text.center(12, "-"))`}, outputExample:{outputCode: `---Python----`},
            explanation: 'Pads `"Python"` (length 6) with `"-"` on both left and right to make the total length 12.'
        }
    }, {
        title: "ljust(width, fillchar=' ')", definition: "Left-aligns the string in a field of specified `width`, padded with `fillchar` on the right.", example: {
            codeExample:{code: `text = "cat"\nprint(text.ljust(8, "*"))`}, outputExample:{outputCode: `cat*****`},
            explanation: 'Keeps `"cat"` on the left and appends `*` until the total length equals 8.'
        }
    }, {
        title: "rjust(width, fillchar=' ')", definition: "Right-aligns the string in a field of specified `width`, padded with `fillchar` on the left.", example: {
            codeExample:{code: `text = "cat"\nprint(text.rjust(8, "*"))`}, outputExample:{outputCode: `*****cat`},
            explanation: 'Places padding on the left to push `"cat"` to the right end of an 8-character field.'
        }
    }, {
        title: "zfill(width)", definition: "Pads the string on the left with ASCII `'0'` digits until it reaches the specified `width`.", example: {
            codeExample:{code: `text = "42"\nprint(text.zfill(5))   # Output: 00042\nprint("-42".zfill(5))  # Output: -0042`}, outputExample:{outputCode: `00042\n-0042`},
            explanation: 'Fills digits on the left. If a sign character (`+` or `-`) is present, zeros are inserted *after* the sign.'
        }
    }, {
        title: "expandtabs(tabsize=8)", definition: "Replaces tab characters (`\t`) with spaces using the specified tab size.", example: {
            codeExample:{code: `text = "A\tB\tC"\nprint(text.expandtabs(4))`}, outputExample:{outputCode: `A   B   C`},
            explanation: 'Converts each tab stop into 4 space characters.'
        }
    }]
}, {
    title: "Stripping & Trimming Methods", lists: [{
        title: "removeprefix(prefix)", definition: "If the string starts with `prefix`, returns a copy with `prefix` removed. Otherwise, returns original string. (Python 3.9+)", example: {
            codeExample:{code: `text = "DjangoProject"\nprint(text.removeprefix("Django"))`}, outputExample:{outputCode: `Project`},
            explanation: 'Unlike `lstrip("Django")` which strips matching individual characters, `removeprefix()` strictly removes the exact whole prefix string.'
        }
    }, {
        title: "removesuffix(suffix)", definition: "If the string ends with `suffix`, returns a copy with `suffix` removed. Otherwise, returns original string. (Python 3.9+)", example: {
            codeExample:{code: `filename = "script.py"\nprint(filename.removesuffix(".py"))`}, outputExample:{outputCode: `script`},
            explanation: 'Removes exact sequence `".py"` from the end of the string.'
        }
    }, TDSCOE('A. strip() – Remove Leading and Trailing Whitespace', 'Removes leading and trailing whitespace (or specific characters in `chars`).', 
        `string.strip()`, `text = "   hello   "\nprint(text.strip())\n\ntext2 = "www.example.com"\nprint(text2.strip("w.cm"))`, 
        `"hello"\n"example"`, "Defaults to removing whitespace from both ends. When passed `\"w.cm\"`, it strips any combination of those individual characters from left and right."
    ), TDSCOE('B. lstrip() – Remove Leading Whitespace', 'Removes leading (left side) whitespace or specified characters.', 
        `string.lstrip()`, `text = "   hello   "\nprint(text.lstrip())`, 
        `"hello   "`, "Only trims spaces on the left side, leaving right-hand trailing spaces untouched."
    ), TDSCOE('C. rstrip() – Remove Trailing Whitespace', 'Removes trailing (right side) whitespace or specified characters.', 
        `string.rstrip()`, `text = "   hello   "\nprint(text.rstrip())`, 
        `"   hello"`, "Only trims spaces on the right side, preserving left-hand leading spaces."
    ), ]
}, {
    title: "Splitting & Joining Methods", lists: [
    TDSCOE('A. `split()` – Divide a String', 'Splits string by separator `sep` into a list of strings. If `sep` is `None`, splits by any whitespace.', 
        `split(sep=None, maxsplit=-1)`, `text = "apple,banana,cherry"\n\nprint(text.split(","))\nprint(text.split(",", 1))`, 
        `['apple', 'banana', 'cherry']\n['apple', 'banana,cherry']`, 'Breaks the string into items based on commas. Setting `maxsplit=1` forces only 1 split, keeping the rest intact.'
    ), {
        title: "rsplit(sep=None, maxsplit=-1)", definition: "Splits string starting from the right.", example: {
            codeExample:{code: `text = "one,two,three,four"\nprint(text.rsplit(",", 2))`}, outputExample:{outputCode: `['one,two', 'three', 'four']`},
            explanation: 'Performs 2 splits starting from the right side, returning 3 elements.'
        }
    }, {
        title: "splitlines(keepends=False)", definition: "Splits string at line breaks (`\n`, `\r`, `\r\n`) and returns a list of lines.", example: {
            codeExample:{code: `text = "Line 1\nLine 2\r\nLine 3"\nprint(text.splitlines())`}, outputExample:{outputCode: `['Line 1', 'Line 2', 'Line 3']`},
            explanation: 'Identifies standard line boundary markers and splits the text accordingly without preserving the trailing newline symbols.'
        }
    }, {
        title: "partition(sep)", definition: "Splits string at the first occurrence of `sep` and returns a 3-tuple: `(before, sep, after)`.", example: {
            codeExample:{code: `text = "user@domain.com"\nprint(text.partition("@"))`}, outputExample:{outputCode: `('user', '@', 'domain.com')`},
            explanation: 'Searches for `@` and yields a tuple containing what came before it, the delimiter itself, and what comes after.'
        }
    }, {
        title: "rpartition(sep)", definition: "Splits string at the last occurrence of `sep` and returns a 3-tuple: `(before, sep, after)`.", example: {
            codeExample:{code: `path = "folder/subfolder/file.txt"\nprint(path.rpartition("/"))`}, outputExample:{outputCode: `('folder/subfolder', '/', 'file.txt')`},
            explanation: 'Finds the last `/` character to cleanly separate the directory path from the filename.'
        }
    }, TDSCOE('`join()` – Combine List Elements into a String', 'Joins elements of an iterable (e.g., list, tuple) into a single string using the caller string as delimiter.', 
        `join(iterable)`, `words = ["Python", "is", "awesome"]\nresult = " ".join(words)\n\nprint(result)`, 
        `Python is awesome`, 'Inserts space `" "` between each element of the `words` list to combine them into a single string.'
    ), ]
}, {
    title: "Formatting Methods", lists: [{
        title: "format(*args, **kwargs)", definition: "Formats specified values and inserts them into string placeholders `{}`.", example: {
            codeExample:{code: `text = "Hello {}, your score is {:.2f}"\nprint(text.format("Alice", 95.456))`}, outputExample:{outputCode: `Hello Alice, your score is 95.46`},
            explanation: 'Replaces `{}` positional markers with values and applies formatting specs (`.2f` rounds floating points to 2 decimal places).'
        }
    }, {
        title: "format_map(mapping)", definition: "Formats string placeholders using a mapping dictionary directly.", example: {
            codeExample:{code: `data = {"name": "Bob", "age": 30}\ntext = "{name} is {age} years old."\n\nprint(text.format_map(data))`}, outputExample:{outputCode: `Bob is 30 years old.`},
            explanation: 'Maps key names in `{}` directly to matching keys in the `data` dictionary without needing unpack operator `**`.'
        }
    }]
}]

export const PythonEscapeChar: Components[] = [{
    ...TD("What is Escape Character?", [
        "An **Escape character** in Python consists of a backslash (`\`) followed by the character you want to insert.",
        `It allows you to include special characters in strings that would otherwise cause syntax errors or unintended behavior.`
    ]), ...table(['Escape character', 'Description', 'Example output'],
        [['\\n', 'New line', 'Moves text to the next line'],
        ['\\t', 'Horizontal tab', 'Adds tab spacing'],
        ['\\\\', 'Backslash', '\\'],
        ['\\\'', 'Single quotation mark', '\''],
        ['\\"', 'Double quotation mark', '"'],
        ['\\r', 'Carriage return', 'Moves to the beginning of the line'],
        ['\\b', 'Backspace', 'Represents a backspace character'],
        ['\\f', 'Form feed', 'Represents a form-feed character']], null, 'Common Escape Characters'
    ), lists: [
    TDSCOE('Newline (`\\n`)', 'Inserts a line break, moving all subsequent text onto a new line.', 
        `\\n`, `text = "Hello\\nWorld"\nprint(text)`, 
        `Hello\nWorld`, 'Python encounters `\n` and splits the output into two lines.'
    ), TDSCOE('Single Quote', 'Escapes a single quote inside a string that is defined with single quotes.', 
        `\\\ `, `text = 'It\\'s a beautiful day.'\nprint(text)`, 
        `It's a beautiful day.`, 'Without the `\\`, Python would treat the quote in `It\'s` as the closing quote of the string and throw a `SyntaxError`.'
    ), TDSCOE('Double Quote (`\\"`)', 'Escapes a double quote inside a string that is defined with double quotes.', 
        `\\"`, `text = "She said, \\"Python is awesome!\\""\nprint(text)`, 
        `She said, "Python is awesome!"`, 'The `\"` sequence allows literal double quotes to appear within a double-quoted string.'
    ), TDSCOE('Backslash (`\\\\`)', 'Inserts a literal backslash character into the string.', 
        `\\\\`, `path = "C:\\\\Users\\\\Admin\\\\Documents"\nprint(path)`, 
        `C:\\Users\\Admin\\Documents`, 'Since a single backslash begins an escape sequence, using two backslashes tells Python to output one literal `\`.'
    ), TDSCOE('Horizontal Tab (`\\t`)', 'Inserts a tab spacing (typically 4 or 8 spaces depending on the terminal environment).', 
        `\\t`, `text = "Name:\\tAlice\\nAge:\\t25"\nprint(text)`, 
        `Name:   Alice\nAge:    25`, '`\\t` aligns columns cleanly without manually typing multiple spaces.'
    ), TDSCOE('Carriage Return (`\\r`)', 'Moves the console cursor back to the beginning of the current line. Text following `\\r` overwrites characters written earlier on that line.', 
        `\\r`, `text = "Hello World!\\rPython"\nprint(text)`, 
        `Python World!`, 'Python prints `"Hello World!"`, then `\\r` moves the cursor to index 0. `"Python"` overwrites the first 6 characters (`"Hello "`).'
    ), TDSCOE('Backspace (`\\b`)', 'Erases the single character immediately preceding the `\\b` sequence.', 
        `\\b`, `text = "Hello \\bWorld!"\nprint(text)`, 
        `HelloWorld!`, 'The space after `"Hello "` is deleted by `\\b` before `"World!"` is printed.'
    ), TDSCOE('Octal Value (`\\ooo`)', 'Represents a character based on its 3-digit octal (base-8) code value.', 
        `\\ooo`, `# Octal values for H, e, l, l, o\ntext = "\\110\\145\\154\\154\\157"\n\nprint(text)`, 
        `Hello`, '`\\110` maps to ASCII 72 (\'H\'), `\\145` to ASCII 101 (\'e\'), etc.'
    ), TDSCOE('Hexadecimal Value (`\\xhh`)', 'Represents a character based on its 2-digit hexadecimal (base-16) code value.', 
        `\\xhh`, `# Hex values for H, e, l, l, o\ntext = "\\x48\\x65\\x6c\\x6c\\x6f"\n\nprint(text)`, 
        `Hello`, "`\\x48` translates to 'H', `\\x65` translates to 'e', translating hex codes directly into human-readable text."
    ), ]
}, {
    ...TD("Pro-Tip: Raw Strings (`r\"...\"`)", ["When dealing with regex patterns or Windows paths with many backslashes, escape sequences can make strings hard to read. ",
        "Prefixing a string with `r` or `R` creates a **raw string**, disabling escape character processing:"
    ]), example: {
        ...codeExample(`# Standard string requires double backslashes\nnormal_path = "C:\\Users\\Admin\\notes.txt"\n
# Raw string ignores escape rules completely\nraw_path = r"C:\Users\Admin\notes.txt"\n\nprint(raw_path)`),
        ...outputExample(`C:\\Users\\Admin\\notes.txt`)
    },
}]