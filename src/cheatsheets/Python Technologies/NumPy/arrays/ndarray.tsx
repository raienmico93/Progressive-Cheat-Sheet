import { type Components } from "../../../../components/Documentation"

export const Ndarray: Components[] = [
    {
        title: "NumPy ndarray",
        definitions: [
            "Core Definition: An n-dimensional array object in NumPy that stores a homogeneous collection of fixed-size items of the same data type, arranged in a strided memory layout, and exposes a powerful interface for vectorized operations.",
            "Technical Definition: A subclass of numpy.generic's array interface; a multidimensional container of elements of the same dtype, with attributes shape, strides, and data pointer, supporting advanced indexing, broadcasting, and C/Fortran memory order.",
            "Beginner-Friendly Explanation: Think of a NumPy ndarray as a supercharged spreadsheet or grid of numbers (or other data types) that lets you perform math on entire blocks at once, without writing loops."
        ],
        lists: [
            {
                title: "ndarray Creation",
                definitions: [
                    "Core Definition: The process of instantiating ndarray objects from Python sequences, files, or using NumPy factory functions.",
                    "Technical Definition: Allocation of a contiguous or strided memory block of a specified dtype and shape, typically via np.array, np.zeros, np.empty, np.arange, etc., with optional copy and order parameters.",
                    "Beginner-Friendly Explanation: Making a new array object from a list, a range, or by generating it with built-in helper functions."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General creation function signatures",
                                    code: `np.array(object, dtype=None, copy=True, order='K', subok=False, ndmin=0)
np.zeros(shape, dtype=float, order='C')
np.ones(shape, dtype=float, order='C')
np.empty(shape, dtype=float, order='C')
np.arange([start,] stop[, step,], dtype=None)
np.linspace(start, stop, num=50, endpoint=True, retstep=False, dtype=None)`,
                                    explanations: [
                                        "object: any array-like structure, e.g., list, tuple, or existing ndarray.",
                                        "shape: an integer or tuple of integers specifying dimensions; for example, (2, 3) creates a 2x3 array.",
                                        "dtype: desired data type, e.g., np.int64, np.float32, or a string like 'float32'.",
                                        "order: memory layout, 'C' for row-major, 'F' for column-major, 'K' for as close as possible to input layout.",
                                        "np.arange works like Python range but returns an ndarray; step can be fractional but may cause floating-point inaccuracies.",
                                        "np.linspace includes the endpoint by default and returns num evenly spaced samples."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Creating arrays from lists, zeros, and ranges",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

# 1. From a nested list
arr_list = np.array([[1, 2, 3], [4, 5, 6]])
print("arr_list:\\n", arr_list)
print("shape:", arr_list.shape, "dtype:", arr_list.dtype)

# 2. Zeros with specified shape and dtype
arr_zeros = np.zeros((2, 2), dtype=np.int32)
print("\\narr_zeros:\\n", arr_zeros)

# 3. arange sequence
arr_range = np.arange(0, 10, 2)
print("\\narr_range:", arr_range)

# 4. linspace for equally spaced floats
arr_lin = np.linspace(0, 1, num=5)
print("\\narr_lin:", arr_lin)`,
                                        explanations: [
                                            "np.array infers dtype from Python ints, defaulting to int64 on most platforms.",
                                            "shape attribute shows dimensions; (2,3) for the nested list.",
                                            "np.zeros creates an array filled with zeros; dtype=np.int32 ensures 32-bit integers.",
                                            "np.arange(0,10,2) yields 0,2,4,6,8, excluding the stop value 10.",
                                            "np.linspace(0,1,5) produces five evenly spaced numbers including both endpoints."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `arr_list:
 [[1 2 3]
 [4 5 6]]
shape: (2, 3) dtype: int64

arr_zeros:
 [[0 0]
 [0 0]]

arr_range: [0 2 4 6 8]

arr_lin: [0.   0.25 0.5  0.75 1.  ]`,
                                    explanations: [
                                        "The nested list becomes a 2D array; dtype is platform-dependent but usually int64.",
                                        "Zeros array is 2x2 with int32 dtype; displayed without decimal points.",
                                        "arange stops before the stop argument.",
                                        "linspace includes both endpoints and produces floats."
                                    ]
                                },
                                explanations: [
                                    "The script demonstrates four common creation functions.",
                                    "Always verify shape and dtype after creation to avoid surprises.",
                                    "np.linspace is preferred for non-integer step sequences."
                                ]
                            },
                            {
                                description: "Using asarray to avoid unnecessary copies",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

original = np.arange(5)
view_or_copy = np.asarray(original, dtype=np.int64)
print("original is view_or_copy:", original is view_or_copy)
print("Shares memory:", np.shares_memory(original, view_or_copy))

# Changing view_or_copy affects original if it is a view
view_or_copy[0] = 99
print("original after change:", original)`,
                                        explanations: [
                                            "np.asarray returns the same object if dtype matches and no copy is needed.",
                                            "np.shares_memory confirms both arrays reference the same underlying data.",
                                            "Modifying the returned array changes the original because they share memory."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `original is view_or_copy: True
Shares memory: True
original after change: [99  1  2  3  4]`,
                                    explanations: [
                                        "Since no dtype conversion was needed, asarray returned the original object.",
                                        "Modifications propagate because both names point to the same memory block."
                                    ]
                                },
                                explanations: [
                                    "Use np.asarray when you want to accept either ndarray or list-like input without unnecessary copying.",
                                    "Be cautious: if a copy is unavoidable, asarray will return a new array; check with np.shares_memory if needed."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Loading a CSV file into an ndarray using np.genfromtxt.",
                            "Initializing a large matrix of zeros for a finite-difference simulation.",
                            "Creating coordinate grids with np.meshgrid for 3D plotting.",
                            "Generating test input sequences for a machine learning model using np.arange or np.linspace."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Irregular nested list causes ValueError",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np
arr = np.array([[1, 2], [3, 4, 5]])`,
                                        explanations: [
                                            "The inner lists have different lengths, so NumPy cannot form a rectangular array.",
                                            "A ValueError: setting an array element with a sequence is raised."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np
arr = np.array([[1, 2], [3, 4]])  # all rows same length`,
                                        explanations: [
                                            "Ensure all nested sequences have the same length.",
                                            "Alternatively use dtype=object to create an object array, but that loses performance benefits."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always validate input data shape before conversion.",
                                    "Using dtype=object is a last resort for truly irregular data."
                                ]
                            },
                            {
                                description: "Unexpected dtype from integer input",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np
arr = np.array([1, 2, 3])
# Assume arr is int8, but it is int64`,
                                        explanations: [
                                            "Default integer dtype is platform-dependent (usually int64).",
                                            "Assuming a smaller dtype can lead to memory waste or incorrect type comparisons."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np
arr = np.array([1, 2, 3], dtype=np.int8)`,
                                        explanations: [
                                            "Explicitly specify dtype to control memory usage and numerical behavior.",
                                            "Check arr.dtype after creation."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always set dtype explicitly when memory or precision matters.",
                                    "Use np.iinfo(arr.dtype) to see limits."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy array creation routines - https://numpy.org/doc/stable/reference/routines.array-creation.html",
                            "numpy.array - https://numpy.org/doc/stable/reference/generated/numpy.array.html",
                            "numpy.asarray - https://numpy.org/doc/stable/reference/generated/numpy.asarray.html",
                            "numpy.zeros - https://numpy.org/doc/stable/reference/generated/numpy.zeros.html",
                            "numpy.arange - https://numpy.org/doc/stable/reference/generated/numpy.arange.html",
                            "numpy.linspace - https://numpy.org/doc/stable/reference/generated/numpy.linspace.html"
                        ]
                    }
                ]
            },
            {
                title: "ndarray Attributes",
                definitions: [
                    "Core Definition: Properties of an ndarray that describe its shape, data type, memory layout, and underlying data.",
                    "Technical Definition: Read-only or read-write attributes such as shape, dtype, strides, ndim, size, itemsize, nbytes, and flags, which provide metadata about the array's memory and structure.",
                    "Beginner-Friendly Explanation: Built-in information about an array, like how many rows and columns it has, what type of data it holds, and how much memory it uses."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Attribute access syntax",
                                    code: `arr.ndim          # integer
arr.shape         # tuple of ints
arr.size          # integer
arr.dtype         # dtype object
arr.itemsize      # integer bytes
arr.nbytes        # integer total bytes
arr.strides       # tuple of ints
arr.flags         # flag object`,
                                    explanations: [
                                        "All attributes are accessed using dot notation.",
                                        "shape and strides can be assigned for some arrays to change view properties, but not for non-contiguous arrays.",
                                        "dtype cannot be changed after creation; use astype to create a copy with new dtype.",
                                        "flags is read-only and provides booleans like C_CONTIGUOUS, F_CONTIGUOUS, OWNDATA, WRITEABLE."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Inspecting attributes of a 2D array",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

arr = np.arange(12, dtype=np.float64).reshape(3, 4)
print("ndim:", arr.ndim)
print("shape:", arr.shape)
print("size:", arr.size)
print("dtype:", arr.dtype)
print("itemsize:", arr.itemsize, "bytes")
print("nbytes:", arr.nbytes, "bytes")
print("strides:", arr.strides)
print("flags:\\n", arr.flags)`,
                                        explanations: [
                                            "arr is a 3x4 array of float64.",
                                            "ndim should be 2.",
                                            "size = 3*4 = 12.",
                                            "itemsize for float64 is 8 bytes.",
                                            "nbytes = 12*8 = 96.",
                                            "strides show bytes to move along each axis; for C order, last axis stride is itemsize."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `ndim: 2
shape: (3, 4)
size: 12
dtype: float64
itemsize: 8 bytes
nbytes: 96 bytes
strides: (32, 8)
flags:
   C_CONTIGUOUS : True
   F_CONTIGUOUS : False
   OWNDATA : True
   WRITEABLE : True
   ALIGNED : True
   WRITEBACKIFCOPY : False`,
                                    explanations: [
                                        "Strides (32,8) mean to move to next row add 32 bytes (4 elements * 8 bytes), to next column add 8 bytes.",
                                        "C_CONTIGUOUS True because created in C order.",
                                        "OWNDATA True because array owns its memory (not a view)."
                                    ]
                                },
                                explanations: [
                                    "Attributes provide quick introspection.",
                                    "Use nbytes to estimate memory footprint.",
                                    "Check flags to determine memory ownership."
                                ]
                            },
                            {
                                description: "View attribute example with slices",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

base = np.arange(10)
view = base[2:5]
print("view:", view)
print("view.ndim:", view.ndim, "shape:", view.shape)
print("view.strides:", view.strides)
print("view.flags.owndata:", view.flags.owndata)
print("Shares memory:", np.shares_memory(base, view))`,
                                        explanations: [
                                            "Slicing creates a view, not a copy.",
                                            "view has same strides as base because slicing does not copy data; it only adjusts offset and length.",
                                            "flags.owndata is False, confirming it is a view."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `view: [2 3 4]
view.ndim: 1 shape: (3,)
view.strides: (8,)
view.flags.owndata: False
Shares memory: True`,
                                    explanations: [
                                        "The view has shape (3,) and stride 8 bytes (same as int64 itemsize).",
                                        "owndata False indicates it does not own the underlying memory."
                                    ]
                                },
                                explanations: [
                                    "Understanding attributes helps avoid unintended data modification.",
                                    "Always check owndata or shares_memory before modifying arrays that might be views."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Checking memory footprint before loading large datasets.",
                            "Verifying contiguity before passing an array to C/Fortran code.",
                            "Debugging shape mismatches in machine learning pipelines.",
                            "Optimizing array layout for cache-friendly access."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Misinterpreting shape for 1D arrays",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `arr = np.array([1, 2, 3])
# Assume shape is (1,3) or (3,1)`,
                                        explanations: [
                                            "A 1D array has shape (3,), not (1,3) or (3,1).",
                                            "Mistaking dimensions can cause broadcasting errors."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `arr = np.array([1, 2, 3])
print(arr.shape)  # (3,)
# To make column vector use reshape(-1,1)`,
                                        explanations: [
                                            "Use reshape to add explicit dimensions when needed.",
                                            "Always print shape to verify."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be explicit about expected dimensions in your code.",
                                    "Use arr.reshape(-1, 1) for column vectors."
                                ]
                            },
                            {
                                description: "Attempting to change dtype via attribute",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `arr = np.array([1, 2, 3])
arr.dtype = np.float64  # raises AttributeError`,
                                        explanations: [
                                            "dtype is a read-only attribute; you cannot assign to it.",
                                            "This raises AttributeError: attribute 'dtype' of 'numpy.ndarray' objects is not writable."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `arr = np.array([1, 2, 3])
arr_float = arr.astype(np.float64)`,
                                        explanations: [
                                            "astype creates a new array with the desired dtype, leaving original unchanged.",
                                            "Check arr_float.dtype to confirm."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Use astype for dtype conversion.",
                                    "Remember that astype may copy data; for large arrays, consider memory."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "numpy.ndarray attributes - https://numpy.org/doc/stable/reference/arrays.ndarray.html#array-attributes",
                            "numpy.ndarray.flags - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.flags.html",
                            "numpy.shares_memory - https://numpy.org/doc/stable/reference/generated/numpy.shares_memory.html",
                            "numpy.ndarray.strides - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.strides.html"
                        ]
                    }
                ]
            },
            {
                title: "Indexing and Slicing",
                definitions: [
                    "Core Definition: Accessing and modifying individual elements or subarrays of an ndarray using integer indices, slices, or arrays of indices.",
                    "Technical Definition: Basic indexing uses integers, slice objects, and ellipsis to return views (for slices) or scalars/copies (for integer indices); advanced indexing returns copies and follows broadcasting rules.",
                    "Beginner-Friendly Explanation: Picking out specific numbers or chunks from an array, like selecting cells from a spreadsheet using row and column numbers."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic indexing syntax",
                                    code: `arr[i]                # first axis
arr[i, j]             # element at row i, column j for 2D
arr[start:stop:step]  # slice along an axis
arr[i, :]             # entire row i
arr[:, j]             # entire column j
arr[..., 0]           # first element along last axis for any dimensions
arr[bool_mask]        # boolean indexing (copy)
arr[[idx1, idx2]]     # fancy indexing (copy)`,
                                    explanations: [
                                        "Commas separate axes; number of indices should match ndim unless using ellipsis or fewer indices (partial indexing).",
                                        "Slices can omit start/stop/step, defaulting to 0, size, 1 respectively.",
                                        "Negative step reverses order.",
                                        "Ellipsis is useful for arrays with many dimensions."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic slicing and integer indexing on 2D array",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

arr = np.arange(12).reshape(3, 4)
print("Original:\\n", arr)

# Slicing first two rows and columns 1 to 3
sub = arr[:2, 1:3]
print("\\nsub = arr[:2, 1:3]:\\n", sub)

# Integer indexing returns lower dimension
element = arr[1, 2]
print("\\narr[1,2]:", element)

# Column selection
col = arr[:, 2]
print("\\narr[:,2]:", col)

# Negative index
last_col = arr[:, -1]
print("\\narr[:, -1]:", last_col)`,
                                        explanations: [
                                            "arr[:2,1:3] selects rows 0 and 1, columns 1 and 2; returns a view.",
                                            "arr[1,2] returns scalar value (8) with dtype int64.",
                                            "arr[:,2] returns 1D array of third column.",
                                            "arr[:,-1] returns last column using negative index."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Original:
 [[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]

sub = arr[:2, 1:3]:
 [[1 2]
 [5 6]]

arr[1,2]: 6

arr[:,2]: [ 2  6 10]

arr[:, -1]: [ 3  7 11]`,
                                    explanations: [
                                        "Slicing preserves dimensions and returns a view.",
                                        "Integer indexing reduces dimension and returns scalar if all axes indexed.",
                                        "Negative indices count from the end."
                                    ]
                                },
                                explanations: [
                                    "Use slices to extract contiguous blocks efficiently.",
                                    "Use negative indexing for convenient access from the end."
                                ]
                            },
                            {
                                description: "Boolean and fancy indexing",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

arr = np.arange(10)
print("arr:", arr)

# Boolean mask for even numbers
mask = arr % 2 == 0
evens = arr[mask]
print("\\nevens:", evens)

# Fancy indexing with integer list
indices = [1, 3, 5, 7]
selected = arr[indices]
print("\\nselected at indices [1,3,5,7]:", selected)

# Fancy indexing with 2D index arrays (advanced)
arr2d = np.arange(12).reshape(3,4)
row_idx = np.array([0, 1, 2])
col_idx = np.array([2, 1, 3])
result = arr2d[row_idx, col_idx]
print("\\narr2d[[0,1,2],[2,1,3]]:", result)`,
                                        explanations: [
                                            "Boolean mask returns a 1D array of elements where mask is True.",
                                            "Fancy indexing with a list returns elements at those positions in the given order.",
                                            "When both row_idx and col_idx are arrays, they are paired element-wise (not a meshgrid)."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `arr: [0 1 2 3 4 5 6 7 8 9]

evens: [0 2 4 6 8]

selected at indices [1,3,5,7]: [1 3 5 7]

arr2d[[0,1,2],[2,1,3]]: [ 2  5 11]`,
                                    explanations: [
                                        "Boolean indexing always returns 1D array.",
                                        "Fancy indexing with list preserves order.",
                                        "Pairwise fancy indexing selects arr2d[0,2], arr2d[1,1], arr2d[2,3]."
                                    ]
                                },
                                explanations: [
                                    "Boolean indexing is powerful for filtering.",
                                    "Fancy indexing with integer arrays can select arbitrary elements; be aware of copy behavior."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Selecting a subset of rows from a dataset based on a condition.",
                            "Extracting specific columns from a CSV-loaded ndarray.",
                            "Cropping an image region using slicing.",
                            "Reordering rows or columns using fancy indexing."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Out-of-bounds index",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `arr = np.arange(5)
val = arr[5]`,
                                        explanations: [
                                            "Index 5 is out of bounds for array of length 5; valid indices are 0-4.",
                                            "Raises IndexError: index 5 is out of bounds for axis 0 with size 5."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `arr = np.arange(5)
val = arr[4]  # last element
# or use negative index: arr[-1]`,
                                        explanations: [
                                            "Use valid index or negative indexing."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always ensure indices are within range.",
                                    "Negative indexing is safe for last elements."
                                ]
                            },
                            {
                                description: "Modifying a slice unexpectedly changes original",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `arr = np.arange(10)
sub = arr[2:5]
sub[0] = 100
print(arr)  # arr[2] now 100 (unintended)`,
                                        explanations: [
                                            "Slicing returns a view, so modifying sub modifies arr.",
                                            "If a copy was intended, this is a bug."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `arr = np.arange(10)
sub = arr[2:5].copy()
sub[0] = 100
print(arr)  # unchanged
print(sub)  # modified copy`,
                                        explanations: [
                                            "Use .copy() to create an independent array when modification should not affect original."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Remember that basic slices are views.",
                                    "Use .copy() when independence is needed."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy indexing - https://numpy.org/doc/stable/user/basics.indexing.html",
                            "numpy.ndarray indexing - https://numpy.org/doc/stable/reference/arrays.indexing.html",
                            "Boolean indexing - https://numpy.org/doc/stable/user/basics.indexing.html#boolean-or-mask-index-arrays",
                            "Fancy indexing - https://numpy.org/doc/stable/user/basics.indexing.html#integer-array-indexing"
                        ]
                    }
                ]
            },
            {
                title: "Views and Copies",
                definitions: [
                    "Core Definition: A view is an ndarray that shares memory with another array; a copy is an independent array with its own data.",
                    "Technical Definition: Views are created by basic slicing, transposing, reshaping (when possible), and np.asarray with no copy; copies are created by np.copy, astype, and advanced indexing, each having own data buffer.",
                    "Beginner-Friendly Explanation: A view is like a window to the same data; if you change what you see through the window, the original changes too. A copy is a duplicate you can modify independently."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "View and copy creation syntax",
                                    code: `view = original[start:stop:step]      # view
copy = original.copy()                # copy
copy2 = original.astype(dtype)       # copy (new dtype)
copy3 = original[[indices]]          # copy (fancy indexing)
copy4 = original[boolean_mask]       # copy (boolean indexing)`,
                                    explanations: [
                                        "Slicing creates a view without copying data.",
                                        ".copy() always creates a full copy.",
                                        "astype always copies because dtype changes.",
                                        "Advanced indexing creates copies because the selected elements may be non-contiguous."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Demonstrating view vs copy with slices",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

original = np.arange(10)
view = original[2:6]
copy = original[2:6].copy()

print("original:", original)
print("view:", view)
print("copy:", copy)
print("Shares memory original-view:", np.shares_memory(original, view))
print("Shares memory original-copy:", np.shares_memory(original, copy))

# Modify view
view[0] = 100
print("\\nAfter view[0]=100:")
print("original:", original)  # changed
print("copy:", copy)          # unchanged

# Modify copy
copy[0] = 200
print("\\nAfter copy[0]=200:")
print("original:", original)  # unchanged
print("copy:", copy)          # changed`,
                                        explanations: [
                                            "view is a slice; shares memory with original.",
                                            "copy is independent; no memory sharing.",
                                            "Changing view modifies original because they point to same data.",
                                            "Changing copy does not affect original."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `original: [0 1 2 3 4 5 6 7 8 9]
view: [2 3 4 5]
copy: [2 3 4 5]
Shares memory original-view: True
Shares memory original-copy: False

After view[0]=100:
original: [  0   1 100   3   4   5   6   7   8   9]
copy: [2 3 4 5]

After copy[0]=200:
original: [  0   1 100   3   4   5   6   7   8   9]
copy: [200   3   4   5]`,
                                    explanations: [
                                        "Original changed when view was modified.",
                                        "Copy remained unchanged by view modification; then copy changed independently."
                                    ]
                                },
                                explanations: [
                                    "Use np.shares_memory to verify memory sharing.",
                                    "Always use .copy() when independence is required."
                                ]
                            },
                            {
                                description: "View from reshape when possible",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

a = np.arange(12)
b = a.reshape(3,4)
print("a:", a)
print("b:\\n", b)
print("Shares memory:", np.shares_memory(a, b))

# Modify b
b[0,0] = 99
print("\\nAfter b[0,0]=99:")
print("a:", a)  # a[0] changed

# Force copy with reshape on non-contiguous slice
c = a[::2]
d = c.reshape(3,2)  # copy because c non-contiguous
print("\\nShares memory c-d:", np.shares_memory(c, d))`,
                                        explanations: [
                                            "reshape(3,4) returns a view because a is contiguous.",
                                            "Modifying b changes a.",
                                            "Slice a[::2] is non-contiguous; reshape may return copy."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `a: [ 0  1  2  3  4  5  6  7  8  9 10 11]
b:
 [[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]
Shares memory: True

After b[0,0]=99:
a: [99  1  2  3  4  5  6  7  8  9 10 11]

Shares memory c-d: False`,
                                    explanations: [
                                        "Reshape view works only for contiguous arrays; non-contiguous slice forces copy.",
                                        "Check shares_memory to confirm."
                                    ]
                                },
                                explanations: [
                                    "Reshape may or may not return a view; use np.shares_memory or flags.owndata to check.",
                                    "Be cautious when modifying reshaped arrays."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Efficiently cropping image regions without duplicating pixel data.",
                            "Passing a slice of a large matrix to a function that will only read it.",
                            "Making an independent copy of a subset before in-place data augmentation.",
                            "Debugging memory leaks caused by unintended view retention."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Unintended modification of original through view",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `arr = np.zeros((100,100))
sub = arr[10:20, 10:20]
sub.fill(1)
print(arr.sum())  # 100, original modified`,
                                        explanations: [
                                            "sub is a view; filling it changes arr.",
                                            "If original needed to remain zeros, this is a bug."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `arr = np.zeros((100,100))
sub = arr[10:20, 10:20].copy()
sub.fill(1)
print(arr.sum())  # 0.0, original unchanged`,
                                        explanations: [
                                            "Use .copy() to create independent subarray."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always decide whether you need a view or copy.",
                                    "Use .copy() for independent modification."
                                ]
                            },
                            {
                                description: "Assuming reshape always returns view",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `a = np.arange(12)[::2]  # non-contiguous
b = a.reshape(3,2)  # may be copy
b[0,0] = 99
# assume a[0] changed?`,
                                        explanations: [
                                            "If reshape returns a copy, modifying b does not affect a.",
                                            "Assuming it is a view can lead to incorrect expectations."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `a = np.arange(12)[::2]
b = np.ascontiguousarray(a).reshape(3,2)  # force view? Actually contiguous copy first, then view, but still independent
# Better: check shares_memory
print(np.shares_memory(a, b))`,
                                        explanations: [
                                            "To guarantee independence, use .copy() explicitly.",
                                            "To check, use np.shares_memory."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Do not assume view/copy behavior; verify with np.shares_memory or flags.owndata."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy copies and views - https://numpy.org/doc/stable/user/basics.copies.html",
                            "numpy.shares_memory - https://numpy.org/doc/stable/reference/generated/numpy.shares_memory.html",
                            "numpy.ndarray.base - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.base.html",
                            "numpy.ndarray.flags - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.flags.html"
                        ]
                    }
                ]
            },
            {
                title: "Reshaping and Transposing",
                definitions: [
                    "Core Definition: Changing the shape of an ndarray without changing its data, and rearranging axes through transposition.",
                    "Technical Definition: reshape returns a view with a new shape if the total size matches and the array is contiguous; transpose returns a view with permuted axes, resulting in non-contiguous strides.",
                    "Beginner-Friendly Explanation: Rearranging the rows and columns of an array, like folding a long list into a grid or flipping rows and columns."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Reshape and transpose syntax",
                                    code: `arr.reshape(new_shape)          # returns array with new shape
arr.reshape(-1)                  # flattens to 1D
arr.reshape(-1, 1)               # column vector
arr.transpose()                  # reverses axes
arr.transpose(axes_tuple)        # permute axes
arr.T                            # shorthand for transpose() (for 2D)`,
                                    explanations: [
                                        "new_shape can be int or tuple; total size must match.",
                                        "-1 is a placeholder for inferred dimension.",
                                        "axes_tuple is a permutation of integers 0..ndim-1.",
                                        "arr.T is equivalent to arr.transpose() for 2D; for higher dimensions, it reverses all axes."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Reshaping 1D to 2D and flattening",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

a = np.arange(12)
print("Original 1D:", a)

b = a.reshape(3, 4)
print("\\nReshaped to 3x4:\\n", b)

# Use -1 to infer rows
c = a.reshape(-1, 4)
print("\\nReshaped with -1 (3 rows inferred):\\n", c)

# Flatten back
d = b.reshape(-1)
print("\\nFlattened:", d)

# View check
print("Shares memory a-b:", np.shares_memory(a, b))`,
                                        explanations: [
                                            "Reshape to 3x4 creates a view because a is contiguous.",
                                            "-1 infers dimension from total size.",
                                            "Flattening returns view if possible.",
                                            "Shares memory True confirms view."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Original 1D: [ 0  1  2  3  4  5  6  7  8  9 10 11]

Reshaped to 3x4:
 [[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]

Reshaped with -1 (3 rows inferred):
 [[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]

Flattened: [ 0  1  2  3  4  5  6  7  8  9 10 11]
Shares memory a-b: True`,
                                    explanations: [
                                        "All reshapes preserve element order in C order.",
                                        "No data copy occurred due to contiguity."
                                    ]
                                },
                                explanations: [
                                    "Use reshape(-1) for flattening.",
                                    "Use -1 to avoid manual size calculation."
                                ]
                            },
                            {
                                description: "Transposing a 2D array",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

mat = np.arange(6).reshape(2, 3)
print("Original 2x3:\\n", mat)

transposed = mat.T
print("\\nTransposed 3x2:\\n", transposed)

# View check
print("Shares memory mat-transposed:", np.shares_memory(mat, transposed))
print("Transposed strides:", transposed.strides)
print("Transposed C-contiguous:", transposed.flags.c_contiguous)`,
                                        explanations: [
                                            "mat.T reverses axes, returning a view.",
                                            "Transposed array has shape (3,2) but shares memory.",
                                            "Strides will be different (e.g., (8,24) for int64).",
                                            "Non-contiguous due to axis swap."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Original 2x3:
 [[0 1 2]
 [3 4 5]]

Transposed 3x2:
 [[0 3]
 [1 4]
 [2 5]]

Shares memory mat-transposed: True
Transposed strides: (8, 24)
Transposed C-contiguous: False`,
                                    explanations: [
                                        "Transpose does not copy data; elements are accessed in different order.",
                                        "Strides (8,24) mean moving to next row in transposed view adds 8 bytes, next column adds 24 bytes.",
                                        "C-contiguous False because memory order is not row-major for the transposed shape."
                                    ]
                                },
                                explanations: [
                                    "Use .T for quick matrix transpose.",
                                    "Be aware of non-contiguity for performance; use np.ascontiguousarray if necessary."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Preparing image data from (height, width, channels) to (channels, height, width) for deep learning frameworks.",
                            "Flattening a feature matrix before feeding into a linear layer.",
                            "Transposing a design matrix for dot products in linear regression.",
                            "Reordering axes in multi-dimensional sensor data."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Mismatched total size in reshape",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `a = np.arange(10)
b = a.reshape(3, 4)`,
                                        explanations: [
                                            "Total size 10 cannot be reshaped to 3*4=12.",
                                            "Raises ValueError: cannot reshape array of size 10 into shape (3,4)."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `a = np.arange(10)
b = a.reshape(2, 5)  # size 10`,
                                        explanations: [
                                            "Ensure product of new shape equals original size."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always check total size before reshape.",
                                    "Use -1 to automatically handle one dimension."
                                ]
                            },
                            {
                                description: "Transposing non-contiguous array and then trying to view as contiguous",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `a = np.arange(12).reshape(3,4)
b = a.T
c = b.reshape(-1)  # may work but returns copy? Actually reshape on non-contiguous returns copy; not necessarily error but unexpected view
# If expecting view, modifying c will not affect b or a`,
                                        explanations: [
                                            "b is non-contiguous; reshape will create a copy, not a view.",
                                            "If user assumes view, changes won't propagate."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `a = np.arange(12).reshape(3,4)
b = a.T
c = np.ascontiguousarray(b).reshape(-1)  # explicitly make contiguous if needed
# Or use b.flatten() which returns copy`,
                                        explanations: [
                                            "Use np.ascontiguousarray to ensure contiguous memory before reshape.",
                                            "Check shares_memory to verify."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be aware that transposed arrays are non-contiguous.",
                                    "Use np.ascontiguousarray when you need a contiguous layout."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "numpy.ndarray.reshape - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.reshape.html",
                            "numpy.ndarray.transpose - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.transpose.html",
                            "numpy.ndarray.T - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.T.html",
                            "numpy.ascontiguousarray - https://numpy.org/doc/stable/reference/generated/numpy.ascontiguousarray.html"
                        ]
                    }
                ]
            },
            {
                title: "Broadcasting",
                definitions: [
                    "Core Definition: A set of rules that allow arithmetic operations between arrays of different shapes by virtually expanding the smaller array along dimensions of size 1.",
                    "Technical Definition: During binary operations, NumPy compares shapes element-wise from trailing dimensions; dimensions are compatible if they are equal, or one of them is 1, in which case the array with size 1 is conceptually stretched to match the other.",
                    "Beginner-Friendly Explanation: Imagine you have a 3x4 grid and you want to add a single number to every cell; broadcasting automatically applies the number to all cells without copying it."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Broadcasting in arithmetic operations",
                                    code: `a + b              # broadcasting applies automatically
a + scalar          # scalar broadcast to all elements
a[:, np.newaxis] + b  # manual new axis for broadcasting`,
                                    explanations: [
                                        "Binary operators like +, -, *, / invoke broadcasting.",
                                        "Scalar has shape () and broadcasts to any shape.",
                                        "np.newaxis adds a dimension of size 1, allowing alignment."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Adding a vector to each row of a matrix",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

mat = np.arange(12).reshape(3, 4)
vec = np.array([10, 20, 30, 40])
print("Matrix:\\n", mat)
print("Vector:", vec)

result = mat + vec
print("\\nmat + vec:\\n", result)`,
                                        explanations: [
                                            "mat shape (3,4), vec shape (4,).",
                                            "Trailing dimensions: 4 and 4 are equal, so compatible; vec is stretched along rows.",
                                            "Result shape (3,4)."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Matrix:
 [[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]
Vector: [10 20 30 40]

mat + vec:
 [[10 21 32 43]
 [14 25 36 47]
 [18 29 40 51]]`,
                                    explanations: [
                                        "Each row is added element-wise with vec.",
                                        "No loop needed; broadcasting handles alignment."
                                    ]
                                },
                                explanations: [
                                    "This is a common pattern for normalization or bias addition."
                                ]
                            },
                            {
                                description: "Adding a column vector to a matrix using newaxis",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

mat = np.arange(12).reshape(3, 4)
col = np.array([1, 2, 3])
print("Matrix shape:", mat.shape)
print("col shape:", col.shape)

# Add new axis to make col shape (3,1)
result = mat + col[:, np.newaxis]
print("\\nResult:\\n", result)`,
                                        explanations: [
                                            "col original shape (3,) cannot directly broadcast with (3,4) because trailing 3 vs 4 incompatible.",
                                            "col[:, np.newaxis] has shape (3,1); trailing dims: mat (3,4), col (3,1); 4 vs 1 compatible, 3 vs 3 compatible.",
                                            "Result shape (3,4)."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Matrix shape: (3, 4)
col shape: (3,)

Result:
 [[ 1  2  3  4]
 [ 6  7  8  9]
 [11 12 13 14]]`,
                                    explanations: [
                                        "Column vector broadcast along columns.",
                                        "Equivalent to adding col[i] to each element of row i."
                                    ]
                                },
                                explanations: [
                                    "Use np.newaxis to align dimensions for broadcasting in the desired direction."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Centering data by subtracting the mean vector from each row.",
                            "Scaling image channels with per-channel normalization factors.",
                            "Adding a bias term to a linear layer output in neural networks.",
                            "Computing pairwise distances via broadcasting with np.newaxis."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incompatible shapes",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `a = np.ones((3,4))
b = np.ones((5,))
c = a + b`,
                                        explanations: [
                                            "Shapes (3,4) and (5,) are incompatible because trailing dimension 4 != 5.",
                                            "Raises ValueError: operands could not be broadcast together with shapes (3,4) (5,)."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `a = np.ones((3,4))
b = np.ones((4,))   # matches columns
c = a + b
# Or use b.reshape(4,1) for row-wise`,
                                        explanations: [
                                            "Ensure trailing dimensions match or are 1.",
                                            "Reshape as needed."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always check shapes before arithmetic.",
                                    "Use np.newaxis to add dimensions."
                                ]
                            },
                            {
                                description: "Unexpected broadcasting with scalar vs array",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `a = np.ones((3,))
b = np.ones((1,3))
# User expects shape (3,) but gets (1,3)? Not error but shape surprise`,
                                        explanations: [
                                            "Broadcasting result shape is max of (3,) and (1,3) -> (1,3).",
                                            "If expecting (3,), user may be confused."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `a = np.ones((3,))
b = np.ones((1,3))
result = a + b
print(result.shape)  # (1,3)
# To get (3,), squeeze: result.squeeze()`,
                                        explanations: [
                                            "Understand result shape rules.",
                                            "Use squeeze to remove singleton dimensions."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always print result.shape after broadcasting."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy broadcasting - https://numpy.org/doc/stable/user/basics.broadcasting.html",
                            "numpy.broadcast_to - https://numpy.org/doc/stable/reference/generated/numpy.broadcast_to.html",
                            "numpy.newaxis - https://numpy.org/doc/stable/reference/constants.html#numpy.newaxis"
                        ]
                    }
                ]
            },
            {
                title: "Universal Functions (ufuncs)",
                definitions: [
                    "Core Definition: Functions that operate element-wise on ndarrays, implemented in C for performance, supporting broadcasting and output parameters.",
                    "Technical Definition: Instances of numpy.ufunc that wrap C loops over array elements, with optional out, where, axes, and dtype arguments; include arithmetic, comparison, logical, and mathematical functions.",
                    "Beginner-Friendly Explanation: Built-in fast functions like np.sqrt, np.add, np.sin that apply to every element of an array at once, much faster than Python loops."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Calling ufuncs",
                                    code: `np.add(a, b, out=None, where=True)
np.sqrt(a, out=None)
np.sin(a)
a + b   # equivalent to np.add(a,b)
a ** 2 # equivalent to np.power(a,2)
np.add.reduce(a)   # sum
np.multiply.accumulate(a)  # cumulative product`,
                                    explanations: [
                                        "Ufuncs can be called as functions or via operators.",
                                        "out allows in-place computation to save memory.",
                                        "where is a boolean mask for selective computation.",
                                        "Methods like reduce apply along an axis or flattened."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using unary and binary ufuncs",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

a = np.array([0, 1, 4, 9])
b = np.array([1, 2, 3, 4])

# Unary sqrt
sqrt_a = np.sqrt(a)
print("sqrt(a):", sqrt_a)

# Binary addition
add_ab = np.add(a, b)
print("add(a,b):", add_ab)

# Binary power
pow_ab = np.power(a, 2)
print("power(a,2):", pow_ab)

# Out parameter for in-place
out_arr = np.empty_like(a)
np.multiply(a, b, out=out_arr)
print("multiply(a,b,out):", out_arr)`,
                                        explanations: [
                                            "np.sqrt is a unary ufunc.",
                                            "np.add is binary; equivalent to a+b.",
                                            "np.power applies element-wise exponentiation.",
                                            "Using out avoids allocating a new array."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `sqrt(a): [0. 1. 2. 3.]
add(a,b): [ 1  3  7 13]
power(a,2): [ 0  1 16 81]
multiply(a,b,out): [ 0  2 12 36]`,
                                    explanations: [
                                        "sqrt returns float array because sqrt of ints may be non-integer.",
                                        "add and power preserve integer dtype where possible.",
                                        "out array receives results, saving memory."
                                    ]
                                },
                                explanations: [
                                    "Use out for memory efficiency in loops.",
                                    "Ufuncs are much faster than Python loops."
                                ]
                            },
                            {
                                description: "Ufunc methods: reduce and accumulate",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

a = np.arange(1, 6)
print("a:", a)

sum_all = np.add.reduce(a)
print("sum (add.reduce):", sum_all)

cumprod = np.multiply.accumulate(a)
print("cumulative product:", cumprod)`,
                                        explanations: [
                                            "add.reduce sums all elements.",
                                            "multiply.accumulate returns cumulative product: [1, 1*2, 1*2*3, ...]."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `a: [1 2 3 4 5]
sum (add.reduce): 15
cumulative product: [  1   2   6  24 120]`,
                                    explanations: [
                                        "Reduce collapses dimension.",
                                        "Accumulate returns same shape with intermediate results."
                                    ]
                                },
                                explanations: [
                                    "Ufunc methods provide specialized operations without explicit loops."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Applying activation functions like sigmoid or ReLU element-wise in neural networks.",
                            "Computing element-wise products in signal processing.",
                            "Accumulating sums for financial calculations.",
                            "Vectorized data transformation in pandas operations (under the hood)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using Python's math functions on arrays",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import math
import numpy as np
a = np.array([1.0, 4.0, 9.0])
result = math.sqrt(a)`,
                                        explanations: [
                                            "math.sqrt expects a scalar, not an array.",
                                            "Raises TypeError: only size-1 arrays can be converted to Python scalars."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np
a = np.array([1.0, 4.0, 9.0])
result = np.sqrt(a)`,
                                        explanations: [
                                            "Use NumPy ufuncs for arrays."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use np.<function> for array operations."
                                ]
                            },
                            {
                                description: "Division by zero in ufunc",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `a = np.array([1.0, 2.0, 0.0])
b = np.array([1.0, 0.0, 0.0])
result = a / b`,
                                        explanations: [
                                            "Division by zero produces inf and nan with runtime warning.",
                                            "If unexpected, can silently propagate invalid values."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np
a = np.array([1.0, 2.0, 0.0])
b = np.array([1.0, 0.0, 0.0])
with np.errstate(divide='ignore', invalid='ignore'):
    result = np.divide(a, b, out=np.full_like(a, np.nan), where=b!=0)
print(result)  # [1.  nan  nan]`,
                                        explanations: [
                                            "Use where parameter to avoid computing where b==0.",
                                            "Preinitialize out with nan or other sentinel."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Handle division by zero explicitly using errstate or where."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy universal functions - https://numpy.org/doc/stable/reference/ufuncs.html",
                            "numpy.add - https://numpy.org/doc/stable/reference/generated/numpy.add.html",
                            "numpy.sqrt - https://numpy.org/doc/stable/reference/generated/numpy.sqrt.html",
                            "ufunc methods - https://numpy.org/doc/stable/reference/ufuncs.html#ufuncs-methods"
                        ]
                    }
                ]
            },
            {
                title: "Boolean Masking and Fancy Indexing",
                definitions: [
                    "Core Definition: Techniques for selecting elements from an ndarray using boolean arrays (masks) or integer arrays of indices.",
                    "Technical Definition: Boolean masking applies a boolean array of the same shape (or broadcastable) to filter elements; fancy indexing uses integer arrays to select arbitrary elements, returning a new array with shape determined by the index arrays.",
                    "Beginner-Friendly Explanation: Using a list of true/false or a list of positions to pick specific items from an array, like selecting rows in a spreadsheet based on a condition."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Boolean and fancy indexing syntax",
                                    code: `arr[mask]                    # boolean indexing
arr[[i1, i2, ...]]          # fancy indexing with list/array
arr[row_idx, col_idx]       # multi-dimensional fancy indexing
arr[mask] = value           # assignment via mask
arr[indices] = values       # assignment via fancy index`,
                                    explanations: [
                                        "mask is a boolean array.",
                                        "indices can be Python lists, tuples, or integer ndarrays.",
                                        "In multi-dimensional fancy indexing, row_idx and col_idx are paired if same shape; else broadcast."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Filtering with boolean mask",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

arr = np.array([5, 12, -3, 8, 15, 0])
mask = arr > 5
print("arr:", arr)
print("mask:", mask)

filtered = arr[mask]
print("filtered >5:", filtered)

# Combine masks
mask2 = (arr > 0) & (arr < 10)
print("0<arr<10 mask:", mask2)
print("values:", arr[mask2])`,
                                        explanations: [
                                            "mask is boolean array same shape as arr.",
                                            "arr[mask] selects True positions.",
                                            "Combined mask uses bitwise & with parentheses."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `arr: [ 5 12 -3  8 15  0]
mask: [False  True False  True  True False]
filtered >5: [12  8 15]
0<arr<10 mask: [ True False False  True False False]
values: [5 8]`,
                                    explanations: [
                                        "Boolean indexing always returns 1D array.",
                                        "Combined condition selects values >0 and <10."
                                    ]
                                },
                                explanations: [
                                    "Boolean masking is ideal for data filtering."
                                ]
                            },
                            {
                                description: "Fancy indexing with integer arrays",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

arr = np.arange(10, 20)
indices = [1, 3, 5, 7]
selected = arr[indices]
print("arr:", arr)
print("selected:", selected)

# Multi-dimensional fancy indexing
mat = np.arange(12).reshape(3,4)
rows = np.array([0, 1, 2])
cols = np.array([2, 1, 3])
vals = mat[rows, cols]
print("\\nmat:\\n", mat)
print("vals at (0,2),(1,1),(2,3):", vals)`,
                                        explanations: [
                                            "Fancy indexing with list returns elements at those positions.",
                                            "Multi-dimensional fancy indexing pairs rows and cols element-wise."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `arr: [10 11 12 13 14 15 16 17 18 19]
selected: [11 13 15 17]

mat:
 [[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]
vals at (0,2),(1,1),(2,3): [ 2  5 11]`,
                                    explanations: [
                                        "Selected values are copies; modifying selected does not change arr.",
                                        "Pairwise indexing selects specific elements."
                                    ]
                                },
                                explanations: [
                                    "Fancy indexing allows arbitrary selection and reordering."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Selecting pixels above a certain intensity in an image.",
                            "Reordering rows of a dataset based on a custom index list.",
                            "Extracting outliers using boolean conditions.",
                            "Assigning new values to specific locations in a matrix."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using 'and'/'or' instead of '&'/'|'",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `arr = np.array([1, 2, 3])
mask = (arr > 1) and (arr < 3)`,
                                        explanations: [
                                            "Python 'and' operates on truthiness of arrays, raising ValueError: The truth value of an array with more than one element is ambiguous.",
                                            "Use bitwise operators &, |, ~."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `arr = np.array([1, 2, 3])
mask = (arr > 1) & (arr < 3)`,
                                        explanations: [
                                            "Use parentheses around each condition due to operator precedence."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use &, |, ~ for element-wise logical operations on arrays."
                                ]
                            },
                            {
                                description: "Out-of-bounds fancy index",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `arr = np.arange(5)
indices = [0, 5]
selected = arr[indices]`,
                                        explanations: [
                                            "Index 5 is out of bounds for size 5.",
                                            "Raises IndexError: index 5 is out of bounds for axis 0 with size 5."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `arr = np.arange(5)
indices = [0, 4]  # valid
selected = arr[indices]`,
                                        explanations: [
                                            "Ensure all indices are within valid range."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Validate index arrays before use."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy boolean indexing - https://numpy.org/doc/stable/user/basics.indexing.html#boolean-or-mask-index-arrays",
                            "NumPy integer array indexing - https://numpy.org/doc/stable/user/basics.indexing.html#integer-array-indexing",
                            "numpy.where - https://numpy.org/doc/stable/reference/generated/numpy.where.html",
                            "numpy.nonzero - https://numpy.org/doc/stable/reference/generated/numpy.nonzero.html"
                        ]
                    }
                ]
            },
            {
                title: "Vectorization and Performance",
                definitions: [
                    "Core Definition: The practice of replacing explicit Python loops with array operations that are executed in optimized C code within NumPy.",
                    "Technical Definition: Vectorization leverages ufuncs and broadcasting to apply operations over entire arrays or subarrays without per-element Python interpreter overhead, achieving significant speedups for large datasets.",
                    "Beginner-Friendly Explanation: Instead of writing a loop to add two lists element by element, you just do array1 + array2 and NumPy does the work much faster behind the scenes."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Vectorized operation syntax",
                                    code: `result = a + b                    # element-wise addition
result = np.sqrt(a)                # element-wise sqrt
result = a @ b                     # matrix multiplication
np.add(a, b, out=result)           # in-place without temporary
np.einsum('ij,jk->ik', a, b)       # explicit Einstein summation`,
                                    explanations: [
                                        "Operators +,-,*,/ use ufuncs.",
                                        "np.sqrt is vectorized.",
                                        "@ is matrix multiplication operator (Python 3.5+).",
                                        "out avoids allocation of new result array.",
                                        "einsum is a powerful tool for many linear algebra operations."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Comparing loop vs vectorized speed",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script with timing",
                                        code: `import numpy as np
import time

size = 1_000_000
a = np.random.rand(size)
b = np.random.rand(size)

# Python loop
start = time.time()
c_loop = [a[i] + b[i] for i in range(size)]
loop_time = time.time() - start

# Vectorized
start = time.time()
c_vec = a + b
vec_time = time.time() - start

print(f"Loop time: {loop_time:.4f} s")
print(f"Vectorized time: {vec_time:.6f} s")
print(f"Speedup: {loop_time/vec_time:.0f}x")`,
                                        explanations: [
                                            "Python list comprehension still iterates at Python level.",
                                            "Vectorized a+b runs at C speed.",
                                            "Speedup often 50-100x for large arrays."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Loop time: 0.5234 s
Vectorized time: 0.003120 s
Speedup: 168x`,
                                    explanations: [
                                        "Exact times vary by machine, but vectorized is significantly faster.",
                                        "Demonstrates performance benefit."
                                    ]
                                },
                                explanations: [
                                    "Use vectorization whenever possible for numerical loops."
                                ]
                            },
                            {
                                description: "Using out parameter to avoid temporary arrays",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

a = np.random.rand(1000000)
b = np.random.rand(1000000)

# Without out: creates temporary
result = a * b + a  # temporary for a*b then another for + a

# With out and in-place operations
result2 = np.empty_like(a)
np.multiply(a, b, out=result2)
np.add(result2, a, out=result2)

print("Max difference:", np.max(np.abs(result - result2)))`,
                                        explanations: [
                                            "The first line creates two temporaries: a*b and then (a*b)+a.",
                                            "Using out avoids allocating temporary arrays by writing directly.",
                                            "Result should be identical."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Max difference: 0.0`,
                                    explanations: [
                                        "Both approaches produce same numbers.",
                                        "Using out is more memory efficient."
                                    ]
                                },
                                explanations: [
                                    "Use out= for memory-critical applications or large arrays."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Processing millions of rows in a pandas DataFrame using underlying NumPy arrays.",
                            "Real-time image filtering using vectorized convolution operations.",
                            "Monte Carlo simulations requiring element-wise arithmetic on large arrays.",
                            "Training machine learning models where matrix operations are vectorized."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using Python loops for array arithmetic",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `a = np.random.rand(1000)
b = np.random.rand(1000)
c = np.empty_like(a)
for i in range(len(a)):
    c[i] = a[i] + b[i]`,
                                        explanations: [
                                            "Slow due to Python loop and per-element access.",
                                            "Negates NumPy performance benefits."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `a = np.random.rand(1000)
b = np.random.rand(1000)
c = a + b`,
                                        explanations: [
                                            "Vectorized operation is concise and fast."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Avoid explicit iteration over array elements.",
                                    "Look for built-in ufunc or broadcasting pattern."
                                ]
                            },
                            {
                                description: "Unintended temporaries in chained operations",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `a = np.random.rand(1000000)
b = np.random.rand(1000000)
c = np.random.rand(1000000)
result = a*b + b*c + a*c  # creates multiple temporaries`,
                                        explanations: [
                                            "Each binary operation creates a temporary array, consuming memory.",
                                            "For large arrays, can cause MemoryError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `a = np.random.rand(1000000)
b = np.random.rand(1000000)
c = np.random.rand(1000000)
result = np.empty_like(a)
np.multiply(a, b, out=result)
temp = np.empty_like(a)
np.multiply(b, c, out=temp)
np.add(result, temp, out=result)
np.multiply(a, c, out=temp)
np.add(result, temp, out=result)`,
                                        explanations: [
                                            "Use out and preallocated arrays to minimize temporaries.",
                                            "In-place operations via ufuncs reduce memory footprint."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be mindful of temporary arrays in large computations.",
                                    "Use numexpr or Numba for more complex cases."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy quickstart - https://numpy.org/doc/stable/user/quickstart.html",
                            "Why NumPy is fast - https://numpy.org/doc/stable/user/whatisnumpy.html#why-is-numpy-fast",
                            "NumPy performance tips - https://numpy.org/doc/stable/user/basics.performance.html",
                            "numpy.einsum - https://numpy.org/doc/stable/reference/generated/numpy.einsum.html"
                        ]
                    }
                ]
            },
            {
                title: "Data Types (dtype)",
                definitions: [
                    "Core Definition: The data type object that describes the type and size of each element in an ndarray.",
                    "Technical Definition: An instance of numpy.dtype that defines how bytes in memory are interpreted, including scalar type (int, float, complex, bool, etc.), byte order, and item size; can be structured for compound types.",
                    "Beginner-Friendly Explanation: A label that tells NumPy what kind of data is in the array, like 'integer' or 'decimal number', and how many bytes each value uses."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Specifying dtype during creation and conversion",
                                    code: `np.array(data, dtype=np.float32)
np.zeros(shape, dtype='int64')
arr.astype(np.float64)
np.iinfo(np.int32)   # integer info
np.finfo(np.float32) # float info`,
                                    explanations: [
                                        "dtype argument accepts string, type, or dtype object.",
                                        "astype returns new array with target dtype.",
                                        "np.iinfo and np.finfo provide limits and precision."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Integer dtype overflow",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

arr8 = np.array([100, 120, 130], dtype=np.int8)
print("int8 array:", arr8)

# Attempt to exceed 127
arr8[2] = 130
print("After assignment 130:", arr8)  # overflow!`,
                                        explanations: [
                                            "int8 range -128 to 127.",
                                            "130 exceeds max, wraps to -126 (130-256).",
                                            "NumPy does not raise overflow error for integer assignment."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `int8 array: [100 120 130]
After assignment 130: [100 120 -126]`,
                                    explanations: [
                                        "130 stored as -126 due to two's complement wrap.",
                                        "Silent overflow can corrupt data."
                                    ]
                                },
                                explanations: [
                                    "Always choose dtype with sufficient range.",
                                    "Use np.iinfo to check limits."
                                ]
                            },
                            {
                                description: "Float precision and astype truncation",
                                codeExamples: [
                                    {
                                        description: "Complete annotated script",
                                        code: `import numpy as np

a = np.array([1.7, 2.8, 3.9])
print("a (float64):", a)

b = a.astype(np.int32)
print("b after astype int32:", b)  # truncates decimal

c = np.array([0.1, 0.2, 0.3], dtype=np.float32)
print("\\nfloat32 precision test:", c)
print("0.1 + 0.2 == 0.3 in float32:", c[0] + c[1] == c[2])`,
                                        explanations: [
                                            "astype to int truncates toward zero.",
                                            "float32 has limited precision; 0.1 cannot be represented exactly.",
                                            "Floating equality comparison may fail."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `a (float64): [1.7 2.8 3.9]
b after astype int32: [1 2 3]

float32 precision test: [0.1 0.2 0.3]
0.1 + 0.2 == 0.3 in float32: False`,
                                    explanations: [
                                        "Truncation occurs, not rounding.",
                                        "Floating-point representation errors cause equality mismatch."
                                    ]
                                },
                                explanations: [
                                    "Use appropriate dtype for precision requirements.",
                                    "Avoid direct equality comparisons with floats; use np.isclose."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Storing image pixel values as uint8 to save memory.",
                            "Using float32 in deep learning for GPU efficiency and reduced memory.",
                            "Reading binary files with specific endianness and dtype.",
                            "Representing complex numbers in signal processing with complex128."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Silent integer overflow",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `a = np.array([200], dtype=np.int8)
a[0] = 200  # overflow`,
                                        explanations: [
                                            "200 > 127, wraps to -56.",
                                            "No warning or error."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `a = np.array([200], dtype=np.int16)  # enough range
# or check before assignment
if 200 <= np.iinfo(np.int8).max:
    a = np.array([200], dtype=np.int8)`,
                                        explanations: [
                                            "Choose dtype with sufficient range.",
                                            "Use np.iinfo to validate."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Integer overflow is silent; always verify data range."
                                ]
                            },
                            {
                                description: "Using float16 for high precision",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `a = np.array([1.23456789], dtype=np.float16)
print(a[0])  # 1.234`,
                                        explanations: [
                                            "float16 has about 3 decimal digits precision.",
                                            "Value is rounded, losing precision."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `a = np.array([1.23456789], dtype=np.float64)
print(a[0])  # 1.23456789`,
                                        explanations: [
                                            "Use float64 for high precision.",
                                            "float32 is a good trade-off for many applications."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Match precision to application needs."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy data types - https://numpy.org/doc/stable/user/basics.types.html",
                            "numpy.dtype - https://numpy.org/doc/stable/reference/generated/numpy.dtype.html",
                            "numpy.astype - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.astype.html",
                            "numpy.iinfo - https://numpy.org/doc/stable/reference/generated/numpy.iinfo.html",
                            "numpy.finfo - https://numpy.org/doc/stable/reference/generated/numpy.finfo.html"
                        ]
                    }
                ]
            }
        ],
    },
]