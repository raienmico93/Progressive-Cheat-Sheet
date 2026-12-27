import { type Components } from "../../../../components/Documentation"

export const ArrayIndexing: Components[] = [
    {
        title: 'What is Array Indexing?', definitions: [
            'NumPy array indexing is the process of accessing or extracting specific elements, rows, columns, or subsets of an array.',
            'It relies on zero-based indexing (where counting starts at 0) and uses a set of square brackets [] immediately following the array name.'
        ]
    }, {
        title: 'Basic Single-Element Indexing', definition: 'Accessing a single specific value in a 1D or multidimensional array using its zero-based position.', 
        examples: [
            {
                description: '1D Array',
                codeExample: {code: 'import numpy as np\n\narr1d = np.array([10, 20, 30, 40])\nprint(arr1d[2])  # Output: 30'},
                outputExample: {outputCode: '30'}, explanations: ['Indexing starts at 0.','arr1d[2] targets the third item.']
            }, {
                description: '2D Array',
                codeExample: {code: 'import numpy as np\n\narr2d = np.array([[1, 2, 3], [4, 5, 6]])\n\nprint(arr2d[1])     # Output: [4, 5, 6]\nprint(arr2d[1, 2])  # Output: 6'},
                outputExample: {outputCode: '[4, 5, 6]\n6'}, explanations: [
                    'For multidimensional arrays, use a single set of square brackets with comma-separated indices ([row, column]) rather than separate brackets ([row][column]) to improve memory speed and syntax cleanlines. ',
                    'Here, arr2d[1, 2] extracts the element at row index 1, column index 2.'
                ]
            }]
    }, {
        title: 'Negative Indexing', definition: 'Accessing elements relative to the end of the array using negative integers.', example: {
            codeExample: {code: 'import numpy as np\n\narr = np.array([10, 20, 30, 40, 50])\n\nprint(arr[-1])  # Output: 50\nprint(arr[-3])  # Output: 30'},
            outputExample: {outputCode: '50\n30'}, explanations: [
                'An index of -1 refers to the absolute last element, -2 refers to the second to last, and so on.',
                'It eliminates the need to calculate the total length of the array dynamically.'
            ]
        }
    }
]