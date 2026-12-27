import { type Components } from "../../../../components/Documentation"

export const ArrayInspection: Components[] = [
    {
        title: 'What is Array Inspection?', definitions: [
            'NumPy array inspection functions are essential for understanding the dimensions, size, and memory footprint of your data.',
            'Use these attributes and methods to debug, reshape, and analyze arrays efficiently before running mathematical or machine learning operations.'
        ]
    }, {
        title: 'ndim', definitions: [
            'The ndim attribute in NumPy returns the number of dimensions (axes) of an array.',
            'It is a read-only attribute accessed without parentheses (e.g., array.ndim)'
        ], examples: [
            {
                description: '0-Dimensional (0-D) Arrays',
                codeExample: {code: `import numpy as np\n\nscalar_array = np.array(42)\nprint(scalar_array.ndim)`},
                outputExample: {outputCode: `0`},
                explanations: ['42 is a single number with no dimensions.']
            }, {
                description: '1-Dimensional (1-D) Arrays',
                codeExample: {code: `import numpy as np\n\nvector_array = np.array([1, 2, 3, 4])\nprint(vector_array.ndim)`},
                outputExample: {outputCode: `1`},
                explanations: ['The array is created using a single list of numbers.', 'It has only one axis representing the length of the list.']
            }, {
                description: '2-Dimensional (2-D) Arrays',
                codeExample: {code: `import numpy as np\n\nmatrix_array = np.array([[1, 2, 3], [4, 5, 6]])\nprint(matrix_array.ndim)`},
                outputExample: {outputCode: `2`},
                explanations: ['The array contains lists nested inside a main list, representing a grid with 2 rows and 3 columns.']
            }, {
                description: '3-Dimensional (3-D) Arrays',
                codeExample: {code: `import numpy as np\n\ntensor_array = np.array([[[1, 2], [3, 4]], [[5, 6], [7, 8]]])\nprint(tensor_array.ndim) # Output: 3`},
                outputExample: {outputCode: `3`},
                explanations: ['This array consists of two 2x2 matrices nested together, adding a third dimension (depth).']
            }
        ]
    }, {
        title: 'shape', definitions: [
            'The shape attribute in NumPy returns a tuple of integers indicating the number of elements stored along each dimension (axis) of an array.',
            'It is one of the most fundamental properties used to understand and validate array structures before performing complex matrix mathematics, broadcasting, or data transformations.'
        ], examples: [
            {
                description: '0D Array (Scalar)',
                codeExample: {code: `import numpy as np\n\narr = np.array(42)\nprint(arr.shape)`},
                outputExample: {outputCode: `()`},
                explanations: ['Returns an empty tuple because a scalar has 0 dimensions.']
            }, {
                description: '1D Array (Vector)',
                codeExample: {code: `arr = np.array([10, 20, 30, 40])\nprint(arr.shape)`},
                outputExample: {outputCode: `(4,)`},
                explanations: ['Returns a tuple with one integer and a trailing comma, indicating a 1D structure containing exactly 4 elements.']
            }, {
                description: '2D Array (Matrix)',
                codeExample: {code: `arr = np.array([[1, 2, 3], [4, 5, 6]])\nprint(arr.shape)`},
                outputExample: {outputCode: `(2, 3)`},
                explanations: ['Returns (rows, columns). There are 2 rows (outer arrays) and 3 columns (elements inside each row).']
            }, {
                description: '3D Array (Tensor / Stacks)',
                codeExample: {code: `arr = np.array([[[1, 2], [3, 4]], [[5, 6], [7, 8]]])\nprint(arr.shape)`},
                outputExample: {outputCode: `(2, 2, 2)`},
                explanations: ['Formatted as (matrices/blocks, rows, columns). Represents 2 blocks of 2D arrays, where each block contains 2 rows and 2 columns.']
            }, 
        ]
    }, {
        title: 'size', definitions: [
            'The size attribute returns the total number of elements in an array.',
            'It can be accessed directly as an attribute of an array (array.size) or used as a function (np.size(array)) to find the element count globally or along a specific structural axis.'
        ], examples: [
            {
                description: '1D Vector',
                codeExample: {code: `import numpy as np\n\narr_1d = np.array([10, 20, 30, 40])\nprint(arr_1d.size)  # Output: 4`},
                outputExample: {outputCode: `4`},
                explanations: ['The array holds exactly 4 values, so .size outputs 4.']
            }, {
                description: '2D Matrix',
                codeExample: {code: `import numpy as np\n\narr_2d = np.array([[1, 2, 3], [4, 5, 6]])\nprint(arr_2d.size)  # Output: 6`},
                outputExample: {outputCode: `6`},
                explanations: [
                    'The matrix has a structural layout of 2 rows and 3 columns (2 × 3).', 'The .size attribute multiplies these dimensions together (2 × 3 = 6) to compute the total number of items.']
            }, {
                description: 'The np.size() Function with axis np.size(array, axis=None)',
                codeExample: {code: `import numpy as np\n\nmatrix = np.array([[1, 2, 3, 4],\n                   [5, 6, 7, 8]])\n
# Count along rows\nprint(np.size(matrix, axis=0))  # Output: 2\n
# Count along columns\nprint(np.size(matrix, axis=1))  # Output: 4`},
                outputExample: {outputCode: `2\n4`},
                explanations: ['axis=0: Counts the number of rows down the vertical tracking path. The output is 2.', 
                    'axis=1: Counts the number of columns across the horizontal tracking path. The output is 4.']
            }, {
                description: 'Empty Arrays vs. Scalar Arrays',
                codeExample: {code: `import numpy as np\n\n# Empty Array\nempty_arr = np.array([])\nprint(empty_arr.size)  # Output: 0\n
# Scalar (0D Array)\nscalar_arr = np.array(42)\nprint(scalar_arr.size)  # Output: 1`},
                outputExample: {outputCode: `0\n1`},
                explanations: ['Empty Array: The structure contains no underlying items, forcing .size to immediately return 0.', 
                    'Scalar Array: A 0-dimensional block holds exactly one discrete data unit, keeping the total global element count at 1.']
            }, 
        ]
    }, {
        title: 'dtype', definitions: ['Returns the data type of the array\'s elements (e.g., int32, float64, bool).',], examples: [
            {
                description: '',
                codeExample: {code: `import numpy as np\n\narr = np.array([1.5, 2.7, 3.1])\nprint(arr.dtype)`},
                outputExample: {outputCode: `float64`},
                explanations: ['Since the elements contain decimals, NumPy defaults the array type to float.', 'The output will be float64 (or float32 depending on your system architecture).']
            }
        ]
    }, {
        title: 'itemsize', definitions: ['Returns the size in bytes of a single element in the array.',], examples: [
            {
                codeExample: {code: `import numpy as np\n\narr = np.array([1, 2, 3], dtype=np.int32)\nprint(arr.itemsize)`},
                outputExample: {outputCode: `4`},
                explanations: ['An int32 data type takes up 32 bits, which is exactly 4 bytes.']
            }
        ]
    }
]

/* 

*/