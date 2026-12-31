import { type Components } from "../../../../components/Documentation"
import { code, codeExample, java, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaArrays: Components[] = [TDE('What are Java Arrays?', [
    'A **Java Array** is a data structure that stores multiple values of the same data type in a single variable. Each value is stored in an individual position called an **element**, and each element can be accessed using its numerical position called an **index**.',
    'An array allows programmers to organize and manage multiple related values without declaring a separate variable for each value.',
    'According to Oracle\'s Java documentation, an array is an object that holds a fixed number of values of a single type. Its length is established when it is created and cannot be changed afterward.'
    ], {
        codeExamples: [
            code(`int number1 = 10;\nint number2 = 20;\nint number3 = 30;\nint number4 = 40;\nint number5 = 50;`, null, 'Instead of declaring five separate variables'),
            code(`int[] numbers = {10, 20, 30, 40, 50};`, [
                '`int` specifies the data type.', 'indicates that the variable is an array.',
                '`numbers` is the array name.', '`{10, 20, 30, 40, 50}` contains the five elements.'
            ], 'You can store all five values in one array'),
        ], explanation: 'Instead of managing five separate variables, the programmer can access all five values through the `numbers` array.'
    }
), {...TD('Characteristics of Java Arrays', [
    '**Fixed Size** – An array has a fixed length after it is created.',
    '**Same Data Type** – All elements must be compatible with the declared component type.',
    '**Zero-Based Indexing** – The first element starts at index `0`.',
    '**Contiguous Indexing** – Elements are accessed through consecutive numerical indexes.',
    '**Object-Based** – Arrays are objects in Java.',
    '**Direct Element Access** – Elements can be accessed using their indexes.',
    '**Built-in Length Property** – The `.length` property determines the number of elements.',
    '**Multidimensional Support** – Java supports arrays containing other arrays, such as two-dimensional and three-dimensional arrays.'
    ]), definition: 'The following are the important characteristics of Java arrays'
}, {
    ...TD('Syntax of Java Arrays', 'There are several ways to declare, create, and initialize an array in Java.'), lists: [
        TDE('A. Array Declaration', 'Array declaration is the process of defining an array variable by specifying its data type and name.', {
            ...syntax(`dataType[] arrayName;`),
            ...codeExample(`int[] numbers;`, [
                '**`int`** - Specifies the data type of the elements.',
                '**`[]`** - Indicates that the variable is an array.',
                '**`numbers`** - The name of the array variable.',
                '**`;`** - Terminates the Java statement.'
            ]), explanations: [
                'The statement declares an array variable named `numbers` that can refer to an integer array.',
                'However, it does not create the actual array. The variable must be initialized before it can be used.'
            ]
        }), {...TDE('B. Array Creation', 'Array creation is the process of allocating memory for an array and specifying its number of elements using the `new` keyword.', {
            ...syntax(`arrayName = new dataType[size];`),
            ...codeExample(`int[] numbers;\n\nnumbers = new int[5];`, [
                '**`numbers`** - The array variable. ',
                '**`=`** - Assignment operator.',
                '**`new`** - Creates a new array object.',
                '**`int`** - Specifies the element data type.',
                '**`[5]`** - Specifies the array size of five elements.'
            ]), ...outputExample(`| Value |  0  |  0  |  0  |  0  |  0  |
|-------|-----|-----|-----|-----|-----|
| Index |  0  |  1  |  2  |  3  |  4  |`, 'Five elements, each initially containing 0.'),
            explanations: [
                'The statement creates an integer array with five available positions.',
                'Since no values have been assigned, Java automatically initializes the integer elements to `0`.'
            ]
        })
    }, {...TDE('C. Array Initialization', 'Array initialization is the process of assigning values to the elements of an array.', {
            ...syntax(`dataType[] arrayName = {value1, value2, value3};`),
            ...codeExample(`int[] numbers = {10, 20, 30, 40, 50};`, [
                '**`int`** - Data type of the elements.',
                '**`[]`** - Indicates an array.',
                '**`numbers`** - Array variable name.',
                '**`=`** - Assignment operator.',
                '**`{ }`** - Encloses the initial values.',
                '**`10, 20, 30, 40, 50`** - Values stored in the array'
            ]), explanation: 'The array contains five integer elements. Java automatically determines the array length based on the number of supplied values.'
        })
    }, {...TDE('D. Accessing Array Elements', 'Array element access is the process of retrieving a particular value from an array using its index.', {
            ...syntax(`arrayName[index];`),
            ...codeExample(`int[] numbers = {10, 20, 30, 40, 50};\n\nSystem.out.println(numbers[0]);\nSystem.out.println(numbers[2]);\nSystem.out.println(numbers[4]);`), 
            outputExamples: [
                output(`10\n30\n50`, [
                    '`numbers[0]` retrieves the first element.',
                    '`numbers[2]` retrieves the third element.',
                    '`numbers[4]` retrieves the fifth element.',
                    '**Note:** Java array indexes begin at `0`, not `1`.'
                ]), output(`| Value |  10 |  20 |  30 |  40 |  50 |
|-------|-----|-----|-----|-----|-----|
| Index |  0  |  1  |  2  |  3  |  4  |`, 'First index = 0; last index = length − 1.', '`int[] numbers = {10, 20, 30, 40, 50};`')
            ]
        })
    }, {...TDE('E. Updating Array Elements', 'Updating an array element means changing the value stored at a particular index.', {
            ...syntax(`arrayName[index] = newValue;`),
            ...codeExample(`int[] numbers = {10, 20, 30, 40, 50};\n\nnumbers[2] = 100;\n\nSystem.out.println(numbers[2]);`, [
                '`numbers[2]` identifies the third element.',
                '`=` assigns a new value.',
                '`100` replaces the previous value of `30`.'
            ]), ...outputExample(`100`, 'The updated array becomes: **`10 20 100 40 50`**')
        })
    }, {...TDE('F. Finding the Length of an Array', 'The `length` property determines the total number of elements contained in an array.', {
            ...syntax(`arrayName.length;`),
            ...codeExample(`int[] numbers = {10, 20, 30, 40, 50};\n\nSystem.out.println(numbers.length);`), 
            ...outputExample(`5`, [
                'The array contains five elements, so `numbers.length` returns `5`.',
                '**Important:** `length` is a property, not a method. Therefore, write `.length`, not `.length()`.'
            ])
        })
    }, {...TDE('G. Traversing an Array Using a For Loop', 'Array traversal is the process of visiting each element of an array, usually to display or process its values.', {
            ...syntax(`for (int i = 0; i < arrayName.length; i++) {\n    // Statements\n}`),
            ...codeExample(`int[] numbers = {10, 20, 30, 40, 50};\n\nfor (int i = 0; i < numbers.length; i++) {\n    System.out.println(numbers[i]);\n}`, [
                '**`for`** - Starts the loop.',
                '**`int i = 0`** - Initializes the index variable at zero.',
                '**`i < numbers.length`** - Continues while the index is less than the array length.',
                '**`i++`** - Increases the index by one after each iteration.',
                '**`numbers[i]`** - Retrieves the current array element.',
                '**`System.out.println()`** - Displays the element.'
            ]), ...outputExample(`10\n20\n30\n40\n50`, 'The loop repeats until every element has been accessed.')
        })
    }, {...TDE('H. Traversing an Array Using an Enhanced For Loop', 'An enhanced for loop, also called a *for-each loop*, provides a simpler way to access every element of an array without manually managing its index.', {
            ...syntax(`for (dataType variable : arrayName) {\n    // Statements\n}`),
            ...codeExample(`int[] numbers = {10, 20, 30, 40, 50};\n\nfor (int number : numbers) {\n    System.out.println(number);\n}`, [
                '`for` starts the loop.',
                '`int` specifies the element data type.',
                '`number` is the temporary variable holding the current element.',
                '`:` separates the variable from the array.',
                '`numbers` is the array being traversed.'
            ]), ...outputExample(`10\n20\n30\n40\n50`, 'The loop automatically visits each element from beginning to end.')
        }), ...table(
        ['Regular for loop', 'Enhanced for loop'],
        [['Uses an index variable.', 'Uses an element variable.'],
        ['Can access elements by index.', 'Directly retrieves each element.'],
        ['Useful when modifying elements by index.', 'Useful for simple traversal.'],
        ['Requires a loop condition.', 'Automatically handles traversal.']], null, 'Difference between the two loops')
    }, {...TDE('I. Sorting an Array', [
            'Sorting is the process of arranging array elements in a particular order, such as ascending or descending order.',
            'Java provides the `Arrays.sort()` method through the `java.util.Arrays` class.'
        ], {
            ...syntax(`Arrays.sort(arrayName);`),
            ...codeExample(java(`int[] numbers = {50, 10, 40, 20, 30};\n
\t\tArrays.sort(numbers);\n
\t\tSystem.out.println(Arrays.toString(numbers));`, 'import java.util.Arrays;'), [
                '`import java.util.Arrays;` imports the Arrays utility class.',
                '`Arrays.sort(numbers)` arranges the elements in ascending order.',
                '`Arrays.toString(numbers)` converts the array into a readable string representation.',
                '`System.out.println()` displays the sorted array.'
            ]), ...outputExample(`[10, 20, 30, 40, 50]`)
        })
    }, {...TDE('J. Searching an Array', [
            'Searching is the process of locating a particular element within an array.',
            'Java provides `Arrays.binarySearch()` for searching sorted arrays.'
        ], {
            ...syntax(`Arrays.binarySearch(arrayName, searchValue);`),
            ...codeExample(java(`int[] numbers = {10, 20, 30, 40, 50};\n
\t\tint index = Arrays.binarySearch(numbers, 30);\n
\t\tSystem.out.println(index);`, 'import java.util.Arrays;'), ), ...outputExample(`2`, [
                '`numbers` is the sorted array.',
                '`30` is the value being searched for.',
                '`binarySearch()` searches for the specified value.',
                '`2` is the index where the value is found.',
                '**Important:** The array must be sorted before using `binarySearch()` for reliable results. If the value is not found, the method returns a negative value indicating its insertion point.'
            ])
        })
    }]
}, {
    ...TD('Types of Java Arrays', 'Java arrays can be classified according to their dimensions.'), lists: [{
        ...TDE('A. One-Dimensional Array (1D Array)', 'A one-dimensional array is an array that stores elements in a single sequence or list. Each element is accessed using one index.', {
            ...syntax(`dataType[] arrayName = new dataType[size];`),
            ...codeExample(java(`int[] grades = {85, 90, 95, 88, 92};\n
        for (int i = 0; i < grades.length; i++) {
            System.out.println(grades[i]);
        }`)), outputExamples: [
            output(`85\n90\n95\n88\n92`, 'The `grades` array stores five integer values. The loop accesses and displays each value using its corresponding index.'),
            output(`| Value |  85 |  90 |  95 |  88 |  92 |
|-------|-----|-----|-----|-----|-----|
| Index |  0  |  1  |  2  |  3  |  4  |`, 'One row of elements accessed using one index.', 'Visual Representation')
        ]
        })
    }, {...TDE('B. Two-Dimensional Array (2D Array)', 'A two-dimensional array is an array of arrays that organizes data into rows and columns. Each element is accessed using two indexes: one for the row and another for the column.', {
            ...syntax(`dataType[][] arrayName = new dataType[rows][columns];`),
            ...codeExample(java(`int[][] numbers = {
            {10, 20, 30},
            {40, 50, 60},
            {70, 80, 90}
        };\n
        System.out.println(numbers[0][1]);
        System.out.println(numbers[2][2]);`), ), outputExamples: [
            output(`20\n90`, [
                '`numbers[0][1]` accesses row 0, column 1, which contains `20`.',
                '`numbers[2][2]` accesses row 2, column 2, which contains `90`.',
            ]), output(`|-------|--------|--------|--------|
|       |  Col 0 |  Col 1 |  Col 2 |
|-------|--------|--------|--------|
| Row 0 |  10    |  20    |  30    |
|-------|--------|--------|--------|
| Row 1 |  40    |  50    |  60    |
|-------|--------|--------|--------|
| Row 2 |  70    |  80    |  90    |
|-------|--------|--------|--------|`, '3 rows, 3 columns', 'Visual representation')
        ]
        })
    }, {...TDE('C. Three-Dimensional Array (3D Array)', 'A three-dimensional array is an array of two-dimensional arrays. It organizes information into multiple layers, rows, and columns.', {
            ...syntax(`dataType[][][] arrayName =\n    new dataType[layers][rows][columns];`),
            ...codeExample(java(`int[][][] numbers = {
\t\t\t{
\t\t\t\t{1, 2},
\t\t\t\t{3, 4}
\t\t\t},
\t\t\t{
\t\t\t\t{5, 6},
\t\t\t\t{7, 8}
\t\t\t}
\t\t};\n
\t\tSystem.out.println(numbers[0][1][0]);
\t\tSystem.out.println(numbers[1][0][1]);`)), outputExamples: [
                output(`3\n6`, [
                    '`numbers[0][1][0]` accesses layer 0, row 1, column 0, which contains `3`.',
                    '`numbers[1][0][1]` accesses layer 1, row 0, column 1, which contains `6`.'
                ]), output(`      Layer 0 (back)              Layer 1 (front)            
    +-------+-------+            +-------+-------+
    |   1   |   2   |            |   5   |   6   |
    +-------+-------+   =====>   +-------+-------+
    |   3   |   4   |            |   7   |   8   |
    +-------+-------+            +-------+-------+`, [
                    'Each layer contains a two-dimensional array with two rows and two columns.',
                    'Java also allows arrays with different row lengths, known as *jagged arrays*. This is possible because a multidimensional Java array is actually an array whose elements can refer to other arrays.'
                ], 'Visual representation')
            ]
        })
    }, {...TDE('D. Jagged Array', 'A jagged array is a multidimensional array in which each row can contain a different number of elements.', {
            ...syntax(`dataType[][] arrayName = {\n    {values},\n    {values},\n    {values}\n};`),
            ...codeExample(java(`int[][] numbers = {
            {10, 20},
            {30, 40, 50},
            {60}
        };

        System.out.println(numbers[0].length);
        System.out.println(numbers[1].length);
        System.out.println(numbers[2].length);`), [
                'The first row contains two elements.',
                'The second row contains three elements.',
                'The third row contains one element.'
            ]), ...outputExample(`2\n3\n1`, 'Unlike a regular rectangular array, a jagged array does not require every row to have the same number of columns.')
        })
    }]
}, {
    ...TDList('Java Array Data Types', 'Java arrays can store primitive data types and reference types.', [{
        ...TDE('A. Arrays Using Primitive Data Types', 'Primitive type arrays store values belonging to Java\'s eight primitive data types.', {
            ...codeExample(`int[] ages = {18, 20, 22};
        double[] prices = {10.50, 20.75, 30.25};
        char[] letters = {'A', 'B', 'C'};
        boolean[] answers = {true, false, true};\n
        System.out.println(ages[0]);
        System.out.println(prices[1]);
        System.out.println(letters[2]);
        System.out.println(answers[0]);`),
            ...outputExample(`18\n20.75\nC\ntrue`, 'Each array stores values of its declared data type. For example, `ages` stores integers, `prices` stores decimal numbers, and `letters` stores characters.')
        }), ...table(
        ['Data type', 'Description', 'Example values'],
        [['byte', 'Small whole numbers', '10, 20, 30'],
        ['short', 'Short whole numbers', '100, 200'],
        ['int', 'Whole numbers', '10, 20, 30'],
        ['long', 'Large whole numbers', '100000L'],
        ['float', 'Decimal numbers', '10.5f'],
        ['double', 'Double-precision decimal numbers', '20.75'],
        ['char', 'Single characters', "'A', 'B'"],
        ['boolean', 'True or false values', 'true, false']])
    }, {
        ...TDE('B. Arrays Using Reference Data Types', 'Reference type arrays store references to objects, such as `String` objects and instances of user-defined classes.', {
            ...codeExample(java(`String[] names = { "John", "Mary", "Peter" };\n\n\t\tSystem.out.println(names[0]);\n\t\tSystem.out.println(names[1]);\n\t\tSystem.out.println(names[2]);`)),
            ...outputExample(`John\nMary\nPeter`, 'The `String[]` declaration creates an array that can hold references to String objects. Each element contains a person\'s name.')
        })
    }])
}, {
    ...TDE('Default Values of Java Arrays', 'Default values are automatically assigned to array elements when an array is created using the `new` keyword without explicitly providing initial values.', {
        ...codeExample(java(`int[] numbers = new int[3];
\t\tString[] names = new String[3];
\t\tboolean[] answers = new boolean[3];\n
\t\tSystem.out.println(numbers[0]);
\t\tSystem.out.println(names[0]);
\t\tSystem.out.println(answers[0]);`)),
        ...outputExample(`0\nnull\nfalse`, [
            '`numbers[0]` contains the default integer value `0`.',
            '`names[0]` contains `null` because it is a reference type.',
            '`answers[0]` contains `false` because it is a Boolean array.'
        ]), explanation: 'Note that these default values apply to array elements. Local variables that have not been initialized cannot be used.'
    }),
    ...table(
        ['Data type', 'Default value'],
        [['byte', '0'], ['short', '0'], ['int', '0'], ['long', '0L'], ['float', '0.0f'], ['double', '0.0'],
        ['char', "'\\u0000'"], ['boolean', 'false'], ['Reference types (including String)', 'null']]
    )
}, TDList('Important Java Array Utility Methods', [
    'Java provides the `java.util.Arrays` class, which contains useful methods for manipulating and examining arrays.',
    'First, import the class: **`import java.util.Arrays;`**',
    'Here are some commonly used methods:'
    ], [TDSCOE('A. `Arrays.toString()`', 'Converts a one-dimensional array into a readable String representation.',
        `Arrays.toString(arrayName);`, java(`int[] numbers = {10, 20, 30};\n\n\t\tSystem.out.println(Arrays.toString(numbers));`, 'import java.util.Arrays;'),
        `[10, 20, 30]`, 'Displays the array elements in a readable format, including square brackets and commas.'
    ), TDSCOE('B. `Arrays.sort()`', 'Sorts array elements in ascending order.',
        `Arrays.sort(arrayName);`, `int[] numbers = {40, 10, 30, 20};\n
Arrays.sort(numbers);\n
System.out.println(Arrays.toString(numbers));`,
        `[10, 20, 30, 40]`, 'Arranges the array elements from smallest to largest.'
    ), TDSCOE('C. `Arrays.equals()`', 'Compares two arrays to determine whether they contain equal elements in the same order.',
        `Arrays.equals(array1, array2);`, `int[] first = {10, 20, 30};
int[] second = {10, 20, 30};\n
System.out.println(Arrays.equals(first, second));`,
        `true`, 'Both arrays contain the same elements in the same order, so the method returns `true`.'
    ), TDSCOE('D. `Arrays.fill()`', 'Assigns the same specified value to every element of an array.',
        `Arrays.fill(arrayName, value);`, `int[] numbers = new int[5];\n
        Arrays.fill(numbers, 10);\n
        System.out.println(Arrays.toString(numbers));`,
        `[10, 10, 10, 10, 10]`, 'The `fill()` method assigns `10` to all five elements.'
    ), TDSCOE('E. `Arrays.copyOf()`', 'Creates a new array by copying elements from an existing array.',
        `Arrays.copyOf(originalArray, newLength);`, java(`int[] original = {10, 20, 30};\n
        int[] copy = Arrays.copyOf(original, 5);\n
        System.out.println(Arrays.toString(copy));`, 'import java.util.Arrays;'),
        `[10, 20, 30, 0, 0]`, [
            '`original` contains three elements.',
            '`5` specifies the new array length.',
            'The first three values are copied.',
            'The remaining two positions receive the default integer value `0`.'
        ]
    ), TDSCOE('F. `Arrays.binarySearch()`', 'Searches for an element in a sorted array using the binary search algorithm.',
        `Arrays.binarySearch(arrayName, value);`, `int[] numbers = {10, 20, 30, 40, 50};\n
int result = Arrays.binarySearch(numbers, 40);\n
System.out.println(result);`,
        `3`, 'The value `40` is located at index `3`.'
    ), TDSCOE('G. `Arrays.deepToString()`', 'Converts a multidimensional array into a readable String representation, including its nested elements.',
        `Arrays.deepToString(arrayName);`, java(`int[][] numbers = {
\t\t\t{10, 20},
\t\t\t{30, 40}
\t\t};\n
\t\tSystem.out.println(Arrays.deepToString(numbers));`, 'import java.util.Arrays;'),
        `[[10, 20], [30, 40]]`, 'Unlike `toString()`, `deepToString()` displays the contents of nested arrays rather than their object reference representations.'
    ), table(
        ['Method', 'Purpose'],
        [['Arrays.toString()', 'Displays a one-dimensional array.'],
        ['Arrays.sort()', 'Sorts array elements.'],
        ['Arrays.equals()', 'Compares two arrays.'],
        ['Arrays.fill()', 'Fills an array with a value.'],
        ['Arrays.copyOf()', 'Copies an array.'],
        ['Arrays.binarySearch()', 'Searches a sorted array.'],
        ['Arrays.deepToString()', 'Displays nested array contents.']], null, 'Array Utility Methods Summary'
    )]
), TDList('Common Java Array Errors', 'Understanding array errors helps prevent mistakes when accessing and manipulating array elements.', [
    TDE('A. ArrayIndexOutOfBoundsException', 'An error that occurs when a program attempts to access an array index that is outside its valid range.', [{
        ...codeExample(java(`int[] numbers = {10, 20, 30};\n\n\t\tSystem.out.println(numbers[5]);`)),
        ...outputExample(`Exception in thread "main"\njava.lang.ArrayIndexOutOfBoundsException:\nIndex 5 out of bounds for length 3`, [
            'The array contains only three elements, so its valid indexes are `0`, `1`, and `2`.',
            'The program attempts to access index `5`, which does not exist.'
        ]),
    }, {description: 'Solution',
        ...codeExample(`for (int i = 0; i < numbers.length; i++) {\n    System.out.println(numbers[i]);\n}`, 'The loop condition prevents the program from accessing an invalid index.'),
    }]), TDE('B. NullPointerException', 'An exception that occurs when a program attempts to access an array through a reference that currently contains `null`.', [{
        ...codeExample(java(`int[] numbers = null;\n\n\t\tSystem.out.println(numbers[0]);`)),
        ...outputExample(`Exception in thread "main"\njava.lang.NullPointerException`, 'The variable `numbers` does not refer to an actual array object. It contains `null`, so accessing an element causes an exception.'),
    }, {description: 'Solution',
        ...codeExample(`int[] numbers = new int[3];\n\nSystem.out.println(numbers[0]);`),
        ...outputExample(`0`),
    }]), TDE('C. ArrayStoreException', 'A runtime exception that occurs when an incompatible reference-type object is stored in an array.', [{
        ...codeExample(java(`Object[] values = new String[2];\n\n\t\tvalues[0] = "John";\n\n\t\tvalues[1] = 100;`)),
        ...outputExample(`Exception in thread "main"\njava.lang.ArrayStoreException:\njava.lang.Integer`, 'Although the variable is declared as `Object[]`, the actual array object is a `String[]`. Therefore, it cannot accept an `Integer` element.'),
    }, {description: 'Solution',
        ...codeExample(`Object[] values = new String[2];\n\nvalues[0] = "John";\nvalues[1] = "Mary";`, null, 'Use compatible values'),
    }])
]), TDE('Complete Java Array Program', '**Scenario:** A student has five examination scores. The program stores the scores in an array, displays all scores, calculates their total, and determines their average.', {
    ...codeExample(java(`// Declare and initialize array
        int[] grades = {85, 90, 95, 88, 92};\n
        // Initialize total
        int total = 0;\n
        // Display grades and calculate total
        System.out.println("Student Grades:");\n
        for (int i = 0; i < grades.length; i++) {\n
            System.out.println(grades[i]);\n
            total += grades[i];
        }\n
        // Calculate average
        double average = (double) total / grades.length;\n
        // Display results
        System.out.println("Total: " + total);
        System.out.println("Average: " + average);`), [
            '**`int[] grades`** - Declares an integer array.',
            '**`{85, 90, 95, 88, 92}`** - Initializes the array with five grades.',
            '**`int total = 0`** - Initializes the total variable.',
            '**`grades.length`** - Gets the number of elements.',
            '**`grades[i]`** - Retrieves the current grade.',
            '**`total += grades[i]`** - Adds the current grade to the total.',
            '**`(double) total`** - Converts the total into a double for decimal division.',
            '**`total / grades.length`** - Calculates the average.',
            '**`System.out.println()`** - Displays the results.'
        ]),
    ...outputExample(`Student Grades:\n85\n90\n95\n88\n92\nTotal: 450\nAverage: 90.0`, [
        'Total = `85 + 90 + 95 + 88 + 92 = **450**`', // Calculation:
        'Average = `450 / 5 = **90**`',
        'The program demonstrates how arrays can store multiple related values and how loops can process those values efficiently.'
    ])
}), {
    title: 'Java Arrays Cheat Sheet – Quick Reference', ...table(
        ['Operation', 'Syntax'],
        [['Declare an array', 'int[] numbers;'],
        ['Create an array', 'new int[5];'],
        ['Declare and create', 'int[] numbers = new int[5];'],
        ['Initialize an array', 'int[] numbers = {1, 2, 3};'],
        ['Access an element', 'numbers[0];'],
        ['Update an element', 'numbers[0] = 100;'],
        ['Get array length', 'numbers.length;'],
        ['Traverse with for loop', 'for (int i = 0; i < numbers.length; i++)'],
        ['Traverse with for-each', 'for (int n : numbers)'],
        ['Sort an array', 'Arrays.sort(numbers);'],
        ['Search an array', 'Arrays.binarySearch(numbers, 10);'],
        ['Compare arrays', 'Arrays.equals(array1, array2);'],
        ['Fill an array', 'Arrays.fill(numbers, 0);'],
        ['Copy an array', 'Arrays.copyOf(numbers, 5);'],
        ['Display an array', 'Arrays.toString(numbers);'],
        ['Display multidimensional array', 'Arrays.deepToString(numbers);']]
    )
}, {
    title: 'Advantages and Disadvantages of Java Arrays', lists: [TD('Advantages', [
        '**Organized Data:** Stores multiple related values under one variable name.',
        '**Easy Access:** Elements can be retrieved directly using indexes.',
        '**Efficient Traversal:** Loops can process multiple elements conveniently.',
        '**Reduced Code:** Avoids declaring numerous individual variables.',
        '**Multidimensional Storage:** Supports tabular and nested data structures.',
        '**Built-in Utilities:** Java provides methods for sorting, searching, comparing, and copying arrays.',
    ]), TD('Disadvantages', [
        '**Fixed Size:** The length cannot be changed after the array is created.',
        '**Same Component Type:** An array has a specific component type.',
        '**Index Errors:** Invalid indexes can cause runtime exceptions.',
        '**Insertion and Deletion:** Inserting or removing elements in the middle generally requires shifting elements or creating another array.',
        '**Limited Built-in Functionality:** Arrays have fewer built-in manipulation methods than collections such as `ArrayList`.'
    ])]
}, {
    ...TDE('Java Arrays vs. ArrayList', 'Java also provides `ArrayList`, a collection that can grow or shrink as elements are added or removed.', [{
        description: 'Array', 
        ...codeExample(`int[] numbers = {10, 20, 30};\n\nSystem.out.println(numbers[0]);`),
        ...outputExample(`10`)
    }, {description: 'ArrayList',
        ...codeExample(java(`ArrayList<Integer> numbers = new ArrayList<>();\n
\t\tnumbers.add(10);\n\t\tnumbers.add(20);\n\t\tnumbers.add(30);\n
\t\tSystem.out.println(numbers.get(0));`, 'import java.util.ArrayList;')),
        ...outputExample(`10`, 'Both structures can store multiple values. However, arrays have fixed lengths, whereas `ArrayList` supports dynamic resizing.')
    }]), ...table(
        ['Feature', 'Array', 'ArrayList'],[
        ['Size', 'Fixed', 'Dynamically adjustable'],
        ['Data storage', 'Primitive or reference types', 'Objects and wrapper types'],
        ['Access', 'numbers[0]', 'numbers.get(0)'],
        ['Add elements', 'Requires available space or a new array', 'add()'],
        ['Remove elements', 'Requires manual adjustment or copying', 'remove()'],
        ['Length/size', 'length', 'size()'],
        ['Package', 'Built into Java language', 'java.util'],
        ['Performance', 'Generally efficient for direct indexed access', 'Adds collection-management overhead']]
    )
}, keyTakeways([
    'A Java array stores multiple values of the same component type.',
    'Arrays use a single variable name to organize multiple elements.',
    'Array indexes begin at `0`.',
    'The `new` keyword creates an array object.',
    'Array initialization assigns values to its elements.',
    'The `length` property determines the number of elements.',
    'A `for` loop and enhanced `for` loop can traverse arrays.',
    'Java supports one-dimensional, two-dimensional, and multidimensional arrays.',
    'The `Arrays` class provides useful methods for manipulating arrays.',
    'Arrays have fixed lengths, unlike dynamically resizable collections such as `ArrayList`.'
]), links([
    '[Oracle Java Tutorials – Arrays](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html?from=20423\&from_column=20423\&utm_source=chatgpt.com) — Array declarations, creation, initialization, indexing, and multidimensional arrays.',
    '[Dev.java – Creating Arrays in Your Programs](https://dev.java/learn/language/constructs/basics/arrays/?utm_source=chatgpt.com) — Array fundamentals and examples.',
    '[Java Language Specification – Chapter 10: Arrays](https://docs.oracle.com/en/java/javase/27/docs/specs/jls/jls-10.html?utm_source=chatgpt.com) — Formal Java array rules and technical definitions.',
    '[Java Arrays API Documentation](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Arrays.html?utm_source=chatgpt.com) — Utility methods for working with arrays.'
])]
// **Suggested next topic:** Java Array Operations (insertion, deletion, searching, sorting, reversing, and finding the largest and smallest elements), with complete programs and sample outputs.

export const JavaArrayPropertiesAndMethods: Components[] = [
    {
        title: 'Java Properties', lists: [TDE(
            'length', [
                'In Java, array.length is a built-in public property that returns the total capacity or maximum number of elements an array can hold.',
                'Unlike collections or strings, this value is established permanently when the array is initialized and cannot be changed dynamically.'
            ], [
                {description: 'Basic Single-Dimensional Array Length', 
                    ...codeExample(`int[] numbers = new int[5];\nSystem.out.println(numbers.length); // Output: 5`), 
                    ...outputExample('5', 'The new int[5] keyword reserves exactly 5 integer slots in memory. The length property instantly retrieves this allocated size, returning 5.'),
                }, {description: 'Array Literal Initialization Length', 
                    ...codeExample(`String[] fruits = {"Apple", "Banana", "Cherry"};\nint size = fruits.length;\nSystem.out.println(size); // Output: 3`), 
                    ...outputExample('3', 'Java counts the number of explicit elements wrapped inside the curly braces {} during compile time. Since there are three strings listed, it auto-assigns an immutable length of 3.'),
                }, {description: 'Length vs. Zero-Based Indexing', 
                    ...codeExample(`char[] letters = {'A', 'B', 'C', 'D'};\n\nSystem.out.println("Length: " + letters.length); // Output: 4\nSystem.out.println("Last Element: " + letters[letters.length - 1]); // Output: D`), 
                    ...outputExample('4\nD', 'The total item count is 4. Because Java uses zero-based indexing, the index positions span from 0 to 3. Accessing index 4 would trigger a dangerous runtime ArrayIndexOutOfBoundsException. Therefore, the final item sits securely at length - 1.'),
                }, {description: 'For-Loop Traversal Guard', 
                    ...codeExample(`int[] grades = {90, 85, 95};\n\nfor (int i = 0; i < grades.length; i++) {\n    System.out.println(grades[i]);\n}`), 
                    ...outputExample('90\n85\n95', 'The loop initializes a counter i at 0. The logic safely checks i < grades.length (which evaluates to i < 3). This keeps the index inside the valid threshold (0, 1, 2) and stops automatically before hits 3.'),
                }, {description: 'Multi-Dimensional Array (2D Matrix Rows)', 
                    ...codeExample(`int[][] matrix = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\n\nSystem.out.println(matrix.length); // Output: 2`), 
                   ...outputExample('2', 'In Java, a 2D array is structurally treated as an "array of arrays". Calling .length directly on the root reference returns the number of sub-arrays contained inside it, which matches the total row count.'),
                }, {description: 'Multi-Dimensional Array (2D Matrix Columns)', 
                    ...codeExample(`int[][] matrix = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\n\nSystem.out.println(matrix[0].length); // Output: 3`), 
                    ...outputExample('3', 'matrix[0] explicitly targets the very first array layer ({1, 2, 3}). Appending .length to that specific row index evaluates the size of that inner array alone, revealing 3 individual columns.'),
                }, {description: 'Jagged Array Rows of Variable Sizes', 
                    ...codeExample(`int[][] jagged = {\n    {1, 2},\n    {3, 4, 5, 6}\n};\n\nSystem.out.println(jagged[0].length); // Output: 2\nSystem.out.println(jagged[1].length); // Output: 4`), 
                    ...outputExample('2\n4', 'Because multi-dimensional arrays in Java isolate rows as independent memory units, row 0 holds an allocated length of 2, while row 1 contains a distinctly unique length of 4.'),
                }, {description: 'Null Array Handling Guard', 
                    ...codeExample(`int[] data = null;\n\nif (data != null) {\n    System.out.println(data.length);\n} else {\n    System.out.println("Array is uninitialized.");\n}`), 
                    ...outputExample('Array is uninitialized.', 'If you attempt to access .length on a null reference variable, the Java Virtual Machine throws a fatal NullPointerException. Validating data != null safely prevents unexpected runtime application failures.'),
                },
            ]
        )]
    }, {
        title: 'Java Methods', example: {syntax: {description: 'Required to insert import on line 1', codeSyntax: 'import java.util.Arrays;'}}, lists: [
            {
                title: 'compare()', definitions: [
                    `Compares two arrays lexicographically (alphabetically or numerically).`,
                    `Returns 0 if equal, a negative number if the first array is smaller, or a positive number if the first array is greater.`
                ], example: {
                    ...codeExample(`int[] arr1 = {1, 2, 3};\nint[] arr2 = {1, 2, 3};\nint[] arr3 = {1, 2, 4};\n\nSystem.out.println(Arrays.compare(arr1, arr2)); // Outputs: 0\nSystem.out.println(Arrays.compare(arr1, arr3)); // Outputs: -1 (since 3 < 4)`), 
                    ...outputExample('0\n-1'),
                    explanations: [
                        `The method looks at elements one by one. It returns 0 because arr1 and arr2 match perfectly.`,
                        `It returns -1 for arr1 and arr3 because the first difference occurs at index 2, where 3 is less than 4.`
                    ]
                }
            }, {
                title: 'copyOf()', definition: 'Copies an array into a brand new array and truncates or pads it with default values to fit a new length.', example: {
                    ...codeExample(`int[] original = {1, 2, 3};\nint[] expanded = Arrays.copyOf(original, 5);\n\nSystem.out.println(Arrays.toString(expanded)); // Outputs: [1, 2, 3, 0, 0]`), 
                    ...outputExample(''),
                    explanations: [
                        `The new array takes all elements from original.`,
                        `Because the requested length (5) is larger than the original length (3), Java pads the remaining slots with the default integer value 0.`
                    ]
                }
            }, {
                title: 'deepEquals()', definition: 'Compares two multidimensional (nested) arrays to check whether they are deeply equal.', example: {
                    ...codeExample(`int[][] matrix1 = {{1, 2}, {3, 4}};\nint[][] matrix2 = {{1, 2}, {3, 4}};\n\nSystem.out.println(Arrays.deepEquals(matrix1, matrix2)); // Outputs: true`), 
                    ...outputExample('true'),
                    explanations: [
                        `Regular .equals() only checks the top-level references of nested arrays.`,
                        `deepEquals() looks inside the inner arrays to confirm that every nested element matches perfectly.`
                    ]
                },
            }, {
                title: 'equals()', definition: 'Checks if two single-dimensional arrays are equal in both content and order.', example: {
                    ...codeExample(`int[] list1 = {1, 2, 3};\nint[] list2 = {1, 2, 3};\nint[] list3 = {3, 2, 1};\n\nSystem.out.println(Arrays.equals(list1, list2)); // Outputs: true\nSystem.out.println(Arrays.equals(list1, list3)); // Outputs: false`), 
                    ...outputExample('true\nfalse'),
                    explanations: [
                        `list1 and list2 return true because they contain identical numbers in the exact same order.`,
                        `list3 returns false because the order of elements is different.`
                    ]
                },
            }, {
                title: 'fill()', definition: 'Assigns a specified value to every single slot of an array.', example: {
                    ...codeExample(`int[] scores = new int[4];\nArrays.fill(scores, 10);\n\nSystem.out.println(Arrays.toString(scores));`), 
                    ...outputExample('[10, 10, 10, 10]'),
                    explanations: [`Instead of using a for loop to initialize an empty array, Arrays.fill() instantly overrides every element in scores with the number 10.`,]
                },
            }, {
                title: 'mismatch()', definitions: [
                    `Finds and returns the index position of the first conflict/difference between two arrays.`,
                    `Returns the index of the first mismatch, or -1 if no mismatch is found.`
                ], example: { 
                    ...codeExample(`int[] setA = {10, 20, 30, 40};\nint[] setB = {10, 20, 99, 40};\n\nSystem.out.println(Arrays.mismatch(setA, setB)); // Outputs: 2`), 
                    ...outputExample('2'),
                    explanations: [`Java compares index 0 (10 vs 10) and index 1 (20 vs 20).`, `At index 2, 30 does not equal 99, so the method immediately stops and returns 2.`]
                },
            }, {
                title: 'sort()', definition: 'Rearranges the elements of an array into ascending order.', example: {
                    ...codeExample(`int[] numbers = {5, 1, 4, 2};\nArrays.sort(numbers);\n\nSystem.out.println(Arrays.toString(numbers)); // Outputs: [1, 2, 4, 5]`), 
                    ...outputExample('[1, 2, 4, 5]'),
                    explanations: [`The method directly modifies the original numbers array, organizing it from the smallest value to the largest value.`,]
                },
            }
        ]
    }
]
