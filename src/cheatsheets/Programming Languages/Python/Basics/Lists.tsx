import { type Components } from "../../../../components/Documentation";
import { codeExample, codeSyntax, keyTakeways, links, outputExample, syntax, table, TD, TDE, TDSCOAllE, TDSCOE } from "../../../../components/Reusable";

export const PythonLists: Components[] = [
    TDE('What are Python Lists?', [
        'A **list in Python** is a built-in data structure used to store multiple items in a single variable. It is an ordered and mutable collection that can contain different types of data, including integers, strings, floating-point numbers, and even other lists.',
        'Lists are written using square brackets `[]`, with individual elements separated by commas.'
    ], {
        ...codeExample(`students = ["John", "Mary", "Peter", "Anna"]\n\nprint(students)`, [
            '`students` is the variable name.', '`=` is the assignment operator.', 'represents a list.',
            '`"John"`, `"Mary"`, `"Peter"`, and `"Anna"` are the elements.', 'Commas separate the elements.',
            '`print()` displays the list.'
        ]), ...outputExample(`['John', 'Mary', 'Peter', 'Anna']`),
        explanation: 'Python lists are particularly useful when working with collections of related information, such as student names, grades, products, and employee records.'
    }), {
    ...TD('Characteristics of Python Lists', 'Python lists have several important characteristics:'), ...table(
        ['Characteristic', 'Definition', 'Example'], [
            ['Ordered', 'Elements maintain their insertion order.', '`[10, 20, 30]`'],
            ['Mutable', 'Elements can be changed after creating the list.', '`numbers[0] = 50`'],
            ['Allows duplicates', 'The same value can appear multiple times.', '`[1, 2, 2, 3]`'],
            ['Allows different data types', 'A list can contain different types of values.', '`[10, "John", 3.5]`'],
            ['Indexed', 'Each element has a position starting from index `0`.', '`numbers[0]`'],
            ['Dynamic', 'Elements can be added or removed.', '`numbers.append(40)`'],
            ['Nested', 'A list can contain another list.', '`[[1, 2], [3, 4]]`']
        ], '**Important:** Python uses zero-based indexing. This means the first element has index `0`, the second has index `1`, and so on.'
    )
}, {
    title: 'Syntax of Python Lists', lists: [TDSCOAllE(
        'A. Basic List Syntax', 'Creates a list containing one or more elements.', 'list_name = [element1, element2, ..., elementN]',[
                '**`list_name`** - Name assigned to the list.', '**`=`** - Assignment operator.', '**`[]`** - Square brackets that define the list.',
                '**`element1`** - First element of the list.', '**`element2`** - Second element of the list.', '**`elementN`** - nth element of the list.',
                '**`,`** - Separates individual elements.'
            ],
        `fruits = ["Apple", "Banana", "Orange"]\n\nprint(fruits)`, null, `['Apple', 'Banana', 'Orange']`,null, 'The program creates a list named `fruits` containing three string elements. The `print()` function displays all the elements.'
    ), TDSCOE(
        'B. Creating an Empty List', 'Creates a list without any elements.', 'list_name = []',
        `students = []\n\nprint(students)`, `[]`, 'The variable `students` contains an empty list. Elements can be added later using list methods such as `append()`.'
    ), TDSCOAllE(
        'C. Creating a List Using the `list()` Constructor', 'Creates a list using Python\'s built-in `list()` constructor.', 'list_name = list(iterable)',[
                '`list_name` – Variable that stores the list.',
                '`list()` – Built-in list constructor.',
                '`iterable` – An object whose elements can be iterated over, such as a string, tuple, or range.'
            ],
        `letters = list("PYTHON")\n\nprint(letters)`,null, `['P', 'Y', 'T', 'H', 'O', 'N']`,null, 'The `list()` constructor converts the string `"PYTHON"` into a list containing individual characters.'
    ), ]
}, {
    ...TD('Accessing List Elements', 'List elements can be accessed using their index positions.'), lists: [
        TDE('A. Positive Indexing', 'Positive indexing accesses elements starting from the first element at index `0`.', {
            ...syntax(`list_name[index]`), 
            ...codeExample(`fruits = ["Apple", "Banana", "Orange", "Mango"]\n\nprint(fruits[0])\nprint(fruits[2])`), 
            ...outputExample(`Apple\nOrange`, ['`fruits[0]` retrieves the first element, `"Apple"`.','`fruits[2]` retrieves the third element, `"Orange"`.']) 
        }), 
        TDE('B. Negative Indexing', 'Negative indexing accesses list elements starting from the end of the list.', {
            ...syntax(`list_name[-index]`), 
            ...codeExample(`fruits = ["Apple", "Banana", "Orange", "Mango"]\n\nprint(fruits[-1])\nprint(fruits[-2])`), 
            ...outputExample(`Mango\nOrange`, ['`fruits[-1]` retrieves the last element.', '`fruits[-2]` retrieves the second-to-last element.'])
        }),
        TDE('C. List Slicing', 'Slicing retrieves a portion of a list without modifying the original list.', [{
            ...syntax(`list_name[start:stop:step]`, [
                '**`start`** - Index where slicing begins.',
                '**`stop`** - Index where slicing ends; this position is excluded.',
                '**`step`** - Number of positions to move between selected elements.'
            ]), ...codeExample(`numbers = [10, 20, 30, 40, 50]\n\nprint(numbers[1:4])`), 
            ...outputExample(`[20, 30, 40]`, 'Slicing starts at index `1` and stops before index `4`. Therefore, the result contains `20`, `30`, and `40`.')
        }, {
            ...codeExample(`numbers = [10, 20, 30, 40, 50]\n\nprint(numbers[:3])\nprint(numbers[2:])\nprint(numbers[::2])`), 
            ...outputExample(`[10, 20, 30]\n[30, 40, 50]\n[10, 30, 50]`, [
                '`[:3]` retrieves elements from the beginning up to index `2`.',
                '`[2:]` retrieves elements starting at index `2` through the end.',
                '`[::2]` retrieves every second element.'
            ])
        }])
    ]
}, {
    ...TD('Modifying Python Lists', 'Since lists are mutable, their elements can be changed after creation.'), lists: [TDSCOE(
        'A. Changing a List Element', 'Updates the value of an existing element using its index.', `list_name[index] = new_value`,
        `fruits = ["Apple", "Banana", "Orange"]\n\nfruits[1] = "Grapes"\nprint(fruits)`, `['Apple', 'Grapes', 'Orange']`, 'The element at index `1`, which is `"Banana"`, is replaced with `"Grapes"`.'
    ), TDSCOE(
        'B. Adding Elements Using `append()`', 'Adds one element to the end of an existing list.', `list_name.append(element)`,
        `fruits = ["Apple", "Banana"]\n\nfruits.append("Orange")\nprint(fruits)`, `['Apple', 'Banana', 'Orange']`, 'The `append()` method adds `"Orange"` to the end of the list.'
    ), TDSCOE(
        'C. Adding Multiple Elements Using `extend()`', 'Adds all elements from an iterable to the end of an existing list.', `list_name.extend(iterable)`,
        `fruits = ["Apple", "Banana"]\n\nfruits.extend(["Orange", "Mango"])\nprint(fruits)`, `['Apple', 'Banana', 'Orange', 'Mango']`, 'The `extend()` method adds each element from the second list individually to the original list.'
    ), TDE('D. Inserting Elements Using `insert()`', 'Inserts an element at a specified index position.', {
        ...syntax(`list_name.insert(index, element)`, ['`index` – Position where the element will be inserted.','`element` – Value to be inserted.']), 
        ...codeExample(`fruits = ["Apple", "Orange"]\n\nfruits.insert(1, "Banana")\nprint(fruits)`), 
        ...outputExample(`['Apple', 'Banana', 'Orange']`, 'The `insert()` method places `"Banana"` at index `1`. The existing elements shift to the right.'),
    }), TDSCOE(
        'E. Removing Elements Using `remove()`', 'Removes the first occurrence of a specified value from a list.', `list_name.remove(value)`,
        `fruits = ["Apple", "Banana", "Orange"]\n\nfruits.remove("Banana")\nprint(fruits)`, `['Apple', 'Orange']`, 'The `remove()` method searches for `"Banana"` and removes its first occurrence.'
    ), TDE('F. Removing Elements Using `pop()`', 'Removes an element at a specified index and returns the removed value. If no index is provided, it removes the last element.', [{
        ...syntax(`list_name.pop(index)`), 
        ...codeExample(`fruits = ["Apple", "Banana", "Orange"]\n\nremoved = fruits.pop(1)\nprint(removed)\nprint(fruits)`), 
        ...outputExample(`Banana\n['Apple', 'Orange']`, ['`pop(1)` removes the element at index `1`.','`removed` stores the removed element.','The original list is updated.'])
    }, { 
        ...codeExample(`numbers = [10, 20, 30]\n\nnumbers.pop()\nprint(numbers)`), 
        ...outputExample(`[10, 20]`, 'Without an index, `pop()` removes the last element, which is `30`.')
    }]), TDSCOE(
        'G. Removing All Elements Using `clear()`', 'Removes all elements from an existing list.', `list_name.clear()`,
        `numbers = [10, 20, 30, 40]\n\nnumbers.clear()\nprint(numbers)`, `[]`, 'The `clear()` method empties the list but does not delete the list variable itself.'
    )]
}, {
    ...TD('Common Python List Methods', 'Python provides built-in methods that allow developers to search, count, organize, and copy list elements.'), 
    lists: [TDSCOE(
        'A. `index()` – Find an Element\'s Position', 'Returns the index of the first occurrence of a specified value.', `list_name.index(value)`,
        `fruits = ["Apple", "Banana", "Orange", "Mango"]\n\nposition = fruits.index("Orange")\nprint(position)`, `2`, 'The `index()` method searches for `"Orange"` and returns its position, which is `2`.'
    ), TDSCOE(
        'B. `count()` – Count Occurrences', 'Returns the number of times a specified value appears in a list.', `list_name.count(value)`,
        `numbers = [10, 20, 10, 30, 10, 40]\n\nresult = numbers.count(10)\nprint(result)`, `3`, 'The number `10` appears three times in the list, so `count()` returns `3`.'
    ), TDE('C. `sort()` – Sort List Elements', 'Arranges list elements in ascending or descending order. It modifies the original list.', [{
        syntaxes: [codeSyntax(`list_name.sort()`), codeSyntax(`list_name.sort(reverse=True)`, null, 'For descending order')], 
        ...codeExample(`numbers = [50, 10, 40, 20, 30]\n\nnumbers.sort()\nprint(numbers)`), 
        ...outputExample(`[10, 20, 30, 40, 50]`, 'The `sort()` method arranges the numbers from smallest to largest.')
    }, {
        description: 'Descending order example', ...codeExample(`numbers = [50, 10, 40, 20, 30]\n\nnumbers.sort(reverse=True)\nprint(numbers)`),
        ...outputExample(`[50, 40, 30, 20, 10]`)
    }]), TDSCOE(
        'D. `reverse()` – Reverse List Elements', 'Reverses the current order of elements in a list.', `list_name.reverse()`,
        `numbers = [10, 20, 30, 40, 50]\n\nnumbers.reverse()\nprint(numbers)`, `[50, 40, 30, 20, 10]`, 'The `reverse()` method changes the order of the elements without sorting them.'
    ), TDSCOE(
        'E. `copy()` – Copy a List', 'Creates a shallow copy of an existing list.', `new_list = original_list.copy()`,
        `numbers = [10, 20, 30]\n\nnew_numbers = numbers.copy()\nnew_numbers.append(40)\nprint(numbers)\nprint(new_numbers)`, `[10, 20, 30]\n[10, 20, 30, 40]`, [
            'The `copy()` method creates a separate outer list. Adding `40` to `new_numbers` does not change the original list.',
            'Note: A shallow copy does not independently copy nested mutable objects.'
        ]
    )]
}, {
    ...TD('Built-in Functions Used with Lists', 'Aside from list methods, Python provides built-in functions that operate on lists.'), 
    lists: [TDSCOE(
        '`len()`', 'Returns the number of elements.', `len(list_name)`,
        `numbers = [10, 20, 30, 40, 50]\n\nprint(len(numbers))`,`5`, 'There are five elements in the list.'
    ), TDSCOE(
        '`max()`', 'Returns the largest element.', `max(list_name)`,
        `numbers = [10, 50, 20, 40, 30]\n\nprint(max(numbers))`, `50`, '`max()` returns the largest value'
    ), TDSCOE(
        '`min()`', 'Returns the smallest element.', `min(list_name)`,
        `numbers = [10, 50, 20, 40, 30]\n\nprint(min(numbers))`,`10`,'`min()` returns the smallest.'
    ), TDSCOE(
        '`sum()`', 'Returns the sum of numeric elements.', `sum(list_name)`,
        `numbers = [10, 20, 30, 40]\n\nprint(sum(numbers))`, `100`, 'The function adds all the numeric elements together.'
    ), TDSCOE(
        '`sorted()`', 'Returns a new sorted list.', `sorted(list_name)`,
        `numbers = [40, 10, 30, 20]\n\nresult = sorted(numbers)\nprint(result)\nprint(numbers)`, `[10, 20, 30, 40]
[40, 10, 30, 20]`,'`sorted()` returns a new sorted list without changing the original list.'
    ), TDSCOE(
        '`list()`', 'Creates a list from an iterable.', `list(iterable)`,
        ``,``,''
    ), TDSCOE(
        '`any()`', 'Returns `True` if at least one element is truthy.', `any(list_name)`,
        `numbers = [True, False, True]\n\nprint(any(numbers))`, `True`, '`any()` returns `True` because at least one element is `True`.'
    ), TDSCOE(
        '`all()`', 'Returns `True` if all elements are truthy.', `all(list_name)`,
        `numbers = [True, False, True]\n\nprint(all(numbers))`, `False`, '`all()` returns `False` because not all elements are `True`.'
    )]
}, {
    ...TD('Python List Operators', 'Python supports several operators for working with lists.'), lists: [TDSCOE(
        'A. Concatenation (`+`)', 'Combines two or more lists into one list.', `new_list = list1 + list2`,
        `list1 = [1, 2, 3]\nlist2 = [4, 5, 6]\n\nresult = list1 + list2\nprint(result)`,`[1, 2, 3, 4, 5, 6]`,'The `+` operator joins the elements of both lists into a new list.'
    ), TDSCOE(
        'B. Repetition (`*`)', 'Repeats the elements of a list a specified number of times.', `new_list = list_name * number`,
        `numbers = [1, 2]result = numbers * 3print(result)`, `[1, 2, 1, 2, 1, 2]`, 'The `*` operator repeats the original list three times.'
    ), TDSCOE(
        'C. Membership (`in`)', 'Checks whether a specified element exists in a list.', `element in list_name`,
        `fruits = ["Apple", "Banana", "Orange"]\n\nprint("Banana" in fruits)\nprint("Mango" in fruits)`,`True\nFalse`,'`"Banana"` exists in the list, while `"Mango"` does not.'
    ), TDSCOE(
        'D. Non-membership (`not in`)', 'Checks whether an element does not exist in a list.', `element not in list_name`,
        `fruits = ["Apple", "Banana", "Orange"]\n\nprint("Mango" not in fruits)\nprint("Apple" not in fruits)`,`True\nFalse`,'`"Mango"` is not present, so the first expression returns `True`.'
    )]
}, {
    ...TD('Iterating Through Python Lists', 'Iteration means accessing or processing list elements one at a time.'), lists: [TDSCOE(
        'A. Using a `for` Loop', 'A `for` loop executes a block of code for every element in a list.', 'for variable in list_name:\n    statement',
        `fruits = ["Apple", "Banana", "Orange"]\n\nfor fruit in fruits:\n    print(fruit)`, `Apple\nBanana\nOrange`, `The loop accesses each fruit individually and displays it.`
    ), TDSCOE(
        'B. Using a `for` Loop with `range()`', 'Uses numerical index positions to access list elements.', 'for index in range(len(list_name)):\n    print(list_name[index])',
        `fruits = ["Apple", "Banana", "Orange"]\n\nfor i in range(len(fruits)):\n    print(i, fruits[i])`, `0 Apple\n1 Banana\n2 Orange`, [
            '`len(fruits)` returns `3`.',
            '`range(3)` generates `0`, `1`, and `2`.',
            '`fruits[i]` accesses each element through its index.'
        ]
    ), TDSCOE(
        'C. Using `enumerate()`', 'Returns both the index and value of each element during iteration.', 'for index, value in enumerate(list_name):\n    statement',
        `fruits = ["Apple", "Banana", "Orange"]\n\nfor index, fruit in enumerate(fruits):\n    print(index, fruit)`, `0 Apple\n1 Banana\n2 Orange`, 
        'The `enumerate()` function provides the index and corresponding element without requiring a separate index counter.'
    )]
}, {
    ...TDSCOE(
        'Nested Python Lists', 'A nested list is a list that contains one or more lists as its elements. It is useful for organizing data into rows and columns.', 'list_name = [\n    [element1, element2],\n    [element3, element4]\n]',
        `students = [\n    ["John", 90],\n    ["Mary", 95],\n    ["Peter", 85]]\n\nprint(students)\nprint(students[0])\nprint(students[0][1])`, `[['John', 90], ['Mary', 95], ['Peter', 85]]\n['John', 90]\n90`, [
            '`students` contains three inner lists.',
            '`students[0]` retrieves the first inner list.',
            '`students[0][1]` retrieves the second element of the first inner list, which is `90`.'
        ]
    ), ...table(
        ['Syntax', 'Meaning', 'Result'], [
        ['`students[0]`', 'First inner list', '`[\'John\', 90]`'],
        ['`students[1]`', 'Second inner list', '`[\'Mary\', 95]`'],
        ['`students[0][0]`', 'First student\'s name', '`John`'],
        ['`students[1][1]`', 'Second student\'s grade', '`95`']], null, 'Accessing Nested List Elements')
}, TDE('List Comprehension', 'List comprehension is a shorter way of creating a new list using an expression and an iterable. It can also include conditions to filter elements.', [{
        ...syntax('new_list = [expression for item in iterable]', [
            '**`new_list`** - Variable that stores the new list.',
            '**`expression`** - Value or operation applied to each item.',
            '**`for`** - Begins the iteration.',
            '**`item`** - Current element being processed.',
            '**`iterable`** - Collection being processed.'
        ]), description: 'Creating a List of Numbers', ...codeExample(`numbers = [x for x in range(1, 6)]print(numbers)`),
        ...codeExample(`[1, 2, 3, 4, 5]`, 'The `range(1, 6)` function generates numbers from `1` to `5`. List comprehension stores these numbers in a new list.')
    }, {
        ...codeExample('squares = [x**2 for x in range(1, 6)]\n\nprint(squares)', null, 'Squaring Numbers'),
        ...outputExample('[1, 4, 9, 16, 25]', 'The expression `x**2` squares each number before adding it to the new list.')
    }, {
        description: 'List Comprehension with Conditions',
        ...syntax('new_list = [expression for item in iterable if condition]'),
        ...codeExample(`numbers = [1, 2, 3, 4, 5, 6]\n\neven_numbers = [x for x in numbers if x % 2 == 0]\n\nprint(even_numbers)`, [
            '`x % 2` calculates the remainder after division by `2`.',
            '`== 0` checks whether the remainder is zero.'
        ]), ...outputExample(`[2, 4, 6]`, 'Only even numbers satisfy the condition and are included in the new list.')
    }]
), {
    ...TD('Important Differences Between Python List Methods and Functions', 'It is important to understand that list methods and built-in functions do not always behave the same way.'), 
    ...table(
        ['List Method / Function', 'Purpose', 'Modifies Original List?'],
        [['`append()`', 'Adds one element', 'Yes'], ['`extend()`', 'Adds multiple elements', 'Yes'], ['`insert()`', 'Inserts an element', 'Yes'], ['`remove()`', 'Removes a specified value', 'Yes'],
        ['`pop()`', 'Removes and returns an element', 'Yes'], ['`clear()`', 'Removes all elements', 'Yes'], ['`sort()`', 'Sorts list elements', 'Yes'], ['`reverse()`', 'Reverses element order', 'Yes'],
        ['`copy()`', 'Creates a shallow copy', 'No'], ['`sorted()`', 'Returns a sorted list', 'No'], ['`len()`', 'Counts elements', 'No'], ['`sum()`', 'Adds numeric elements', 'No'],
        ['`max()`', 'Finds the largest element', 'No'], ['`min()`', 'Finds the smallest element', 'No']],
        '**Important reminder:** Methods such as `append()`, `sort()`, and `reverse()` modify the original list and return `None`. Do not assign their return values back to the list.'
    ), lists: [{example: {
        ...codeExample(`numbers = [3, 1, 2]\n\nresult = numbers.sort()\nprint(numbers)\nprint(result)`),
        ...outputExample(`[1, 2, 3]\nNone`)
    }}]
}, {
    ...TD('Common Python List Errors', 'Understanding common errors helps prevent problems when working with lists.'), lists: [
    TDE('A. IndexError', 'Occurs when attempting to access an index that does not exist in the list.', {
        ...codeExample('fruits = ["Apple", "Banana"]\n\nprint(fruits[5])'),
        ...outputExample('IndexError: list index out of range', 'The list only has indexes `0` and `1`. Index `5` does not exist.')
    }), TDE('B. ValueError', 'Occurs when attempting to remove or find a value that does not exist in the list.',  {
        ...codeExample('fruits = ["Apple", "Banana"]\n\nfruits.remove("Orange")'),
        ...outputExample('ValueError: list.remove(x): x not in list', 'The value `"Orange"` is not present in the list, so Python cannot remove it.')
    }), TDE('C. TypeError', 'Occurs when an operation is performed using an inappropriate data type.',  {
        ...codeExample('numbers = [10, 20, 30]\n\nprint(numbers + 5)'),
        ...outputExample('TypeError: can only concatenate list (not "int") to list', 'Python cannot concatenate a list and an integer directly. Both operands of list concatenation must be lists.')
    })]
}, {
    ...TD('Complete Python List Program Example', '**Scenario:** Create a student grade management program that stores student grades, calculates their average, and identifies the highest and lowest grades.'), example: {
        ...codeExample(`# Create a list of student grades
grades = [90, 85, 95, 80, 88]

# Display all gradesprint("Student Grades:", grades)
# Count the number of grade
sprint("Number of Students:", len(grades))

# Calculate the totaltotal = sum(grades)
print("Total Grades:", total)

# Calculate the average
average = total / len(grades)
print("Average Grade:", average)

# Find the highest grade
print("Highest Grade:", max(grades))

# Find the lowest grade
print("Lowest Grade:", min(grades))

# Sort the grades
grades.sort()
print("Sorted Grades:", grades)

# Add a new grade
grades.append(92)
print("Updated Grades:", grades)`, [
    '`grades = [90, 85, 95, 80, 88]` creates a list containing five student grades.',
    '`print()` displays the list.',
    '`len(grades)` counts the number of students.',
    '`sum(grades)` calculates the total of all grades.',
    '`average = total / len(grades)` calculates the average.',
    '`max(grades)` identifies the highest grade.',
    '`min(grades)` identifies the lowest grade.',
    '`grades.sort()` arranges the grades in ascending order.',
    '`grades.append(92)` adds another grade to the end of the list.'
]),
        ...outputExample(`Student Grades: [90, 85, 95, 80, 88]
Number of Students: 5
Total Grades: 438
Average Grade: 87.6
Highest Grade: 95
Lowest Grade: 80
Sorted Grades: [80, 85, 88, 90, 95]
Updated Grades: [80, 85, 88, 90, 95, 92]`, '**Final result:** The program demonstrates how Python lists can store, retrieve, calculate, organize, and update information.'),
    }
}, {
    ...TD('Python Lists Cheat Sheet – Syntax Summary', 'This section provides a quick reference to the most important Python list syntaxes.'), ...table(
    ['Operation', 'Syntax'],
    [['Create a list', 'items = [1, 2, 3]'], ['Create an empty list', 'items = []'], ['Use list constructor', 'items = list()'],
    ['Access an element', 'items[0]'], ['Negative indexing', 'items[-1]'], ['Slice a list', 'items[1:4]'],
    ['Change an element', 'items[0] = 100'], ['Add one element', 'items.append(4)'], ['Add multiple elements', 'items.extend([5, 6])'],
    ['Insert an element', 'items.insert(1, 50)'], ['Remove a value', 'items.remove(2)'], ['Remove by index', 'items.pop(0)'],
    ['Clear a list', 'items.clear()'], ['Find an index', 'items.index(3)'], ['Count an element', 'items.count(2)'],
    ['Sort ascending', 'items.sort()'], ['Sort descending', 'items.sort(reverse=True)'], ['Reverse a list', 'items.reverse()'],
    ['Copy a list', 'new_items = items.copy()'], ['Count elements', 'len(items)'], ['Find maximum', 'max(items)'],
    ['Find minimum', 'min(items)'], ['Calculate sum', 'sum(items)'], ['Create sorted copy', 'sorted(items)'],
    ['Check membership', '3 in items'], ['Concatenate lists', 'list1 + list2'], ['Repeat elements', 'items * 2'],
    ['Iterate through list', 'for item in items:'], ['List comprehension', '[x for x in items]']])
}, {
    ...TD('Python Lists vs. Python Tuples', 'Lists and tuples are both Python sequence data types, but they have different characteristics.'),
    ...table(
    ['Feature', 'Lists', 'Tuples'],
    [['Definition', 'Mutable collection', 'Immutable collection'],
    ['Syntax', '[1, 2, 3]', '(1, 2, 3)'],
    ['Modification', 'Elements can be changed', 'Elements cannot be reassigned'],
    ['Ordering', 'Ordered', 'Ordered'],
    ['Duplicates', 'Allowed', 'Allowed'],
    ['Indexing', 'Supported', 'Supported'],
    ['Slicing', 'Supported', 'Supported'],
    ['Common use', 'Data that changes', 'Data that should remain fixed']]), lists: [{examples: [
        {
            description: 'List', ...codeExample(`numbers = [10, 20, 30]\n\nnumbers[0] = 50\nprint(numbers)`),
            ...outputExample(`[50, 20, 30]`)
        }, {
            description: 'Tuple', ...codeExample(`numbers = (10, 20, 30)\n\nnumbers[0] = 50`),
            ...outputExample(`TypeError: 'tuple' object does not support item assignment`),
            explanation: 'A list allows modification of its elements, while a tuple does not allow reassignment of its individual elements.'
        }
    ]}]
}, keyTakeways([
    'A Python list is an ordered and mutable collection of elements.',
    'Lists use square brackets `[]`.',
    'Lists support different data types and duplicate values.',
    'Indexing starts at `0`.',
    'Negative indexing accesses elements from the end.',
    'Slicing retrieves a portion of a list.',
    '`append()` adds one element.',
    '`extend()` adds multiple elements.',
    '`insert()` adds an element at a specified position.',
    '`remove()` and `pop()` remove elements.',
    '`sort()` arranges elements in order.',
    '`reverse()` reverses the current order.',
    '`len()`, `sum()`, `max()`, and `min()` are useful built-in functions.',
    'Loops allow programmers to process list elements individually.',
    'List comprehension provides a concise way to create lists.',
    'Nested lists organize data into multiple levels.'
]), links([
    '[Python Official Tutorial – Introduction to Lists](https://docs.python.org/3/tutorial/introduction.html?highlight=precedence+operators\&utm_source=chatgpt.com) – Basic list definitions, indexing, slicing, and operations.',
    '[Python Official Tutorial – Data Structures](https://docs.python.org/3/tutorial/datastructures.html?highlight=tuples\&utm_source=chatgpt.com) – List methods and manipulation.',
    '[Python Official Documentation – Built-in Types](https://docs.python.org/3.12/library/stdtypes.html?highlight=range\&utm_source=chatgpt.com) – List construction and built-in operations.',
    '[Python Official Documentation – Data Model](https://docs.python.org/3/reference/datamodel.html?utm_source=chatgpt.com) – Sequence indexing and slicing.',
    '[Python Official Tutorial – Tuples and Sequences](https://docs.python.org/3/tutorial/datastructures.html?highlight=dictionary\&utm_source=chatgpt.com) – Comparison of lists and tuples.'
])]