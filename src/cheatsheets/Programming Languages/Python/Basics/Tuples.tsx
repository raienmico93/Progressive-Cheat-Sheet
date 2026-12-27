import { type Components } from "../../../../components/Documentation";
import { code, codeExample, keyTakeways, links, outputExample, syntax, table, TD, TDE } from "../../../../components/Reusable";

export const PythonTuples: Components[] = [TDE('What are Python Tuples?', [
        'A **tuple** in Python is a built-in data type used to store multiple values in a single variable. It is an **ordered and immutable collection** of elements.',
        'Tuples allow developers to store different types of data, including integers, strings, floating-point numbers, and Boolean values.',
        'Tuples are commonly written using parentheses `()` with elements separated by commas.',
        'According to Python\'s official documentation, tuples are immutable sequences commonly used to store collections of related data.'
    ], {
        ...codeExample(`student = ("John", 20, "BSIT", 1.75)\n\nprint(student)`, [
            '`student` is the variable name.', '`()` indicates a tuple.', '`"John"` is a string.',
            '`20` is an integer.', '`"BSIT"` is another string.', '`1.75` is a floating-point number.',
            '`print()` displays the tuple.'
        ]), ...outputExample(`('John', 20, 'BSIT', 1.75)`),
    }
), {
    ...TD('Characteristics of Python Tuples', 'Python tuples have the following characteristics:'), ...table(
        ['Characteristic', 'Definition', 'Explanation'],
        [['Ordered', 'Elements maintain their original order.', 'Items can be accessed using indexes.'],
        ['Immutable', 'Elements cannot be directly modified after creation.', 'You cannot replace or remove individual elements.'],
        ['Allows duplicates', 'The same value can appear multiple times.', 'A tuple can contain repeated numbers or strings.'],
        ['Multiple data types', 'Can store different data types.', 'Integers, strings, floats, and Booleans can coexist.'],
        ['Indexed', 'Each element has an assigned position.', 'Indexing starts at 0.'],
        ['Nested', 'A tuple can contain another tuple.', 'Tuples can organize complex data.']]
    )
}, {
    title: 'Syntax of Python Tuples and Their Components', lists: [
    TDE('A. Basic Tuple Syntax', null, {
        ...syntax(`tuple_name = (value1, value2, ..., valueN)`, [
            '**`tuple_name`** - Variable name used to identify the tuple.',
            '**`=`** - Assignment operator that assigns a value to a variable.',
            '**`()`** - Parentheses commonly used to represent a tuple.',
            '**`value1`** - First element of the tuple. ',
            '**`value2`** - Second element of the tuple.',
            '**`valueN`** - Nth element of the tuple. ',
            '**`,`** - Comma separates individual elements and defines tuple formation.'
        ]), ...codeExample(`fruits = ("Apple", "Banana", "Orange")print(fruits)`),
        ...outputExample(`('Apple', 'Banana', 'Orange')`, 'The variable `fruits` stores three string elements. The elements are separated by commas and enclosed in parentheses.')
    }), TDE('B. Creating an Empty Tuple', 'An empty tuple is a tuple that contains zero elements.', {
        ...syntax(`tuple_name = ()`), ...codeExample(`empty_tuple = ()\n\nprint(empty_tuple)\nprint(len(empty_tuple))`, [
            '`empty_tuple` stores an empty tuple.', '`()` creates a tuple without elements.', '`len()` counts the number of elements.'
        ]), ...outputExample(`()\n0`, 'The result is `0` because the tuple is empty.')
    }), TDE('C. Creating a Single-Element Tuple', 'A single-element tuple is a tuple that contains only one element.', [{
        ...syntax(`tuple_name = (value,)`), ...codeExample(`numbers = (10,)\n\nprint(numbers)\nprint(type(numbers))`, 
            'The comma after `10` is essential. It tells Python that the value is a tuple rather than an ordinary integer enclosed in parentheses.'
        ), ...outputExample(`(10,)\n<class 'tuple'>`)
    }, {
        description: 'Compare', ...codeExample(`a = (10)b = (10,)\n\nprint(type(a))\nprint(type(b))`), ...outputExample(`<class 'int'>\n<class 'tuple'>`)
    }]), TDE('D. Creating a Tuple Without Parentheses', 'Python also allows tuples to be created by separating values with commas without using parentheses.', {
        ...syntax(`tuple_name = value1, value2, value3`), ...codeExample(`colors = "Red", "Blue", "Green"\n\nprint(colors)`), ...outputExample(`('Red', 'Blue', 'Green')`, [
            'Python recognizes the comma-separated values as a tuple. Parentheses are optional in this situation.',
            '**Important:** The comma, rather than the parentheses, is what makes the tuple.'
        ])
    }), TDE('E. Creating a Tuple Using `tuple()`', 'The `tuple()` constructor converts an iterable, such as a list or string, into a tuple.', [{
        description: 'Converting a List', ...syntax(`tuple_name = tuple(iterable)`), 
        ...codeExample(`numbers = [1, 2, 3, 4]\n\nresult = tuple(numbers)\n\nprint(result)`, ['`numbers` is a list.', '`tuple(numbers)` converts the list into a tuple.', '`result` stores the converted tuple.']), 
        ...outputExample(`(1, 2, 3, 4)`)
    }, {
        description: 'Converting a String', ...codeExample(`word = "PYTHON"\n\nletters = tuple(word)\n\nprint(letters)`, 'The `tuple()` constructor converts the string into a tuple containing individual characters.'), 
        ...outputExample(`('P', 'Y', 'T', 'H', 'O', 'N')`)
    }])]
}, {
    ...TD('Accessing Elements in a Tuple', 'Python provides indexing and slicing to access tuple elements.'), lists: [{
        ...TDE('A. Positive Indexing', 'Positive indexing accesses tuple elements starting from the first element, which has an index of `0`.', {
            ...syntax(`tuple_name[index]`), ...codeExample(`fruits = ("Apple", "Banana", "Orange", "Mango")\n\nprint(fruits[0])\nprint(fruits[1])\nprint(fruits[2])`), 
            ...outputExample(`Apple\nBanana\nOrange`),
        }), ...table(['Element', 'Index'], [['Apple', '0'], ['Banana', '1'], ['Orange', '2'], ['Mango', '3']], 'The index identifies the position of each element in the tuple.')
    }, TDE('B. Negative Indexing', 'Negative indexing accesses tuple elements starting from the last element.', {
        ...syntax(`tuple_name[-index]`), ...codeExample(`fruits = ("Apple", "Banana", "Orange", "Mango")\n\nprint(fruits[-1])\nprint(fruits[-2])\nprint(fruits[-3])`), 
        ...outputExample(`Mango\nOrange\nBanana`),
        ...table(['Element', 'Negative index'], [['Apple', '-4'],['Banana', '-3'],['Orange', '-2'],['Mango', '-1']], 'Negative indexing starts at `-1` for the last element and moves backward.')
    }), TDE('C. Tuple Slicing', 'Slicing retrieves a specific portion or range of elements from a tuple.', [{
        ...syntax(`tuple_name[start:end]`, [
            '**`start`** – Starting index of the slice.',
            '**`end`** – Ending boundary, which is excluded from the result.',
            '**`:`** – Separates the starting and ending indexes.'
        ]), ...codeExample(`numbers = (10, 20, 30, 40, 50)\n\nprint(numbers[1:4])`), 
        ...outputExample(`(20, 30, 40)`, 'The slicing operation starts at index `1` and stops before index `4`. Therefore, it returns `20`, `30`, and `40`.')
    }, {
        ...codeExample(`numbers = (10, 20, 30, 40, 50)\n\nprint(numbers[:3])\nprint(numbers[2:])\nprint(numbers[:])`, [
            '`[:3]` retrieves elements from the beginning up to index `2`.',
            '`[2:]` retrieves elements starting at index `2` until the end.',
            '`[:]` retrieves the entire tuple.'
        ]), ...outputExample(`(10, 20, 30)\n(30, 40, 50)\n(10, 20, 30, 40, 50)`)
    }]), TDE('D. Slicing with a Step', 'Step slicing retrieves elements using a specified interval.', {
            ...syntax(`tuple_name[start:end:step]`, [
                '**`start`** - Starting index.', '**`end`** - Ending boundary, excluded.',
                '**`step`** - Number of positions to move between selected elements.'
            ]), ...codeExample(`numbers = (10, 20, 30, 40, 50, 60)\n\nprint(numbers[::2])`), 
            ...outputExample(`(10, 30, 50)`, 'The step value `2` means Python selects every second element, beginning with the first element.')
        }
    )]
}, {
    title: 'Python Tuple Operations and Built-in Functions', lists: [
    TDE('A. `len()` – Get the Number of Elements', 'Returns the total number of elements in a tuple.', {
        ...syntax(`len(tuple_name)`), ...codeExample(`numbers = (10, 20, 30, 40, 50)\n\nprint(len(numbers))`), 
        ...outputExample(`5`, 'The tuple contains five elements, so `len()` returns `5`.')
    }), TDE('B. `count()` – Count Occurrences of an Element', 'Returns the number of times a specified value appears in a tuple.', {
        ...syntax(`tuple_name.count(value)`), ...codeExample(`numbers = (10, 20, 10, 30, 10, 40)\n\nprint(numbers.count(10))`), 
        ...outputExample(`3`, 'The value `10` appears three times in the tuple. Therefore, `count()` returns `3`.')
    }), TDE('C. `index()` – Find the Position of an Element', 'Returns the index of the first occurrence of a specified element.', {
        ...syntax(`tuple_name.index(value)`), ...codeExample(`fruits = ("Apple", "Banana", "Orange", "Mango")\n\nprint(fruits.index("Orange"))`), 
        ...outputExample(`2`, ['`Orange` is located at index `2`. Remember that Python indexing starts at zero.', 'If the specified element does not exist, `index()` raises a `ValueError`.'])
    }), TDE('D. `max()` – Find the Highest Value', 'Returns the largest element in a tuple when its elements can be compared.', {
        ...syntax(`max(tuple_name)`), ...codeExample(`numbers = (15, 40, 10, 60, 25)\n\nprint(max(numbers))`), 
        ...outputExample(`60`, 'The largest number in the tuple is `60`.')
    }), TDE('E. `min()` – Find the Lowest Value', 'Returns the smallest element in a tuple when its elements can be compared.', {
        ...syntax(`min(tuple_name)`), ...codeExample(`numbers = (15, 40, 10, 60, 25)\n\nprint(min(numbers))`), 
        ...outputExample(`10`, 'The smallest number in the tuple is `10`.')
    }), TDE('F. `sum()` – Calculate the Total', 'Returns the sum of the numeric elements in a tuple.', {
        ...syntax(`sum(tuple_name)`), ...codeExample(`numbers = (10, 20, 30, 40)\n\nprint(sum(numbers))`), 
        ...outputExample(`100`, 'Python adds all the elements: `10 + 20 + 30 + 40 = **100**`')
    }), TDE('G. `sorted()` – Sort Tuple Elements', 'Returns a new sorted list containing the elements of the tuple.', [{
        ...syntax(`sorted(tuple_name)`), ...codeExample(`numbers = (50, 10, 40, 20, 30)\n\nresult = sorted(numbers)\n\nprint(result)`), 
        ...outputExample(`[10, 20, 30, 40, 50]`, ['`sorted()` arranges the values in ascending order by default.', 'The original tuple remains unchanged.', 'The returned result is a list, not a tuple.'])
    }, {
        description: 'To obtain a sorted tuple', ...codeExample(`numbers = (50, 10, 40, 20, 30)\n\nresult = tuple(sorted(numbers))\n\nprint(result)`), 
        ...outputExample(`(10, 20, 30, 40, 50)`)
    }]), TDE('H. `reversed()` – Reverse the Elements', 'Returns an iterator that accesses tuple elements in reverse order.', {
        ...syntax(`reversed(tuple_name)`), ...codeExample(`numbers = (10, 20, 30, 40)\n\nresult = tuple(reversed(numbers))\n\nprint(result)`), 
        ...outputExample(`(40, 30, 20, 10)`, '`reversed()` changes the order in which elements are accessed. The `tuple()` constructor converts the resulting iterator into a tuple.')
    }), TDE('I. `in` – Check Whether an Element Exists', 'Checks whether a specified element is present in a tuple.', {
        ...syntax(`value in tuple_name`), ...codeExample(`fruits = ("Apple", "Banana", "Orange")\n\nprint("Banana" in fruits)\nprint("Grapes" in fruits)`), 
        ...outputExample(`True\nFalse`, ['`True` means the specified element exists.', '`False` means the specified element does not exist.'])
    }), TDE('J. `not in` – Check Whether an Element Does Not Exist', 'Checks whether a specified element is absent from a tuple.', {
        ...syntax(`value not in tuple_name`), ...codeExample(`fruits = ("Apple", "Banana", "Orange")\n\nprint("Grapes" not in fruits)\nprint("Apple" not in fruits)`), 
        ...outputExample(`True\nFalse`, ['`Grapes` is not present, so the result is `True`.', '`Apple` is present, so the result is `False`.'])
    })]
}, {
    title: 'Tuple Manipulation', lists: [{
        ...TD('A. Tuple Concatenation (`+`)', 'Concatenation combines two or more tuples into a new tuple.'), example: {
            ...syntax(`new_tuple = tuple1 + tuple2`), ...codeExample(`tuple1 = (1, 2, 3)\ntuple2 = (4, 5, 6)\n\nresult = tuple1 + tuple2\nprint(result)`), 
            ...outputExample(`(1, 2, 3, 4, 5, 6)`, 'The `+` operator joins the elements of `tuple1` and `tuple2` in their original order.')
        }
    }, {
        ...TD('B. Tuple Repetition (`*`)', 'Repetition creates a new tuple containing repeated copies of the original elements.'), example: {
            ...syntax(`new_tuple = tuple_name * number`), ...codeExample(`numbers = (1, 2, 3)\n\nresult = numbers * 3\nprint(result)`), 
            ...outputExample(`(1, 2, 3, 1, 2, 3, 1, 2, 3)`, 'The `* 3` operator repeats the original tuple three times.')
        }
    }, {
        ...TD('C. Tuple Packing', 'Tuple packing is the process of combining multiple values into one tuple.'), example: {
            ...syntax(`tuple_name = value1, value2, value3`), ...codeExample(`student = "John", 20, "BSIT"\n\nprint(student)`), 
            ...outputExample(`('John', 20, 'BSIT')`, 'Python packs the three values into a single tuple named `student`.')
        }
    }, {
        ...TD('D. Tuple Unpacking', 'Tuple unpacking is the process of assigning individual tuple elements to separate variables.'), example: {
            ...syntax(`variable1, variable2, variable3 = tuple_name`), ...codeExample(`student = ("John", 20, "BSIT")\n\nname, age, course = student\n\nprint(name)\nprint(age)\nprint(course)`), 
            ...outputExample(`John\n20\nBSIT`, [
                '`name` receives `"John"`.', '`age` receives `20`.', '`course` receives `"BSIT"`.',
                'The number of variables on the left must match the number of unpacked elements unless extended unpacking is used.'
            ])
        }
    }, {
        ...TD('E. Extended Tuple Unpacking (`*`)', 'Extended unpacking allows one variable to collect multiple remaining elements from a tuple.'), example: {
            ...syntax(`first, *middle, last = tuple_name`), ...codeExample(`numbers = (10, 20, 30, 40, 50)\n\nfirst, *middle, last = numbers\n\nprint(first)\nprint(middle)\nprint(last)`), 
            ...outputExample(`10\n[20, 30, 40]\n50`, ['`first` receives the first element.','`middle` receives all the elements between the first and last. It becomes a list.','`last` receives the final element.'])
        }
    }]
}, TDE('Nested Tuples', 'A nested tuple is a tuple that contains one or more tuples as its elements.', {
    ...syntax(`tuple_name = (\n    (value1, value2),\n    (value3, value4)\n)`),
    ...codeExample(`students = (\n    ("John", 20),\n    ("Mary", 21),\n    ("Peter", 19)\n)\n\nprint(students)\nprint(students[0])\nprint(students[1][0])`),
    ...outputExample(`(('John', 20), ('Mary', 21), ('Peter', 19))\n('John', 20)\nMary`, [
        '`students` contains three inner tuples.',
        '`students[0]` accesses the first inner tuple.',
        '`students[1][0]` accesses the first element of the second inner tuple, which is `Mary`.'
    ]), explanation: 'Nested tuples are useful for organizing related information, such as student records, coordinates, and database records.'
}), TDE('Tuple Immutability', 'Immutability means that the elements of a tuple cannot be directly changed, added, or removed after the tuple has been created.', [{
        ...codeExample(`numbers = (10, 20, 30)\n\nnumbers[0] = 100\n\nprint(numbers)`), 
        ...outputExample(`TypeError: 'tuple' object does not support item assignment`, 'The program produces an error because Python does not allow direct modification of tuple elements.')
    }, {
        description: 'How to Modify a Tuple Indirectly', ...codeExample(`numbers = (10, 20, 30)\n\nnumbers = (100,) + numbers[1:]\n\nprint(numbers)`, [
            '`(100,)` creates a new single-element tuple.',
            '`numbers[1:]` retrieves the remaining elements.',
            '`+` combines the two tuples.',
            'The variable `numbers` is reassigned to the newly created tuple.'
        ], 'Although tuples are immutable, you can create a new tuple containing the desired values.'),
        ...outputExample(`(100, 20, 30)`, '**Important distinction:** A tuple can contain a mutable object, such as a list. The list\'s contents can still be changed even though the tuple\'s element references cannot be reassigned.')
}]), {
    ...TD('Important Python Tuple Methods and Functions Summary', 'This table provides a quick reference for commonly used tuple methods, operators, and built-in functions.'),
    ...table(
        ['Method / Function', 'Syntax', 'Purpose'],
        [['count()', 't.count(value)', 'Counts occurrences of a value.'],
        ['index()', 't.index(value)', 'Finds the first index of a value.'],
        ['len()', 'len(t)', 'Counts the elements.'],
        ['max()', 'max(t)', 'Finds the largest element.'],
        ['min()', 'min(t)', 'Finds the smallest element.'],
        ['sum()', 'sum(t)', 'Calculates the sum.'],
        ['sorted()', 'sorted(t)', 'Returns a sorted list.'],
        ['reversed()', 'reversed(t)', 'Returns a reverse iterator.'],
        ['tuple()', 'tuple(iterable)', 'Creates or converts an iterable into a tuple.'],
        ['in', 'value in t', 'Checks whether an element exists.'],
        ['not in', 'value not in t', 'Checks whether an element is absent.'],
        ['+', 't1 + t2', 'Combines tuples.'],
        ['*', 't * n', 'Repeats tuple elements.']], [
        <>**Important:** Python tuples have only two built-in tuple-specific methods:<ol><li>`count()`</li><li>`index()`</li></ol></>, 
        'Functions such as `len()`, `max()`, `min()`, and `sum()` are built-in Python functions, not tuple methods.']
    )
}, {
    ...TD('Difference Between Python Lists and Tuples', 'Lists and tuples are both Python sequence data types, but they have different characteristics.'), ...table(
        ['Feature', 'List', 'Tuple'],
        [['Syntax', '[]', '()'], ['Ordered', 'Yes', 'Yes'], ['Mutable', 'Yes', 'No'], ['Allows duplicates', 'Yes', 'Yes'],
        ['Allows different data types', 'Yes', 'Yes'], ['Indexing', 'Yes', 'Yes'], ['Slicing', 'Yes', 'Yes'],
        ['Built-in methods', 'Many', 'Two tuple-specific methods'], ['Element modification', 'Allowed', 'Not allowed'],
        ['Common usage', 'Data that changes', 'Data that should remain fixed']]
    ), lists: [{example: {
        ...codeExample(`# Listfruits = ["Apple", "Banana", "Orange"]\nfruits[0] = "Mango"\n\nprint(fruits)\n\n# Tuple\ncolors = ("Red", "Blue", "Green")\n\nprint(colors)`),
        ...outputExample(`['Mango', 'Banana', 'Orange']\n('Red', 'Blue', 'Green')`, 'The list allows its first element to be changed from `Apple` to `Mango`. The tuple is displayed without modification because its elements are immutable.'),
    }}]
}, TDE('Practical Applications of Python Tuples', 'Tuples are useful in different programming situations.', [{
        description: 'A. Storing Student Information', ...codeExample(`student = ("John", 20, "BSIT")\n\nprint("Name:", student[0])\nprint("Age:", student[1])\nprint("Course:", student[2])`),
        ...outputExample(`Name: John\nAge: 20\nCourse: BSIT`, `A tuple stores related student information in one variable.`)
    }, {
        description: 'B. Storing Coordinates', ...codeExample(`coordinates = (10, 20)\n\nprint("X:", coordinates[0])\nprint("Y:", coordinates[1])`),
        ...outputExample(`X: 10\nY: 20`, `Tuples can represent coordinate pairs, where the first value represents the X-coordinate and the second represents the Y-coordinate.`)
    }, {
        description: 'C. Returning Multiple Values from a Function', ...codeExample(`def calculate():\n    return 10, 20\n\nresult = calculate()\nprint(result)`),
        ...outputExample(`(10, 20)`, `Python packs the two returned values into a tuple.`)
    }, {
        description: 'D. Iterating Through a Tuple', ...codeExample(`fruits = ("Apple", "Banana", "Orange")\n\nfor fruit in fruits:\n    print(fruit)`),
        ...outputExample(`Apple\nBanana\nOrange`, 'The `for` loop accesses and displays each tuple element one at a time.')
    }, {
        description: 'E. Using Tuples as Dictionary Keys: Tuples containing hashable elements can be used as dictionary keys.', 
        ...codeExample(`locations = {\n    (10, 20): "Location A",\n    (30, 40): "Location B"\n}\n\nprint(locations[(10, 20)])`),
        ...outputExample(`Location A`, [
            'The coordinate tuple `(10, 20)` serves as a dictionary key.',
            'Note that a tuple containing a mutable, unhashable object such as a list cannot be used as a dictionary key.'
    ])
}]), {
    title: 'Python Tuples Cheat Sheet - Quick Syntax Reference', example: {
        codeExamples: [
            code(`fruits = ("Apple", "Banana")\n\nempty = ()\n\nsingle = (10,)`, null, '1. Creating tuples'),
            code(`fruits[0]     # First element\nfruits[-1]    # Last element\nfruits[0:2]   # Slicing`, null, '2. Accessing elements'),
            code(`fruits.count("Apple")\nfruits.index("Banana")\nlen(fruits)`, null, '3. Counting and searching'),
            code(`max(numbers)\nmin(numbers)\nsum(numbers)`, null, '4. Mathematical operations'),
            code(`tuple1 + tuple2\ntuple1 * 3`, null, '5. Combining tuples'),
            code(`"Apple" in fruits\n"Grapes" not in fruits`, null, '6. Checking elements'),
            code(`student = ("John", 20)\nname, age = student`, null, '7. Packing and unpacking'),
            code(`tuple([1, 2, 3])\ntuple("ABC")`, null, '8. Converting iterables'),
            code(`sorted(numbers)\ntuple(reversed(numbers))`, null, '9. Sorting and reversing'),
            code(`for item in fruits:\n    print(item)`, null, '10. Iterating')
        ], explanation: 'Remember: tuples are ordered and immutable.'
    } 
}, keyTakeways([
    'A tuple is a Python data type used to store multiple values in one variable.',
    'Tuples are ordered, meaning their elements maintain their positions.',
    'Tuples are immutable, meaning their elements cannot be directly modified.',
    'Tuples allow duplicate values and different data types.',
    'Parentheses `()` are commonly used to create tuples.',
    'Commas are essential when defining tuple elements.',
    'A single-element tuple requires a trailing comma.',
    'Indexing and slicing are used to access tuple elements.',
    '`count()` and `index()` are the two tuple-specific methods.',
    'Tuple packing combines values, while unpacking assigns values to separate variables.',
    'Tuples can contain other tuples, creating nested tuples.',
    'Tuples are useful for storing fixed collections of related information.'
]), links([
    '[Python Official Tutorial – Tuples and Sequences](https://docs.python.org/3/tutorial/datastructures.html?highlight=tuples\&utm_source=chatgpt.com)',
    '[Python Official Documentation – Built-in Types](https://docs.python.org/pa/3/builtins/stdtypes.html?utm_source=chatgpt.com)',
    '[Python Official Documentation – Data Model](https://docs.python.org/3/reference/datamodel.html?highlight=init\&utm_source=chatgpt.com)',
    '[Python Official Tutorial – Data Structures](https://docs.python.org/3/tutorial/datastructures.html?highlight=dictionary\&utm_source=chatgpt.com)'
])]