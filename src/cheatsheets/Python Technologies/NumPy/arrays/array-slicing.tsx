import { type Components } from "../../../../components/Documentation"

export const ArraySlicing: Components[] = [
    {
        title: 'What is Slicing?', definitions: [
            'NumPy array slicing extracts subsets of data from an array without copying the underlying memory.',
            'It uses the syntax [start:stop:step] inside square brackets.'
        ]
    }, {
        title: 'Core Concepts', table: {
            rowHeaders: true, equalWidth: true, td: [
                ['Start', 'The index where the slice begins (inclusive, defaults to 0).'],
                ['Stop', 'The index where the slice ends (exclusive, defaults to array length).'],
                ['Step', 'The increment value between elements (defaults to 1).'],
                ['Memory View', 'Modifying a slice directly updates the original array data.']
            ]
        }
    }, {
        title: '1D Array Slicing', lists: [
            {
                title: 'Basic Range Slicing', definition: 'Extracts elements from a specific starting index up to, but not including, a specific ending index.', example: {
                    codeExample: {code: 'import numpy as np\n\narr = np.array([10, 20, 30, 40, 50, 60])\nprint(arr[1:4])'},
                    outputExample: {outputCode: '[20 30 40]'}, 
                    explanations: ['Begins at index 1 (value 20) and finishes right before index 4 (value 50), yielding elements at positions 1, 2, and 3.',]
                }
            }, {
                title: 'Omitting Start or Stop', definition: 'Leaving out start defaults the boundary to the beginning of the array; leaving out stop defaults the boundary to the final element.', example: {
                    codeExample: {code: 'import numpy as np\n\narr = np.array([10, 20, 30, 40, 50, 60])\nprint(arr[:3])  # Output: [10 20 30]\nprint(arr[3:])  # Output: [40 50 60]'},
                    outputExample: {outputCode: '[10, 20, 30]\n[40, 50, 60]'}, explanations: [
                        '[:3] slices elements from position 0 up to 3 (exclusive).', '[3:] slices everything starting from position 3 through the remaining length.'
                    ]
                }
            }, {
                title: 'Step Slicing', definition: 'Adjusts the gap sequence between elements inside the specified selection range.', example: {
                    codeExample: {code: 'import numpy as np\n\narr = np.array([10, 20, 30, 40, 50, 60])\nprint(arr[0:6:2])'},
                    outputExample: {outputCode: '[10 30 50]'}, explanations: ['Iterates across the whole array length but jumps over indices by a step size of 2, picking positions 0, 2, and 4.',]
                }
            }, {
                title: 'Negative Slicing', definition: 'Counts elements relative to the end of the array, where -1 represents the last item.', example: {
                    codeExample: {code: 'import numpy as np\n\narr = np.array([10, 20, 30, 40, 50, 60])\nprint(arr[-4:-1])'},
                    outputExample: {outputCode: '[30 40 50]'}, 
                    explanations: ['Slices from index -4 (value 30) up to index -1 (value 60, exclusive), extracting entries from right to left.',]
                }
            }, {
                title: 'Complete Array Reversal', definition: 'Flips the order of elements using a step configuration of -1.', example: {
                    codeExample: {code: 'import numpy as np\n\narr = np.array([10, 20, 30, 40, 50, 60])\nprint(arr[::-1])'},
                    outputExample: {outputCode: '[60 50 40 30 20 10]'}, 
                    explanations: ['Leaving start and stop blank targets the entire data range, while the negative step flips the travel direction backward.']
                }
            }
        ]
    }, {
        title: '2D Array Slicing', definition: 'We will use this base matrix for the following multi-dimensional examples:', example: {
            codeExample: {code: 'import numpy as np\nmatrix = np.array([\n    [11, 12, 13, 14],\n    [21, 22, 23, 24],\n    [31, 32, 33, 34]\n])'}
        },
        lists: [
            {
                title: 'Extracting specific Rows', definition: 'Limits selection ranges exclusively along the primary vertical row axis.', example: {
                    codeExample: {code: 'print(matrix[0:2, :])'},
                    outputExample: {outputCode: '[[11 12 13 14]\n [21 22 23 24]]'}, 
                    explanations: ['Slices row indices 0 up to 2 (exclusive) and uses a standalone colon : to preserve every corresponding column entry.']
                }
            }, {
                title: 'Extracting specific Columns', definition: 'Limits selection ranges exclusively along the secondary horizontal column axis.', example: {
                    codeExample: {code: 'print(matrix[:, 1:3])'},
                    outputExample: {outputCode: '[[12 13]\n [22 23]\n [32 33]]'}, 
                    explanations: ['The first colon : retains every row, while 1:3 isolates column columns at indices 1 and 2.',]
                }
            }, {
                title: 'Sub-grid Subsetting', definition: 'Slices a specific bounding box of intersecting internal rows and columns simultaneously.', example: {
                    codeExample: {code: 'print(matrix[1:3, 2:4])'},
                    outputExample: {outputCode: '[[23 24]\n [33 34]]'}, 
                    explanations: ['Isolates rows 1 and 2 combined with columns 2 and 3 to extract a 2 × 2 matrix chunk.']
                }
            }, {
                title: 'Strided Grid Downsampling', definition: 'Skips rows and columns at standard intervals using two-dimensional stepping.', example: {
                    codeExample: {code: 'print(matrix[::2, ::2])'},
                    outputExample: {outputCode: '[[11 13]\n [31 33]]'}, 
                    explanations: ['Extracts every second row (indices 0 and 2) and every second column (indices 0 and 2) across the table layout.']
                }
            }
        ]
    }
]

/*
*/