import { type Components } from "../../../../components/Documentation";
import { codeExample, links, outputExample, syntax, table, TD, TDSCOE } from "../../../../components/Reusable";

export const PythonDictionary: Components[] = [{
    ...TD('What is Python Dictionary?', [
        'A **Python Dictionary** is a built-in data structure used to store, organize, and manage data in the form of **key-value pairs**.',
        <>Each item in a dictionary consists of two parts:<ul>
            <li><b>Key: </b>A unique identifier used to access a particular item.</li>
            <li><b>Value: </b>The data associated with the key.</li>
        </ul></>,
        'Dictionaries are written using curly braces `{}` with each key and value separated by a colon (`:`).',
        'According to Python documentation, dictionaries are mutable, preserve insertion order, and require unique keys.'
    ]), example: {
        ...codeExample(`student = {\n    "name": "John",\n    "age": 20,\n    "course": "BSIT"}\n\nprint(student)`, [
            '`student` is the dictionary variable.',
            '`"name"`, `"age"`, and `"course"` are the keys.',
            '`"John"`, `20`, and `"BSIT"` are their corresponding values.',
            'Each key identifies the value associated with it.'
        ]), ...outputExample(`{'name': 'John', 'age': 20, 'course': 'BSIT'}`)
    }
}, {
    title: 'Characteristics of Python Dictionary', ...table(
        ['Characteristic', 'Description'],
        [['Key-value pairs', 'Stores information using keys and their corresponding values.'],
        ['Mutable', 'Items can be added, modified, or removed.'],
        ['Unique keys', 'A dictionary cannot contain duplicate keys.'],
        ['Insertion order', 'Maintains the order in which keys are inserted.'],
        ['Different data types', 'Values can contain strings, integers, floats, lists, tuples, and other dictionaries.'],
        ['Access by key', 'Values are retrieved using their corresponding keys.'],
        ['Dynamic size', 'Can grow or shrink as items are added or removed.']],
        '**Important:** Dictionary keys must be hashable. Strings, integers, and suitable tuples can be keys, while lists and dictionaries cannot be used as keys.'
    )
}, {
    title: 'Basic Python Dictionary Syntax', lists: [{
        ...TD('A. Creating a Dictionary', 'Creates a dictionary containing key-value pairs.'), example: {
            ...syntax(`dictionary_name = {\n    key1: value1,\n    key2: value2,\n    key3: value3\n}`, [
                '**`dictionary_name`** - Variable name used to identify the dictionary.',
                '**`=`** - Assignment operator.',
                '**`{ }`** - Curly braces that define a dictionary.',
                '**`key`** - Unique identifier for an item.',
                '**`:`** - Separates a key from its value.',
                '**`value`** - Information associated with a key.',
                '**`,`** - Separates dictionary items.'
            ]), ...codeExample(`student = {\n    "name": "Anna",\n    "age": 19,\n    "grade": 95\n}\n\nprint(student)`), 
            ...outputExample(`{'name': 'Anna', 'age': 19, 'grade': 95}`, 'Creates a dictionary named `student` containing three key-value pairs.')
        }
    }, {
        ...TD('B. Creating an Empty Dictionary', 'Creates a dictionary without any key-value pairs.'), examples: [{
            ...syntax(`dictionary_name = {}`), ...codeExample(`student = {}\n\nprint(student)`), 
            ...outputExample(`{}`, 'The curly braces create an empty dictionary. Items can be added later.')
        }, {description: 'You can also use the `dict()` constructor', ...codeExample(`student = dict()\n\nprint(student)`), ...outputExample(`{}`)}]
    }, {
        ...TD('C. Accessing Dictionary Values', 'Retrieves a value by specifying its corresponding key.'), example: {
            ...syntax(`dictionary_name[key]`), ...codeExample(`student = {\n    "name": "Anna",\n    "age": 19,\n    "grade": 95\n}\n\nprint(student["name"])\nprint(student["age"])`), 
            ...outputExample(`Anna\n19`, [
                '`student["name"]` retrieves the value associated with the `name` key.',
                '`student["age"]` retrieves the value associated with the `age` key.'
            ]), explanation: '**Note:** Accessing a nonexistent key using square brackets raises a `KeyError`.'
        }
    }, {
        ...TD('D. Using the `get()` Method', 'Retrieves the value associated with a specified key without raising a `KeyError` when the key is missing.'), example: {
            ...syntax(`dictionary_name.get(key)\n\n# Or:\n\ndictionary_name.get(key, default_value)`), 
            ...codeExample(`student = {\n    "name": "Anna",\n    "age": 19\n}\n\nprint(student.get("name"))\nprint(student.get("grade", "Not available"))`), 
            ...outputExample(`Anna\nNot available`, ['`get("name")` retrieves `"Anna"`.', '`get("grade", "Not available")` returns the default value because `grade` does not exist.'])
        }
    }, {
        ...TD('E. Adding New Items', 'Adds a new key-value pair to an existing dictionary.'), example: {
            ...syntax(`dictionary_name[new_key] = new_value`), ...codeExample(`student = {\n    "name": "Anna",\n    "age": 19}\n\nstudent["course"] = "BSIT"\nprint(student)`), 
            ...outputExample(`{'name': 'Anna', 'age': 19, 'course': 'BSIT'}`, 'The statement `student["course"] = "BSIT"` adds a new key called `course` and assigns it the value `"BSIT"`.')
        }
    }, {
        ...TD('F. Updating Existing Items', 'Changes the value associated with an existing dictionary key.'), example: {
            ...syntax(`dictionary_name[key] = new_value`), ...codeExample(`student = {\n    "name": "Anna",\n    "age": 19\n}\n\nstudent["age"] = 20\nprint(student)`), 
            ...outputExample(`{'name': 'Anna', 'age': 20}`, 'The original age of `19` is replaced with `20`.')
        }
    }, {
        ...TD('G. Removing Items Using `pop()`', 'Removes an item with a specified key and returns its associated value.'), example: {
            ...syntax(`dictionary_name.pop(key)`), ...codeExample(`student = {\n    "name": "Anna",\n    "age": 19,\n    "course": "BSIT"\n}\n\nstudent.pop("age")\nprint(student)`), 
            ...outputExample(`{'name': 'Anna', 'course': 'BSIT'}`, 'The `pop()` method removes the key-value pair associated with `"age"`.')
        }
    }, {
        ...TD('H. Removing Items Using `del`', 'Deletes a specific key-value pair from a dictionary.'), example: {
            ...syntax(`del dictionary_name[key]`), ...codeExample(`student = {\n    "name": "Anna",\n    "age": 19,\n    "course": "BSIT"\n}\n\ndel student["course"]\nprint(student)`), 
            ...outputExample(`{'name': 'Anna', 'age': 19}`, 'The `del` statement removes the `course` key and its corresponding value.')
        }
    }, TDSCOE('I. Removing All Items Using `clear()`', 'Removes all key-value pairs from a dictionary while keeping the dictionary itself.',
            `dictionary_name.clear()`, `student = {\n    "name": "Anna",\n    "age": 19\n}\n\nstudent.clear()\nprint(student)`,
            '{}', 'The `clear()` method empties the dictionary.'
    )]
}, {
    ...TD('Important Python Dictionary Methods', 'Python provides built-in methods that make it easier to retrieve, modify, and manage dictionary data.'), lists: [
        TDSCOE('A. `keys()` – Retrieve All Keys', 'Returns a view containing all the keys in a dictionary.',
            `dictionary_name.keys()`, `student = {\n    "name": "Anna",\n    "age": 19,\n    "course": "BSIT"\n}\n\nprint(student.keys())`,
            `dict_keys(['name', 'age', 'course'])`, 'The `keys()` method retrieves all the keys in the dictionary: `name`, `age`, and `course`.'
        ), TDSCOE('B. `values()` – Retrieve All Values', 'Returns a view containing all the values stored in a dictionary.',
            `dictionary_name.values()`, `student = {\n    "name": "Anna",\n    "age": 19,\n    "course": "BSIT"\n}\n\nprint(student.values())`,
            `dict_values(['Anna', 19, 'BSIT'])`, 'The `values()` method retrieves all values without displaying their corresponding keys.'
        ), TDSCOE('C. `items()` – Retrieve All Key-Value Pairs', 'Returns a view containing all dictionary items as key-value pairs.',
            `dictionary_name.items()`, `student = {\n    "name": "Anna",\n    "age": 19,\n    "course": "BSIT"\n}\n\nprint(student.items())`,
            `dict_items([\n    ('name', 'Anna'),\n    ('age', 19),\n    ('course', 'BSIT')\n])`, 
            'The `items()` method retrieves every key and its corresponding value as a tuple.'
        ), TDSCOE('D. `update()` – Update Multiple Items', 'Adds new key-value pairs or updates existing values in a dictionary.',
            `dictionary_name.update({\n    key1: value1,\n    key2: value2\n})`, 
            `student = {\n    "name": "Anna",\n    "age": 19\n}\n\nstudent.update({\n    "age": 20,\n    "course": "BSIT"\n})\n\nprint(student)`,
            `{'name': 'Anna', 'age': 20, 'course': 'BSIT'}`, ['The `age` value changes from `19` to `20`.', 'The `course` key is added with the value `"BSIT"`.']
        ), TDSCOE('E. `len()` – Count Dictionary Items', 'Returns the total number of key-value pairs in a dictionary.',
            `len(dictionary_name)`, `student = {\n    "name": "Anna",\n    "age": 19,\n    "course": "BSIT"\n}\n\nprint(len(student))`,
            `3`, 'The dictionary contains three key-value pairs, so `len()` returns `3`.'
        ), TDSCOE('F. `copy()` – Copy a Dictionary', 'Creates a shallow copy of an existing dictionary.',
            `new_dictionary = dictionary_name.copy()`, `student = {\n    "name": "Anna",\n    "age": 19\n}\n\nnew_student = student.copy()\nprint(new_student)`,
            `{'name': 'Anna', 'age': 19}`, 'The `copy()` method creates a separate dictionary containing the same items. It is a shallow copy, so nested mutable objects are still shared.'
        ), TDSCOE('G. `popitem()` – Remove the Last Inserted Item', 'Removes and returns the last inserted key-value pair from a dictionary.',
            `dictionary_name.popitem()`, `student = {\n    "name": "Anna",\n    "age": 19,\n    "course": "BSIT"\n}\n\nremoved = student.popitem()\nprint(removed)\nprint(student)`,
            `('course', 'BSIT')\n{'name': 'Anna', 'age': 19}`, 'The `popitem()` method removes the last inserted item and returns it as a tuple.'
        ), TDSCOE('H. `setdefault()` – Retrieve or Insert a Default Value', 'Returns the value of a specified key. If the key does not exist, it inserts the key with a default value.',
            `dictionary_name.setdefault(key, default_value)`, `student = {\n    "name": "Anna",\n    "age": 19\n}\n\nresult = student.setdefault("course", "BSIT")\nprint(result)\nprint(student)`,
            `BSIT\n{'name': 'Anna', 'age': 19, 'course': 'BSIT'}`, [
                'The `course` key does not initially exist.', '`setdefault()` inserts it with the value `"BSIT"`.',
                'The method returns the inserted value.', 'If the key already exists, its existing value is returned without being changed.'
            ]
        ), TDSCOE('I. `fromkeys()` – Create a Dictionary from Keys', 'Creates a new dictionary using the specified keys and assigns the same initial value to each key.',
            `dictionary_name = dict.fromkeys(keys, value)`, `subjects = ["Math", "English", "Science"]\n\ngrades = dict.fromkeys(subjects, 0)\n\nprint(grades)`,
            `{'Math': 0, 'English': 0, 'Science': 0}`, ['`subjects` contains the keys.', '`0` is the initial value assigned to each key.', '`fromkeys()` creates a new dictionary.', 
                '**Important:** When using a mutable default value, such as a list, all keys initially refer to the same object. Avoid this if each key needs an independent list.'
            ]
        )
    ]
}, {
    title: 'Dictionary Operators and Other Operations', lists: [
        TDSCOE('A. Membership Operator (`in`)', 'Checks whether a specified key exists in a dictionary.',
            `key in dictionary_name`, `student = {\n    "name": "Anna",\n    "age": 19\n}\n\nprint("name" in student)\nprint("course" in student)`,
            `True\nFalse`, ['`"name" in student` returns `True` because the key exists.', '`"course" in student` returns `False` because the key does not exist.', 'Note that `in` checks dictionary keys, not values.']
        ), TDSCOE('B. Membership Operator (`not in`)', 'Checks whether a specified key does not exist in a dictionary.',
            `key not in dictionary_name`, `student = {\n    "name": "Anna",\n    "age": 19\n}\n\nprint("course" not in student)`,
            `True`, 'The key `"course"` does not exist, so the expression returns `True`.'
        ), TDSCOE('C. Deletion Using `del`', 'This operation was introduced earlier. It can also delete an entire dictionary variable.',
            `del dictionary_name`, `student = {    "name": "Anna",    "age": 19}del student`,
            ``, 'The dictionary variable is deleted. Attempting to access `student` afterward results in a `NameError`.'
        ), TDSCOE('D. Dictionary Length Using `len()`', 'This operation can also be used to determine whether a dictionary is empty.',
            ``, `student = {}\nprint(len(student) == 0)`,
            `True`, 'An empty dictionary has zero key-value pairs.'
        )
    ]
}, {
    ...TD('Iterating Through a Dictionary', [
        'Iteration means accessing dictionary items one at a time using a loop.',
        'Python\'s `for` loop can iterate through dictionary keys, values, or key-value pairs.'
    ]), examples: [
        {description: 'A. Iterating Through Keys', 
            ...syntax(`for key in dictionary_name:    print(key)`), 
            ...codeExample(`student = {\n    "name": "Anna",\n    "age": 19,\n    "course": "BSIT"\n}\n\nfor key in student:\n    print(key)`), 
            ...outputExample(`name\nage\ncourse`, 'The loop accesses each dictionary key in insertion order.')},
        {description: 'B. Iterating Through Values', 
            ...syntax(`for value in dictionary_name.values():    print(value)`), 
            ...codeExample(`student = {\n    "name": "Anna",\n    "age": 19,\n    "course": "BSIT"\n}\n\nfor value in student.values():\n    print(value)`), 
            ...outputExample(`Anna\n19\nBSIT`, 'The `values()` method allows the loop to access each value without retrieving the keys.')},
        {description: 'C. Iterating Through Key-Value Pairs', 
            ...syntax(`for key, value in dictionary_name.items():    print(key, value)`), 
            ...codeExample(`student = {\n    "name": "Anna",\n    "age": 19,\n    "course": "BSIT"\n}\n\nfor key, value in student.items():\n    print(key, ":", value)`), 
            ...outputExample(`name : Anna\nage : 19\ncourse : BSIT`, ['`items()` retrieves key-value pairs.', '`key` stores the current key.', '`value` stores its corresponding value.', '`print()` displays both.'])},
    ]
}, {
    title: 'Advanced Python Dictionary Concepts', lists: [
        TDSCOE('A. Nested Dictionary', 'A nested dictionary is a dictionary that contains another dictionary as one of its values.',
            `dictionary_name = {\n    "key1": {\n        "nested_key1": value1,\n        "nested_key2": value2    }}`, 
            `students = {\n    "student1": {\n        "name": "Anna",\n        "age": 19\n    },\n    "student2": {\n        "name": "John",\n        "age": 20\n    }\n}
print(students["student1"]["name"])\nprint(students["student2"]["age"])`,
            `Ann\n20`, [
                '`students` is the main dictionary.', '`student1` and `student2` are the main keys.',
                'Each main key contains another dictionary.', '`students["student1"]["name"]` accesses a value inside the nested dictionary.'
            ]
        ), TDSCOE('B. Dictionary Comprehension', 'Dictionary comprehension is a concise way to create dictionaries using an expression and an iterable.',
            `dictionary_name = {\n    key_expression: value_expression\n    for item in iterable\n}`, 
            `squares = {\n    x: x ** 2\n    for x in range(1, 6)\n}\nprint(squares)`,
            `{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}`, [
                '`x` represents each number generated by `range(1, 6)`.', '`x ** 2` calculates the square of each number.',
                'Each number becomes a key.', 'Its square becomes the corresponding value.'
            ]
        ), TDSCOE('C. Dictionary Comprehension with Conditions', 'Creates a dictionary using a condition to determine which items should be included.',
            `dictionary_name = {\n    key: value\n    for item in iterable\n    if condition\n}`, 
            `even_numbers = {\n    x: x * 2\n    for x in range(1, 6)\n    if x % 2 == 0\n}\n\nprint(even_numbers)`,
            `{2: 4, 4: 8}`, [
                '`range(1, 6)` generates numbers from 1 to 5.', '`x % 2 == 0` checks whether the number is even.',
                'Only even numbers are included.', 'Each selected number becomes a key, and its double becomes the value.'
            ]
        )
    ]
}, {
    ...TD('Different Ways to Create a Python Dictionary', 'Python supports several ways to create dictionaries.'), examples: [
        {description: 'A. Using Curly Braces', ...codeExample(`person = {\n    "name": "John",\n    "age": 20\n}\n\nprint(person)`), 
            ...outputExample(`{'name': 'John', 'age': 20}`)},
        {description: 'B. Using the `dict()` Constructor', ...codeExample(`person = dict(name="John", age=20)\n\nprint(person)`), 
            ...outputExample(`{'name': 'John', 'age': 20}`)},
        {description: 'C. Using a List of Tuples', ...codeExample(`person = dict([\n    ("name", "John"),\n    ("age", 20)\n])\n\nprint(person)`), 
            ...outputExample(`{'name': 'John', 'age': 20}`)},
        {description: 'D. Using Dictionary Comprehension', ...codeExample(`numbers = {x: x * 10 for x in range(1, 4)}\n\nprint(numbers)`), 
            ...outputExample(`{1: 10, 2: 20, 3: 30}`)},
    ], lists: [{definition: 'All four examples create dictionaries, but they use different approaches. The curly braces and `dict()` constructor are common methods for creating dictionaries.'}]
}, {
    ...TD('Python Dictionary Methods Cheat Sheet', 'This table summarizes the important dictionary methods and operations discussed in this research.'),
    ...table(
        ['Method / Operation', 'Syntax', 'Purpose'],
        [['Create', 'd = {}', 'Creates an empty dictionary.'], ['dict()', 'dict()', 'Creates a dictionary.'], ['Access', 'd[key]', 'Retrieves a value.'],
        ['get()', 'd.get(key)', 'Retrieves a value safely.'], ['Add', 'd[key] = value', 'Adds a new item.'], ['Update', 'd[key] = value', 'Changes an existing value.'],
        ['pop()', 'd.pop(key)', 'Removes an item by key.'], ['popitem()', 'd.popitem()', 'Removes the last inserted item.'], ['del', 'del d[key]', 'Deletes a specified item.'],
        ['clear()', 'd.clear()', 'Removes all items.'], ['keys()', 'd.keys()', 'Retrieves all keys.'], ['values()', 'd.values()', 'Retrieves all values.'],
        ['items()', 'd.items()', 'Retrieves key-value pairs.'], ['update()', 'd.update({...})', 'Adds or updates multiple items.'], ['copy()', 'd.copy()', 'Creates a shallow copy.'],
        ['setdefault()', 'd.setdefault(key, value)', 'Retrieves or inserts a default value.'], ['fromkeys()', 'dict.fromkeys(keys, value)', 'Creates a dictionary from keys.'], ['len()', 'len(d)', 'Counts dictionary items.'],
        ['in', 'key in d', 'Checks whether a key exists.'], ['not in', 'key not in d', 'Checks whether a key is absent.']]
    )
}, {
    title: 'Important Differences to Remember', ...table(
        ['Concept', 'Explanation'],
        [['Key vs. Value', 'A key identifies an item; a value stores its information.'],
        ['d[key] vs. d.get(key)', 'Square brackets raise KeyError for missing keys; get() returns None or a specified default.'],
        ['pop() vs. popitem()', 'pop() removes a specified key; popitem() removes the last inserted item.'],
        ['clear() vs. del', 'clear() empties the dictionary; del can remove an item or the entire variable.'],
        ['keys() vs. values()', 'keys() retrieves keys; values() retrieves values.'],
        ['items() vs. keys()', 'items() retrieves key-value pairs; keys() retrieves keys only.'],
        ['update() vs. assignment', 'update() can add or modify multiple items; assignment handles one key at a time.']],
        <>Important rules:<ol>
            <li>Dictionary keys must be unique.</li>
            <li>If a duplicate key is assigned, its previous value is replaced.</li>
            <li>Dictionary values can be duplicated.</li>
            <li>Dictionary values can have different data types.</li>
            <li>Dictionaries preserve insertion order.</li>
            <li>Dictionaries are mutable.</li>
            <li>Dictionary keys must be hashable.</li>
        </ol></>
    )
}, {
    ...TD('Complete Python Dictionary Example', '**Scenario:** Create a student information system that stores a student\'s name, age, course, and grades.'),
    example: {
        ...codeExample(`# Create a dictionarystudent = {\n    "name": "John",\n    "age": 20,\n    "course": "BSIT",\n    "grades": [90, 95, 88]\n}\n
# Display all information\nprint("Student Information:")\nprint("Name:", student["name"])\nprint("Age:", student["age"])\nprint("Course:", student["course"])\n
# Calculate average grade\naverage = sum(student["grades"]) / len(student["grades"])\nprint("Average Grade:", average)\n
# Add a new item\nstudent["year"] = 2\n
# Update existing item\nstudent["age"] = 21\n
# Display updated dictionary\nprint("\\nUpdated Information:")print(student)`),
        ...outputExample(`Student Information:
Name: John
Age: 20
Course: BSIT
Average Grade: 91.0

Updated Information:
{'name': 'John', 'age': 21, 'course': 'BSIT',
 'grades': [90, 95, 88], 'year': 2}`, [
            'The `student` dictionary stores information using key-value pairs.',
            'The `print()` function displays the student\'s information.',
            '`student["grades"]` retrieves the list of grades.',
            '`sum()` calculates the total grades.',
            '`len()` counts the number of grades.',
            'Division calculates the average grade.',
            '`student["year"] = 2` adds a new dictionary item.',
            '`student["age"] = 21` updates the student\'s age.',
            'The final `print()` displays the updated dictionary.'
        ])
    }
}, links([
    '**Python Documentation – Dictionaries (Data Structures)** - [Python Tutorial: 5.5 Dictionaries](https://docs.python.org/3.15/tutorial/datastructures.html?utm_source=chatgpt.com)',
    '**Python Documentation – Built-in Types (Mapping Types)** - [Python Dictionary Methods and Operations](https://docs.python.org/3.14/builtins/stdtypes.html?utm_source=chatgpt.com)',
    '**Python Documentation – Dictionary Data Model** - [Python Dictionary Characteristics](https://docs.python.org/3/reference/datamodel.html?highlight=func_globals\&utm_source=chatgpt.com)',
    '**Python Documentation – Dictionary Comprehensions** - [Python Data Structures Tutorial](https://docs.python.org/3.14/tutorial/datastructures.html?utm_source=chatgpt.com)'
])]

/*
## **12. Conclusion**
A Python Dictionary is an important data structure used to store and organize information through key-value pairs. It allows programmers to access specific information efficiently using unique keys.
Its built-in methods, such as `get()`, `keys()`, `values()`, `items()`, `update()`, and `pop()`, make it easier to manipulate dictionary data.
Dictionaries are commonly used in:
- Student information systems
- Employee records
- Inventory management systems
- Product information systems
- User account information
- Data processing and API responses

Understanding Python dictionaries is essential because they are widely used in programming, especially when working with structured data.
Technical reference: Python 3.x documentation. Examples are compatible with commonly used modern Python 3 versions.
**Recommended next topic:** Python Lists vs. Tuples vs. Dictionaries vs. Sets. Studying their differences will help you understand when to use each Python data structure.
*/