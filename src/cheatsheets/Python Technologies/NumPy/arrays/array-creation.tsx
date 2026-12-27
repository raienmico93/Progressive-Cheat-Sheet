import { type Components } from "../../../../components/Documentation"

export const ArrayCreation: Components[] = [
    {
        title: "NumPy Arrays",
        definitions: [
            "Core Definition: A NumPy array is an N-dimensional, homogeneous data structure provided by NumPy through the ndarray class for storing and processing collections of values efficiently.",
            "Technical Definition: numpy.ndarray is a multidimensional array object whose elements are interpreted using a NumPy dtype and whose memory layout is described by properties such as shape, strides, and item size.",
            "Beginner-Friendly Explanation: A NumPy array is like a more powerful and efficient Python list designed especially for numerical data. It can store data in one or more dimensions and allows mathematical operations on many values at once."
        ],
        lists: [
            // =========================================================
            // CORE CONCEPT 1
            // =========================================================
            {
                title: "1. NumPy ndarray Fundamentals",
                definitions: [
                    "Core Definition: ndarray is NumPy's fundamental N-dimensional array object.",
                    "Technical Definition: An ndarray is a homogeneous multidimensional container whose data is described by a dtype and whose organization is characterized by properties such as shape, ndim, size, itemsize, and strides.",
                    "Beginner-Friendly Explanation: ndarray is the main kind of array you create and work with in NumPy. It can represent a list, table, matrix, image, tensor, or higher-dimensional dataset."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Create a one-dimensional ndarray from a Python list.",
                                    code: `import numpy as np

# Create a one-dimensional NumPy array.
a = np.array([10, 20, 30, 40])

# Inspect common ndarray properties.
print(a)
print(a.ndim)
print(a.shape)
print(a.size)
print(a.dtype)`,
                                    explanations: [
                                        "`import numpy as np` imports NumPy using the conventional alias `np`.",
                                        "`np.array(...)` converts the Python list into an ndarray.",
                                        "`ndim` reports the number of dimensions.",
                                        "`shape` reports the length of every dimension.",
                                        "`size` reports the total number of elements.",
                                        "`dtype` reports the data type used for the elements."
                                    ]
                                },
                                {
                                    description: "Create and inspect a two-dimensional ndarray.",
                                    code: `import numpy as np

# Create a 2-row by 3-column array.
matrix = np.array([
    [1, 2, 3],
    [4, 5, 6]
])

# Display the array metadata.
print("ndim:", matrix.ndim)
print("shape:", matrix.shape)
print("size:", matrix.size)
print("itemsize:", matrix.itemsize)`,
                                    explanations: [
                                        "The nested lists create a two-dimensional array.",
                                        "`shape` becomes `(2, 3)` because there are 2 rows and 3 columns.",
                                        "`size` becomes 6 because 2 × 3 = 6.",
                                        "`itemsize` depends on the selected dtype and platform."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Inspect the fundamental properties of a one-dimensional array.",
                                codeExample: {
                                    code: `import numpy as np

# Create an integer array.
scores = np.array([85, 90, 78, 92])

# Print the stored values.
print("Array:", scores)

# Print the number of dimensions.
print("Dimensions:", scores.ndim)

# Print the shape.
print("Shape:", scores.shape)

# Print the total number of elements.
print("Size:", scores.size)

# Print the element data type.
print("Dtype:", scores.dtype)`,
                                    explanations: [
                                        "The array contains four integer values.",
                                        "It has one dimension, so `ndim` is 1.",
                                        "Its shape is `(4,)` because the only axis contains four elements.",
                                        "Its size is 4.",
                                        "The integer dtype may be `int64` on common 64-bit systems, although exact platform-dependent integer representation should not be assumed."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Array: [85, 90, 78, 92]
Dimensions: 1
Shape: (4,)
Size: 4
Dtype: int64`,
                                    explanations: [
                                        "The output shows the four stored values.",
                                        "The one-dimensional structure produces `ndim` equal to 1.",
                                        "Four elements produce shape `(4,)` and size 4.",
                                        "The dtype shown is typical for a 64-bit CPython environment, but exact default integer dtype can be platform-dependent."
                                    ]
                                }
                            },
                            {
                                description: "Inspect a two-dimensional array.",
                                codeExample: {
                                    code: `import numpy as np

# Create a table containing 2 rows and 3 columns.
table = np.array([
    [10, 20, 30],
    [40, 50, 60]
])

# Display the table.
print(table)

# Display the number of dimensions.
print("Dimensions:", table.ndim)

# Display rows and columns.
print("Shape:", table.shape)

# Display the total number of elements.
print("Size:", table.size)`,
                                    explanations: [
                                        "The nested lists represent rows.",
                                        "There are two nested lists, so there are two rows.",
                                        "Each row contains three values, so there are three columns.",
                                        "The resulting shape is `(2, 3)`."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[[10, 20, 30]
 [40, 50, 60]]
Dimensions: 2
Shape: (2, 3)
Size: 6`,
                                    explanations: [
                                        "The array has 2 dimensions.",
                                        "Its shape is 2 rows by 3 columns.",
                                        "The total number of elements is 6."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Student scores can be represented as a one-dimensional ndarray for statistical analysis.",
                            "A spreadsheet-like dataset can be represented as a two-dimensional ndarray.",
                            "A color image can be represented as a three-dimensional array containing height, width, and color-channel dimensions.",
                            "A collection of time-dependent sensor readings can be represented using higher-dimensional arrays."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to import NumPy.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `numbers = np.array([1, 2, 3])`,
                                        explanation: "`np` has not been defined because NumPy was not imported."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

numbers = np.array([1, 2, 3])
print(numbers)`,
                                        explanation: "The import creates the `np` alias before it is used."
                                    }
                                ]
                            },
                            {
                                description: "Assuming shape and size mean the same thing.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])

print(a.shape)  # Incorrectly interpreted as the element count.`,
                                        explanation: "`shape` describes the dimensions, not the total number of elements."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])

print("Shape:", a.shape)
print("Size:", a.size)`,
                                        explanation: "`shape` is `(2, 3)`, while `size` is `6`."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy - Array Objects - https://numpy.org/doc/stable/reference/arrays.html",
                            "NumPy - numpy.ndarray - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.html",
                            "NumPy - Absolute Basics for Beginners - https://numpy.org/doc/stable/user/absolute_beginners.html"
                        ]
                    }
                ]
            },

            // =========================================================
            // CORE CONCEPT 2
            // =========================================================
            {
                title: "2. Creating and Initializing NumPy Arrays",
                definitions: [
                    "Core Definition: NumPy array creation is the process of constructing ndarrays from existing data or generating them using predefined creation routines.",
                    "Technical Definition: NumPy provides constructors and creation routines such as `np.array`, `np.asarray`, `np.zeros`, `np.ones`, `np.full`, `np.empty`, `np.arange`, and `np.linspace` for generating arrays with specified values, shapes, and dtypes.",
                    "Beginner-Friendly Explanation: You can create an array from existing Python data or ask NumPy to generate a new array filled with zeros, ones, a constant, or a numerical sequence."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Create an array from existing values.",
                                    code: `import numpy as np

# Convert a Python list to an ndarray.
a = np.array([1, 2, 3], dtype=np.int32)

print(a)`,
                                    explanations: [
                                        "`object` supplies the source data.",
                                        "`dtype=np.int32` explicitly requests 32-bit signed integers.",
                                        "The returned object is an ndarray."
                                    ]
                                },
                                {
                                    description: "Create initialized arrays.",
                                    code: `import numpy as np

# Create a 2-by-3 array of zeros.
zeros = np.zeros((2, 3))

# Create a 2-by-3 array of ones.
ones = np.ones((2, 3))

# Create a 2-by-3 array filled with 7.
sevens = np.full((2, 3), 7)

print(zeros)
print(ones)
print(sevens)`,
                                    explanations: [
                                        "The tuple `(2, 3)` specifies two rows and three columns.",
                                        "`np.zeros` fills all elements with zero.",
                                        "`np.ones` fills all elements with one.",
                                        "`np.full` fills all elements with the chosen value."
                                    ]
                                },
                                {
                                    description: "Generate numerical sequences.",
                                    code: `import numpy as np

# Generate integers from 0 through 4.
a = np.arange(5)

# Generate five evenly spaced values from 0 to 1, including both endpoints.
b = np.linspace(0, 1, 5)

print(a)
print(b)`,
                                    explanations: [
                                        "`np.arange(5)` generates values starting at zero and stopping before 5.",
                                        "`np.linspace(0, 1, 5)` produces five evenly spaced values between 0 and 1."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Create an array for student scores.",
                                codeExample: {
                                    code: `import numpy as np

# Store four student scores in an integer array.
scores = np.array([85, 91, 78, 95], dtype=np.int32)

# Print the scores.
print(scores)

# Print the requested dtype.
print(scores.dtype)`,
                                    explanations: [
                                        "The list is converted into an ndarray.",
                                        "The explicit dtype makes the representation predictable.",
                                        "The array contains four scores."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[85 91 78 95]
int32`,
                                    explanations: [
                                        "The output displays the array in NumPy's compact array representation.",
                                        "The second line confirms the selected 32-bit integer dtype."
                                    ]
                                }
                            },
                            {
                                description: "Generate an array for a numerical experiment.",
                                codeExample: {
                                    code: `import numpy as np

# Generate six evenly spaced sample points between 0 and 10.
samples = np.linspace(0, 10, 6)

# Display the generated points.
print(samples)`,
                                    explanations: [
                                        "The interval is 0 through 10.",
                                        "Six samples divide the interval into five equal gaps.",
                                        "The values are 0, 2, 4, 6, 8, and 10."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[ 0.  2.  4.  6.  8. 10.]`,
                                    explanations: [
                                        "NumPy generates six floating-point values at equal intervals."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To initialize a neural-network weight matrix, a program can use `np.zeros`, `np.ones`, or random-generation routines.",
                            "To create simulation time points, `np.linspace` can generate a predictable set of samples.",
                            "To initialize image-processing buffers, `np.zeros` can create a known background array.",
                            "To create synthetic test data, `np.arange` and `np.linspace` provide deterministic numerical sequences."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Reading an `empty` array before initialization.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.empty(3)

print(a)`,
                                        explanation: "`empty` does not initialize the values. The displayed values are unspecified and must not be treated as meaningful data."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.empty(3)

# Initialize every element before reading it.
a[:] = 0

print(a)`,
                                        explanation: "Every element is explicitly assigned before it is used."
                                    }
                                ]
                            },
                            {
                                description: "Expecting `arange` to include its stop value.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np\n\na = np.arange(0, 5)\n\nprint(a)  # 5 is not included.`,
                                        explanation: "The stop value is excluded, so the output ends at 4."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np\n\na = np.arange(0, 6)\n\nprint(a)`,
                                        explanation: "The range now generates 0 through 5 because 6 is the excluded stop value."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy - Array Creation Routines - https://numpy.org/doc/stable/reference/routines.array-creation.html",
                            "NumPy - Array Creation - https://numpy.org/doc/stable/user/basics.creation.html",
                            "NumPy - numpy.array - https://numpy.org/doc/stable/reference/generated/numpy.array.html"
                        ]
                    }
                ]
            },

            // =========================================================
            // CORE CONCEPT 3
            // =========================================================
            {
                title: "3. Array Indexing and Slicing",
                definitions: [
                    "Core Definition: Array indexing selects individual elements or subsets of an ndarray.",
                    "Technical Definition: NumPy supports basic indexing and slicing as well as advanced indexing using integer arrays and Boolean arrays.",
                    "Beginner-Friendly Explanation: Indexing lets you select a particular value, row, column, or portion of an array, just like selecting items from a Python list but with multidimensional support."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Index a one-dimensional array.",
                                    code: `import numpy as np

a = np.array([10, 20, 30, 40])

print(a[0])
print(a[-1])`,
                                    explanations: [
                                        "`a[0]` selects the first element.",
                                        "`a[-1]` selects the last element."
                                    ]
                                },
                                {
                                    description: "Index and slice a two-dimensional array.",
                                    code: `import numpy as np

a = np.array([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
])

print(a[0, 1])
print(a[:, 1])
print(a[0:2, 1:3])`,
                                    explanations: [
                                        "`a[0, 1]` selects row 0, column 1.",
                                        "`a[:, 1]` selects every row from column 1.",
                                        "`a[0:2, 1:3]` selects rows 0–1 and columns 1–2."
                                    ]
                                },
                                {
                                    description: "Use Boolean and integer indexing.",
                                    code: `import numpy as np

a = np.array([10, 20, 30, 40, 50])

# Select values greater than 25.
print(a[a > 25])

# Select positions 0, 2, and 4.
print(a[[0, 2, 4]])`,
                                    explanations: [
                                        "The Boolean expression produces a Boolean mask.",
                                        "The Boolean mask is used to select matching values.",
                                        "The integer index array selects specific positions."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Extract rows, columns, and a rectangular subsection.",
                                codeExample: {
                                    code: `import numpy as np

# Create a 3-by-4 matrix.
data = np.array([
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12]
])

# Print the first row.
print("First row:", data[0])

# Print the second column.
print("Second column:", data[:, 1])

# Print the upper-left 2-by-2 section.
print("Subarray:")
print(data[:2, :2])`,
                                    explanations: [
                                        "Row 0 contains the first four values.",
                                        "Column 1 selects the second value from every row.",
                                        "The final slice selects the first two rows and first two columns."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `First row: [1 2 3 4]
Second column: [ 2  6 10]
Subarray:
[[1 2]
 [5 6]]`,
                                    explanations: [
                                        "Each output is determined by the specified row and column slices."
                                    ]
                                }
                            },
                            {
                                description: "Filter measurements using a Boolean condition.",
                                codeExample: {
                                    code: `import numpy as np

# Store temperature measurements.
temperatures = np.array([18, 24, 31, 27, 15])

# Keep only temperatures at least 25.
hot = temperatures[temperatures >= 25]

print(hot)`,
                                    explanations: [
                                        "`temperatures >= 25` produces a Boolean mask.",
                                        "Only positions where the mask is True are returned.",
                                        "The qualifying values are 31 and 27."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[31 27]`,
                                    explanations: [
                                        "31 and 27 satisfy the condition `>= 25`."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To extract one image channel, multidimensional indexing can select the corresponding axis.",
                            "To select customers whose purchase amount exceeds a threshold, Boolean indexing can filter the values.",
                            "To extract a rectangular region from a matrix, slicing can select the required rows and columns.",
                            "To update selected records, indexed assignment can modify the target values in place."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using an out-of-range index.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([10, 20, 30])

print(a[3])`,
                                        explanation: "The valid indices are 0, 1, and 2. Index 3 is outside the array."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([10, 20, 30])

print(a[2])`,
                                        explanation: "Index 2 selects the last element."
                                    }
                                ]
                            },
                            {
                                description: "Confusing a row with a column.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([
    [1, 2, 3],
    [4, 5, 6]
])

print(a[1])  # This selects a row, not a column.`,
                                        explanation: "`a[1]` selects row 1. It does not select column 1."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([
    [1, 2, 3],
    [4, 5, 6]
])

print(a[:, 1])`,
                                        explanation: "`:` selects every row, while `1` selects column 1."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy - How to Index ndarrays - https://numpy.org/doc/stable/user/how-to-index.html",
                            "NumPy - Indexing on ndarrays - https://numpy.org/doc/stable/user/basics.indexing.html",
                            "NumPy - Absolute Basics for Beginners - https://numpy.org/doc/stable/user/absolute_beginners.html",
                            "NumPy NEP 21 - Advanced Indexing - https://numpy.org/neps/nep-0021-advanced-indexing.html"
                        ]
                    }
                ]
            },

            // =========================================================
            // CORE CONCEPT 4
            // =========================================================
            {
                title: "4. NumPy dtypes and Data Types",
                definitions: [
                    "Core Definition: A NumPy dtype specifies the type and representation of data stored in array elements.",
                    "Technical Definition: A numpy.dtype object describes the interpretation of the fixed-size memory block representing an array item, including data type, item size, byte order, and potentially structured fields.",
                    "Beginner-Friendly Explanation: A dtype tells NumPy what kind of value each array element represents, such as an integer, floating-point number, Boolean, complex number, or fixed-size string."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Specify a dtype during array creation.",
                                    code: `import numpy as np

# Create 32-bit integers.
a = np.array([1, 2, 3], dtype=np.int32)

# Display values and dtype.
print(a)
print(a.dtype)`,
                                    explanations: [
                                        "`dtype=np.int32` explicitly requests 32-bit signed integers.",
                                        "The dtype metadata can be inspected through `a.dtype`."
                                    ]
                                },
                                {
                                    description: "Convert an array to another dtype.",
                                    code: `import numpy as np

# Create integer values.
a = np.array([1, 2, 3])

# Convert them to floating-point values.
b = a.astype(np.float64)

print(b)
print(b.dtype)`,
                                    explanations: [
                                        "`astype` creates an array using the specified data type.",
                                        "Integer values become floating-point values."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Compare integer and floating-point representations.",
                                codeExample: {
                                    code: `import numpy as np

# Create a 32-bit integer array.
integers = np.array([10, 20, 30], dtype=np.int32)

# Convert the array to 64-bit floating point.
floats = integers.astype(np.float64)

print(integers)
print(integers.dtype)
print(floats)
print(floats.dtype)`,
                                    explanations: [
                                        "The source uses 32-bit integers.",
                                        "The converted array uses 64-bit floating-point values.",
                                        "The numerical values remain equal while their representation changes."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[10 20 30]
int32
[10. 20. 30.]
float64`,
                                    explanations: [
                                        "The decimal points indicate floating-point output.",
                                        "The dtype lines identify the two distinct representations."
                                    ]
                                }
                            },
                            {
                                description: "Demonstrate truncation when converting floating-point values to integers.",
                                codeExample: {
                                    code: `import numpy as np

# Create floating-point values.
values = np.array([1.9, 2.8, 3.2])

# Convert them to integers.
integers = values.astype(np.int32)

print(integers)`,
                                    explanations: [
                                        "The values contain fractional components.",
                                        "Conversion to an integer dtype removes the fractional component for these positive values."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[1 2 3]`,
                                    explanations: [
                                        "The fractional portions are discarded rather than rounded to the nearest integer."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To save memory in large image arrays, a suitable smaller integer dtype may be selected when its range is sufficient.",
                            "To preserve decimal precision in scientific calculations, an appropriate floating-point dtype can be selected.",
                            "To exchange data with C-based systems, explicitly sized integer dtypes can improve interoperability.",
                            "To prepare model input, data can be converted to the dtype required by a machine-learning framework."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Expecting integer conversion to round values.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

x = np.array([1.9, 2.9])
y = x.astype(np.int32)

print(y)`,
                                        explanation: "The conversion does not perform ordinary nearest-integer rounding."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

x = np.array([1.9, 2.9])

# Round before converting to integers.
y = np.rint(x).astype(np.int32)

print(y)`,
                                        explanation: "`np.rint` performs numerical rounding before the final integer conversion."
                                    }
                                ]
                            },
                            {
                                description: "Assuming all integer dtypes have the same range.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

x = np.array([1], dtype=np.int8)

# An int8 array cannot safely represent every Python integer.
print(np.iinfo(x.dtype))`,
                                        explanation: "Different integer dtypes have different representable ranges."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

x = np.array([1], dtype=np.int8)

# Inspect the actual range before assigning large values.
info = np.iinfo(x.dtype)

print("Minimum:", info.min)
print("Maximum:", info.max)`,
                                        explanation: "`np.iinfo` reveals the representable range for the selected integer dtype."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy - Data Type Objects - https://numpy.org/doc/stable/reference/arrays.dtypes.html",
                            "NumPy - numpy.astype - https://numpy.org/doc/stable/reference/generated/numpy.astype.html",
                            "NumPy - Data Types - https://numpy.org/doc/stable/user/basics.types.html"
                        ]
                    }
                ]
            },

            // =========================================================
            // CORE CONCEPT 5
            // =========================================================
            {
                title: "5. Vectorized Operations, ufuncs, and Broadcasting",
                definitions: [
                    "Core Definition: Vectorized NumPy operations apply computations to whole arrays instead of requiring explicit Python loops for each element.",
                    "Technical Definition: NumPy universal functions (ufuncs) operate element-by-element over ndarray inputs and support broadcasting, type casting, and related array-processing mechanisms.",
                    "Beginner-Friendly Explanation: Instead of telling Python to multiply every number one by one, you can multiply the entire NumPy array in one expression."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Perform element-wise arithmetic.",
                                    code: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([10, 20, 30])

# Add corresponding elements.
print(a + b)

# Multiply corresponding elements.
print(a * b)

# Square each element.
print(a ** 2)`,
                                    explanations: [
                                        "The first expression adds corresponding positions.",
                                        "The second expression multiplies corresponding positions.",
                                        "The exponent operation applies to each element."
                                    ]
                                },
                                {
                                    description: "Use a universal function.",
                                    code: `import numpy as np

a = np.array([1, 4, 9, 16])

# Compute the square root element by element.
result = np.sqrt(a)

print(result)`,
                                    explanations: [
                                        "`np.sqrt` is a ufunc.",
                                        "It computes one square root per array element."
                                    ]
                                },
                                {
                                    description: "Use broadcasting with a scalar and a row vector.",
                                    code: `import numpy as np

a = np.array([
    [1, 2, 3],
    [4, 5, 6]
])

# Add the scalar 10 to every element.
print(a + 10)

# Add one value to each column using a shape-(3,) array.
b = np.array([10, 20, 30])
print(a + b)`,
                                    explanations: [
                                        "A scalar is broadcast across every element.",
                                        "The one-dimensional array aligns with the final dimension of `a`.",
                                        "The result has the same shape as `a`."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Apply a discount to every product price.",
                                codeExample: {
                                    code: `import numpy as np

# Store product prices.
prices = np.array([100.0, 200.0, 300.0])

# Apply a 10 percent discount.
discounted = prices * 0.90

print(discounted)`,
                                    explanations: [
                                        "The scalar `0.90` is broadcast over all three prices.",
                                        "Each value is multiplied by 0.90.",
                                        "The resulting array contains the discounted prices."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[ 90. 180. 270.]`,
                                    explanations: [
                                        "100 × 0.90 = 90, 200 × 0.90 = 180, and 300 × 0.90 = 270."
                                    ]
                                }
                            },
                            {
                                description: "Normalize each feature using broadcasting.",
                                codeExample: {
                                    code: `import numpy as np

# Each row represents one observation.
data = np.array([
    [10.0, 20.0, 30.0],
    [20.0, 40.0, 60.0]
])

# Subtract the feature means from each row.
means = np.array([15.0, 30.0, 45.0])
centered = data - means

print(centered)`,
                                    explanations: [
                                        "`data` has shape `(2, 3)`.",
                                        "`means` has shape `(3,)`.",
                                        "The three mean values align with the three columns.",
                                        "The mean vector is broadcast across both rows."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[[-5. -10. -15.]
 [ 5.  10.  15.]]`,
                                    explanations: [
                                        "Each row has the corresponding feature mean subtracted."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To calculate percentages for thousands of records, vectorized arithmetic can replace explicit element-by-element loops.",
                            "To normalize machine-learning features, a mean or scale vector can be broadcast across observations.",
                            "To transform image pixels, ufuncs can operate across entire image arrays.",
                            "To calculate scientific formulas, NumPy ufuncs provide vectorized mathematical functions."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Trying to operate on incompatible shapes.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([10, 20])

print(a + b)`,
                                        explanation: "Shapes `(3,)` and `(2,)` are not broadcast-compatible."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([10, 20, 30])

print(a + b)`,
                                        explanation: "Both arrays have shape `(3,)`, so corresponding elements can be added."
                                    }
                                ]
                            },
                            {
                                description: "Confusing matrix multiplication with element-wise multiplication.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

print(a * b)`,
                                        explanation: "`*` performs element-wise multiplication, not linear-algebra matrix multiplication."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

print(a @ b)`,
                                        explanation: "`@` performs matrix multiplication for compatible two-dimensional operands."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy - Universal Functions - https://numpy.org/doc/stable/reference/ufuncs.html",
                            "NumPy - numpy.ufunc - https://numpy.org/doc/stable/reference/generated/numpy.ufunc.html",
                            "NumPy - Broadcasting - https://numpy.org/doc/stable/user/basics.broadcasting.html"
                        ]
                    }
                ]
            },

            // =========================================================
            // CORE CONCEPT 6
            // =========================================================
            {
                title: "6. Reshaping, Transposing, and Flattening Arrays",
                definitions: [
                    "Core Definition: Shape manipulation changes the structural organization of an ndarray without necessarily changing its underlying values.",
                    "Technical Definition: NumPy provides operations such as `reshape`, `transpose`, `ravel`, and `flatten` to alter or linearize an array's dimensional organization.",
                    "Beginner-Friendly Explanation: Reshaping changes how the same values are arranged into rows, columns, or higher-dimensional structures."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Reshape an array.",
                                    code: `import numpy as np

a = np.arange(6)

# Convert shape (6,) into shape (2, 3).
b = a.reshape(2, 3)

print(b)`,
                                    explanations: [
                                        "`np.arange(6)` produces six values.",
                                        "`reshape(2, 3)` reorganizes them as two rows and three columns.",
                                        "Six elements remain six elements."
                                    ]
                                },
                                {
                                    description: "Infer one dimension with -1.",
                                    code: `import numpy as np

a = np.arange(12)

# NumPy infers the missing dimension.
b = a.reshape(3, -1)

print(b)
print(b.shape)`,
                                    explanations: [
                                        "The total number of elements is 12.",
                                        "One dimension is 3, so NumPy calculates the other as 4."
                                    ]
                                },
                                {
                                    description: "Transpose and flatten an array.",
                                    code: `import numpy as np

a = np.array([
    [1, 2, 3],
    [4, 5, 6]
])

# Swap the two axes.
transposed = a.T

# Flatten using ravel.
flat = a.ravel()

print(transposed)
print(flat)`,
                                    explanations: [
                                        "`a.T` swaps the rows and columns for this two-dimensional array.",
                                        "`ravel()` creates a one-dimensional representation, using a view when possible."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Reshape sequential values into rows and columns.",
                                codeExample: {
                                    code: `import numpy as np

# Create six sequential values.
values = np.arange(1, 7)

# Reshape them into 2 rows and 3 columns.
matrix = values.reshape(2, 3)

print(matrix)`,
                                    explanations: [
                                        "The sequence contains six elements.",
                                        "The target shape requires six positions.",
                                        "The values are placed in row-major order by default."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[[1 2 3]
 [4 5 6]]`,
                                    explanations: [
                                        "The original six values now occupy a 2-by-3 arrangement."
                                    ]
                                }
                            },
                            {
                                description: "Transpose a matrix.",
                                codeExample: {
                                    code: `import numpy as np

# Create a 2-by-3 matrix.
a = np.array([
    [1, 2, 3],
    [4, 5, 6]
])

# Transpose rows into columns.
t = a.T

print(t)`,
                                    explanations: [
                                        "The original shape is `(2, 3)`.",
                                        "Transposition produces shape `(3, 2)`.",
                                        "Rows become columns."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[[1 4]
 [2 5]
 [3 6]]`,
                                    explanations: [
                                        "Each original column becomes a row in the transposed result."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To prepare image data for a model, an image array may be reshaped into the structure expected by a neural network.",
                            "To convert tabular data into a matrix representation, reshape can organize a one-dimensional sequence into rows and columns.",
                            "To perform feature transformations, transpose can switch observation-by-feature data into feature-by-observation form.",
                            "To feed image data into an algorithm expecting vectors, ravel or flatten can produce one-dimensional representations."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Reshaping to an incompatible number of elements.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.arange(6)

# Attempt to create 4 rows and 2 columns.
b = a.reshape(4, 2)`,
                                        explanation: "The requested shape requires 8 elements, but the source contains only 6."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.arange(6)

# Create 2 rows and 3 columns.
b = a.reshape(2, 3)

print(b)`,
                                        explanation: "The requested shape contains exactly six positions."
                                    }
                                ]
                            },
                            {
                                description: "Expecting flattening methods to behave identically in memory usage.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.arange(6)

b = a.flatten()

# Assuming b always shares memory with a is incorrect.`,
                                        explanation: "`flatten` is explicitly designed to return a copy."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.arange(6)

b = a.ravel()

print(b)`,
                                        explanation: "`ravel` returns a flattened array and may reuse the original memory when possible."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy - numpy.reshape - https://numpy.org/doc/stable/reference/generated/numpy.reshape.html",
                            "NumPy - ndarray.reshape - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.reshape.html",
                            "NumPy - Copies and Views - https://numpy.org/doc/stable/user/basics.copies.html"
                        ]
                    }
                ]
            },

            // =========================================================
            // CORE CONCEPT 7
            // =========================================================
            {
                title: "7. Aggregation and Reduction Operations",
                definitions: [
                    "Core Definition: Aggregation reduces multiple array values into summary values such as a total, average, minimum, or maximum.",
                    "Technical Definition: NumPy reduction functions operate across all elements or selected axes and can return scalars or lower-dimensional arrays.",
                    "Beginner-Friendly Explanation: Aggregation lets you summarize an array—for example, finding the total of all scores or the average of each column."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Aggregate an entire array.",
                                    code: `import numpy as np

a = np.array([10, 20, 30, 40])

print(np.sum(a))
print(np.mean(a))
print(np.min(a))
print(np.max(a))`,
                                    explanations: [
                                        "Each reduction receives the entire array.",
                                        "The output is a scalar because no axis is specified."
                                    ]
                                },
                                {
                                    description: "Reduce along axes.",
                                    code: `import numpy as np

a = np.array([
    [1, 2, 3],
    [4, 5, 6]
])

print("Column totals:", np.sum(a, axis=0))
print("Row totals:", np.sum(a, axis=1))`,
                                    explanations: [
                                        "`axis=0` collapses the rows and returns one value for each column.",
                                        "`axis=1` collapses the columns and returns one value for each row."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Calculate summary statistics for scores.",
                                codeExample: {
                                    code: `import numpy as np

# Store test scores.
scores = np.array([70, 80, 90, 100])

# Calculate summary statistics.
print("Total:", np.sum(scores))
print("Average:", np.mean(scores))
print("Minimum:", np.min(scores))
print("Maximum:", np.max(scores))`,
                                    explanations: [
                                        "The sum adds all four scores.",
                                        "The mean divides the total by four.",
                                        "Minimum and maximum select the smallest and largest values."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Total: 340
Average: 85.0
Minimum: 70
Maximum: 100`,
                                    explanations: [
                                        "70 + 80 + 90 + 100 equals 340.",
                                        "340 divided by 4 equals 85."
                                    ]
                                }
                            },
                            {
                                description: "Calculate column and row totals.",
                                codeExample: {
                                    code: `import numpy as np

data = np.array([
    [10, 20, 30],
    [1, 2, 3]
])

print("Column totals:", np.sum(data, axis=0))
print("Row totals:", np.sum(data, axis=1))`,
                                    explanations: [
                                        "The column totals are calculated vertically.",
                                        "The row totals are calculated horizontally."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Column totals: [11 22 33]
Row totals: [60  6]`,
                                    explanations: [
                                        "Columns total to 11, 22, and 33.",
                                        "Rows total to 60 and 6."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To calculate average exam performance, `mean` can summarize student scores.",
                            "To calculate daily sales totals by product, `sum(axis=...)` can aggregate a sales matrix.",
                            "To detect extreme sensor readings, `min` and `max` can identify boundary values.",
                            "To measure variability, `std` can summarize the spread of observations."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using the wrong axis.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([
    [10, 20],
    [30, 40]
])

print(np.sum(data, axis=1))  # Not column totals.`,
                                        explanation: "`axis=1` reduces across columns and therefore returns row totals."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([
    [10, 20],
    [30, 40]
])

print(np.sum(data, axis=0))`,
                                        explanation: "`axis=0` reduces down the rows and therefore returns column totals."
                                    }
                                ]
                            },
                            {
                                description: "Ignoring NaN values when calculating statistics.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([10.0, np.nan, 30.0])

print(np.mean(a))`,
                                        explanation: "A NaN value normally propagates into the mean result."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([10.0, np.nan, 30.0])

print(np.nanmean(a))`,
                                        explanation: "`nanmean` computes the mean while ignoring NaN values."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy - numpy.sum - https://numpy.org/doc/stable/reference/generated/numpy.sum.html",
                            "NumPy - ndarray.sum - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.sum.html",
                            "NumPy - Statistics - https://numpy.org/doc/stable/reference/routines.statistics.html"
                        ]
                    }
                ]
            },

            // =========================================================
            // CORE CONCEPT 8
            // =========================================================
            {
                title: "8. Joining, Stacking, and Splitting Arrays",
                definitions: [
                    "Core Definition: Array joining and splitting operations combine multiple ndarrays or divide an ndarray into multiple sub-arrays.",
                    "Technical Definition: NumPy provides operations such as `concatenate`, `stack`, `vstack`, `hstack`, `block`, `split`, and `array_split` for reorganizing arrays along existing or newly created axes.",
                    "Beginner-Friendly Explanation: Joining puts arrays together, while splitting breaks one array into smaller pieces."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Concatenate two one-dimensional arrays.",
                                    code: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

result = np.concatenate((a, b))

print(result)`,
                                    explanations: [
                                        "`a` and `b` are one-dimensional arrays.",
                                        "`concatenate` joins them along their existing axis.",
                                        "The result contains six values."
                                    ]
                                },
                                {
                                    description: "Stack arrays along a new axis.",
                                    code: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

result = np.stack((a, b), axis=0)

print(result)`,
                                    explanations: [
                                        "`stack` creates a new dimension.",
                                        "The result becomes two-dimensional.",
                                        "`axis=0` places the new axis first."
                                    ]
                                },
                                {
                                    description: "Split an array.",
                                    code: `import numpy as np

a = np.array([1, 2, 3, 4, 5, 6])

parts = np.split(a, 3)

for part in parts:
    print(part)`,
                                    explanations: [
                                        "The array contains six values.",
                                        "Splitting into three sections produces three equal sections of two elements each."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Combine monthly sales arrays.",
                                codeExample: {
                                    code: `import numpy as np

# Sales for two months.
january = np.array([100, 120, 130])
february = np.array([110, 125, 140])

# Join the months into one array.
sales = np.concatenate((january, february))

print(sales)`,
                                    explanations: [
                                        "The two arrays contain compatible one-dimensional shapes.",
                                        "The result contains all six monthly values in sequence."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[100 120 130 110 125 140]`,
                                    explanations: [
                                        "The February values are appended after the January values."
                                    ]
                                }
                            },
                            {
                                description: "Split a dataset into equal batches.",
                                codeExample: {
                                    code: `import numpy as np

# Create twelve records represented by integers.
records = np.arange(1, 13)

# Divide the records into four equal batches.
batches = np.split(records, 4)

for number, batch in enumerate(batches, start=1):
    print("Batch", number, ":", batch)`,
                                    explanations: [
                                        "Twelve records can be divided evenly into four groups.",
                                        "Each group therefore contains three records.",
                                        "The loop prints each batch separately."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Batch 1 : [1 2 3]
Batch 2 : [4 5 6]
Batch 3 : [7 8 9]
Batch 4 : [10 11 12]`,
                                    explanations: [
                                        "The original sequence is partitioned into four equal sections."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To combine data collected in separate time periods, `concatenate` can join arrays along a suitable axis.",
                            "To add a batch dimension to multiple samples, `stack` can create a new leading axis.",
                            "To divide a large dataset into processing batches, `split` or `array_split` can partition the data.",
                            "To assemble multidimensional blocks, `block` can construct larger arrays from smaller components."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Concatenating arrays whose non-concatenated dimensions do not match.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([[1, 2]])
b = np.array([[3, 4, 5]])

print(np.concatenate((a, b), axis=0))`,
                                        explanation: "The arrays have different column counts, so they cannot be concatenated along axis 0."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([[1, 2]])
b = np.array([[3, 4]])

print(np.concatenate((a, b), axis=0))`,
                                        explanation: "Both arrays have two columns, so concatenation along axis 0 is valid."
                                    }
                                ]
                            },
                            {
                                description: "Using split when equal division is impossible.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.arange(5)

print(np.split(a, 2))`,
                                        explanation: "Five elements cannot be divided into two equal sections."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.arange(5)

parts = np.array_split(a, 2)

for part in parts:
    print(part)`,
                                        explanation: "`array_split` permits unequal section sizes."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy - numpy.concatenate - https://numpy.org/doc/stable/reference/generated/numpy.concatenate.html",
                            "NumPy - numpy.stack - https://numpy.org/doc/stable/reference/generated/numpy.stack.html",
                            "NumPy - numpy.split - https://numpy.org/doc/stable/reference/generated/numpy.split.html",
                            "NumPy - Array Creation and Manipulation - https://numpy.org/doc/stable/reference/routines.array-manipulation.html"
                        ]
                    }
                ]
            },

            // =========================================================
            // CORE CONCEPT 9
            // =========================================================
            {
                title: "9. Copies, Views, and Memory Sharing",
                definitions: [
                    "Core Definition: A NumPy view is a separate array object that can share data with another array, while a copy owns independent data.",
                    "Technical Definition: NumPy operations may return views or copies depending on the operation; basic slicing generally produces views, while advanced indexing produces copies.",
                    "Beginner-Friendly Explanation: Sometimes two array variables point to the same underlying data. Changing one can then change the other. A real copy keeps its own independent data."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Demonstrate assignment and view behavior.",
                                    code: `import numpy as np

a = np.array([1, 2, 3, 4])

# Assignment creates another reference to the same ndarray object.
b = a

# A slice normally creates a view.
c = a[:2]

# Explicit copy creates independent data.
d = a.copy()

print(b is a)
print(np.shares_memory(a, c))
print(np.shares_memory(a, d))`,
                                    explanations: [
                                        "`b = a` makes `b` and `a` reference the same ndarray object.",
                                        "`c` is a basic slice and normally shares memory.",
                                        "`d` is a copy and therefore does not share the source data."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Show that a slice can modify the original array.",
                                codeExample: {
                                    code: `import numpy as np

# Create the original array.
a = np.array([1, 2, 3, 4])

# Create a basic slice.
b = a[:2]

# Modify the slice.
b[0] = 100

print("Original:", a)
print("Slice:", b)`,
                                    explanations: [
                                        "The slice generally shares data with the source.",
                                        "Changing `b[0]` therefore changes the corresponding value in `a`."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Original: [100   2   3   4]
Slice: [100   2]`,
                                    explanations: [
                                        "Both arrays show the modified value because they share the same underlying data."
                                    ]
                                }
                            },
                            {
                                description: "Create an independent copy.",
                                codeExample: {
                                    code: `import numpy as np

# Create the original array.
a = np.array([1, 2, 3, 4])

# Create an independent copy.
b = a.copy()

# Modify the copy.
b[0] = 100

print("Original:", a)
print("Copy:", b)`,
                                    explanations: [
                                        "`copy()` allocates independent data.",
                                        "Changing `b` therefore leaves `a` unchanged."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Original: [1 2 3 4]
Copy: [100   2   3   4]`,
                                    explanations: [
                                        "The original array retains its original value because the copy has separate storage."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To avoid modifying a master dataset, a working copy can be created before transformation.",
                            "To reduce memory overhead when processing a subset of a large array, a view may be preferable.",
                            "To prevent a small slice from retaining a huge source array unnecessarily, the slice can be copied before the source is released.",
                            "To diagnose unexpected mutations in data-processing pipelines, memory-sharing checks are useful."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Accidentally modifying the source through a slice.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([10, 20, 30, 40])

b = a[:2]
b[:] = 0

print(a)`,
                                        explanation: "The basic slice normally shares memory with `a`, so the assignment modifies the source."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([10, 20, 30, 40])

b = a[:2].copy()
b[:] = 0

print(a)
print(b)`,
                                        explanation: "The explicit copy gives `b` independent storage."
                                    }
                                ]
                            },
                            {
                                description: "Assuming assignment creates a copy.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([1, 2, 3])
b = a

b[0] = 99

print(a)`,
                                        explanation: "`b` and `a` refer to the same ndarray object."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([1, 2, 3])
b = a.copy()

b[0] = 99

print(a)
print(b)`,
                                        explanation: "The copy allows `b` to be changed independently."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy - Copies and Views - https://numpy.org/doc/stable/user/basics.copies.html",
                            "NumPy - Quickstart - https://numpy.org/doc/stable/user/quickstart.html",
                            "NumPy - Array Creation - https://numpy.org/doc/stable/user/basics.creation.html"
                        ]
                    }
                ]
            },

            // =========================================================
            // CORE CONCEPT 10
            // =========================================================
            {
                title: "10. Sorting and Ordering NumPy Arrays",
                definitions: [
                    "Core Definition: Sorting arranges array elements according to an ordering rule.",
                    "Technical Definition: NumPy provides functions such as `np.sort`, `np.argsort`, and the in-place `ndarray.sort` method for ordering data along selected axes.",
                    "Beginner-Friendly Explanation: Sorting rearranges numbers from smallest to largest or according to another ordering criterion."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Return a sorted copy.",
                                    code: `import numpy as np

a = np.array([40, 10, 30, 20])

# Return a sorted copy.
sorted_a = np.sort(a)

print("Original:", a)
print("Sorted:", sorted_a)`,
                                    explanations: [
                                        "`np.sort` returns the sorted result.",
                                        "The original array is not changed by this operation."
                                    ]
                                },
                                {
                                    description: "Sort a two-dimensional array by axis.",
                                    code: `import numpy as np

a = np.array([
    [4, 1],
    [3, 2]
])

# Sort each row.
rows_sorted = np.sort(a, axis=1)

print(rows_sorted)`,
                                    explanations: [
                                        "`axis=1` sorts across each row.",
                                        "Each row is independently ordered."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sort product prices.",
                                codeExample: {
                                    code: `import numpy as np

# Store unsorted prices.
prices = np.array([499, 199, 799, 299])

# Create a sorted copy.
sorted_prices = np.sort(prices)

print("Original:", prices)
print("Sorted:", sorted_prices)`,
                                    explanations: [
                                        "`np.sort` produces an ascending sorted copy.",
                                        "The original array remains unchanged."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Original: [499 199 799 299]
Sorted: [199 299 499 799]`,
                                    explanations: [
                                        "The sorted copy contains the values in ascending order."
                                    ]
                                }
                            },
                            {
                                description: "Find the ordering indices.",
                                codeExample: {
                                    code: `import numpy as np

values = np.array([40, 10, 30, 20])

# Find the indices that would sort the array.
indices = np.argsort(values)

print(indices)
print(values[indices])`,
                                    explanations: [
                                        "`argsort` returns the positions that produce sorted order.",
                                        "Indexing the original array with those positions constructs the ordered values."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[1 3 2 0]
[10 20 30 40]`,
                                    explanations: [
                                        "Index 1 contains 10, index 3 contains 20, index 2 contains 30, and index 0 contains 40."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To rank students by score, sorting can arrange scores from lowest to highest.",
                            "To order products by price, sorting can organize numerical prices.",
                            "To rank records while preserving original data, `argsort` can provide the ordering indices.",
                            "To sort rows independently in a table-like array, an axis-specific sort can be used."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Expecting `np.sort` to modify the original array.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([3, 1, 2])

np.sort(a)

print(a)`,
                                        explanation: "`np.sort` returns a sorted copy; it does not replace `a` in place."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([3, 1, 2])

a = np.sort(a)

print(a)`,
                                        explanation: "The returned sorted array is assigned back to `a`."
                                    }
                                ]
                            },
                            {
                                description: "Sorting along the wrong axis.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

a = np.array([
    [3, 1],
    [4, 2]
])

print(np.sort(a, axis=0))`,
                                        explanation: "`axis=0` sorts each column rather than each row."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

a = np.array([
    [3, 1],
    [4, 2]
])

print(np.sort(a, axis=1))`,
                                        explanation: "`axis=1` sorts each row independently."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy - numpy.sort - https://numpy.org/doc/stable/reference/generated/numpy.sort.html",
                            "NumPy - ndarray.sort - https://numpy.org/doc/stable/reference/generated/numpy.ndarray.sort.html",
                            "NumPy - Sorting, Searching, and Counting - https://numpy.org/doc/stable/reference/routines.sort.html"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: 'What is ndarray?',
        definitions: [
            'A NumPy array (ndarray) is a fast, efficient, multi-dimensional container for numerical data used in scientific computing, machine learning, data analysis, and more.',
            'NumPy provides many ways to create arrays depending on your needs.'
        ]
    }, {
        title: 'Converting Existing Python Sequences', lists: [
            {
                title: 'np.array()', definition: 'Creates an array from any object exposing the array interface or any sequence.', example: {
                    codeExample: {code: 'import numpy as np\n\nmy_list = [10, 20, 30]\narr = np.array(my_list)\nprint(arr)'},
                    outputExample: {outputCode: '[10, 20, 30]'},
                    explanations: [
                        'Copies the memory of the original Python list into a new contiguous block.',
                        'Elements are automatically upcasted to a matching data type (e.g., integers become floats if one float is present).'
                    ]
                }
            }, {
                title: 'np.asarray()', definition: 'Converts the input to an array, but does not copy memory if the input is already an array.', example: {
                    codeExample: {code: 'import numpy as np\n\nmy_tuple = (1.5, 2.5, 3.5)\narr = np.asarray(my_tuple)\nprint(arr)'},
                    outputExample: {outputCode: '[1.5, 2.5, 3.5]'},
                    explanations: [
                        'Works like np.array() but is more memory-efficient.',
                        'If you pass an existing NumPy array into it, it returns the original array instead of making a new copy.'
                    ]
                }
            }, {
                title: 'np.asanyarray()', definition: 'Converts input to an array but passes through subclasses like matrix or recarray without converting them to base arrays.', example: {
                    codeExample: {code: 'import numpy as np\n\nmy_list = [[1, 2], [3, 4]]\narr = np.asanyarray(my_list)\nprint(arr)'},
                    outputExample: {outputCode: '[[1 2]\n [3 4]]\n'},
                    explanations: [
                        'Useful in advanced framework development.',
                        'If the input is a specialized array subclass, it preserves that specific subclass behavior rather than forcing it into a standard ndarray.'
                    ]
                }
            }
        ]
    }, {
        title: 'Constant Placeholders', lists: [
            {
                title: 'np.zeros()', definition: 'Creates a new array of the specified shape, with all elements initialized to 0 (or 0.0 for floats).', example: {
                    codeExample: {code: 'import numpy as np\n\narr = np.zeros((2, 3), dtype=int)\nprint(arr)'},
                    outputExample: {outputCode: `[[0, 0, 0],\n [0, 0, 0]]`},
                    explanations: ['Generates a 2D array with 2 rows and 3 columns.','The dtype=int parameter ensures the zeros are created as integers rather than the default float64.']
                }
            }, {
                title: 'np.ones()', definition: 'Creates a new array of a given shape and type, filled entirely with 1s.', example: {
                    codeExample: {code: `import numpy as np\n\narr = np.ones((3, 2))\nprint(arr)`},
                    outputExample: {outputCode: '[[1., 1.],\n [1., 1.],\n [1., 1.]]'},
                    explanations: ['Generates a 3-row, 2-column 2D array.','Because dtype is not explicitly declared, it defaults to float64, which is why the values print with decimals.']
                }
            }, {
                title: 'np.full()', definition: 'Creates an array of the specified shape and fills every single element with a custom, user-defined scalar value.', example: {
                    codeExample: {code: `import numpy as np\n\narr = np.full((2, 2), 9)\nprint(arr)`},
                    outputExample: {outputCode: '[[9, 9],\n [9, 9]]'},
                    explanations: ['Initializes a 2 × 2 matrix.','Instead of universally applying 0s or 1s, the fill_value is set to 9, causing all four elements to be evaluated as 9.']
                }
            }, {
                title: 'np.empty()', definition: 'Creates a new uninitialized array of the specified shape and data type.', example: {
                    codeExample: {code: `import numpy as np\n\narr = np.empty((2, 2))\nprint(arr)`},
                    outputExample: {outputCode: '[[6.95316885e-310, 6.95316884e-310],\n [6.95316886e-310, 6.95316885e-310]])'},
                    explanations: [
                        'Reserves memory space for a 2 × 2 array without assigning explicit starting values.',
                        'Instead of defaulting to 0, the array is populated with whatever arbitrary garbage/random data happens to be sitting in that memory block at the time, making it highly efficient for temporary placeholders that will be immediately overwritten.'
                    ]
                }
            }, {
                title: 'np.eye()', definition: 'Creates a 2D identity matrix (a square array where the diagonal elements are 1s and all other elements are 0).', example: {
                    codeExample: {code: `import numpy as np\n\narr = np.eye(3)\nprint(arr)`},
                    outputExample: {outputCode: `[[1., 0., 0.],\n [0., 1., 0.],\n [0., 0., 1.]]`},
                    explanations: ['Creates a 3 × 3 identity matrix. The diagonal contains 1s, while the upper-right and lower-left regions are padded with 0s.',]
                }
            }
        ]
    }
]*/

/*
2. np.arange(): Incremental SequenceDefinition: Creates an array with regularly incrementing values within a specified half-open interval [start, stop).Example:pythonimport numpy as np

# Sequence from 0 to 9 (stops before 10)
arr_seq = np.arange(10)
print(arr_seq) # Output: [0 1 2 3 4 5 6 7 8 9]

# Sequence with start, stop, and step
arr_step = np.arange(1, 10, 2)
print(arr_step) # Output: [1 3 5 7 9]
Use code with caution.Explanation: Similar to Python's built-in range() function but generates a NumPy array instead of a list. It is highly efficient for creating sequential numeric patterns or indices.3. np.linspace(): Linearly Spaced ElementsDefinition: Creates an array with an exact, specified number of elements, spaced equally over a closed interval [start, stop].Example:pythonimport numpy as np

# 5 evenly spaced numbers between 0 and 1
arr_linspace = np.linspace(0, 1, 5)
print(arr_linspace) # Output: [0.   0.25 0.5  0.75 1.  ]
Use code with caution.Explanation: Highly useful for plotting graphs, generating coordinates, or setting up input arrays for mathematical equations requiring a precise number of intervals.4. np.logspace(): Logarithmically Spaced ElementsDefinition: Generates an array of numbers that are evenly spaced on a logarithmic scale.Example:pythonimport numpy as np

# 3 numbers from 10^0 to 10^2
arr_log = np.logspace(0, 2, 3)
print(arr_log) # Output: [  1.  10. 100.]
Use code with caution.Explanation: The base of the log is typically 10. The start and stop endpoints dictate the powers of the base. This is optimal for engineering, spectral analysis, and frequency scaling.
*/