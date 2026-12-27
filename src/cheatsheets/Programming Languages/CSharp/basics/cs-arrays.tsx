import { type Components } from "../../../../components/Documentation"

export const CSArrays: Components[] = [
    {
        title: 'What is Arrays?', definitions: [
            `An array is a sequential, fixed-size collection of elements of the exact same data type.`,
            `Arrays are reference types in C#, meaning they reside on the heap, and their elements are stored in contiguous memory locations.`,
            `They allow for highly efficient, index-based access to your data.`
        ]
    }, {
        title: 'Declaration and Initialization', lists: [
            {
                title: 'Declare Only', definitions: [
                    'Allocates memory for the array variable but does not create the array in memory.','The variable is null until initialized.'], example: {
                    codeExample: {code: `int[] numbers;`}, 
                    explanations: [`int[] defines the data type as an integer array.`,`numbers is the identifier. You cannot store data in this yet.`]
                }
            },{
                title: 'Declare and Initialize with Size', definitions: [
                    'Creates an array of a specific length filled with default values (e.g., 0 for integers, false for booleans, null for objects).'], example: {
                    codeExample: {code: `int[] numbers = new int[5];`}, 
                    explanations: [`The new keyword allocates memory for 5 integers.`,`The elements are automatically set to 0. Indices run from 0 to 4.`]
                }
            },{
                title: 'Declare and Initialize with Values', definitions: ['Creates an array and explicitly assigns specific starting values to each element.'], example: {
                    codeExample: {code: `int[] numbers = new int[] { 1, 2, 3, 4, 5 };`}, 
                    explanations: [`The size is omitted because the compiler infers it from the five numbers inside the curly braces {}.`]
                }
            },{
                title: 'Implicitly Typed Array', definitions: ['Uses the var keyword to let the compiler determine the array type based on the values provided.'], example: {
                    codeExample: {code: `var numbers = new[] { 1, 2, 3, 4, 5 };`}, 
                    explanations: [`The compiler sees integers inside the collection and automatically types numbers as int[].`,`You must initialize it on the same line.`]
                }
            },{
                title: 'Syntax Shortcut (Literal Initializer)', definitions: ['Shorthand syntax that drops the new keyword and type declaration during immediate initialization.'], example: {
                    codeExample: {code: `int[] numbers = { 1, 2, 3, 4, 5 };`}, 
                    explanations: [`Valid only when declaring and initializing a variable in a single statement.`,`It provides clean, readable code.`]
                }
            },
        ]
    }, {
        title: 'Element Access', 
        definition: 'In C#, arrays use zero-based indexing. This means the first element of an array is at index 0, the second element is at index 1, and the last element is at index Length - 1.', 
        example: {codeExample: {code: `int[] numbers = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}`}},
        lists: [
            {
                title: 'Accessing the First Element (Index 0)', definition: 'The very first item in any C# array is always located at index 0.', example: {
                    codeExample: {code: `int firstItem = numbers[0];\nConsole.WriteLine(firstItem); // Output: 1`},
                    outputExample: {outputCode: `1`},
                    explanations: [`Computer memory counts offsets from the starting pointer.`,`At index 0, the offset is zero, pointing directly to the first value (1).`]
                }
            }, {
                title: 'Accessing the nth Element', definition: 'Any specific element is fetched using its position minus one (n - 1) .', example: {
                    codeExample: {code: `Console.WriteLine(numbers[1]); // Output: 2\nConsole.WriteLine(numbers[2]); // Output: 3\nConsole.WriteLine(numbers[3]); // Output: 4`},
                    outputExample: {outputCode: `2\n3\n4`},
                    explanations: [
                        `To get the second item, you use index 1.`,`To get the third item, you use index 2.`,`To get the fourth item, you use index 3.`,`To get the nth item, you use index n-1.`
                    ]
                }
            }, {
                title: 'Accessing the Last Element (Length - 1)', definition: 'Because counting starts at 0, the final valid index is always one less than the total count of items.', example: {
                    codeExample: {code: `int lastIndex = numbers.Length - 1; // 10 - 1 = 9\n\nint lastItem = numbers[lastIndex];\nConsole.WriteLine(lastItem); // Output: 10`},
                    outputExample: {outputCode: `10`},
                    explanations: [`numbers.Length returns the total number of items (10).`,`Attempting to access numbers[10] will crash the program. You must subtract 1 to get index 9.`]
                }
            }, {
                title: 'Modifying Elements by Index', definition: 'Array elements are mutable and can be overwritten directly using their index.', example: {
                    codeExample: {code: `numbers[1] = 99;\nConsole.WriteLine(numbers[1]); // Output: 99`},
                    outputExample: {outputCode: `99`},
                    explanations: [`This targets the second slot in the array (index 1).`,`The original value (20) is replaced entirely with 99.`]
                }
            }, {
                title: 'The IndexOutOfRangeException (Common Mistake)', 
                definition: 'An error thrown when you try to read or write an index that does not exist in the array boundaries.', example: {
                    codeExample: {code: `// This will throw an IndexOutOfRangeException\n\nint errorItem = numbers[4]; `},
                    explanations: [
                        `The array size is 4, meaning valid indices are only 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.`,
                        `Index 10 does not exist, so C# prevents unsafe memory access by throwing an exception.`
                    ]
                }
            }, {
                title: 'Looping with Zero-Based Indexing', definition: 'Using a for loop to safely iterate through every index from 0 up to Length - 1.', example: {
                    codeExample: {code: `for (int i = 0; i < numbers.Length; i++)\n{\n    Console.WriteLine($"Index {i}: {numbers[i]}");\n}`},
                    outputExample: {outputCode: `1\n2\n3\n4\n5\n6\n7\n8\n9\n10`},
                    explanations: [
                        `The counter i starts at 0 (the first index).`,
                        `The condition uses strictly less than (i < numbers.Length).`,
                        `This ensures the loop stops after index 3 and never hits the out-of-bounds index 4.`
                    ]
                }
            }, {
                title: 'Modern C# Index From End Operator (^)', definition: 'Introduced in C# 8.0, the ^ operator counts from the end of the array, where ^1 represents the last item.', example: {
                    codeExample: {code: `int lastItemModern = numbers[^1];    // Equivalent to numbers[numbers.Length - 1]\n// int secondToLast = numbers[^2];   // Equivalent to numbers[numbers.Length - 2]\n
Console.WriteLine(lastItemModern);   // Output: 9\nConsole.WriteLine(secondToLast);     // Output: 8`},
                    outputExample: {outputCode: `9\n8`},
                    explanations: [
                        `^1 targets the item at Length - 1.`,
                        `^0 equals Length, which is out of bounds, so ^1 is the correct starting point from the back.`
                    ]
                }
            }, 
        ]
    }, {
        title: 'Structural Variations', lists: [
            {
                title: 'Single-Dimensional Arrays (Vectors)', definition: 'A linear, one-dimensional collection of elements where each item is accessed by a single zero-based index.', example: {
                    codeExamples: [
                        {description: 'Definition and initialization', code: `int[] numbers = { 10, 20, 30, 40, 50 };`},
                        {description: 'Accessing the second element (20)', code: `int myNum = numbers[1];`, explanation: `numbers[1] references the second item because indexing always starts at 0.`}
                    ]
                }
            }, {
                title: 'Multidimensional Arrays (Rectangular)', definition: 'Arrays with two or more dimensions, acting like a grid or matrix. They have a fixed shape defined by commas in the declaration (e.g., [,]).', example: {
                    codeExamples: [
                        {description: 'Definition of a 2x3 matrix (2 rows, 3 columns)', code: `int[,] matrix = new int[2, 3] {\n    { 1, 2, 3 },\n    { 4, 5, 6 }\n};`},
                        {description: 'Accessing the element in the 1st row, 2nd column (2)', code: `int val = matrix[0, 1];`, 
                            explanation: `The first number [0, ...] selects the row (first row), and the second number [..., 1] selects the column (second column).`}
                    ],
                }
            }, {
                title: 'Jagged Arrays (Arrays of Arrays)', definition: 'An array whose elements are also arrays. The distinct feature is that each "inner" array can be of a different length, creating irregular dimensions.', example: {
                    codeExamples: [
                        {description: 'Definition of a jagged array with 2 rows of different sizes', 
                            code: `int[][] jaggedArray = new int[2][];\n\njaggedArray[0] = new int[] { 1, 2 };          // Row 0 has 2 columns\njaggedArray[1] = new int[] { 3, 4, 5, 6 };    // Row 1 has 4 columns`},
                        {description: 'Accessing the 3rd element in the 2nd row (5)', code: `int item = jaggedArray[1][2];`, 
                            explanation: `jaggedArray[1] accesses the second row array, and [2] accesses the third element inside that row.`}
                    ],
                }
            }
        ]
    }
]

export const CSArraysProperties: Components[] = [
    {
        title: 'Size and Dimensions Properties', lists: [
            {
                title: 'Length', definitions: [
                    `The C# Array.Length property returns a 32-bit integer representing the total number of elements contained in an array.`,
                    `Because C# arrays have a fixed size upon creation, Length dynamically reveals how many elements that specific array instance currently holds.`
                ], examples: [
                    {
                        description: 'One-Dimensional Array',
                        codeExample: {code: `int[] scores = { 90, 85, 92, 88 };\n\nConsole.WriteLine(scores.Length); // Returns 4`},
                        outputExample: {outputCode: `4`},
                        explanations: [
                            `scores.Length checks the contiguous memory block reserved for this array and outputs 4.`,
                            `Note that array indices start at 0 , meaning the last element is accessed via scores[scores.Length - 1]. `
                        ]
                    }, {
                        description: 'Multi-Dimensional Array (2D/3D)',
                        codeExample: {code: `int[,] matrix = new int[2, 3] {\n    { 1, 2, 3 },\n    { 4, 5, 6 } \n};\n\nConsole.WriteLine(matrix.Length); // Returns 6`},
                        outputExample: {outputCode: `6`},
                        explanations: [
                            `The matrix array has 2 rows and 3 columns.`,
                            `The .Length property counts all entries (2 × 3 = 6). To get the length of a specific dimension, you must use .GetLength(dimensionIndex) instead (e.g., matrix.GetLength(0) returns 2). `
                        ]
                    }, {
                        description: 'Jagged Array (Array of Arrays)',
                        codeExample: {code: `int[][] jaggedArray = new int[3][];\n\njaggedArray[0] = new int[] { 1, 2 };\njaggedArray[1] = new int[] { 3, 4, 5, 6 };\njaggedArray[2] = new int[] { 7 };\n
Console.WriteLine(jaggedArray.Length);    // Returns 3\nConsole.WriteLine(jaggedArray[0].Length); // Returns 2`},
                        outputExample: {outputCode: `3\n2`},
                        explanations: [
                            `The outer jaggedArray.Length is 3 because it contains 3 independent array rows.`,
                            `To get the size of a specific nested row, you access that specific row's index and call its .Length (e.g., jaggedArray[1].Length returns 4).`
                        ]
                    }, {
                        description: 'Looping with Array.Length',
                        codeExample: {code: `string[] fruits = { "Apple", "Banana", "Cherry" };\n\nfor (int i = 0; i < fruits.Length; i++)\n{\n    Console.WriteLine(fruits[i]);\n}`},
                        outputExample: {outputCode: `Apple\nBanana\nCherry`},
                        explanations: [
                            `The loop initializes at index 0 and continues as long as i is less than fruits.Length (3).`,
                            `This ensures the loop runs exactly for all valid elements inside the array without triggering an out-of-bounds error.`
                        ]
                    }
                ]
            }, {
                title: 'LongLength', definitions: [
                    `The Array.LongLength property in C# returns the total number of elements across all dimensions of an array, represented as a 64-bit signed integer (long).`,
                    `It is used instead of the standard Length property for extremely large arrays that exceed the int.MaxValue (2,147,483,647) limit.`
                ], examples: [
                    {
                        codeExample: {code: `long[] largeArray = new long[3_000_000_000];\nlong totalElements = largeArray.LongLength;\n
Console.WriteLine(totalElements); // Output: 3000000000`},
                        outputExample: {outputCode: `3000000000`},
                        explanations: [
                            `Here, largeArray holds 3 billion elements.`,
                            `Because this exceeds the maximum capacity of standard 32-bit int limits, standard .Length would overflow or throw errors, making LongLength necessary to retrieve the exact element count.`
                        ]
                    },
                ]
            }, {
                title: 'MaxLength', definitions: [
                    `Array.MaxLength is a read-only property that returns the maximum number of elements allowed in any array, regardless of the data type.`,
                    `It is a static property of the System.Array class, typically used for runtime boundary validation before initializing very large arrays.`
                ], examples: [
                    {
                        codeExample: {code: `int maxAllowed = Array.MaxLength;\n\nConsole.WriteLine($"The maximum array length allowed by the runtime is: {maxAllowed:N0}");`},
                        outputExample: {outputCode: `The maximum array length allowed by the runtime is: 2147483591`},
                        explanations: [
                            `The static property Array.MaxLength is queried directly from the Array class.`,
                            `It returns 2,147,483,591, which is slightly less than Int32.MaxValue (2,147,483,647).`,
                            `This margin ensures that runtime internal operations and array header allocations do not cause an integer overflow .`
                        ]
                    },
                ]
            }, 
        ]
    }, {
        title: 'Dimensionality Properties', lists: [
            {
                title: 'Rank', definitions: [
                    `Array.Rank is a built-in property that returns the number of dimensions (axes) in an array.`,
                    `A standard single-dimensional array returns 1, while multi-dimensional (rectangular) arrays return 2 or more.`,
                    `It is highly useful for writing dynamic loops.`
                ], examples: [
                    {
                        description: 'Single-Dimensional Array',
                        codeExample: {code: `int[] scores = { 90, 85, 92 };\n\nConsole.WriteLine(scores.Rank); // Output: 1`},
                        outputExample: {outputCode: `1`},
                        explanations: [`The array only goes in one direction.`,`The Rank property evaluates to 1 because there is only one set of axes to iterate through.`]
                    }, {
                        description: 'Two-Dimensional Array (Rectangular)',
                        codeExample: {code: `int[,] matrix = new int[2, 3] \n{\n    { 1, 2, 3 },\n    { 4, 5, 6 }\n};\n\nConsole.WriteLine(matrix.Rank); // Output: 2`},
                        outputExample: {outputCode: `2`},
                        explanations: [`The array is configured as a table with 2 rows and 3 columns.`,`Because there are two dimensions defining its structure, Rank evaluates to 2.`]
                    }, {
                        description: 'Multi-Dimensional Array (3D)',
                        codeExample: {code: `int[,,] cube = new int[2, 2, 2]\n{\n    { {1, 2}, {3, 4} },\n    { {5, 6}, {7, 8} }\n};\n\nConsole.WriteLine(cube.Rank); // Output: 3`},
                        outputExample: {outputCode: `3`},
                        explanations: [`The [,,] syntax establishes a three-dimensional space , causing the Rank to appropriately evaluate to 3.`]
                    }, {
                        description: 'Jagged Array (Array of Arrays)',
                        codeExample: {code: `int[][] jaggedArray = new int[2][];\n\njaggedArray[0] = new int[] { 1, 2, 3 };\njaggedArray[1] = new int[] { 4, 5 };\n\nConsole.WriteLine(jaggedArray.Rank);`},
                        outputExample: {outputCode: `1`},
                        explanations: [`Even though it represents complex data structures, a jagged array is technically a single-dimensional array containing other arrays as its elements.`]
                    }
                ]
            }
        ]
    }, {
        title: 'Access and Capability Restrictions Properties', lists: [
            {
                title: 'IsFixedSize', definitions: [
                    `A boolean property that indicates whether the collection has a fixed size. Once an array (or fixed-size list) is created, you cannot add new elements or remove existing ones; the total number of slots is locked. `,
                ], examples: [
                    {
                        codeExample: {code: `int[] numbers = new int[3] { 10, 20, 30 };\n
// This will return True\nConsole.WriteLine(numbers.IsFixedSize); \n\b// Error! Throws NotSupportedException because you cannot change array size\n// Array.Resize(ref numbers, 4); `},
                        outputExample: {outputCode: `True`},
                        explanations: [
                            `When you define int[] numbers = new int[3], the memory allocation is locked to exactly 3 items.`,
                            `The IsFixedSize property returns true , preventing you from using methods like Array.Resize() or .Add() to alter the size of the collection.`,
                            `You can only modify the values inside the existing slots.`
                        ]
                    },
                ]
            }, {
                title: 'IsReadOnly', definitions: [
                    `A boolean property that indicates whether the collection is read-only.`,
                    `If true, the elements of the collection cannot be updated, added, or removed after the collection is initialized.`
                ], examples: [
                    {
                        codeExample: {code: `using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static void Main() {
        // Creating a read-only list from an existing array\n        var readOnlyList = Array.AsReadOnly(new int[] { 1, 2, 3 });\n
        // This will return True\n        Console.WriteLine(readOnlyList.IsReadOnly);\n\n        // Error! Throws NotSupportedException\n        // readOnlyList[0] = 100; \n    }\n}`},
                        outputExample: {outputCode: `True`},
                        explanations: [
                            `Standard arrays are never read-only (they return false) , meaning you can overwrite the value of existing elements (e.g., myArray[0] = 100).`,
                            `However, using Array.AsReadOnly() locks the values themselves.`,
                            `Attempting to assign new data to any index of readOnlyList will throw a NotSupportedException.`
                        ]
                    },
                ]
            }, 
        ]
    }, {
        title: 'Thread Safety (Concurrency)', lists: [
            {
                title: 'IsSynchronized', definitions: [
                    `IsSynchronized is a read-only boolean property.`,
                    `It returns true if access to the collection is thread-safe (synchronized), and false if it is not.`,
                    `By default, standard collections (like List<T> or ArrayList) are not synchronized for performance reasons.`
                ], examples: [
                    {
                        codeExample: {code: `using System;\nusing System.Collections;\n\npublic class Program\n{
    public static void Main()\n    {
        ArrayList standardList = new ArrayList();\n\n        // Creating a synchronized wrapper around the ArrayList\n        ArrayList synchronizedList = ArrayList.Synchronized(standardList);\n
        Console.WriteLine($"standardList is synchronized: {standardList.IsSynchronized}");\n        // Output: False\n
        Console.WriteLine($"synchronizedList is synchronized: {synchronizedList.IsSynchronized}");\n        // Output: True\n    }\n}`},
                        outputExample: {outputCode: `standardList is synchronized: False\nsynchronizedList is synchronized: True`},
                        explanations: [
                            `In the example above, standardList.IsSynchronized returns false because standard, non-generic collections don't inherently protect against concurrent thread access.`,
                            `By using the built-in ArrayList.Synchronized() wrapper, we create a synchronized counterpart.`,
                            `Checking the property on the new wrapper will verify that it evaluates to true.`
                        ]
                    },
                ]
            }, {
                title: 'SyncRoot', definitions: [
                    `SyncRoot is a read-only property that returns an object used to synchronize access to the collection.`,
                    `To ensure thread safety when reading or writing to a collection across multiple threads, you should place a lock statement using the collection's SyncRoot object.`
                ], examples: [
                    {
                        codeExample: {code: `using System;\nusing System.Collections;\n
public class Program\n{\n    public static void Main()\n    {
        ArrayList myCollection = new ArrayList();\n        myCollection.Add("Apple");\n        myCollection.Add("Banana");\n
        // Use SyncRoot to lock the collection during enumeration or modification\n        lock (myCollection.SyncRoot)\n        {
            foreach (string item in myCollection)\n            {\n                Console.WriteLine(item);\n            }\n        }\n    }\n}`},
                        outputExample: {outputCode: `Apple\nBanana`},
                        explanations: [
                            `Enumerating through a collection is intrinsically not thread-safe.`,
                            `Even if a collection is marked as synchronized, other threads might modify it during enumeration, leading to exceptions.`,
                            `The lock (myCollection.SyncRoot) statement guarantees that only one thread can access and loop through the collection at any given time, thereby avoiding concurrency bugs. `
                        ]
                    },
                ]
            }, 
        ]
    }
]

export const CSArraysMethods: Components[] = [
    {
        title: ''
    }
]