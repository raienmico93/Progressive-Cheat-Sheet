import { type Components } from "../../../../components/Documentation"

export const JavaArrays: Components[] = [
    {
        title: "Java Arrays",
        definitions: [
            "Core Definition: A Java array is a fixed-size, ordered collection of elements of the same data type, stored in contiguous memory and accessed via zero-based integer indices.",
            "Technical Definition: Per the Java Language Specification, an array is an object that contains a fixed number of variables called components or elements. The component type may be a primitive type or a reference type. Arrays are dynamically created with the new operator and are subject to garbage collection [citation:2].",
            "Beginner-Friendly Explanation: Think of an array as a row of numbered lockers. Each locker holds one item, all lockers are the same size, and you can only put one type of item in them. You access a locker by its number, starting from 0."
        ],
    },
    {
        title: "Core Concepts and Syntax",
        definitions: [
            "Core Definition: The fundamental syntax and rules for declaring, initializing, indexing, and measuring Java arrays.",
            "Technical Definition: Array declaration establishes a reference variable of array type. Initialization allocates memory and optionally populates elements. Indexing uses the array access expression arrayRef[index]. The length field is a public final int member of every array object [citation:3][citation:10].",
            "Beginner-Friendly Explanation: These are the basic rules for creating and using arrays—how to say 'I want an array,' how to make one, how to get items in and out, and how to know how big it is."
        ],
        lists: [
            {
                title: "Array Declaration",
                definitions: [
                    "Core Definition: Defining a reference variable of array type without allocating memory for the array elements.",
                    "Technical Definition: An array declaration consists of the element type followed by one or more empty bracket pairs and the variable name. The brackets may appear after the type or after the variable name, though convention favors the type [citation:8][citation:11].",
                    "Beginner-Friendly Explanation: This is like saying 'I'm going to need a row of lockers' without actually building them yet."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Array declaration syntax variants",
                            code: `// Preferred form: brackets with type
int[] numbers;
String[] names;
double[][] matrix;

// Alternative form: brackets with variable name
int numbers[];
String names[];

// Multiple declarations (mixed bracket positions, discouraged)
int[] a, b[], c;  // a: int[], b: int[][], c: int`,
                            explanations: [
                                "Line 2: int[] numbers declares a variable that can hold an int array.",
                                "Line 3: String[] names declares a String array variable.",
                                "Line 4: double[][] matrix declares a 2D double array variable.",
                                "Line 7-8: alternative syntax where brackets follow the variable name.",
                                "Line 11: a is int[], b is int[][], c is int (mixed positions)."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Declaration vs. initialization contrast",
                        codeExamples: [
                            {
                                description: "DeclarationAndInitialization.java — Separating steps",
                                code: `public class DeclarationAndInitialization {
    public static void main(String[] args) {
        // Declaration only: no memory allocated
        int[] scores;
        
        // Assignment: now the array exists
        scores = new int[5];
        
        // Initialization with values
        scores[0] = 95;
        scores[1] = 87;
        scores[2] = 92;
        scores[3] = 78;
        scores[4] = 88;
        
        System.out.println("First score: " + scores[0]);
        System.out.println("Array length: " + scores.length);
    }
}`,
                                explanations: [
                                    "Line 4: scores declared but no array object exists.",
                                    "Line 7: new int[5] creates the array and assigns it to scores.",
                                    "Lines 10-14: individual elements assigned values.",
                                    "Line 16: first element accessed by index 0.",
                                    "Line 17: length field returns 5."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `First score: 95
Array length: 5`,
                            explanations: [
                                "scores[0] returns 95 (first assigned value).",
                                "scores.length returns 5 (the size specified in new int[5]).",
                                "Declaration and initialization are distinct steps."
                            ]
                        },
                        explanations: [
                            "Declaration creates the reference; new creates the array object.",
                            "Separating declaration and initialization allows dynamic sizing based on runtime conditions."
                        ]
                    }
                ],
                commonCases: [
                    "Declaring arrays whose size depends on user input or file contents.",
                    "Method parameters that accept arrays.",
                    "Class fields that hold collections of data."
                ]
            },
            {
                title: "Array Initialization",
                definitions: [
                    "Core Definition: Allocating memory for an array using new and optionally populating its elements with specific values.",
                    "Technical Definition: Array creation with new specifies the number of elements. With an array initializer, the size is inferred from the number of values provided. Elements are automatically initialized to default values unless explicitly set [citation:2][citation:8].",
                    "Beginner-Friendly Explanation: This is actually building the lockers and putting things in them—either leaving them empty (with default contents) or filling them immediately."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Array initialization methods",
                            code: `// Method 1: new with size (default values)
int[] a = new int[5];              // [0, 0, 0, 0, 0]
String[] b = new String[3];        // [null, null, null]

// Method 2: array initializer (size inferred)
int[] c = {10, 20, 30, 40};       // length 4
String[] d = {"apple", "banana"};  // length 2

// Method 3: anonymous array (passed directly)
printArray(new int[] {1, 2, 3});`,
                            explanations: [
                                "Method 1: new int[5] creates 5 elements, all 0.",
                                "Method 2: {10, 20, 30, 40} infers length 4.",
                                "Method 3: new int[] {1, 2, 3} creates and passes an array.",
                                "Default values depend on element type: 0, false, null, '\\u0000'."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Comparing initialization methods",
                        codeExamples: [
                            {
                                description: "InitializationDemo.java — Three approaches",
                                code: `public class InitializationDemo {
    public static void main(String[] args) {
        // Method 1: size only, then fill
        int[] method1 = new int[3];
        method1[0] = 100;
        method1[1] = 200;
        method1[2] = 300;
        
        // Method 2: initializer at declaration
        int[] method2 = {100, 200, 300};
        
        // Method 3: anonymous array
        int[] method3 = new int[] {100, 200, 300};
        
        System.out.println("Method 1: " + method1[0] + ", " + method1[1] + ", " + method1[2]);
        System.out.println("Method 2: " + method2[0] + ", " + method2[1] + ", " + method2[2]);
        System.out.println("Method 3: " + method3[0] + ", " + method3[1] + ", " + method3[2]);
    }
}`,
                                explanations: [
                                    "Lines 5-8: method1 created with size 3, then elements assigned.",
                                    "Line 11: method2 uses initializer syntax, size inferred as 3.",
                                    "Line 14: method3 uses new with initializer (anonymous array).",
                                    "All three arrays contain the same values."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Method 1: 100, 200, 300
Method 2: 100, 200, 300
Method 3: 100, 200, 300`,
                            explanations: [
                                "All three approaches produce identical array contents.",
                                "Method 2 is most concise when values are known at declaration.",
                                "Method 1 is necessary when values are computed or entered at runtime."
                            ]
                        },
                        explanations: [
                            "The choice of initialization method depends on when values are known.",
                            "Initializer syntax is syntactic sugar that creates an array and populates it in one step [citation:9]."
                        ]
                    }
                ],
                commonCases: [
                    "Creating arrays with known test data.",
                    "Allocating arrays for later population in loops.",
                    "Passing arrays to methods without creating a named variable."
                ]
            },
            {
                title: "Array Indexing",
                definitions: [
                    "Core Definition: Accessing individual array elements using zero-based integer indices in square brackets.",
                    "Technical Definition: Array access expressions use the form arrayRef[index], where index is an int expression (short, byte, char are promoted). All arrays are 0-origin; an array of length n has valid indices 0 through n-1 [citation:3].",
                    "Beginner-Friendly Explanation: Each item in the array has a number, starting from 0. You use that number to get or set the item."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Array indexing syntax",
                            code: `int[] numbers = {10, 20, 30, 40, 50};

// Reading elements
int first = numbers[0];    // 10
int third = numbers[2];    // 30

// Writing elements
numbers[0] = 100;          // {100, 20, 30, 40, 50}
numbers[4] = 500;          // {100, 20, 30, 40, 500}

// Using variables as indices
int i = 2;
int value = numbers[i];    // 30`,
                            explanations: [
                                "Line 1: array with 5 elements, indices 0-4.",
                                "Line 4: numbers[0] accesses first element (10).",
                                "Line 5: numbers[2] accesses third element (30).",
                                "Lines 8-9: assignment modifies elements at those indices.",
                                "Line 13: variable i used as index."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Array indexing with bounds checking",
                        codeExamples: [
                            {
                                description: "IndexingDemo.java — Safe and unsafe access",
                                code: `public class IndexingDemo {
    public static void main(String[] args) {
        int[] values = {10, 20, 30};
        
        // Valid access
        System.out.println("values[0]: " + values[0]);
        System.out.println("values[2]: " + values[2]);
        
        // Length is 3, so valid indices are 0, 1, 2
        System.out.println("Length: " + values.length);
        
        // Unsafe access (would throw exception)
        try {
            System.out.println(values[3]);  // Index 3 is out of bounds
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}`,
                                explanations: [
                                    "Line 4: values has indices 0, 1, 2.",
                                    "Line 7: accessing index 0 (first element).",
                                    "Line 8: accessing index 2 (last element).",
                                    "Line 11: length is 3, confirming valid indices 0-2.",
                                    "Lines 14-18: accessing index 3 throws exception, caught and handled."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `values[0]: 10
values[2]: 30
Length: 3
Caught: Index 3 out of bounds for length 3`,
                            explanations: [
                                "Valid accesses return the expected values.",
                                "The exception message indicates the invalid index and array length.",
                                "Runtime checking prevents memory corruption."
                            ]
                        },
                        explanations: [
                            "Java's runtime bounds checking is a safety feature absent in languages like C.",
                            "Always ensure indices are within 0 to length-1."
                        ]
                    }
                ],
                commonCases: [
                    "Accessing the first element (index 0) or last element (index length-1).",
                    "Iterating with a for loop using index variable.",
                    "Swapping elements by index."
                ]
            },
            {
                title: "Array Length",
                definitions: [
                    "Core Definition: The fixed number of elements an array can hold, accessible via the public final int field length.",
                    "Technical Definition: Every array object has a length field, which is public, final, and of type int. It represents the number of components in the array [citation:3][citation:10].",
                    "Beginner-Friendly Explanation: length tells you how many items the array can hold. It's a property, not a method—no parentheses."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Array length usage",
                            code: `int[] numbers = new int[10];`,
                            explanation: "Line 1: array of 10 ints created.",
                        }, {
                            description: "length is a field, not a method",
                            code: `int size = numbers.length;   // 10`,
                            explanation: "Line 4: length accessed without parentheses.",
                        }, {
                            description: "Common loop pattern",
                            code: `for (int i = 0; i < numbers.length; i++) {\n    numbers[i] = i * 2;\n}`,
                            explanation: "Line 7: loop condition uses numbers.length for bounds."
                        }
                    ],
                },
                examples: [
                    {
                        description: "Using length in loops and with jagged arrays",
                        codeExamples: [
                            {
                                description: "LengthDemo.java — Iteration and jagged lengths",
                                code: `public class LengthDemo {
    public static void main(String[] args) {
        int[] flat = {10, 20, 30, 40, 50};
        System.out.println("Flat length: " + flat.length);
        
        for (int i = 0; i < flat.length; i++) {
            System.out.print(flat[i] + " ");
        }
        System.out.println();
        
        // Jagged array: each row has different length
        int[][] jagged = {
            {1, 2},
            {3, 4, 5},
            {6}
        };
        
        System.out.println("Row count: " + jagged.length);
        for (int i = 0; i < jagged.length; i++) {
            System.out.println("Row " + i + " length: " + jagged[i].length);
        }
    }
}`,
                                explanations: [
                                    "Line 4: flat array length is 5.",
                                    "Line 7-9: loop iterates 0 to 4, printing all elements.",
                                    "Line 13-17: jagged array with rows of lengths 2, 3, 1.",
                                    "Line 19: jagged.length returns 3 (number of rows).",
                                    "Line 21: jagged[i].length returns the length of each row."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Flat length: 5
10 20 30 40 50 
Row count: 3
Row 0 length: 2
Row 1 length: 3
Row 2 length: 1`,
                            explanations: [
                                "flat.length correctly returns 5.",
                                "The loop processes all elements.",
                                "For jagged arrays, each row's length must be checked separately."
                            ]
                        },
                        explanations: [
                            "length is essential for writing loops that adapt to array size.",
                            "Jagged arrays demonstrate that length applies per-dimension."
                        ]
                    }
                ],
                commonCases: [
                    "Loop bounds in for loops.",
                    "Checking if an array is empty (length == 0).",
                    "Iterating jagged arrays where each row has different length."
                ]
            }
        ]
    },
    {
        title: "Dimensionality",
        definitions: [
            "Core Definition: The number of indices required to access an element in an array—one-dimensional arrays require one index, two-dimensional require two, and so on.",
            "Technical Definition: Java implements multidimensional arrays as arrays of arrays. A two-dimensional array is an array whose elements are references to one-dimensional arrays. This allows jagged (non-rectangular) structures [citation:2][citation:11].",
            "Beginner-Friendly Explanation: One-dimensional is a single row. Two-dimensional is a grid (rows and columns). Three-dimensional is like a cube. Java builds these by nesting arrays inside arrays."
        ],
        lists: [
            {
                title: "One-dimensional Arrays",
                definitions: [
                    "Core Definition: Linear arrays that store elements in a single sequence, accessed by a single index.",
                    "Technical Definition: A one-dimensional array is an array object whose component type is a non-array type. It represents a linear sequence of elements with a single length [citation:2].",
                    "Beginner-Friendly Explanation: A simple list of items—like a shopping list or a row of numbers."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "One-dimensional array syntax",
                            code: `// Declaration
int[] numbers;

// Initialization
numbers = new int[5];

// Combined
String[] names = {"Alice", "Bob", "Charlie"};

// Access
names[0] = "Alicia";
String second = names[1];`,
                            explanations: [
                                "Line 2: declares a one-dimensional int array variable.",
                                "Line 5: creates an array of 5 ints.",
                                "Line 8: creates and initializes a String array.",
                                "Line 11: modifies first element.",
                                "Line 12: reads second element."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "One-dimensional array with iteration",
                        codeExamples: [
                            {
                                description: "OneDimDemo.java — Basic array operations",
                                code: `public class OneDimDemo {
    public static void main(String[] args) {
        // Create and initialize
        int[] scores = {85, 92, 78, 95, 88};
        
        // Sum all elements
        int sum = 0;
        for (int i = 0; i < scores.length; i++) {
            sum += scores[i];
        }
        
        // Calculate average
        double average = (double) sum / scores.length;
        
        // Find maximum
        int max = scores[0];
        for (int i = 1; i < scores.length; i++) {
            if (scores[i] > max) {
                max = scores[i];
            }
        }
        
        System.out.println("Sum: " + sum);
        System.out.println("Average: " + average);
        System.out.println("Max: " + max);
    }
}`,
                                explanations: [
                                    "Line 4: scores array with 5 elements.",
                                    "Lines 8-10: loop sums all elements.",
                                    "Line 13: average calculated by dividing sum by length.",
                                    "Lines 16-20: loop finds maximum value.",
                                    "Lines 22-24: results printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Sum: 438
Average: 87.6
Max: 95`,
                            explanations: [
                                "Sum: 85 + 92 + 78 + 95 + 88 = 438.",
                                "Average: 438 / 5 = 87.6.",
                                "Max: 95 is the highest score."
                            ]
                        },
                        explanations: [
                            "One-dimensional arrays are the simplest and most commonly used array form.",
                            "Iteration with index enables aggregation operations like sum, average, max."
                        ]
                    }
                ],
                commonCases: [
                    "Storing a list of scores, prices, or names.",
                    "Method parameters that accept a sequence of values.",
                    "Building blocks for stacks, queues, and other structures."
                ]
            },
            {
                title: "Multidimensional Arrays",
                definitions: [
                    "Core Definition: Arrays with two or more dimensions, implemented as arrays of arrays, accessed by multiple indices.",
                    "Technical Definition: A multidimensional array in Java is an array whose components are themselves arrays. A two-dimensional array is an array of one-dimensional arrays. The first index selects the sub-array, and subsequent indices select elements within it [citation:2][citation:5].",
                    "Beginner-Friendly Explanation: A two-dimensional array is like a spreadsheet—you need a row and a column to find a cell. A three-dimensional array is like a cube of data."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Multidimensional array syntax",
                            code: `// Declaration
int[][] matrix;

// Initialization with sizes
matrix = new int[3][4];  // 3 rows, 4 columns

// Initializer syntax
int[][] grid = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

// Access
int value = grid[1][2];  // 6 (row 1, column 2)
grid[0][0] = 10;         // change top-left to 10`,
                            explanations: [
                                "Line 2: declares a 2D int array.",
                                "Line 5: creates 3x4 array (all zeros).",
                                "Lines 8-12: initializer creates 3x3 array with values.",
                                "Line 15: grid[1][2] accesses row 1, column 2.",
                                "Line 16: modifies element at row 0, column 0."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "2D array for a matrix and nested iteration",
                        codeExamples: [
                            {
                                description: "TwoDimDemo.java — Matrix operations",
                                code: `public class TwoDimDemo {
    public static void main(String[] args) {
        // Create a 3x4 matrix
        int[][] matrix = new int[3][4];
        
        // Fill with row*10 + col values
        for (int row = 0; row < matrix.length; row++) {
            for (int col = 0; col < matrix[row].length; col++) {
                matrix[row][col] = row * 10 + col;
            }
        }
        
        // Display matrix
        for (int row = 0; row < matrix.length; row++) {
            for (int col = 0; col < matrix[row].length; col++) {
                System.out.print(matrix[row][col] + " ");
            }
            System.out.println();
        }
        
        // Access specific element
        System.out.println("Element at [2][3]: " + matrix[2][3]);
    }
}`,
                                explanations: [
                                    "Line 4: matrix is 3 rows × 4 columns.",
                                    "Lines 7-11: nested loops fill each cell with row*10+col.",
                                    "Lines 14-19: nested loops print the matrix row by row.",
                                    "Line 22: direct access to element at row 2, column 3."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `0 1 2 3 
10 11 12 13 
20 21 22 23 
Element at [2][3]: 23`,
                            explanations: [
                                "Each row has 4 elements.",
                                "Row 0: 0,1,2,3; Row 1: 10,11,12,13; Row 2: 20,21,22,23.",
                                "Element [2][3] = 23 (row 2, column 3)."
                            ]
                        },
                        explanations: [
                            "Nested loops are the standard pattern for 2D array traversal.",
                            "matrix.length gives row count; matrix[row].length gives column count for that row."
                        ]
                    }
                ],
                commonCases: [
                    "Matrices and linear algebra operations.",
                    "Game boards (tic-tac-toe, chess, minesweeper).",
                    "Image processing (pixel grids).",
                    "Tabular data representation."
                ]
            },
            {
                title: "Irregular (Jagged) Multidimensional Arrays",
                definitions: [
                    "Core Definition: Multidimensional arrays where sub-arrays (rows) can have different lengths, made possible by Java's array-of-arrays implementation.",
                    "Technical Definition: Because a multidimensional array is an array of references to arrays, the sub-arrays are independent and need not have the same length. A jagged array is created by allocating the first dimension and then allocating each sub-array separately with different sizes [citation:2][citation:11].",
                    "Beginner-Friendly Explanation: A grid where each row can have a different number of columns—like a triangle or an irregular shape."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Jagged array creation methods",
                            code: `// Method 1: Initializer with different row lengths
int[][] jagged = {
    {1, 2},
    {3, 4, 5},
    {6}
};

// Method 2: Allocate rows separately
int[][] jagged2 = new int[3][];
jagged2[0] = new int[2];
jagged2[1] = new int[3];
jagged2[2] = new int[1];

// Method 3: Partial allocation (only first dimension)
int[][] jagged3 = new int[3][];  // rows not yet allocated`,
                            explanations: [
                                "Method 1: initializer creates rows of lengths 2, 3, 1.",
                                "Method 2: new int[3][] allocates array of 3 references; each row allocated separately.",
                                "Method 3: new int[3][] creates array of 3 null references.",
                                "Jagged arrays are fully supported in Java [citation:11]."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Jagged array with triangular structure",
                        codeExamples: [
                            {
                                description: "JaggedDemo.java — Triangular array",
                                code: `public class JaggedDemo {
    public static void main(String[] args) {
        // Create jagged array where row i has i+1 elements
        int[][] triangle = new int[4][];
        for (int i = 0; i < triangle.length; i++) {
            triangle[i] = new int[i + 1];
            for (int j = 0; j < triangle[i].length; j++) {
                triangle[i][j] = i + j;
            }
        }
        
        // Display with different row lengths
        for (int i = 0; i < triangle.length; i++) {
            for (int j = 0; j < triangle[i].length; j++) {
                System.out.print(triangle[i][j] + " ");
            }
            System.out.println("(length " + triangle[i].length + ")");
        }
    }
}`,
                                explanations: [
                                    "Line 5: triangle is an array of 4 rows (not yet allocated).",
                                    "Line 7: each row i is allocated with i+1 elements.",
                                    "Line 8-9: elements filled with i+j.",
                                    "Lines 14-18: nested loops print each row, using that row's length."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `0 (length 1)
1 2 (length 2)
2 3 4 (length 3)
3 4 5 6 (length 4)`,
                            explanations: [
                                "Row 0 has 1 element (0).",
                                "Row 1 has 2 elements (1, 2).",
                                "Row 2 has 3 elements (2, 3, 4).",
                                "Row 3 has 4 elements (3, 4, 5, 6).",
                                "Each row's length increases by 1."
                            ]
                        },
                        explanations: [
                            "Jagged arrays are ideal for triangular structures like Pascal's triangle.",
                            "The inner loop bound depends on the current row's length, not a fixed column count."
                        ]
                    }
                ],
                commonCases: [
                    "Triangular matrices and Pascal's triangle.",
                    "Storing data where each category has a different number of items.",
                    "Representing adjacency lists in graph algorithms."
                ]
            }
        ]
    },
    {
        title: "References",
        definitions: [
            "Core Definition: Authoritative sources for Java array specifications, tutorials, and best practices.",
            "Technical Definition: The Java Language Specification and Oracle's official tutorials provide the definitive rules for array declaration, initialization, access, and multidimensional structures.",
            "Beginner-Friendly Explanation: These are the official books and websites where you can learn more about Java arrays."
        ],
        lists: [
            {
                header: "References",
                references: [
                    "Java Language Specification: Arrays - https://docs.oracle.com/javase/specs/jls/se17/html/jls-10.html",
                    "Oracle Java Tutorials: Arrays - https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html",
                    "Oracle Java Tutorials: Creating and Using Arrays - https://docs.oracle.com/javase/tutorial/java/data/arrays.html",
                    "Azul: Taking Java Arrays to Another Dimension - https://www.azul.com/blog/taking-java-arrays-to-another-dimension/",
                    "java.util.Arrays API Documentation - https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html"
                ]
            }
        ]
    }
]/*[
    {
        title: 'What is Arrays in Java?',
        definition: <span>An array in Java is a <strong>fixed-size, ordered collection</strong> of elements of the <strong>same data type</strong>, stored in contiguous memory locations.</span>,
        example: {
            syntax: {codeSyntax: `dataType[] variableName = {val1, val2, ..., valN};`},
            codeExample:  {
                description: 'Usage',
                code: `int[] numbers = {1, 2, 3, 4};`,
                explanations: [
                    <span><strong>int[]</strong> means an array of integers.</span>,
                    <span><strong>{'{1, 2, 3, 4}'}</strong> initializes it directly with values.</span>,
                    <span>Indexing starts at <strong>0</strong> (so numbers[0] = 1).</span>,
                    <span>Arrays have a <strong>fixed size</strong> once created.</span>,
                ]
            }
        }
    }, {
        title: 'Declaring and Initializing Arrays',
        lists: [
            {
                title: 'Array Declaration', definitions: [
                    'Informing the Java compiler about the variable name and the data type of the elements the array will hold.',
                    'No memory is allocated on the heap during this stage.'
                ], example: {
                    codeExample: {code: 'int[] scores; '},
                    explanations: [
                        'int[] defines the data type as an integer array. scores is the reference variable name.',
                        'Placing brackets after the type (int[] scores) is preferred over placing them after the name (int scores[]).'
                    ]
                }
            }, {
                title: 'Array Initialization (Fixed Size with Default Values)', definitions: [
                    'Allocating a specific block of memory on the heap using the new keyword.',
                    'Elements automatically populate with default values (e.g., 0 for numbers, false for booleans, null for objects).'
                ], example: {
                    codeExample: {code: 'scores = new int[5]; '},
                    explanations: [
                        'The new keyword allocates memory.', 'int[5] specifies that the array must hold exactly 5 integer elements.',
                        'Because it is an int array, Java fills all 5 slots with the default value of 0.'
                    ]
                }
            },{
                title: 'Combined Declaration and Fixed-Size Initialization', definitions: ['Declaring the array variable and allocating its memory space with default values in a single statement.',], example: {
                    codeExample: {code: 'double[] prices = new double[3]; '},
                    explanations: [
                        'Combines the declaration (double[] prices) and the memory allocation (new double[3]).',
                        'This creates an array of 3 floating-point elements, all implicitly initialized to 0.0.'
                    ]
                }
            },{
                title: 'Array Initialization using Literals (Inline Initialization)', definitions: [
                    'Explicitly defining both the size and the element values at the moment of declaration.',
                    'The new keyword and the array size are omitted because Java automatically calculates the size.'
                ], example: {
                    codeExample: {code: 'String[] fruits = {"Apple", "Banana", "Cherry"};'},
                    explanations: [
                        'Creates a String array variable named fruits.',
                        'It explicitly allocates memory for exactly 3 elements and populates them with the given string values.'
                    ]
                }
            },{
                title: 'Anonymous Array Initialization', definitions: [
                    'Instantiating an array inline using the new keyword along with an initializer list.',
                    'You must not specify a size inside the square brackets when using this syntax.'
                ], example: {
                    codeExample: {code: 'int[] numbers = new int[]{10, 20, 30, 40};'},
                    explanations: [
                        'Explicitly calls new int[] to allocate memory while mapping the literal values {10, 20, 30, 40} directly to the slots.',
                        'This approach is ideal when you need to declare an array variable first and initialize it later, or pass an array directly into a method argument without creating a variable name.'
                    ]
                }
            },{
                title: 'Element-by-Element Manual Initialization', definitions: ['Assigning unique values to specific array slots one by one using zero-based indexing after memory has been allocated.',], example: {
                    codeExample: {code: 'int[] ages = new int[2];\nages[0] = 25;\nages[1] = 30;'},
                    explanations: [
                        'First, an empty array of size 2 is created. ages[0] = 25 targets the first position (index 0) and changes its value from 0 to 25.',
                        'ages[1] = 30 targets the second position (index 1).'
                    ]
                }
            },
        ]
    }, {
        title: 'Accessing Array Elements', definitions: ['Retrieving a specific value from an array using its position (index). ','The first element is 0, and the last is length - 1.'],
        example: {
            codeExample: {code: `String[] cars = {"Volvo", "BMW", "Ford"};\n\nString firstCar = cars[0]; // Accessing first element\nSystem.out.println(firstCar); // Outputs: Volvo`},
            outputExample: {outputCode: `Volvo`},
            explanation: 'cars[0] refers to the first element in the array cars.'
        }
    }, {
        title: 'Modifying Array Elements',
        definition: 'Changing the value stored at a specific index in an existing array.',
        example: {
            codeExample: {code: `int[] numbers = {10, 20, 30};\n\nnumbers[1] = 50; // Modifying second element\nSystem.out.println(numbers[1]); // Outputs: 50`},
            outputExample: {outputCode: `50`},
            explanation: 'The value 20 at index 1 is replaced with 50. The array becomes {10, 50, 30}.'
        }
    }, {
        title: 'Array Length',
        definitions: [
            'Retrieves the total number of elements allocated in a single-dimensional array.',
            'It reflects allocated spaces, regardless of whether those spaces contain default values (like 0 or null).',
            'Because Java arrays have a fixed size, this value represents the maximum number of elements the array can store and remains permanent throughout the array\'s lifecycle.'
        ],
        example: {
            codeExample: {code: `int[] nums = {1, 2, 3, 4, 5};\nSystem.out.println(nums.length); // Output: 5`}, 
            outputExample: {outputCode: `5`},
            explanations: [`The array numbers is initialized with 5 distinct integer values`, `Accessing numbers.length queries the internal field directly and outputs 5.`]
        }
    }, {
        title: 'Looping Through Arrays',
        definition: 'You can iterate arrays with for, for-each, or while loops.',
        examples: [
            {
                codeExample: {
                    description: 'Using for loop',
                    code: `for (int i = 0; i < array.length; i++) {\n    System.out.println(array[i]);\n}`
                },
                explanation: `Use normal for when you do need the index.`
            }, {
                codeExample: {
                    description: 'Using foreach loop',
                    code: `for (String value : array) {\n    System.out.println(value);\n}`
                },
                explanation: `Use for-each when you don’t need the index.`
            }
        ]
    }, {
        title: 'Default Values',
        definition: 'Arrays auto-initialize with default values.',
        example: {
            codeExample: {
                code: `int[] intArr = new int[3];       // [0, 0, 0]\nString[] strArr = new String[3]; // [null, null, null]`
            },
            explanations: [
                `Numeric → 0`,
                `boolean → false`,
                `Objects → null`
            ]
        }
    }, 
]

export const JavaArrayMultidimensional: Components[] = [
    {
        title: 'What is Multidimensional Arrays?',
        definition: 'An array of arrays elements themselves are arrays. Most common form: 2D arrays (like a table or matrix).',
        example: {
            codeExample: {
                code: `int[][] matrix = new int[3][4]; // 3 rows, 4 columns`
            },
            explanations: [
                `int[3][4] → 3 rows × 4 columns.`,
                `In memory, it’s an array of references to other arrays.`,
                `Each "row" can have different lengths (jagged arrays).`
            ]
        }
    }, {
        title: 'Declaring and Initializing Multidimensional Arrays',
        lists: [
            {
                title: 'Declaring Multidimensional Array',
                definition: `Specify the number of dimensions using multiple sets of [].`,
                example: {
                    codeExample: {code: `int[][] nums;\nString[][][] words;`},
                    explanations: [
                        `Dimensions are indicated by brackets: [][] for 2D, [][][] for 3D.`,
                        `At declaration, size is not yet assigned.`
                    ]
                }
            }, {
                title: 'Initializing a Multidimensional Array',
                example: {
                    codeExamples: [
                        {
                            description: `Fixed-size Initialization`,
                            code: `int[][] grid = new int[2][3]; `,
                            explanations: [`All numbers default to 0.`, `2 rows, 3 columns`]
                        }, {
                            description: `Inline Initialization`,
                            code: `int[][] grid = {\n    {1, 2, 3}, \n    {4, 5, 6}\n};`,
                            explanation: `Creates a 2×3 array with specified values.`
                        }, {
                            description: `Jagged Arrays`,
                            code: `int[][] jagged = new int[3][];\n\njagged[0] = new int[2];\njagged[1] = new int[4];\njagged[2] = new int[1];`,
                            explanation: `Each row can have a different length.`
                        }
                    ]
                }
            },
        ]
    }, {
        title: 'Accessing Elements',
        definition: `Use multiple indexes one for each dimension.`,
        example: {
            codeExample: {
                code: `int[][] matrix = {\n    {10, 20, 30}, {40, 50, 60}\n};\n\nSystem.out.println(matrix[1][2]); // 60\nmatrix[0][1] = 25;                // Update value`
            },
            explanations: [
                `matrix[1][2] → row 1, column 2 (zero-based index).`,
                `First index → row, second index → column.`
            ]
        }
    }, {
        title: 'Looping Through Multidimensional Arrays',
        definition: `Use nested loops for row & column iteration.`,
        example: {
            isTwoCols: true,
            codeExample: {
                code: `int[][] matrix = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\n
for (int i = 0; i < matrix.length; i++) {\n    for (int j = 0; j < matrix[i].length; j++) {\n        System.out.print(matrix[i][j] + " ");\n    }\n    System.out.println();\n}`
            }, outputExample: {outputCode: `1 2 3 \n4 5 6`},
            explanations: [
                `Outer loop → rows (matrix.length).`,
                `Inner loop → columns in that row (matrix[i].length).`
            ]
        }
    }, {
        title: 'Enhanced For Loop',
        definition: `More readable when you don’t need explicit indices.`,
        example: {
            codeExample: {
                code: `for (int[] row : matrix) {\n    for (int val : row) {\n        System.out.print(val + " ");\n    }\n    System.out.println();\n}`
            },
        }
    }
]*/

export const JavaArrayPropertiesAndMethods: Components[] = [
    {
        title: 'Java Properties', lists: [
            {
                title: 'length', definitions: [
                    'In Java, array.length is a built-in public property that returns the total capacity or maximum number of elements an array can hold.',
                    'Unlike collections or strings, this value is established permanently when the array is initialized and cannot be changed dynamically.'
                ],
                examples: [
                    {description: 'Basic Single-Dimensional Array Length', 
                        codeExample: {code: `int[] numbers = new int[5];\nSystem.out.println(numbers.length); // Output: 5`}, 
                        outputExample: {outputCode: '5'},
                        explanation: 'The new int[5] keyword reserves exactly 5 integer slots in memory. The length property instantly retrieves this allocated size, returning 5.'},
                    {description: 'Array Literal Initialization Length', 
                        codeExample: {code: `String[] fruits = {"Apple", "Banana", "Cherry"};\nint size = fruits.length;\nSystem.out.println(size); // Output: 3`}, 
                        outputExample: {outputCode: '3'},
                        explanation: 'Java counts the number of explicit elements wrapped inside the curly braces {} during compile time. Since there are three strings listed, it auto-assigns an immutable length of 3.'},
                    {description: 'Length vs. Zero-Based Indexing', 
                        codeExample: {code: `char[] letters = {'A', 'B', 'C', 'D'};\n\nSystem.out.println("Length: " + letters.length); // Output: 4\nSystem.out.println("Last Element: " + letters[letters.length - 1]); // Output: D`}, 
                        outputExample: {outputCode: '4\nD'},
                        explanation: 'The total item count is 4. Because Java uses zero-based indexing, the index positions span from 0 to 3. Accessing index 4 would trigger a dangerous runtime ArrayIndexOutOfBoundsException. Therefore, the final item sits securely at length - 1.'},
                    {description: 'For-Loop Traversal Guard', 
                        codeExample: {code: `int[] grades = {90, 85, 95};\n\nfor (int i = 0; i < grades.length; i++) {\n    System.out.println(grades[i]);\n}`}, 
                        outputExample: {outputCode: '90\n85\n95'},
                        explanation: 'The loop initializes a counter i at 0. The logic safely checks i < grades.length (which evaluates to i < 3). This keeps the index inside the valid threshold (0, 1, 2) and stops automatically before hits 3.'},
                    {description: 'Multi-Dimensional Array (2D Matrix Rows)', 
                        codeExample: {code: `int[][] matrix = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\n\nSystem.out.println(matrix.length); // Output: 2`}, 
                       outputExample: {outputCode: '2'},
                        explanation: 'In Java, a 2D array is structurally treated as an "array of arrays". Calling .length directly on the root reference returns the number of sub-arrays contained inside it, which matches the total row count.'},
                    {description: 'Multi-Dimensional Array (2D Matrix Columns)', 
                        codeExample: {code: `int[][] matrix = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\n\nSystem.out.println(matrix[0].length); // Output: 3`}, 
                        outputExample: {outputCode: '3'},
                        explanation: 'matrix[0] explicitly targets the very first array layer ({1, 2, 3}). Appending .length to that specific row index evaluates the size of that inner array alone, revealing 3 individual columns.'},
                    {description: 'Jagged Array Rows of Variable Sizes', 
                        codeExample: {code: `int[][] jagged = {\n    {1, 2},\n    {3, 4, 5, 6}\n};\n\nSystem.out.println(jagged[0].length); // Output: 2\nSystem.out.println(jagged[1].length); // Output: 4`}, 
                        outputExample: {outputCode: '2\n4'},
                        explanation: 'Because multi-dimensional arrays in Java isolate rows as independent memory units, row 0 holds an allocated length of 2, while row 1 contains a distinctly unique length of 4.'},
                    {description: 'Null Array Handling Guard', 
                        codeExample: {code: `int[] data = null;\n\nif (data != null) {\n    System.out.println(data.length);\n} else {\n    System.out.println("Array is uninitialized.");\n}`}, 
                        outputExample: {outputCode: 'Array is uninitialized.'},
                        explanation: 'If you attempt to access .length on a null reference variable, the Java Virtual Machine throws a fatal NullPointerException. Validating data != null safely prevents unexpected runtime application failures.'},
                ]
            }
        ]
    }, {
        title: 'Java Methods', 
        example: {syntax: {description: 'Required to insert import on line 1', codeSyntax: 'import java.util.Arrays;'}}, lists: [
            {
                title: 'compare()', definitions: [
                    `Compares two arrays lexicographically (alphabetically or numerically).`,
                    `Returns 0 if equal, a negative number if the first array is smaller, or a positive number if the first array is greater.`
                ], examples: [
                    {description: '', 
                        codeExample: {code: `int[] arr1 = {1, 2, 3};\nint[] arr2 = {1, 2, 3};\nint[] arr3 = {1, 2, 4};\n\nSystem.out.println(Arrays.compare(arr1, arr2)); // Outputs: 0\nSystem.out.println(Arrays.compare(arr1, arr3)); // Outputs: -1 (since 3 < 4)`}, 
                        outputExample: {outputCode: '0\n-1'},
                        explanations: [
                            `The method looks at elements one by one. It returns 0 because arr1 and arr2 match perfectly.`,
                            `It returns -1 for arr1 and arr3 because the first difference occurs at index 2, where 3 is less than 4.`
                        ]},
                ]
            }, {
                title: 'copyOf()', definition: 'Copies an array into a brand new array and truncates or pads it with default values to fit a new length.', examples: [
                    {description: '', 
                        codeExample: {code: `int[] original = {1, 2, 3};\nint[] expanded = Arrays.copyOf(original, 5);\n\nSystem.out.println(Arrays.toString(expanded)); // Outputs: [1, 2, 3, 0, 0]`}, 
                        outputExample: {outputCode: ''},
                        explanations: [
                            `The new array takes all elements from original.`,
                            `Because the requested length (5) is larger than the original length (3), Java pads the remaining slots with the default integer value 0.`
                        ]},
                ]
            }, {
                title: 'deepEquals()', definition: 'Compares two multidimensional (nested) arrays to check whether they are deeply equal.', examples: [
                    {description: '', 
                        codeExample: {code: `int[][] matrix1 = {{1, 2}, {3, 4}};\nint[][] matrix2 = {{1, 2}, {3, 4}};\n\nSystem.out.println(Arrays.deepEquals(matrix1, matrix2)); // Outputs: true`}, 
                        outputExample: {outputCode: 'true'},
                        explanations: [
                            `Regular .equals() only checks the top-level references of nested arrays.`,
                            `deepEquals() looks inside the inner arrays to confirm that every nested element matches perfectly.`
                        ]},
                ]
            }, {
                title: 'equals()', definition: 'Checks if two single-dimensional arrays are equal in both content and order.', examples: [
                    {description: '', 
                        codeExample: {code: `int[] list1 = {1, 2, 3};\nint[] list2 = {1, 2, 3};\nint[] list3 = {3, 2, 1};\n\nSystem.out.println(Arrays.equals(list1, list2)); // Outputs: true\nSystem.out.println(Arrays.equals(list1, list3)); // Outputs: false`}, 
                        outputExample: {outputCode: 'true\nfalse'},
                        explanations: [
                            `list1 and list2 return true because they contain identical numbers in the exact same order.`,
                            `list3 returns false because the order of elements is different.`
                        ]},
                ]
            }, {
                title: 'fill()', definition: 'Assigns a specified value to every single slot of an array.', examples: [
                    {description: '', 
                        codeExample: {code: `int[] scores = new int[4];\nArrays.fill(scores, 10);\n\nSystem.out.println(Arrays.toString(scores)); // Outputs: [10, 10, 10, 10]`}, 
                        outputExample: {outputCode: ''},
                        explanations: [`Instead of using a for loop to initialize an empty array, Arrays.fill() instantly overrides every element in scores with the number 10.`,]},
                ]
            }, {
                title: 'mismatch()', definitions: [
                    `Finds and returns the index position of the first conflict/difference between two arrays.`,
                    `Returns the index of the first mismatch, or -1 if no mismatch is found.`
                ], examples: [
                    {description: '', 
                        codeExample: {code: `int[] setA = {10, 20, 30, 40};\nint[] setB = {10, 20, 99, 40};\n\nSystem.out.println(Arrays.mismatch(setA, setB)); // Outputs: 2`}, 
                        outputExample: {outputCode: '2'},
                        explanations: [
                            `Java compares index 0 (10 vs 10) and index 1 (20 vs 20).`,
                            `At index 2, 30 does not equal 99, so the method immediately stops and returns 2.`
                        ]},
                ]
            }, {
                title: 'sort()', definition: 'Rearranges the elements of an array into ascending order.', examples: [
                    {description: '', 
                        codeExample: {code: `int[] numbers = {5, 1, 4, 2};\nArrays.sort(numbers);\n\nSystem.out.println(Arrays.toString(numbers)); // Outputs: [1, 2, 4, 5]`}, 
                        outputExample: {outputCode: '[1, 2, 4, 5]'},
                        explanations: [`The method directly modifies the original numbers array, organizing it from the smallest value to the largest value.`,]},
                ]
            }
        ]
    }
]
