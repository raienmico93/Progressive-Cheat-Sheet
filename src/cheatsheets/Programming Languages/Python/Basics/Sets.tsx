import { type Components } from "../../../../components/Documentation";
import { codeExample, example, keyTakeways, links, outputExample, syntax, table, TD, TDE, TDSCOE } from "../../../../components/Reusable";

export const PythonSets: Components[] = [{
    ...TD('What are Python Sets?', [
        'A **Set** in Python is a built-in data type used to store multiple unique elements in a single variable. It is an unordered collection, meaning its elements do not have fixed positions or guaranteed insertion order. Sets automatically remove duplicate elements.',
        <>Sets are commonly used for:<ul>
            <li>Storing unique data.</li><li>Removing duplicate values.</li><li>Checking whether an element exists.</li>
            <li>Performing mathematical set operations.</li><li>Comparing collections of data.</li>
            <li>Finding common and different elements between collections.</li>
        </ul></>
    ]), example: {
        ...codeExample(`fruits = {"apple", "banana", "orange", "apple"}\n\nprint(fruits)`),
        ...outputExample(`{'apple', 'banana', 'orange'}`, 'The set contains four values in the source code, but only three unique values are stored because the duplicate `"apple"` is automatically removed.'),
    }
}, {
    title: 'Characteristics of Python Sets', ...table(
        ['Characteristic', 'Description'], [
        ['Unordered', 'Elements have no guaranteed position or insertion order.'],
        ['Unique elements', 'Duplicate values are automatically removed.'],
        ['Mutable', 'Elements can be added or removed after creation.'],
        ['Unindexed', 'Elements cannot be accessed using index positions.'],
        ['Iterable', 'Elements can be accessed using loops.'],
        ['Hashable elements', 'Set elements must be hashable, such as strings, numbers, and tuples containing hashable values.'],
        ['Dynamic', 'Sets can grow or shrink as elements are added or removed.']], 
        '**Important:** A set cannot contain mutable elements such as lists, dictionaries, or ordinary sets.'
    )
}, {
    ...TD('Syntax of Python Sets', 'There are several ways to create a set in Python.'), lists: [{
        ...TD('A. Using Curly Braces `{}`', 'Creates a set by placing comma-separated elements inside curly braces.'), example: {
            ...syntax('set_name = {element1, element2, element3}', [
                '**`set_name`** - Variable that stores the set.',
                '**`=`** - Assignment operator.',
                '**`{ }`** - Curly braces that enclose the set elements.',
                '**`element1`** - First element of the set.',
                '**`,`** - Separates individual elements.'
            ]), ...codeExample('colors = {"red", "blue", "green"}\n\nprint(colors)', 'The variable `colors` stores three unique string elements. The curly braces indicate that the variable contains a set.'),
            ...outputExample(`{'red', 'blue', 'green'}`)
        }
    }, {
        ...TD('B. Using the `set()` Function', 'Creates a set using Python\'s built-in `set()` constructor. It can convert an iterable, such as a list, tuple, or string, into a set.'), example: {
            ...syntax('set_name = set(iterable)', [
                '**`set_name`** - Variable that stores the set.',
                '**`set()`** - Built-in function that creates a set.',
                '**`iterable`** - Collection or sequence of elements to convert.'
            ]), ...codeExample('numbers = set([1, 2, 3, 4, 2, 3])\n\nprint(numbers)', 'The `set()` function converts the list into a set. Duplicate numbers, such as `2` and `3`, are automatically removed.'),
            ...outputExample(`{1, 2, 3, 4}`)
        }
    }, {
        ...TD('C. Creating an Empty Set', 'Creates a set that initially contains no elements.'), examples: [{
            ...syntax('set_name = set()'), 
            ...codeExample('my_set = set()\n\nprint(my_set)'),
            ...outputExample(`set()`, 'The `set()` constructor creates an empty set.')
        }, {
            description: 'Important distinction', ...codeExample(`a = {}\nb = set()\n\nprint(type(a))\nprint(type(b))`, '`{}` creates an empty dictionary, not an empty set. Use `set()` when creating an empty set.'), 
            ...outputExample(`<class 'dict'>\n<class 'set'>`)
        }]
    }, {
        ...TD('D. Creating a Set from a String', 'Converts a string into a set of individual unique characters.'), example: {
            ...syntax('set_name = set("string")'), 
            ...codeExample('letters = set("banana")\n\nprint(letters)'),
            ...outputExample(`{'b', 'a', 'n'}`, 'The string `"banana"` contains six characters, but the resulting set stores only three unique characters: `b`, `a`, and `n`.')
        }
    }]
}, TDE('Accessing Elements in a Set', 'Unlike lists and tuples, sets do not support indexing because they are unordered collections.', [{
        ...codeExample(`fruits = {"apple", "banana", "orange"}\n\nprint(fruits[0])'`, 'TypeError: \'set\' object is not subscriptable', 'You cannot use')
    }, {
        description: 'Using a `for` Loop: A `for` loop allows you to access and display each element in a set.', ...syntax(`for variable in set_name:\n    statement`),
        ...codeExample(`fruits = {"apple", "banana", "orange"}\n\nfor fruit in fruits:\n    print(fruit)`, [
            '`for` starts the loop.',
            '`fruit` is the variable that temporarily holds each element.',
            '`in` specifies the collection to iterate through.',
            '`fruits` is the set being accessed.',
            '`print(fruit)` displays each element.'
        ]), ...outputExample(`apple\nbanana\norange`, 'The output order may vary because sets do not guarantee element order.')
}]), {
    ...TD('Adding Elements to a Set', 'Python provides methods for adding individual elements or multiple elements to a set.'), lists: [
        TDE('A. `add()` Method', 'Adds one new element to an existing set.', {
            ...syntax(`set_name.add(element)`, [
                '**`set_name`** - Name of the set to modify.',
                '**`add()`** - Method that inserts an element.',
                '**`element`** - Value to be added.'
            ]), ...codeExample(`fruits = {"apple", "banana"}\n\nfruits.add("orange")\n\nprint(fruits)`, 'The `add()` method inserts `"orange"` into the existing set. Since `"orange"` was not previously included, the set now contains three unique elements.'),
            ...outputExample(`{'apple', 'banana', 'orange'}`, 'Adding an existing element does not create a duplicate.')
        }), TDE('B. `update()` Method', 'Adds multiple elements from an iterable into an existing set.', {
            ...syntax(`set_name.update(iterable)`), 
            ...codeExample(`numbers = {1, 2, 3}\n\nnumbers.update([4, 5, 6])\n\nprint(numbers)`, 'The `update()` method adds all elements from the list into the set. Existing elements are retained, while duplicates are ignored.'),
            ...outputExample(`{1, 2, 3, 4, 5, 6}`, 'Unlike `add()`, which adds one element, `update()` can add multiple elements.')
        })]
}, {
    ...TD('Removing Elements from a Set', 'Python provides several methods for removing elements.'), lists: [
        TDE('A. `remove()` Method', 'Removes a specified element from the set. It raises a `KeyError` if the element does not exist.', {
            ...syntax(`set_name.remove(element)`), 
            ...codeExample(`numbers = {10, 20, 30, 40}\n\nnumbers.remove(20)\n\nprint(numbers)`),
            ...outputExample(`{10, 30, 40}`, 'The `remove()` method searches for the value `20` and removes it from the set.')
        }), TDE('B. `discard()` Method', 'Removes a specified element from the set without raising an error if the element does not exist.', {
            ...syntax(`set_name.discard(element)`), 
            ...codeExample(`numbers = {10, 20, 30}\n\nnumbers.discard(20)\nnumbers.discard(50)\n\nprint(numbers)`, ''),
            ...outputExample(`{10, 30}`, ['`discard(20)` removes `20`.', '`discard(50)` does nothing because `50` is not in the set.', 'No error occurs when the specified element is missing.'])
        }), TDE('C. `pop()` Method', 'Removes and returns an arbitrary element from the set.', {
            ...syntax(`set_name.pop()`), 
            ...codeExample(`fruits = {"apple", "banana", "orange"}\n\nremoved = fruits.pop()\n\nprint("Removed:", removed)\n\nprint("Remaining:", fruits)`),
            ...outputExample(`Removed: apple\nRemaining: {'banana', 'orange'}`, 'The `pop()` method removes an element and returns the removed value. The element selected is arbitrary, so the output may differ between executions.')
        }), TDE('D. `clear()` Method', 'Removes all elements from the set, leaving it empty.', {
            ...syntax(`set_name.clear()`), 
            ...codeExample(`colors = {"red", "blue", "green"}\n\ncolors.clear()\n\nprint(colors)`),
            ...outputExample(`set()`, 'The `clear()` method removes every element from the set. The set still exists, but it contains no elements.')
        })]
}, {
    ...TD('Mathematical Operations on Python Sets', [
        'Python supports mathematical set operations that allow you to combine and compare two or more sets.',
        'For the following examples, use these two sets: `A = {1, 2, 3, 4, 5}B = {4, 5, 6, 7, 8}`',
        '**Visual representation of two sets**: The overlapping region represents elements shared by A and B.'
    ]), lists: [
    TDSCOE('A. Union (`union()` or `|`)', 'Combines all unique elements from two or more sets into a new set.',
        `set1.union(set2)\n\nset1 | set2     # Or using the union operator`, `A = {1, 2, 3, 4, 5}\nB = {4, 5, 6, 7, 8}\n\nresult = A.union(B)\n\nprint(result)`,
        `{1, 2, 3, 4, 5, 6, 7, 8}`, 'The union operation combines all elements from sets A and B. The common elements `4` and `5` appear only once.'
    ),TDSCOE('B. Intersection (`intersection()` or `&`)', 'Returns only the elements that are present in both sets.',
        `set1.intersection(set2)\n\n# Or:\n\nset1 & set2`, `A = {1, 2, 3, 4, 5}\nB = {4, 5, 6, 7, 8}\n\nresult = A.intersection(B)\nprint(result)`,
        `{4, 5}`, 'The intersection operation identifies common elements between A and B. Only `4` and `5` exist in both sets.'
    ), {
        ...TD('C. Difference (`difference()` or `-`)', 'Returns elements that exist in the first set but do not exist in the second set.'), examples: [{
            ...syntax(`set1.difference(set2)\n\n# Or:\n\nset1 - set2`), 
            ...codeExample(`A = {1, 2, 3, 4, 5}\nB = {4, 5, 6, 7, 8}\n\nresult = A.difference(B)\nprint(result)`),
            ...outputExample(`{1, 2, 3}`, 'The difference operation returns elements that belong to A but not B. The common elements `4` and `5` are excluded.')
        }, {description: '**Important:** The order of the sets matters.', ...codeExample(`print(B - A)`), ...outputExample(`{6, 7, 8}`)}]
    }, TDSCOE('D. Symmetric Difference (`symmetric_difference()` or `^`)', 'Returns elements that belong to either set, but not to both sets.',
        `set1.symmetric_difference(set2)\n\n# Or:\n\nset1 ^ set2`, `A = {1, 2, 3, 4, 5}\nB = {4, 5, 6, 7, 8}\n\nresult = A.symmetric_difference(B)\nprint(result)`,
        `{1, 2, 3, 6, 7, 8}`, 'The symmetric difference combines elements unique to A and elements unique to B. The common elements `4` and `5` are excluded.'
    ), {
        title: 'Set Operations Summary', ...table(
        ['Operation', 'Method', 'Operator', 'Purpose'], [
        ['Union', 'union()', '|', 'Combines all unique elements.'],
        ['Intersection', 'intersection()', '&', 'Finds common elements.'],
        ['Difference', 'difference()', '-', 'Finds elements in the first set only.'],
        ['Symmetric difference', 'symmetric_difference()', '^', 'Finds elements in either set but not both.']]
    )
    }]
}, {
    ...TD('Comparing Sets', 'Python provides methods and operators for checking relationships between sets.'), lists: [
        TDSCOE('A. `issubset()` Method', 'Checks whether all elements of one set are also contained in another set.',
            `set1.issubset(set2)`, `A = {1, 2}B = {1, 2, 3, 4}\n\nprint(A.issubset(B))`,
            `True`, 'Every element of A is present in B. Therefore, A is a subset of B.'
        ), TDSCOE('B. `issuperset()` Method', 'Checks whether a set contains all elements of another set.',
            `set1.issuperset(set2)`, `A = {1, 2, 3, 4}B = {1, 2}\n\nprint(A.issuperset(B))`,
            `True`, 'A contains all the elements found in B. Therefore, A is a superset of B.'
        ), TDSCOE('C. `isdisjoint()` Method', 'Checks whether two sets have no common elements.',
            `set1.isdisjoint(set2)`, `A = {1, 2, 3}B = {4, 5, 6}print(A.isdisjoint(B))`,
            `True`, 'The two sets have no common elements, so they are disjoint.'
        ), {...TD('D. Subset and Superset Operators', 'Python also supports comparison operators.'), ...table(
            ['Operator', 'Meaning'],
            [['<=', 'Subset or equal'],
            ['<', 'Proper subset'],
            ['>=', 'Superset or equal'],
            ['>', 'Proper superset'],
            ['==', 'Sets contain the same elements'],
            ['!=', 'Sets contain different elements']]
        ), lists: [{...example(
            ``,
            `A = {1, 2}\nB = {1, 2, 3}\n\nprint(A <= B)\nprint(A < B)\nprint(B >= A)\nprint(A == B)`,
            `True\nTrue\nTrue\nFalse`, [
                '`A <= B`: A is a subset of B.',
                '`A < B`: A is a proper subset because B has additional elements.',
                '`B >= A`: B is a superset of A.',
                '`A == B`: False because the sets do not contain exactly the same elements.'
            ]
        )}]}
    ]
}, {
    ...TD('Other Useful Built-in Functions for Sets', 'Python provides built-in functions that can be used with sets.'), lists: [
        TDSCOE('A. `len()`', 'Count the Elements. Returns the number of elements in a set.',
            `len(set_name)`, `numbers = {10, 20, 30, 40}\n\nprint(len(numbers))`,
            `4`, 'The set contains four unique elements, so `len()` returns `4`.'
        ), TDSCOE('B. `max()`', 'Find the Largest Element',
            `max(set_name)`, `numbers = {10, 30, 20, 50, 40}\n\nprint(max(numbers))`,
            `50`, 'The `max()` function returns the largest element in the set.'
        ), TDSCOE('C. `min()`', 'Find the Smallest Element',
            `min(set_name)`, `numbers = {10, 30, 20, 50, 40}\n\nprint(min(numbers))`,
            `10`, 'The `min()` function returns the smallest element in the set.'
        ), TDSCOE('D. `sum()`', 'Calculate the Total',
            `sum(set_name)`, `numbers = {10, 20, 30, 40}\n\nprint(sum(numbers))`,
            `100`, 'The `sum()` function adds all numerical elements in the set.'
        ), TDSCOE('E. `sorted()`', 'Sort Set Elements. Returns a sorted list containing the elements of the set.',
            `sorted(set_name)`, `numbers = {50, 10, 40, 20, 30}\n\nprint(sorted(numbers))`,
            `[10, 20, 30, 40, 50]`, 'The `sorted()` function arranges the elements in ascending order. Note that the result is a list, not a set.'
        ), TDSCOE('F. `in` and `not in`', 'Membership Testing. Checks whether a particular element exists or does not exist in a set.',
            `element in set_nameelement not in set_name`, `fruits = {"apple", "banana", "orange"}\n\nprint("apple" in fruits)\nprint("grape" not in fruits)`,
            `True\nTrue`, ['`"apple" in fruits` returns `True` because apple exists.', '`"grape" not in fruits` returns `True` because grape does not exist.']
        )
    ]
}, {
    ...TD('Set Update Methods', 'Aside from adding and removing elements individually, Python provides methods that modify an existing set using mathematical operations.'),
    ...table(
        ['Method', 'Description'],
        [['update()', 'Adds elements from other iterables.'],
        ['intersection_update()', 'Keeps only common elements.'],
        ['difference_update()', 'Removes elements found in other sets.'],
        ['symmetric_difference_update()', 'Keeps elements found in either set, but not both.']]
    ), lists: [
        TDSCOE('A. `intersection_update()`', 'Keeps only common elements.',
            `set1.intersection_update(set2)`, `A = {1, 2, 3, 4}\nB = {3, 4, 5, 6}\n\nA.intersection_update(B)\nprint(A)`,
            `{3, 4}`, 'The method modifies A directly, keeping only the elements that are also present in B.'
        ), TDSCOE('B. `difference_update()`', 'Removes elements found in other sets.',
            `set1.difference_update(set2)`, `A = {1, 2, 3, 4}\nB = {3, 4, 5, 6}\n\nA.difference_update(B)\nprint(A)`,
            `{1, 2}`, 'The method removes elements from A that are also present in B.'
        ), TDSCOE('C. `symmetric_difference_update()`', 'Keeps elements found in either set, but not both.',
            `set1.symmetric_difference_update(set2)`, `A = {1, 2, 3, 4}\nB = {3, 4, 5, 6}\n\nA.symmetric_difference_update(B)\nprint(A)`,
            `{1, 2, 5, 6}`, [
                'The method modifies A by keeping only elements that are not shared by both sets.',
                '**Important distinction:** Regular mathematical operations such as `union()` and `intersection()` return a new set. Their corresponding update methods modify the original set.'
            ]
        )
    ]
}, TDE('Set Comprehension', [
        'Set comprehension is a shorter way to create a new set using an expression and an iterable, with an optional condition.',
        'It is useful when creating sets based on specific requirements.'
    ], [{
        ...syntax('new_set = {expression for item in iterable if condition}', [
            '**`new_set`** - Variable that stores the resulting set.',
            '**`{ }`** - Curly braces that define the set comprehension.',
            '**`expression`** - Determines the value added to the set.',
            '**`for`** - Starts the iteration.',
            '**`item`** - Variable representing each element.',
            '**`in`** - Specifies the iterable.',
            '**`iterable`** - Collection of elements to process.',
            '**`if`** - Optional condition that filters elements.'
        ]), description: 'Create a Set of Squares', ...codeExample(`squares = {x**2 for x in range(1, 6)}\n\nprint(squares)`, [
            '`range(1, 6)` generates numbers from 1 to 5.',
            '`x**2` squares each number.'
        ]), ...outputExample(`{1, 4, 9, 16, 25}`, 'The resulting values are stored in a set.')
    }, {
        description: 'Get Even Numbers', ...codeExample(`even_numbers = {\n    x for x in range(1, 11)\n    if x % 2 == 0}\n\nprint(even_numbers)`, [
            '`range(1, 11)` generates numbers from 1 to 10.',
            '`x % 2 == 0` checks whether a number is divisible by 2.'
        ]), ...outputExample(`{2, 4, 6, 8, 10}`, 'Only even numbers are included in the resulting set.')
}]), {
    ...TD('Frozen Sets (`frozenset`)', [
        'A `frozenset` is an immutable version of a regular Python set. This means its elements cannot be added, removed, or modified after it has been created.',
        'Unlike regular sets, frozen sets are hashable and can be used as dictionary keys or elements of another set.'
    ]), examples: [{
        ...syntax(`set_name = frozenset(iterable)`, [
            '**`set_name`** - Variable that stores the frozen set.',
            '**`frozenset()`** - Built-in constructor for creating an immutable set.',
            '**`iterable`** - Collection of elements to include.'
        ]), ...codeExample(`numbers = frozenset([1, 2, 3, 4])\n\nprint(numbers)\nprint(type(numbers))`),
        ...outputExample(`frozenset({1, 2, 3, 4})\n<class 'frozenset'>`, 'The `frozenset()` function creates an immutable collection of unique elements.'),
    }, {
        ...codeExample(`numbers = frozenset([1, 2, 3])\n\nnumbers.add(4)`, null, 'Attempting to modify it'),
        ...outputExample(`AttributeError: 'frozenset' object has no attribute 'add'`, 'This happens because frozen sets do not support modification methods.')
    }], ...table(
        ['Feature', 'Set', 'Frozenset'],
        [['Mutable', 'Yes', 'No'],
        ['Immutable', 'No', 'Yes'], ['Allows duplicates', 'No', 'No'], ['Unordered', 'Yes', 'Yes'],
        ['Supports add()', 'Yes', 'No'], ['Supports remove()', 'Yes', 'No'], ['Supports union', 'Yes', 'Yes'],
        ['Supports intersection', 'Yes', 'Yes'], ['Hashable', 'No', 'Yes'], ['Can be a dictionary key', 'No', 'Yes']], 
        null, 'Difference Between `set` and `frozenset`'
    )
}, {
    ...TD('Complete Python Sets Example', 'A teacher wants to manage student names in two different classes and identify which students belong to each class.'), example: {
        ...codeExample(`# Create two sets
class_a = {"John", "Mary", "Peter", "Anna"}
class_b = {"Mary", "Anna", "David", "James"}

# Display the sets
print("Class A:", class_a)
print("Class B:", class_b)

# Find all unique students
all_students = class_a.union(class_b)
print("All Students:", all_students)

# Find students in both classes
common_students = class_a.intersection(class_b)
print("Common Students:", common_students)

# Find students only in Class A
only_a = class_a.difference(class_b)
print("Only in Class A:", only_a)

# Find students only in Class B
only_b = class_b.difference(class_a)
print("Only in Class B:", only_b)

# Count all unique students
print("Total Unique Students:", len(all_students))`),
        ...outputExample(`Class A: {'John', 'Mary', 'Peter', 'Anna'}
Class B: {'Mary', 'Anna', 'David', 'James'}
All Students: {'John', 'Mary', 'Peter', 'Anna', 'David', 'James'}
Common Students: {'Mary', 'Anna'}
Only in Class A: {'John', 'Peter'}
Only in Class B: {'David', 'James'}
Total Unique Students: 6`, [
    '**Creating sets:** `class_a` and `class_b` store the names of students in two classes.',
    '**Union:** `union()` combines both classes and removes duplicate names.',
    '**Intersection:** `intersection()` identifies students who appear in both classes.',
    '**Difference:** `difference()` identifies students who belong to one class but not the other.',
    '**Counting:** `len()` counts the total number of unique students.',
]),
        explanations: [
            'This example demonstrates how Python sets can organize information, eliminate duplicates, and compare groups of data.',
            'Note: The order of elements displayed in sets may vary.'
        ]
    } 
}, {
    ...TD('Python Sets Cheat Sheet – Syntax Summary', 'This table summarizes the most important Python Set methods, operators, and functions.'), lists: [{
        title: 'Set creation and modification', ...table(
        ['Method / Syntax', 'Purpose'],
        [['A = {1, 2, 3}', 'Create a set'],
        ['A = set()', 'Create an empty set'],
        ['set(iterable)', 'Convert an iterable into a set'],
        ['A.add(x)', 'Add one element'],
        ['A.update(B)', 'Add multiple elements'],
        ['A.remove(x)', 'Remove an element; error if missing'],
        ['A.discard(x)', 'Remove an element; no error if missing'],
        ['A.pop()', 'Remove and return an arbitrary element'],
        ['A.clear()', 'Remove all elements']])
    }, {
        title: 'Mathematical operations', ...table(
        ['Method / Operator', 'Purpose'],
        [['A.union(B) / A | B', 'Union'],
        ['A.intersection(B) / A & B', 'Intersection'],
        ['A.difference(B) / A - B', 'Difference'],
        ['A.symmetric_difference(B) / A ^ B', 'Symmetric difference'],
        ['A.intersection_update(B)', 'Update with common elements'],
        ['A.difference_update(B)', 'Remove common elements from A'],
        ['A.symmetric_difference_update(B)', 'Update with non-common elements']])
    }, {
        title: 'Comparison and checking', ...table(
        ['Method / Syntax', 'Purpose'],
        [['A.issubset(B)', 'Check subset'],
        ['A.issuperset(B)', 'Check superset'],
        ['A.isdisjoint(B)', 'Check whether sets have no common elements'],
        ['x in A', 'Check whether an element exists'],
        ['x not in A', 'Check whether an element does not exist'],
        ['A == B', 'Check whether sets are equal'],
        ['A != B', 'Check whether sets are not equal']])
    }, {
        title: 'Built-in functions', ...table(
        ['Function', 'Purpose'],
        [['len(A)', 'Count elements'],
        ['max(A)', 'Find largest element'],
        ['min(A)', 'Find smallest element'],
        ['sum(A)', 'Calculate the sum'],
        ['sorted(A)', 'Return a sorted list'],
        ['type(A)', 'Identify the data type']
        ])
    }]
}, {
    title: 'Advantages and Disadvantages of Python Sets', lists: [TD('Advantages', [
        '**Automatic removal of duplicates:** Sets automatically store only unique elements.',
        '**Efficient membership testing:** Checking whether an element exists is generally fast.',
        '**Mathematical operations:** Sets support union, intersection, difference, and symmetric difference.',
        '**Flexible modification:** Elements can be added and removed.',
        '**Useful for data comparison:** Sets make it easier to identify common and unique elements.'
    ]), TD('Disadvantages', [
        '**No indexing:** Individual elements cannot be accessed through index positions.',
        '**No guaranteed order:** Elements do not retain a guaranteed insertion order.',
        '**No duplicate values:** Sets cannot preserve repeated elements.',
        '**Hashable elements only:** Mutable objects such as lists and dictionaries cannot be stored directly.',
        '**Limited element access:** Accessing a particular element requires membership testing or iteration rather than indexing.'
    ])]
}, {
    ...TD('Differences Between List, Tuple, and Set', 'Python has several built-in collection data types. Lists, tuples, and sets are commonly used to store multiple values, but they have different characteristics.'), ...table(
        ['Feature', 'List', 'Tuple', 'Set'],
        [['Symbols', '[ ]', '( )', '{ }'],
        ['Ordered', 'Yes', 'Yes', 'No'],
        ['Mutable', 'Yes', 'No', 'Yes'],
        ['Allows duplicates', 'Yes', 'Yes', 'No'],
        ['Supports indexing', 'Yes', 'Yes', 'No'],
        ['Supports slicing', 'Yes', 'Yes', 'No'],
        ['Main purpose', 'Store changeable sequences', 'Store fixed sequences', 'Store unique elements']]), lists: [{example: {
        ...codeExample(`my_list = [1, 2, 2, 3]\nmy_tuple = (1, 2, 2, 3)\nmy_set = {1, 2, 2, 3}\n\nprint(my_list)\nprint(my_tuple)\nprint(my_set)`),
        ...outputExample(`[1, 2, 2, 3]\n(1, 2, 2, 3)\n{1, 2, 3}`), explanations: [
            'List preserves duplicates and allows modification.',
            'Tuple preserves duplicates but does not allow modification.',
            'Set automatically removes duplicates and allows modification.'
        ]
    }}]
}, keyTakeways([
    'A Python set is an unordered collection of unique elements.',
    'Sets are created using curly braces or the `set()` function.',
    'An empty set must be created using `set()`, not `{}`.',
    'Sets automatically eliminate duplicate elements.',
    'Sets do not support indexing or slicing.',
    'The `add()` method inserts one element.',
    'The `update()` method inserts multiple elements.',
    'The `remove()` and `discard()` methods remove specified elements.',
    'The `pop()` method removes an arbitrary element.',
    'The `clear()` method removes all elements.',
    'Union combines elements from sets.',
    'Intersection finds common elements.',
    'Difference identifies elements found in one set but not another.',
    'Symmetric difference identifies elements that are not shared.',
    'Frozensets are immutable versions of regular sets.',
    'Set comprehension provides a concise way to create sets.',
]), links([
    '**Python Documentation – Set Types:** [Built-in Types: set and frozenset](https://docs.python.org/3/builtins/stdtypes.html?utm_source=chatgpt.com)',
    '**Python Tutorial – Sets:** [Data Structures: Sets](https://docs.python.org/3/tutorial/datastructures.html?highlight=equivalent\&utm_source=chatgpt.com)',
    '**Python Documentation – Set Operations:** [Set Methods and Operations](https://docs.python.org/3.14/builtins/stdtypes.html?utm_source=chatgpt.com)',
    '**Python Documentation – Data Model:** [Set Types and Object Characteristics](https://docs.python.org/3/reference/datamodel.html?utm_source=chatgpt.com)'
])]
// Technical note: This research follows the official Python 3 documentation. The examples are compatible with commonly used modern Python 3 versions.