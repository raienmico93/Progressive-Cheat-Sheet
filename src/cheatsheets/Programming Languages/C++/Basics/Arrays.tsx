import { type Components } from "../../../../components/Documentation"

export const CPPArrays: Components[] = [
    {
        title: 'What is Arrays in C++?',
        definitions: [
            `C++ arrays are data structures that store multiple elements of the same type in contiguous memory locations. `,
            `They provide fast, direct access to elements via an index, which always starts at 0. Their size is fixed at compile-time.`
        ]
    }, {
        title: 'Declaration and Initialization',
        lists: [
            {
                title: 'Basic Declaration',
                definition: 'Reserves a fixed block of memory for a specific number of elements of a chosen type.',
                example: {
                    codeExample: {code: `int marks[5];`},
                    explanation: 'This creates an array named marks that can hold 5 integers. Without initialization, these elements typically contain "garbage" or undefined values.'
                }
            }, {
                title: 'Declaration with Full Initialization',
                definition: 'Assigns specific values to every element in the array at the moment of creation.',
                example: {
                    codeExample: {code: `int numbers[5] = {10, 20, 30, 40, 50};`},
                    explanation: 'Each value in the curly braces (initializer list) is assigned sequentially to indices 0 through 4.'
                }
            },{
                title: 'Implicit Sizing (Automatic Size)',
                definition: `The compiler automatically determines the array's size based on the number of elements in the initialization list.`,
                example: {
                    codeExample: {code: `int ages[] = {19, 21, 18};`},
                    explanation: 'Because there are 3 values provided, the compiler automatically sets the size of ages to 3.'
                }
            },{
                title: 'Partial Initialization',
                definition: 'Assigning values to only a subset of the array elements.',
                example: {
                    codeExample: {code: `int scores[5] = {90, 85};`},
                    explanation: 'The first two elements (indices 0 and 1) are set to 90 and 85. All remaining elements (indices 2 to 4) are automatically initialized to zero.'
                }
            },{
                title: 'Zero Initialization',
                definition: 'A specific form of partial initialization used to set all array elements to zero.',
                example: {
                    codeExample: {code: `int data[100] = {0}; // or\nint data[100] = {};`},
                    explanation: 'Providing a single zero or an empty brace set {} triggers value-initialization, which sets every element in the array to 0.'
                }
            },{
                title: 'Universal/Uniform Initialization (C++11 and later)',
                definition: 'A modern syntax that allows omitting the equals sign when using an initializer list.',
                example: {
                    codeExample: {code: `int vals[3]{1, 2, 3};`},
                    explanation: 'This functions exactly like the standard initialization but is part of the uniform initialization syntax introduced to make C++ declarations more consistent.'
                }
            },{
                title: 'Multi-Dimensional Array Initialization',
                definition: 'Initializing arrays that represent grids or matrices (arrays of arrays).',
                example: {
                    codeExample: {code: `int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};`},
                    explanation: 'The first set of braces represents rows, and the inner braces represent the elements within those rows.'
                }
            },{
                title: 'Character Array Initialization (Strings)',
                definition: 'Initializing an array of char types using a string literal.',
                example: {
                    codeExample: {code: `char greeting[] = "Hello";`},
                    explanation: 'This creates an array of size 6. It includes the 5 characters in "Hello" plus an implicit null terminator \\0 at the end.'
                }
            }
        ]
    }, {
        title: 'Indexing and Access',
        lists: [
            {
                title: 'Basic Array Indexing',
                definition: 'C++ arrays use zero-based indexing, meaning the first element is at index 0 and the last element is at size - 1.',
                example: {
                    codeExample: {code: `int numbers[5] = {10, 20, 30, 40, 50};\n\ncout << numbers[0];  // Accesses the first element\ncout << numbers[1];  // Accesses the second element\ncout << numbers[-1]; // Accesses the last element`},
                    outputExample: {outputCode: `10\n20\n50`},
                    explanation: 'In this 5-element array, the indices are 0, 1, 2, 3, 4. numbers[0] refers to the memory location of the first integer, 10.'
                }
            }, {
                title: 'Accessing Elements',
                definition: 'You access or modify an element by placing its index inside square brackets [] following the array name.',
                example: {
                    codeExample: {code: `string cars[3] = {"Volvo", "BMW", "Ford"};\ncars[1] = "Tesla"; // Updates "BMW" to "Tesla"`},
                    explanation: ' The subscript operator [] identifies the specific storage location. Writing cars[1] targets the second position in the sequence.'
                }
            }, {
                title: 'Out-of-Bounds Access',
                definition: 'Accessing an index outside the range [0, size-1] leads to undefined behavior because C++ does not perform automatic bounds checking.',
                example: {
                    codeExample: {code: `int arr[3] = {1, 2, 3};\ncout << arr[10]; // Error: Out of bounds`},
                    explanation: 'This may print a "garbage" value from adjacent memory or cause a program crash (segmentation fault) since index 10 does not exist for this array.'
                }
            }, {
                title: 'Multidimensional Array Access',
                definition: 'Elements in 2D arrays are accessed using two indices: [row][column].',
                example: {
                    codeExample: {code: `int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};\ncout << matrix[1][0]; // Accesses 4`},
                    explanation: 'matrix[1][0] points to the first element (index 0) of the second row (index 1). You can think of it as an "array of arrays".'
                }
            }, {
                title: 'Memory Address & Indexing',
                definition: 'Array elements are stored in contiguous (consecutive) memory locations. The index acts as an offset from the starting address.',
                example: {
                    codeExample: {code: `int x[3] = {5, 10, 15};\n// If &x[0] is 3000, &x[1] is 3004 (for 4-byte ints)`},
                    explanation: 'Because they are next to each other, the compiler calculates the address of x[i] as: Starting Address + (i * Size of Data Type).'
                }
            }, {
                title: 'Iterating with Loops',
                definition: 'A for loop is typically used to access every element sequentially by using the loop counter as the array index.',
                example: {
                    codeExample: {code: `int scores[3] = {90, 85, 80};\n\nfor (int i = 0; i < 3; i++) {\n    cout << scores[i] << " ";\n}`},
                    explanation: 'The loop starts at index 0 and continues while i is less than the array size (3), effectively visiting scores[0], scores[1], and scores[2]. '
                }
            }
        ]
    }
]

/*
*/