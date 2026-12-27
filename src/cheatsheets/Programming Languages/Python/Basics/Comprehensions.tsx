import { type Components } from "../../../../components/Documentation";

export const PythonComprehension: Components[] = [
    {
        title: "Python Comprehensions: A Comprehensive Programming Cheat Sheet",
        definitions: [
            "Core Definition: Python comprehensions are concise, syntactic constructs for building new collections (lists, sets, dictionaries) from existing iterables in a single expression.",
            "Technical Definition: A comprehension is an expression that consists of an output expression, one or more `for` clauses, and optionally one or more `if` clauses. It evaluates the output expression for each item produced by the `for` clauses, filtering items based on the `if` clauses, and collects the results into the specified collection type.",
            "Beginner-Friendly Explanation: Think of comprehensions as a shortcut for writing loops that create lists, sets, or dictionaries. Instead of writing several lines with a `for` loop and an `append` or assignment, you write one line that says 'give me this new thing for each item in that collection, but only if this condition is true.'"
        ],
        lists: [
            // Core Concepts
            {
                title: "List Comprehensions",
                definitions: [
                    "Core Definition: A list comprehension is a concise way to create a new list by applying an expression to each item of an iterable.",
                    "Technical Definition: A list comprehension is a syntactic construct enclosed in square brackets `[]` that consists of an expression followed by at least one `for` clause and zero or more `if` clauses. It constructs a new list from the results of evaluating the expression for each item produced by the `for` clauses that satisfies the `if` conditions.",
                    "Beginner-Friendly Explanation: It's a one-line recipe for making a new list. You describe what you want each item to look like, and where the items come from, all in one go."
                ],
                sublists: [
                    { header: 'Syntax', syntax: {
                        codeExamples: [
                            {description:'General syntax of a list comprehension.', code:`[expression for item in iterable if condition]`, explanations:["`expression`: The value to include in the new list. This is often the `item` itself or a transformation of it.", "`for item in iterable`: The loop that iterates over the source of data.", "`if condition` (optional): A filter that determines which items are included."]}
                        ]
                    }},
                    { header: 'Examples', examples: [
                        {
                            description: "Basic List Comprehension: Squaring Numbers",
                            codeExamples: [
                                { description: "A complete script that creates a list of squares from 0 to 9.", code: `# Create a list of squares for numbers 0 through 9
squares = [x ** 2 for x in range(10)]

# Print the resulting list
print(squares)`, explanations: ["`range(10)` produces the integers 0 through 9.", "For each number `x`, the expression `x ** 2` is evaluated.", "The results are collected into a new list assigned to `squares`."] }
                            ],
                            outputExample: { outputCode: `[0, 1, 4, 9, 16, 25, 36, 49, 64, 81]`, explanations: ["The output is a list containing the squares of the numbers 0 through 9 in order."] },
                            explanations: ["The comprehension iterates over the range, computes the square of each number, and builds the final list. This replaces a `for` loop and `append()` calls with a single, readable line."]
                        },
                        {
                            description: "List Comprehension with Condition: Filtering Even Numbers",
                            codeExamples: [
                                { description: "A script that creates a list of even numbers from 0 to 19.", code: `# Create a list of even numbers from 0 to 19
evens = [x for x in range(20) if x % 2 == 0]

# Print the resulting list
print(evens)`, explanations: ["`range(20)` produces numbers 0 through 19.", "The `if x % 2 == 0` condition is checked for each number.", "Only numbers that are evenly divisible by 2 are included in the new list."] }
                            ],
                            outputExample: { outputCode: `[0, 2, 4, 6, 8, 10, 12, 14, 16, 18]`, explanations: ["The output is a list of all even numbers from 0 to 18."] },
                            explanations: ["The comprehension acts as a filter, including only the elements from the iterable that satisfy the condition. This is more concise than a traditional loop with an `if` statement."]
                        },
                        {
                            description: "Conditional Expression in List Comprehension: Labeling Numbers",
                            codeExamples: [
                                { description: "A script that labels each number as 'even' or 'odd'.", code: `# Label numbers as 'even' or 'odd'
numbers = [1, 2, 3, 4, 5]
labels = ["even" if num % 2 == 0 else "odd" for num in numbers]

# Print the resulting list
print(labels)`, explanations: ["The expression `\"even\" if num % 2 == 0 else \"odd\"` is evaluated for each `num`.", "If the number is even, the expression evaluates to `\"even\"`; otherwise, it evaluates to `\"odd\"`.", "The list comprehension collects these string labels into a new list."] }
                            ],
                            outputExample: { outputCode: `['odd', 'even', 'odd', 'even', 'odd']`, explanations: ["The output list contains the label for each number in the original list, in order."] },
                            explanations: ["This demonstrates how a conditional expression (`if-else`) can be used in the output expression to transform each element. It is different from the filtering `if` clause, which comes after the `for`."]
                        }
                    ] },
                    { header: 'Real-World Cases', definitions: ["Data Cleaning: Transforming a list of raw strings into a standardized format (e.g., stripping whitespace, converting case).", "Mathematical Operations: Computing a list of values from a formula, such as the squares or square roots of a range of numbers.", "Extracting Specific Data: Pulling out certain fields from a list of dictionaries or objects, such as extracting all email addresses from a list of user records.", "File Processing: Reading lines from a file and building a list of lines that contain a specific keyword."] },
                    { header: 'References', references: ["Python Documentation - List Comprehensions - https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions", "PEP 202 – List Comprehensions - https://peps.python.org/pep-0202/"] }
                ]
            },
            {
                title: "Set Comprehensions",
                definitions: [
                    "Core Definition: A set comprehension is a concise way to create a new set by applying an expression to each item of an iterable and automatically removing duplicates.",
                    "Technical Definition: A set comprehension is a syntactic construct enclosed in curly braces `{}` that consists of an expression followed by at least one `for` clause and zero or more `if` clauses. It constructs a new set from the unique results of evaluating the expression for each item produced by the `for` clauses that satisfies the `if` conditions.",
                    "Beginner-Friendly Explanation: It's like a list comprehension, but the result is a set, which means it automatically eliminates any duplicate values. The order of the items is not preserved."
                ],
                sublists: [
                    { header: 'Syntax', syntax: {
                        codeExamples: [
                            {description:'General syntax of a set comprehension.', code:`{expression for item in iterable if condition}`, explanations:["`expression`: The value to include in the new set. The result must be hashable (e.g., numbers, strings, tuples).", "`for item in iterable`: The loop that iterates over the source data.", "`if condition` (optional): A filter that determines which items are included."]}
                        ]
                    }},
                    { header: 'Examples', examples: [
                        {
                            description: "Basic Set Comprehension: Unique String Lengths",
                            codeExamples: [
                                { description: "A script that finds the unique lengths of words in a list.", code: `# Create a set of unique word lengths
words = ["Python", "blog", "Treehouse", "Python"]
unique_lengths = {len(word) for word in words}

# Print the resulting set
print(unique_lengths)`, explanations: ["The comprehension iterates over the `words` list.", "For each `word`, it calculates `len(word)`.", "The results (8, 4, 9, 8) are collected into a set, automatically removing the duplicate `8`."] }
                            ],
                            outputExample: { outputCode: `{8, 4, 9}`, explanations: ["The output is a set containing the unique lengths: 4 ('blog'), 8 ('Python'), and 9 ('Treehouse'). The order is not guaranteed."] },
                            explanations: ["This is a common data analysis task: quickly understanding the distribution of a certain property (like length) across a dataset. The set automatically handles the deduplication."]
                        },
                        {
                            description: "Set Comprehension with Filtering: Extracting .com Emails",
                            codeExamples: [
                                { description: "A script that filters a set of email addresses to only include those ending in '.com'.", code: `# Set of email addresses (some with spaces and mixed case)
emails = {" alice@example.org ", "BOB@example.com", "charlie@EXAMPLE.com"}

# Clean and filter for .com domains
com_emails = {email.strip().lower() for email in emails if email.strip().lower().endswith(".com")}

# Print the resulting set
print(com_emails)`, explanations: ["The comprehension first cleans each email with `.strip().lower()`.", "The `if` condition checks if the cleaned email ends with '.com'.", "Only the cleaned and matching emails are included in the new set."] }
                            ],
                            outputExample: { outputCode: `{'bob@example.com', 'charlie@example.com'}`, explanations: ["The output is a set of the unique, cleaned .com email addresses."] },
                            explanations: ["This demonstrates chaining methods and using a conditional to produce a clean, filtered result set. It is efficient for data cleaning and subsetting."]
                        }
                    ] },
                    { header: 'Real-World Cases', definitions: ["Deduplication: Removing duplicate entries from a list of values (e.g., unique IP addresses from a log file).", "Data Validation: Finding unique categories or tags present in a dataset.", "Mathematical Set Operations: Building sets for union, intersection, or difference operations.", "Web Scraping: Collecting unique links or page titles from a series of scraped pages."] },
                    { header: 'References', references: ["Real Python - Python Set Comprehensions: How and When to Use Them - https://realpython.com/python-set-comprehension/", "Python Documentation - Set Types - set, frozenset - https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset"] }
                ]
            },
            {
                title: "Dictionary Comprehensions",
                definitions: [
                    "Core Definition: A dictionary comprehension is a concise way to create a new dictionary by defining key-value pairs based on an iterable.",
                    "Technical Definition: A dictionary comprehension is a syntactic construct enclosed in curly braces `{}` that consists of a key expression, a colon, a value expression, followed by at least one `for` clause and zero or more `if` clauses. It constructs a new dictionary from the key-value pairs generated by evaluating the expressions for each item produced by the `for` clauses that satisfies the `if` conditions.",
                    "Beginner-Friendly Explanation: It's a one-line method to build a dictionary. You say what the key should be, what the value should be, and where to get the data from, all at once."
                ],
                sublists: [
                    { header: 'Syntax', syntax: {
                        codeExamples: [
                            {description:'General syntax of a dictionary comprehension.', code:`{key_expression: value_expression for item in iterable if condition}`, explanations:["`key_expression`: The expression that produces the key for each item.", "`value_expression`: The expression that produces the value for each key.", "`for item in iterable`: The loop that iterates over the source data.", "`if condition` (optional): A filter that determines which items are included."]}
                        ]
                    }},
                    { header: 'Examples', examples: [
                        {
                            description: "Basic Dictionary Comprehension: Squares Mapping",
                            codeExamples: [
                                { description: "A script that creates a dictionary mapping numbers to their squares.", code: `# Create a dictionary mapping numbers to their squares
squares = {x: x ** 2 for x in range(1, 6)}

# Print the resulting dictionary
print(squares)`, explanations: ["`range(1, 6)` produces numbers 1 through 5.", "For each number `x`, the key is `x` and the value is `x ** 2`.", "The key-value pairs are collected into a new dictionary."] }
                            ],
                            outputExample: { outputCode: `{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}`, explanations: ["The output dictionary maps each number from 1 to 5 to its square."] },
                            explanations: ["This is the most straightforward use case: building a mapping from a sequence of values. The expression is clear and concise."]
                        },
                        {
                            description: "Transforming an Existing Dictionary: Applying a Discount",
                            codeExamples: [
                                { description: "A script that creates a new dictionary with prices reduced by 5%.", code: `# Original dictionary of fruits and prices
fruits = {"apple": 1.00, "banana": 0.50, "cherry": 2.00}

# Create a new dictionary with a 5% discount
discounted = {fruit: round(price * 0.95, 2) for fruit, price in fruits.items()}

# Print the resulting dictionary
print(discounted)`, explanations: ["`fruits.items()` returns key-value pairs.", "For each pair, the key remains `fruit`, and the value is recalculated as `price * 0.95`, rounded to 2 decimal places.", "The new pairs are collected into a new dictionary."] }
                            ],
                            outputExample: { outputCode: `{'apple': 0.95, 'banana': 0.48, 'cherry': 1.90}`, explanations: ["The output dictionary contains the same keys with the discounted prices."] },
                            explanations: ["This shows how to transform values while keeping keys the same. It's a common pattern for data processing pipelines."]
                        },
                        {
                            description: "Inverting a Dictionary",
                            codeExamples: [
                                { description: "A script that swaps keys and values in a dictionary.", code: `# Original dictionary
original = {'x': 1, 'y': 2, 'z': 3}

# Invert the dictionary
inverted = {value: key for key, value in original.items()}

# Print the resulting dictionary
print(inverted)`, explanations: ["The comprehension iterates over the key-value pairs.", "The new key is the original `value`, and the new value is the original `key`.", "This creates a reverse mapping."] }
                            ],
                            outputExample: { outputCode: `{1: 'x', 2: 'y', 3: 'z'}`, explanations: ["The output dictionary maps the original values back to their original keys."] },
                            explanations: ["Dictionary inversion is useful for reverse lookups. This comprehension provides a clean, one-line solution."]
                        }
                    ] },
                    { header: 'Real-World Cases', definitions: ["Data Aggregation: Building a dictionary of counts or sums from a list of items (e.g., counting word frequencies).", "Configuration Mapping: Creating a dictionary of settings by transforming a list of configuration parameters.", "API Response Parsing: Extracting specific fields from a JSON response into a clean dictionary.", "Reverse Lookups: Creating a mapping to look up entities by a different attribute, such as mapping user IDs to usernames."] },
                    { header: 'References', references: ["Real Python - Python Dictionary Comprehensions: How and When to Use Them - https://realpython.com/python-dictionary-comprehension/", "Codecademy - What Is Dictionary Comprehension in Python? - https://www.codecademy.com/article/what-is-dictionary-comprehension-in-python"] }
                ]
            },
            {
                title: "Conditional Comprehensions",
                definitions: [
                    "Core Definition: Conditional comprehensions are comprehensions that include one or more `if` clauses to filter which elements from the source iterable are included in the final collection.",
                    "Technical Definition: A conditional comprehension is a comprehension that incorporates one or more `if` statements after the `for` clauses. These `if` statements act as filters, allowing only items that evaluate to `True` for all conditions to proceed to the output expression.",
                    "Beginner-Friendly Explanation: This is a comprehension that includes a filter. You can say 'give me this for each item, but only if it meets these requirements.'"
                ],
                sublists: [
                    { header: 'Syntax', syntax: {
                        codeExamples: [
                            {description:'Syntax of a comprehension with a single filter condition.', code:`[expression for item in iterable if condition]`, explanations:["The `if condition` part is evaluated for each item produced by the `for` clause.", "If `condition` is `True`, the `expression` is evaluated and the result is included in the output collection.", "If `condition` is `False`, the item is skipped."]}
                        ]
                    }},
                    { header: 'Examples', examples: [
                        {
                            description: "Filtering with a Single Condition",
                            codeExamples: [
                                { description: "A script that extracts only the words longer than 5 characters from a list.", code: `# List of words
words = ['blog', 'Treehouse', 'Python', 'hi']

# Extract words longer than 5 characters
long_words = [word for word in words if len(word) > 5]

# Print the result
print(long_words)`, explanations: ["The comprehension iterates over `words`.", "For each `word`, the condition `len(word) > 5` is checked.", "Only 'Treehouse' (9 chars) and 'Python' (6 chars) satisfy the condition and are included."] }
                            ],
                            outputExample: { outputCode: `['Treehouse', 'Python']`, explanations: ["The output list contains only the words that are longer than 5 characters."] },
                            explanations: ["This is a classic filtering operation. The comprehension combines the iteration and the condition in a way that is easy to read."]
                        },
                        {
                            description: "Filtering with Multiple Conditions",
                            codeExamples: [
                                { description: "A script that filters numbers to find those divisible by 2 and 3 (multiples of 6).", code: `# Numbers from 1 to 30
numbers = range(1, 31)

# Find numbers divisible by both 2 and 3
multiples_of_6 = [num for num in numbers if num % 2 == 0 and num % 3 == 0]

# Print the result
print(multiples_of_6)`, explanations: ["For each number, both conditions `num % 2 == 0` and `num % 3 == 0` must be true.", "Only numbers that satisfy both conditions (i.e., are divisible by 6) are included."] }
                            ],
                            outputExample: { outputCode: `[6, 12, 18, 24, 30]`, explanations: ["The output list contains all numbers from 1 to 30 that are multiples of 6."] },
                            explanations: ["Multiple `if` clauses can be combined with `and`, or written as separate `if` clauses (`[... if cond1 if cond2]`), though the latter is less common. This demonstrates logical filtering."]
                        }
                    ] },
                    { header: 'Real-World Cases', definitions: ["Data Validation: Selecting only records that meet specific data quality criteria (e.g., non-empty fields).", "User Filtering: Creating a list of users who are active and have verified email addresses.", "Inventory Management: Finding products that are in stock and priced below a certain threshold.", "Log Analysis: Extracting only error-level log entries from a large log file."] },
                    { header: 'References', references: ["Python Documentation - List Comprehensions (Conditional) - https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions", "Real Python - Using Conditional Logic in Python Comprehensions - https://realpython.com/python-comprehensions/"] }
                ]
            },
            {
                title: "Nested Comprehensions",
                definitions: [
                    "Core Definition: Nested comprehensions are comprehensions that contain multiple `for` clauses, effectively representing nested loops within a single expression.",
                    "Technical Definition: A nested comprehension is a comprehension with two or more `for` clauses. The rightmost `for` clause is the innermost loop and varies fastest, just like nested `for` statements in traditional code. The leftmost `for` clause is the outermost loop.",
                    "Beginner-Friendly Explanation: It's like putting a loop inside another loop, but in a single line. The first `for` clause is the outer loop, and the next ones are inner loops. This is useful for flattening a list of lists or generating combinations."
                ],
                sublists: [
                    { header: 'Syntax', syntax: {
                        codeExamples: [
                            {description:'General syntax of a nested comprehension with two `for` clauses.', code:`[expression for outer_item in outer_iterable for inner_item in inner_iterable]`, explanations:["The `for outer_item in outer_iterable` clause is the outer loop.", "The `for inner_item in inner_iterable` clause is the inner loop, which executes for each `outer_item`.", "The `expression` is evaluated for each combination of `outer_item` and `inner_item`."]}
                        ]
                    }},
                    { header: 'Examples', examples: [
                        {
                            description: "Flattening a Matrix",
                            codeExamples: [
                                { description: "A script that flattens a 2D matrix (list of lists) into a single list.", code: `# A 2D matrix
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

# Flatten the matrix using a nested list comprehension
flat_list = [num for row in matrix for num in row]

# Print the result
print(flat_list)`, explanations: ["The outer loop (`for row in matrix`) iterates over each sublist in the matrix.", "The inner loop (`for num in row`) iterates over each number in the current sublist.", "The expression `num` is collected into the new flat list."] }
                            ],
                            outputExample: { outputCode: `[1, 2, 3, 4, 5, 6, 7, 8, 9]`, explanations: ["The output is a single list containing all elements from the matrix in row-major order."] },
                            explanations: ["This is a very common pattern in data processing. The nested comprehension elegantly replaces two nested `for` loops and `append` calls."]
                        },
                        {
                            description: "Generating Combinations (Cartesian Product)",
                            codeExamples: [
                                { description: "A script that generates all combinations of two lists.", code: `# Two lists
colors = ['red', 'green']
sizes = ['S', 'M']

# Generate all combinations
combinations = [(color, size) for color in colors for size in sizes]

# Print the result
print(combinations)`, explanations: ["The outer loop iterates over `colors`.", "The inner loop iterates over `sizes` for each color.", "The expression creates a tuple `(color, size)` for each combination."] }
                            ],
                            outputExample: { outputCode: `[('red', 'S'), ('red', 'M'), ('green', 'S'), ('green', 'M')]`, explanations: ["The output is a list of all possible color-size combinations."] },
                            explanations: ["Nested comprehensions are ideal for generating Cartesian products. The order of the loops determines the order of the combinations."]
                        }
                    ] },
                    { header: 'Real-World Cases', definitions: ["Matrix Operations: Flattening matrices, transposing lists of lists, or applying element-wise operations.", "Combinatorial Generation: Creating test data with all combinations of parameters.", "Graph Traversal: Generating a list of all edges in a graph represented as an adjacency list.", "Text Processing: Generating all word pairs from a sentence for co-occurrence analysis."] },
                    { header: 'References', references: ["Python Documentation - Nested List Comprehensions - https://docs.python.org/3/tutorial/datastructures.html#nested-list-comprehensions", "PEP 202 – List Comprehensions (Rationale) - https://peps.python.org/pep-0202/"] }
                ]
            },
            {
                title: "Readability Considerations",
                definitions: [
                    "Core Definition: Readability considerations refer to the best practices and guidelines for deciding when and how to use comprehensions to ensure code remains clear, understandable, and maintainable.",
                    "Technical Definition: Readability considerations in the context of comprehensions involve evaluating the complexity of the expression, the depth of nesting, and the clarity of the intent against the conciseness benefits of comprehensions. It is a trade-off between writing 'Pythonic' one-liners and writing code that is easy for others (and your future self) to read and debug.",
                    "Beginner-Friendly Explanation: This is about knowing when a comprehension is a good idea and when it makes your code confusing. A comprehension should be like a simple sentence. If it becomes a long, complicated paragraph, it's probably better to write it out with regular loops."
                ],
                sublists: [
                    { header: 'Syntax', syntax: {
                        codeExamples: [
                            {description:'Example of a readable, simple comprehension.', code:`[word.upper() for word in words]`, explanations:["This is easy to understand: it creates a list of uppercase words."]},
                            {description:'Example of an unreadable, overly complex comprehension (avoid).', code:`[x if x % 2 == 0 else y for x in data1 for y in data2 if x > 10 if y < 5]`, explanations:["This is difficult to parse. It combines multiple conditions, an if-else expression, and nested loops."]}
                        ]
                    }},
                    { header: 'Examples', examples: [
                        {
                            description: "Readable vs. Unreadable: Flattening a Matrix",
                            codeExamples: [
                                { description: "A readable, simple nested comprehension for flattening.", code: `matrix = [[1, 2], [3, 4]]
flat = [num for row in matrix for num in row]
print(flat)`, explanations: ["This is a standard, readable pattern for flattening a simple 2D list."] },
                                { description: "An overly complex and unreadable comprehension (avoid).", code: `# Avoid this! Too complex.
data = [[1, 2], [3, 4]]
result = [y for x in data for y in x if y % 2 == 0 if y > 0]
# Better to use a loop for clarity.`, explanations: ["Multiple `if` clauses and nesting make this harder to read than a simple loop."] }
                            ],
                            outputExample: { outputCode: `[1, 2, 3, 4]`, explanations: ["The readable example outputs the flattened list. The complex example is shown as a caution."] },
                            explanations: ["This example contrasts a clear, idiomatic comprehension with one that violates best practices. The key is to evaluate whether the intent is immediately clear."]
                        }
                    ] },
                    { header: 'Real-World Cases', definitions: ["Code Reviews: Enforcing readability standards to ensure a codebase is maintainable by a team.", "Refactoring: Identifying complex comprehensions and breaking them down into more readable loops or helper functions.", "Library Development: Writing clear, documented code for public APIs.", "Debugging: Complex comprehensions are difficult to debug. Readable code is easier to troubleshoot."] },
                    { header: 'References', references: ["Real Python - Python Comprehensions: Best Practices - https://realpython.com/ref/best-practices/comprehensions/", "PEP 8 – Style Guide for Python Code - https://peps.python.org/pep-0008/"] }
                ]
            }
        ]
    }
]


/*
export const PythonListComprehension: Components[] = [
    {
        title: "What is List Comprehension?",
        definition: "A concise way to create lists from iterables.",
        examples: [
            {
                codeExample: {
                    description: `Syntax`,
                    code: `[expression for item in iterable]`,
                },
                explanations: [
                    `expression - What to do with each item`,
                    `item - Variable that takes the value from iterable`,
                    `iterable - Any iterable (list, range, string, etc.)`,
                    `condition - (Optional) Filter to include items`
                ]
            },
            {
                isTwoCols: true,
                codeExample: {code: `numbers = [x for x in range(5)]\nprint(numbers)`},
                outputExample: {outputCode: `[0, 1, 2, 3, 4]`},
                nestedExplanation: {name: `Loops through each item in iterable and applies the expression.`}
            }
        ], 
    }, {
        title: `Applying an Expression`,
        definition: `Transform elements while creating the list.`,
        example: {
            isTwoCols: true,
            codeExample: {code: `squares = [x**2 for x in range(5)]\nprint(squares)`},
            outputExample: {outputCode: `[0, 1, 4, 9, 16]`},
            explanation: `The expression x**2 is applied to each value in range(5).`
        }
    }, {
        title: `Adding a Condition`,
        definition: `Filter items by adding an if clause.`,
        example: {
            isTwoCols: true,
            codeExample: {code: `evens = [x for x in range(10) if x % 2 == 0]\nprint(evens)`},
            outputExample: {outputCode: `[0, 2, 4, 6, 8]`},
            explanations: [
                `Only numbers where x % 2 == 0 are included.`,
                `Syntax: [expression for item in iterable if condition].`
            ]
        }
    }, {
        title: `Using if-else in Expression`,
        definition: `Apply different expressions based on a condition`,
        example: {
            codeExample: {code: `labels = ["even" if x % 2 == 0 else "odd" for x in range(5)]\nprint(labels)`},
            outputExample: {outputCode: `['even', 'odd', 'even', 'odd', 'even']`},
            explanations: [
                `if-else comes before for in syntax.`,
                `Syntax: [expr_if_true if condition else expr_if_false for item in iterable].`
            ]
        }
    }, {
        title: `Nested Loops in List Comprehension`,
        definition: `Flatten or combine data from multiple iterables`,
        examples: [
            {
                codeExamples: [
                    { 
                        description: 'Without List Comprehension', 
                        code: `pairs = []\nfor x in [1, 2]:\n    for y in ['a', 'b']:\n        pairs.append((x, y))`
                    }, { 
                        description: 'With List Comprehension', 
                        code: `pairs = [(x, y) for x in [1, 2] for y in ['a', 'b']]\nprint(pairs)`
                    }
                ],
                outputExample: {outputCode: `[(1, 'a'), (1, 'b'), (2, 'a'), (2, 'b')]`},
                explanations: [
                    `Loops run in the same order as nested for loops.`,
                    `The inner comprehension creates a row, and the outer repeats it.`
                ]
            }, {
                description: 'Nested List Comprehension for 2D Structures',
                codeExample: {code: `matrix = [[x for x in range(3)] for _ in range(3)]\nprint(matrix)`},
                outputExample: {outputCode: `[[0, 1, 2], [0, 1, 2], [0, 1, 2]]`}
            }
        ]
    }, {
        title: `Flattening a 2D List`,
        definition: `Turn nested lists into a single list.`,
        example: {
            codeExample: {code: `flat = [num for row in [[1, 2], [3, 4], [5, 6]] for num in row]\nprint(flat)`},
            outputExample: {outputCode: `[1, 2, 3, 4, 5, 6]`},
            explanation: `Loops through each sub-list (row), then each num inside it.`,
        }
    }, {
        title: `Using Functions in Comprehensions`,
        definition: `You can call functions directly inside the comprehension.`,
        example: {
            isTwoCols: true,
            codeExample: {code: `def square(n):\n    return n * n\n\nresults = [square(x) for x in range(5)]\nprint(results)`},
            outputExample: {outputCode: `[0, 1, 4, 9, 16]`},
            explanation: `Each number is passed to square() before being added to the list.`,
        }
    }, {
        title: `Working with Strings`,
        definition: `Easily manipulate characters in strings.`,
        example: {
            isTwoCols: true,
            codeExample: {code: `chars = [c.upper() for c in "python"]\nprint(chars)`},
            outputExample: {outputCode: `['P', 'Y', 'T', 'H', 'O', 'N']`},
            explanation: `Iterates over each character in the string.`,
        }
    }
]*/