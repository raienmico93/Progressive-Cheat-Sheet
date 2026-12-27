import { type Components } from "../../../../components/Documentation"

export const DSASort: Components[] = [
    {
        title: "DSA Sorting Algorithms",
        definitions: [
            "Core Definition: Sorting is the process of rearranging elements of a collection into a specified order, usually ascending or descending.",
            "Technical Definition: A sorting algorithm is a computational procedure that transforms an input sequence into a sequence satisfying an ordering relation, commonly using comparisons or distribution-based techniques.",
            "Beginner-Friendly Explanation: Sorting means putting data into an organized order, such as arranging numbers from smallest to largest or names alphabetically."
        ],
        lists: [
            {
                title: "1. Sorting Fundamentals and Algorithm Classification",
                definitions: [
                    "Core Definition: Sorting fundamentals describe the properties used to classify and evaluate sorting algorithms.",
                    "Technical Definition: Sorting algorithms can be classified according to comparison strategy, stability, adaptiveness, memory usage, recursion, and asymptotic complexity.",
                    "Beginner-Friendly Explanation: Before learning individual sorting algorithms, it is important to understand how algorithms differ and when one is better than another."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General structure of a sorting function.",
                                    code: `
def sorting_algorithm(data):
    # Prepare or inspect the input.
    n = len(data)

    # Perform sorting operations.
    # ...

    # Return the sorted collection.
    return data
                                    `.trim(),
                                    explanations: [
                                        "def creates a reusable function.",
                                        "data represents the collection to be sorted.",
                                        "len(data) obtains the number of elements.",
                                        "The algorithm modifies or creates a sorted sequence.",
                                        "return sends the result back to the caller."
                                    ]
                                },
                                {
                                    description: "General complexity notation.",
                                    code: `
# Example complexity classifications
# O(1)      -> constant
# O(log n)  -> logarithmic
# O(n)      -> linear
# O(n log n)-> linearithmic
# O(n^2)    -> quadratic
                                    `.trim(),
                                    explanations: [
                                        "O(1) does not grow with input size.",
                                        "O(n) grows approximately proportionally to n.",
                                        "O(n log n) is typical of efficient general-purpose comparison sorting.",
                                        "O(n^2) can become expensive for large datasets."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Comparing several classifications.",
                                codeExample: {
                                    code: `
numbers = [5, 2, 4, 1, 3]

print("Original:", numbers)
print("Built-in sorted:", sorted(numbers))
print("Original after sorted():", numbers)

numbers.sort()
print("Original after sort():", numbers)
                                    `.trim(),
                                    explanations: [
                                        "sorted(numbers) creates a new sorted list.",
                                        "The original list remains unchanged after sorted().",
                                        "list.sort() changes the original list in place."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Original: [5, 2, 4, 1, 3]
Built-in sorted: [1, 2, 3, 4, 5]
Original after sorted(): [5, 2, 4, 1, 3]
Original after sort(): [1, 2, 3, 4, 5]
                                    `.trim(),
                                    explanations: [
                                        "sorted() returns a new list.",
                                        "sort() modifies the existing list."
                                    ]
                                }
                            },
                            {
                                description: "Stable multi-key sorting.",
                                codeExample: {
                                    code: `
students = [
    ("Ana", "A"),
    ("Ben", "B"),
    ("Cara", "A"),
    ("Dan", "B")
]

students = sorted(students, key=lambda item: item[1])
print(students)
                                    `.trim(),
                                    explanations: [
                                        "The key function extracts the grade.",
                                        "Python's sort is stable, so equal-grade students retain their previous relative order."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[('Ana', 'A'), ('Cara', 'A'), ('Ben', 'B'), ('Dan', 'B')]
                                    `.trim(),
                                    explanations: [
                                        "Ana remains before Cara because both have grade A.",
                                        "Ben remains before Dan because both have grade B."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To organize customer records alphabetically before displaying them in an application.",
                            "To rank products by price, rating, or popularity.",
                            "To order transaction records chronologically.",
                            "To prepare records for efficient binary search."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Input
  ↓
Determine ordering criterion
  ↓
Select sorting strategy
  ↓
Compare/distribute/rearrange elements
  ↓
Produce ordered sequence
  ↓
Validate result
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Confusing sorted() with list.sort().",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
numbers = [3, 1, 2]
result = numbers.sort()
print(result)
                                        `.trim(),
                                        explanation: "list.sort() sorts the list in place and returns None."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
numbers = [3, 1, 2]
numbers.sort()
print(numbers)
                                        `.trim(),
                                        explanation: "The sorted list is obtained from the list itself."
                                    }
                                ]
                            },
                            {
                                description: "Trying to compare incompatible values.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
values = [10, "20", 30]
print(sorted(values))
                                        `.trim(),
                                        explanation: "Python cannot directly order integers and strings using the normal comparison operation."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
values = [10, "20", 30]
print(sorted(values, key=str))
                                        `.trim(),
                                        explanation: "The key function converts each value to a comparable string representation."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — Built-in Functions: sorted()",
                            "Python Documentation — Sorting Techniques / Sorting HOW TO",
                            "Princeton University — Algorithms, Part I: Sorting",
                            "Princeton University — Algorithms, 4th Edition: Sorting"
                        ]
                    }
                ]
            },

            {
                title: "2. Bubble Sort",
                definitions: [
                    "Core Definition: Bubble Sort repeatedly compares adjacent elements and swaps them when they are in the wrong order.",
                    "Technical Definition: Bubble Sort is a comparison-based, stable, in-place sorting algorithm whose repeated adjacent exchanges move larger elements toward the end of the sequence.",
                    "Beginner-Friendly Explanation: Bubble Sort repeatedly looks at neighboring values and swaps them if they are backward, causing the largest unsorted values to gradually move to the end."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Optimized Bubble Sort.",
                                    code: `
def bubble_sort(data):
    n = len(data)

    for i in range(n):
        swapped = False

        for j in range(0, n - i - 1):
            if data[j] > data[j + 1]:
                data[j], data[j + 1] = data[j + 1], data[j]
                swapped = True

        if not swapped:
            break

    return data
                                    `.trim(),
                                    explanations: [
                                        "n stores the number of elements.",
                                        "The outer loop controls completed passes.",
                                        "n - i - 1 excludes values already placed at the end.",
                                        "Adjacent elements are compared.",
                                        "Tuple assignment performs a Python swap without a temporary variable.",
                                        "swapped detects whether the list was already ordered."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Ascending Bubble Sort.",
                                codeExample: {
                                    code: `
def bubble_sort(data):
    for i in range(len(data)):
        swapped = False

        for j in range(len(data) - i - 1):
            if data[j] > data[j + 1]:
                data[j], data[j + 1] = data[j + 1], data[j]
                swapped = True

        if not swapped:
            break

    return data


numbers = [5, 1, 4, 2, 8]
print("Original:", numbers)
print("Sorted:", bubble_sort(numbers))
                                    `.trim(),
                                    explanations: [
                                        "The first pass moves 8 toward the final position.",
                                        "Later passes operate on a progressively smaller unsorted region.",
                                        "The swap flag ends the algorithm if no exchange is needed."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Original: [5, 1, 4, 2, 8]
Sorted: [1, 2, 4, 5, 8]
                                    `.trim(),
                                    explanations: [
                                        "All elements are eventually arranged from smallest to largest."
                                    ]
                                }
                            },
                            {
                                description: "Demonstrating the early-exit optimization.",
                                codeExample: {
                                    code: `
def bubble_sort(data):
    for i in range(len(data)):
        swapped = False

        for j in range(len(data) - i - 1):
            if data[j] > data[j + 1]:
                data[j], data[j + 1] = data[j + 1], data[j]
                swapped = True

        if not swapped:
            break

    return data


numbers = [1, 2, 3, 4, 5]
print(bubble_sort(numbers))
                                    `.trim(),
                                    explanations: [
                                        "The input is already sorted.",
                                        "The first pass makes no swaps.",
                                        "The algorithm exits immediately."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[1, 2, 3, 4, 5]
                                    `.trim(),
                                    explanations: [
                                        "The ordering is unchanged."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To teach sorting fundamentals in introductory algorithm courses.",
                            "To sort very small collections where implementation simplicity is more important than asymptotic performance."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
[5, 1, 4, 2]
    ↓
[1, 4, 2, 5]
    ↓
[1, 2, 4, 5]
    ↓
[1, 2, 4, 5]
    ↓
No swaps → Stop
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using the wrong comparison operator.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "if data[j] < data[j + 1]:",
                                        explanation: "This swaps values in the opposite direction for a normal ascending implementation."
                                    },
                                    {
                                        description: "Correct",
                                        code: "if data[j] > data[j + 1]:",
                                        explanation: "A swap occurs when the left value is greater than the right value."
                                    }
                                ]
                            },
                            {
                                description: "Incorrect loop boundary.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "for j in range(len(data) - i):",
                                        explanation: "The expression may access data[j + 1] outside the valid range."
                                    },
                                    {
                                        description: "Correct",
                                        code: "for j in range(len(data) - i - 1):",
                                        explanation: "The final compared index remains safely within the list."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Elementary Sorts",
                            "Python Documentation — Sorting Techniques / Sorting HOW TO"
                        ]
                    }
                ]
            },

            {
                title: "3. Selection Sort",
                definitions: [
                    "Core Definition: Selection Sort repeatedly selects the smallest unsorted element and places it at the next sorted position.",
                    "Technical Definition: Selection Sort divides a sequence into sorted and unsorted regions and repeatedly selects an extremal element from the unsorted region for placement at its correct boundary position.",
                    "Beginner-Friendly Explanation: Selection Sort searches for the smallest remaining value, puts it in front, then repeats the process for the rest."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Selection Sort implementation.",
                                    code: `
def selection_sort(data):
    n = len(data)

    for i in range(n):
        min_index = i

        for j in range(i + 1, n):
            if data[j] < data[min_index]:
                min_index = j

        data[i], data[min_index] = data[min_index], data[i]

    return data
                                    `.trim(),
                                    explanations: [
                                        "i identifies the beginning of the unsorted region.",
                                        "min_index stores the smallest position discovered.",
                                        "The inner loop searches the remaining elements.",
                                        "The final swap places the minimum element at position i."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sort a small integer list.",
                                codeExample: {
                                    code: `
def selection_sort(data):
    for i in range(len(data)):
        min_index = i

        for j in range(i + 1, len(data)):
            if data[j] < data[min_index]:
                min_index = j

        data[i], data[min_index] = data[min_index], data[i]

    return data


values = [64, 25, 12, 22, 11]
print(selection_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "11 is selected first and placed at index 0.",
                                        "12 is then selected and placed at index 1.",
                                        "The process continues until all positions are finalized."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[11, 12, 22, 25, 64]
                                    `.trim(),
                                    explanations: [
                                        "The values are sorted in ascending order."
                                    ]
                                }
                            },
                            {
                                description: "Sorting an already sorted list.",
                                codeExample: {
                                    code: `
values = [1, 2, 3, 4, 5]
print(selection_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "Selection Sort still scans the remaining unsorted region even though the data is already ordered."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[1, 2, 3, 4, 5]
                                    `.trim(),
                                    explanations: [
                                        "The final ordering is correct, but the algorithm still performs quadratic comparisons."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To teach selection-based algorithm design.",
                            "To minimize the number of write or swap operations when comparisons are cheaper than movements."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
[64, 25, 12, 22, 11]
        ↓
Select 11
        ↓
[11, 25, 12, 22, 64]
        ↓
Select 12
        ↓
[11, 12, 25, 22, 64]
        ↓
Continue
        ↓
[11, 12, 22, 25, 64]
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Comparing against the wrong element.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "if data[j] < data[i]:",
                                        explanation: "This can lose the identity of the minimum found so far."
                                    },
                                    {
                                        description: "Correct",
                                        code: "if data[j] < data[min_index]:",
                                        explanation: "The comparison remains against the current minimum candidate."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Elementary Sorts"
                        ]
                    }
                ]
            },

            {
                title: "4. Insertion Sort",
                definitions: [
                    "Core Definition: Insertion Sort builds a sorted portion by inserting each new element into its correct position.",
                    "Technical Definition: Insertion Sort incrementally constructs an ordered prefix by shifting larger elements and inserting the current key at the appropriate location.",
                    "Beginner-Friendly Explanation: Insertion Sort works like arranging playing cards in your hand: take one item and insert it into the correct position among the items already arranged."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Standard insertion sort.",
                                    code: `
def insertion_sort(data):
    for i in range(1, len(data)):
        key = data[i]
        j = i - 1

        while j >= 0 and data[j] > key:
            data[j + 1] = data[j]
            j -= 1

        data[j + 1] = key

    return data
                                    `.trim(),
                                    explanations: [
                                        "The first element is already considered sorted.",
                                        "key stores the next value to insert.",
                                        "j scans backward through the sorted section.",
                                        "Larger values move one position right.",
                                        "The key is inserted at j + 1."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Normal integer sorting.",
                                codeExample: {
                                    code: `
def insertion_sort(data):
    for i in range(1, len(data)):
        key = data[i]
        j = i - 1

        while j >= 0 and data[j] > key:
            data[j + 1] = data[j]
            j -= 1

        data[j + 1] = key

    return data


values = [12, 11, 13, 5, 6]
print(insertion_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "Each key is inserted into the already sorted prefix.",
                                        "Values larger than the key are shifted right."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[5, 6, 11, 12, 13]
                                    `.trim(),
                                    explanations: [
                                        "The resulting list is ordered in ascending order."
                                    ]
                                }
                            },
                            {
                                description: "Sorting an almost-sorted list.",
                                codeExample: {
                                    code: `
values = [1, 2, 3, 5, 4, 6, 7]
print(insertion_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "Only a small amount of shifting is necessary because the input is almost sorted."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[1, 2, 3, 4, 5, 6, 7]
                                    `.trim(),
                                    explanations: [
                                        "Insertion Sort efficiently fixes the local disorder."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To maintain a small list that receives new values incrementally.",
                            "To sort nearly ordered records.",
                            "To serve as a small-partition optimization inside more advanced algorithms."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
[12, 11, 13, 5, 6]
     ↓
Insert 11
[11, 12, 13, 5, 6]
     ↓
Insert 13
[11, 12, 13, 5, 6]
     ↓
Insert 5
[5, 11, 12, 13, 6]
     ↓
Insert 6
[5, 6, 11, 12, 13]
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to preserve the key.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
while j >= 0 and data[j] > data[i]:
    data[j + 1] = data[j]
                                        `.trim(),
                                        explanation: "Moving elements can overwrite the original element at data[i]."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
key = data[i]

while j >= 0 and data[j] > key:
    data[j + 1] = data[j]
                                        `.trim(),
                                        explanation: "The key is preserved before elements are shifted."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Elementary Sorts"
                        ]
                    }
                ]
            },

            {
                title: "5. Merge Sort",
                definitions: [
                    "Core Definition: Merge Sort divides data into smaller sequences, recursively sorts them, and merges the sorted sequences.",
                    "Technical Definition: Merge Sort is a divide-and-conquer sorting algorithm with O(n log n) time complexity that combines sorted subarrays through a linear-time merge operation.",
                    "Beginner-Friendly Explanation: Merge Sort splits the list into smaller pieces until each piece has one item, then joins those pieces back together in sorted order."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Top-down recursive Merge Sort.",
                                    code: `
def merge_sort(data):
    if len(data) <= 1:
        return data

    middle = len(data) // 2

    left = merge_sort(data[:middle])
    right = merge_sort(data[middle:])

    result = []
    i = 0
    j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])

    return result
                                    `.trim(),
                                    explanations: [
                                        "A list with zero or one item is already sorted.",
                                        "middle divides the list into two halves.",
                                        "Each half is recursively sorted.",
                                        "result stores the merged sorted sequence.",
                                        "i and j track positions in the left and right halves.",
                                        "The remaining elements are appended after one half is exhausted."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Recursive Merge Sort.",
                                codeExample: {
                                    code: `
def merge_sort(data):
    if len(data) <= 1:
        return data

    middle = len(data) // 2
    left = merge_sort(data[:middle])
    right = merge_sort(data[middle:])

    result = []
    i = 0
    j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])

    return result


values = [38, 27, 43, 3, 9, 82, 10]
print(merge_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "The list is recursively divided.",
                                        "Individual values become trivial sorted sequences.",
                                        "The merge process combines them in ascending order."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[3, 9, 10, 27, 38, 43, 82]
                                    `.trim(),
                                    explanations: [
                                        "All values are merged in increasing order."
                                    ]
                                }
                            },
                            {
                                description: "Stable sorting of records.",
                                codeExample: {
                                    code: `
records = [
    ("A", 90),
    ("B", 80),
    ("C", 90)
]

sorted_records = merge_sort(records)
print(sorted_records)
                                    `.trim(),
                                    explanations: [
                                        "Tuple comparison sorts first by score only when an explicit key is not used.",
                                        "For a general record implementation, stability must be deliberately preserved through the merge comparison."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[('A', 90), ('B', 80), ('C', 90)]
                                    `.trim(),
                                    explanations: [
                                        "This example illustrates why a practical record-oriented Merge Sort should normally provide an explicit key function."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To sort large datasets with predictable O(n log n) behavior.",
                            "To process external files through external merge sorting.",
                            "To sort linked structures efficiently without requiring direct random access."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
[38, 27, 43, 3]
      ↓
[38, 27] + [43, 3]
      ↓
[27, 38] + [3, 43]
      ↓
[3, 27, 38, 43]
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incorrect merge boundaries.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
while i < len(left):
    result.append(right[i])
                                        `.trim(),
                                        explanation: "The remaining right-side elements are accessed using the wrong index."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
result.extend(left[i:])
result.extend(right[j:])
                                        `.trim(),
                                        explanation: "Each remaining portion is appended using its own index."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Mergesort"
                        ]
                    }
                ]
            },

            {
                title: "6. Quick Sort",
                definitions: [
                    "Core Definition: Quick Sort selects a pivot, partitions elements around the pivot, and recursively sorts the resulting partitions.",
                    "Technical Definition: Quick Sort is a divide-and-conquer comparison algorithm whose performance depends strongly on pivot selection and partition quality.",
                    "Beginner-Friendly Explanation: Quick Sort chooses a pivot, places smaller values on one side and larger values on the other, then sorts each side."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Readable recursive Quick Sort using a pivot value.",
                                    code: `
def quick_sort(data):
    if len(data) <= 1:
        return data

    pivot = data[len(data) // 2]

    left = [x for x in data if x < pivot]
    middle = [x for x in data if x == pivot]
    right = [x for x in data if x > pivot]

    return quick_sort(left) + middle + quick_sort(right)
                                    `.trim(),
                                    explanations: [
                                        "Lists of zero or one element are already sorted.",
                                        "The middle element is selected as the pivot.",
                                        "Values smaller than the pivot go to left.",
                                        "Values equal to the pivot go to middle.",
                                        "Values larger than the pivot go to right.",
                                        "The partitions are recursively sorted."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Simple recursive Quick Sort.",
                                codeExample: {
                                    code: `
def quick_sort(data):
    if len(data) <= 1:
        return data

    pivot = data[len(data) // 2]

    left = [x for x in data if x < pivot]
    middle = [x for x in data if x == pivot]
    right = [x for x in data if x > pivot]

    return quick_sort(left) + middle + quick_sort(right)


values = [10, 7, 8, 9, 1, 5]
print(quick_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "The pivot partitions the sequence.",
                                        "Equal values are grouped in middle.",
                                        "The recursive calls sort both sides."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[1, 5, 7, 8, 9, 10]
                                    `.trim(),
                                    explanations: [
                                        "The recursive partitions are combined into sorted order."
                                    ]
                                }
                            },
                            {
                                description: "Handling duplicates.",
                                codeExample: {
                                    code: `
values = [4, 2, 4, 1, 4, 3]
print(quick_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "The middle partition captures values equal to the pivot."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[1, 2, 3, 4, 4, 4]
                                    `.trim(),
                                    explanations: [
                                        "All duplicate 4 values appear together."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To sort arrays efficiently when average-case performance is more important than guaranteed worst-case behavior.",
                            "To teach partition-based divide-and-conquer techniques.",
                            "To support optimized hybrid sorting implementations."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
[10, 7, 8, 9, 1, 5]
        ↓
Choose pivot 8
        ↓
[7, 1, 5] [8] [10, 9]
        ↓
Sort left and right partitions
        ↓
[1, 5, 7] [8] [9, 10]
        ↓
[1, 5, 7, 8, 9, 10]
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Recursive call does not shrink the input.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "return quick_sort(data) + [pivot]",
                                        explanation: "The same input may be passed repeatedly, causing infinite recursion."
                                    },
                                    {
                                        description: "Correct",
                                        code: "return quick_sort(left) + middle + quick_sort(right)",
                                        explanation: "The recursive calls receive smaller partitions."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Quicksort",
                            "Princeton University — Algorithms, 4th Edition, Sorting"
                        ]
                    }
                ]
            },

            {
                title: "7. Heap Sort",
                definitions: [
                    "Core Definition: Heap Sort repeatedly extracts the largest or smallest element using a heap structure to construct the sorted sequence.",
                    "Technical Definition: Heap Sort uses a binary heap to establish an ordering structure and repeatedly moves the heap root to its final position.",
                    "Beginner-Friendly Explanation: Heap Sort turns the list into a special tree-like structure where the largest value can be quickly selected and moved into its final position."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "In-place max-heap Heap Sort.",
                                    code: `
def heap_sort(data):
    n = len(data)

    def heapify(size, root):
        largest = root
        left = 2 * root + 1
        right = 2 * root + 2

        if left < size and data[left] > data[largest]:
            largest = left

        if right < size and data[right] > data[largest]:
            largest = right

        if largest != root:
            data[root], data[largest] = data[largest], data[root]
            heapify(size, largest)

    for i in range(n // 2 - 1, -1, -1):
        heapify(n, i)

    for end in range(n - 1, 0, -1):
        data[0], data[end] = data[end], data[0]
        heapify(end, 0)

    return data
                                    `.trim(),
                                    explanations: [
                                        "heapify restores the max-heap property below a root.",
                                        "The first loop builds the heap.",
                                        "The root contains the largest value.",
                                        "The root is swapped to the end of the active region.",
                                        "The heap size is reduced after each extraction."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Complete Heap Sort.",
                                codeExample: {
                                    code: `
def heap_sort(data):
    n = len(data)

    def heapify(size, root):
        largest = root
        left = 2 * root + 1
        right = 2 * root + 2

        if left < size and data[left] > data[largest]:
            largest = left

        if right < size and data[right] > data[largest]:
            largest = right

        if largest != root:
            data[root], data[largest] = data[largest], data[root]
            heapify(size, largest)

    for i in range(n // 2 - 1, -1, -1):
        heapify(n, i)

    for end in range(n - 1, 0, -1):
        data[0], data[end] = data[end], data[0]
        heapify(end, 0)

    return data


values = [12, 11, 13, 5, 6, 7]
print(heap_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "The max-heap is built first.",
                                        "The largest element is repeatedly moved to the end.",
                                        "The active heap is restored after each extraction."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[5, 6, 7, 11, 12, 13]
                                    `.trim(),
                                    explanations: [
                                        "The values are sorted in ascending order."
                                    ]
                                }
                            },
                            {
                                description: "Python heapq min-heap demonstration.",
                                codeExample: {
                                    code: `
import heapq

values = [5, 1, 4, 2, 3]

heapq.heapify(values)

print(heapq.heappop(values))
print(heapq.heappop(values))
                                    `.trim(),
                                    explanations: [
                                        "heapify converts the list into a min-heap in place.",
                                        "heappop removes the smallest element."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
1
2
                                    `.trim(),
                                    explanations: [
                                        "The smallest values are removed first."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To implement priority queues.",
                            "To repeatedly obtain the next highest- or lowest-priority item.",
                            "To implement systems where guaranteed O(n log n) sorting behavior is useful."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Input
  ↓
Build Max Heap
  ↓
Largest value at root
  ↓
Move root to end
  ↓
Reduce heap
  ↓
Heapify again
  ↓
Repeat
  ↓
Sorted array
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incorrect child index formulas.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "left = 2 * root",
                                        explanation: "This formula does not represent the left child in a zero-based array heap."
                                    },
                                    {
                                        description: "Correct",
                                        code: "left = 2 * root + 1",
                                        explanation: "For zero-based indexing, the left child is at 2*i+1."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — heapq",
                            "Princeton University — Algorithms, 4th Edition, Priority Queues and Heapsort"
                        ]
                    }
                ]
            },

            {
                title: "8. Counting Sort",
                definitions: [
                    "Core Definition: Counting Sort sorts elements by counting how many times each key occurs.",
                    "Technical Definition: Counting Sort is a non-comparison sorting algorithm that maps integer keys to frequency counts and reconstructs an ordered sequence from those counts.",
                    "Beginner-Friendly Explanation: Instead of comparing numbers, Counting Sort counts how often each number appears and then writes the values back in order."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Counting Sort for integer values including negatives.",
                                    code: `
def counting_sort(data):
    if not data:
        return []

    minimum = min(data)
    maximum = max(data)
    offset = -minimum

    counts = [0] * (maximum - minimum + 1)

    for value in data:
        counts[value + offset] += 1

    result = []

    for index, count in enumerate(counts):
        for _ in range(count):
            result.append(index - offset)

    return result
                                    `.trim(),
                                    explanations: [
                                        "minimum and maximum define the key range.",
                                        "offset shifts negative values into non-negative indexes.",
                                        "counts stores frequencies.",
                                        "Each value increases its associated frequency.",
                                        "The final loops reconstruct the sorted result."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sorting non-negative integers.",
                                codeExample: {
                                    code: `
def counting_sort(data):
    if not data:
        return []

    maximum = max(data)
    counts = [0] * (maximum + 1)

    for value in data:
        counts[value] += 1

    result = []

    for value, count in enumerate(counts):
        for _ in range(count):
            result.append(value)

    return result


values = [4, 2, 2, 8, 3, 3, 1]
print(counting_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "The count array records how many times each integer appears.",
                                        "The result is reconstructed from index 0 through the maximum value."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[1, 2, 2, 3, 3, 4, 8]
                                    `.trim(),
                                    explanations: [
                                        "Repeated values occur as many times as their stored counts."
                                    ]
                                }
                            },
                            {
                                description: "Sorting negative and positive integers.",
                                codeExample: {
                                    code: `
values = [-3, 2, -1, 2, 0, -3]
print(counting_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "offset converts the smallest negative key into index zero."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[-3, -3, -1, 0, 2, 2]
                                    `.trim(),
                                    explanations: [
                                        "The offset allows negative integer keys to use the count array."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To sort exam scores when scores occupy a small integer range.",
                            "To process bounded categorical or integer identifiers.",
                            "To serve as the internal stable sorting stage of LSD Radix Sort."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Input: [4, 2, 2, 3]
       ↓
Count
1 → 0
2 → 2
3 → 1
4 → 1
       ↓
Reconstruct
       ↓
[2, 2, 3, 4]
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using values directly as indexes when negative keys exist.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "counts[value] += 1",
                                        explanation: "Negative values produce unintended negative indexing in Python."
                                    },
                                    {
                                        description: "Correct",
                                        code: "counts[value + offset] += 1",
                                        explanation: "The offset maps all supported keys into the non-negative count-array range."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Sorting",
                            "MIT OpenCourseWare — Introduction to Algorithms"
                        ]
                    }
                ]
            },

            {
                title: "9. Radix Sort",
                definitions: [
                    "Core Definition: Radix Sort sorts keys by processing their individual digits or character positions.",
                    "Technical Definition: Radix Sort is a non-comparison sorting algorithm that repeatedly applies a stable digit-level ordering operation across progressively more significant positions.",
                    "Beginner-Friendly Explanation: Radix Sort sorts numbers one digit at a time, usually starting from the least significant digit."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "LSD Radix Sort for non-negative integers.",
                                    code: `
def radix_sort(data):
    if not data:
        return []

    result = data[:]
    maximum = max(result)
    place = 1

    while maximum // place > 0:
        counts = [0] * 10
        output = [0] * len(result)

        for value in result:
            digit = (value // place) % 10
            counts[digit] += 1

        for i in range(1, 10):
            counts[i] += counts[i - 1]

        for i in range(len(result) - 1, -1, -1):
            value = result[i]
            digit = (value // place) % 10
            counts[digit] -= 1
            output[counts[digit]] = value

        result = output
        place *= 10

    return result
                                    `.trim(),
                                    explanations: [
                                        "place identifies the digit position currently processed.",
                                        "counts stores occurrences of each decimal digit.",
                                        "Cumulative counts determine output positions.",
                                        "Processing the input from right to left preserves stability.",
                                        "place is multiplied by 10 after each digit pass."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sorting non-negative integers.",
                                codeExample: {
                                    code: `
values = [170, 45, 75, 90, 802, 24, 2, 66]
print(radix_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "The first pass sorts by ones digit.",
                                        "The second pass sorts by tens digit while preserving ones-digit ordering.",
                                        "The third pass sorts by hundreds digit."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[2, 24, 45, 66, 75, 90, 170, 802]
                                    `.trim(),
                                    explanations: [
                                        "After all digit positions are processed, the complete numbers are sorted."
                                    ]
                                }
                            },
                            {
                                description: "Single-digit data.",
                                codeExample: {
                                    code: `
print(radix_sort([9, 3, 7, 1, 5]))
                                    `.trim(),
                                    explanations: [
                                        "Only one digit position is required."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[1, 3, 5, 7, 9]
                                    `.trim(),
                                    explanations: [
                                        "The digit-level ordering immediately produces the final result."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To sort fixed-width numerical identifiers.",
                            "To process large integer datasets when digit width is bounded.",
                            "To support specialized string or key sorting systems."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
[170, 45, 75, 90]
       ↓
Sort by ones
       ↓
Sort by tens
       ↓
Sort by hundreds
       ↓
Final sorted sequence
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using an unstable digit pass.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "for value in result:",
                                        explanation: "A forward traversal alone does not guarantee stability when directly placing values using cumulative positions."
                                    },
                                    {
                                        description: "Correct",
                                        code: "for i in range(len(result) - 1, -1, -1):",
                                        explanation: "Processing from right to left with cumulative positions preserves the stable order required by LSD Radix Sort."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Sorting",
                            "MIT OpenCourseWare — Introduction to Algorithms"
                        ]
                    }
                ]
            },

            {
                title: "10. Bucket Sort",
                definitions: [
                    "Core Definition: Bucket Sort distributes elements into buckets, sorts each bucket, and concatenates the buckets.",
                    "Technical Definition: Bucket Sort is a distribution-based sorting technique that maps values into intervals and independently sorts the resulting groups.",
                    "Beginner-Friendly Explanation: Bucket Sort puts values into groups based on their ranges, sorts each group, and then joins the groups."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Bucket Sort for values in the range [0, 1).",
                                    code: `
def bucket_sort(data):
    if not data:
        return []

    buckets = [[] for _ in range(len(data))]

    for value in data:
        index = min(len(data) - 1, int(value * len(data)))
        buckets[index].append(value)

    for bucket in buckets:
        bucket.sort()

    result = []

    for bucket in buckets:
        result.extend(bucket)

    return result
                                    `.trim(),
                                    explanations: [
                                        "One bucket is allocated per input position.",
                                        "Each value is mapped according to its numeric range.",
                                        "Every bucket is independently sorted.",
                                        "The buckets are concatenated in ascending bucket order."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sorting fractional values.",
                                codeExample: {
                                    code: `
values = [0.42, 0.32, 0.23, 0.52, 0.25, 0.47, 0.51]
print(bucket_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "Values are distributed into range-based buckets.",
                                        "Each bucket is sorted independently.",
                                        "The buckets are concatenated."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[0.23, 0.25, 0.32, 0.42, 0.47, 0.51, 0.52]
                                    `.trim(),
                                    explanations: [
                                        "The bucket order and within-bucket sorting produce the final ordering."
                                    ]
                                }
                            },
                            {
                                description: "Handling an empty input.",
                                codeExample: {
                                    code: `
print(bucket_sort([]))
                                    `.trim(),
                                    explanations: [
                                        "The empty-input check returns an empty list immediately."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[]
                                    `.trim(),
                                    explanations: [
                                        "There are no values to distribute or sort."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To sort data known to be approximately uniformly distributed over a numerical interval.",
                            "To group and process values by ranges before local sorting."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Input
  ↓
Determine bucket
  ↓
[Bucket 0] [Bucket 1] [Bucket 2] ...
  ↓
Sort individual buckets
  ↓
Concatenate
  ↓
Sorted output
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Bucket index goes outside the valid range.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "index = int(value * len(data))",
                                        explanation: "A value exactly equal to 1.0 would produce an index equal to len(data), which is outside the bucket range."
                                    },
                                    {
                                        description: "Correct",
                                        code: "index = min(len(data) - 1, int(value * len(data)))",
                                        explanation: "The index is capped at the final valid bucket."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Sorting",
                            "MIT OpenCourseWare — Introduction to Algorithms"
                        ]
                    }
                ]
            },

            {
                title: "11. Shell Sort",
                definitions: [
                    "Core Definition: Shell Sort improves upon insertion-style sorting by comparing elements separated by progressively smaller gaps.",
                    "Technical Definition: Shell Sort performs a sequence of gapped insertion sorts using a decreasing gap sequence until the final gap becomes one.",
                    "Beginner-Friendly Explanation: Shell Sort first moves values closer to their correct positions using large jumps, then finishes with normal insertion sorting."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Shell Sort using a simple halving gap.",
                                    code: `
def shell_sort(data):
    gap = len(data) // 2

    while gap > 0:
        for i in range(gap, len(data)):
            value = data[i]
            j = i

            while j >= gap and data[j - gap] > value:
                data[j] = data[j - gap]
                j -= gap

            data[j] = value

        gap //= 2

    return data
                                    `.trim(),
                                    explanations: [
                                        "The initial gap separates distant elements.",
                                        "The inner loop performs gapped insertion.",
                                        "The gap is progressively reduced.",
                                        "A final gap of 1 performs ordinary insertion-style ordering."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sorting using decreasing gaps.",
                                codeExample: {
                                    code: `
values = [12, 34, 54, 2, 3]
print(shell_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "Large gaps initially move distant elements.",
                                        "Smaller gaps refine the ordering.",
                                        "The final gap of one completes the sort."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[2, 3, 12, 34, 54]
                                    `.trim(),
                                    explanations: [
                                        "All elements are ordered after the sequence of gapped insertion passes."
                                    ]
                                }
                            },
                            {
                                description: "Already sorted values.",
                                codeExample: {
                                    code: `
values = [1, 2, 3, 4, 5]
print(shell_sort(values))
                                    `.trim(),
                                    explanations: [
                                        "The algorithm still follows the selected gap sequence, although little movement is required."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[1, 2, 3, 4, 5]
                                    `.trim(),
                                    explanations: [
                                        "The input remains correctly ordered."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To improve insertion-style sorting on medium-sized in-memory datasets.",
                            "To study practical effects of algorithm design and gap sequences."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Large gap
  ↓
Move distant values
  ↓
Medium gap
  ↓
Refine ordering
  ↓
Gap = 1
  ↓
Final insertion-style pass
  ↓
Sorted data
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Gap never reaches one.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "gap //= 3",
                                        explanation: "For some starting gap values, this can eventually leave an inappropriate sequence or fail to provide the expected final gap."
                                    },
                                    {
                                        description: "Correct",
                                        code: "gap //= 2",
                                        explanation: "This sequence reaches one for positive integer gaps greater than zero."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Elementary Sorts"
                        ]
                    }
                ]
            },

            {
                title: "12. Python Built-in Sorting: sorted() and list.sort()",
                definitions: [
                    "Core Definition: Python provides built-in sorting operations through sorted() and list.sort().",
                    "Technical Definition: sorted() returns a new sorted list from an iterable, while list.sort() sorts a list in place; Python's sorting implementation is stable and uses Timsort.",
                    "Beginner-Friendly Explanation: Python already provides a highly optimized sorting system, so ordinary programs usually do not need to implement a sorting algorithm manually."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "sorted() general syntax.",
                                    code: `
sorted(iterable, *, key=None, reverse=False)
                                    `.trim(),
                                    explanations: [
                                        "iterable is the data source.",
                                        "key extracts a comparison key.",
                                        "reverse=False means ascending order.",
                                        "The function returns a new list."
                                    ]
                                },
                                {
                                    description: "list.sort() general syntax.",
                                    code: `
list.sort(*, key=None, reverse=False)
                                    `.trim(),
                                    explanations: [
                                        "sort() operates on an existing list.",
                                        "It returns None.",
                                        "key and reverse provide ordering customization."
                                    ]
                                },
                                {
                                    description: "Sort objects using a key.",
                                    code: `
students = [
    {"name": "Ana", "score": 92},
    {"name": "Ben", "score": 85},
    {"name": "Cara", "score": 97}
]

result = sorted(students, key=lambda student: student["score"])

print(result)
                                    `.trim(),
                                    explanations: [
                                        "The lambda extracts the score.",
                                        "The dictionaries themselves are not directly compared.",
                                        "The resulting list is ordered by score."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Ascending and descending order.",
                                codeExample: {
                                    code: `
numbers = [5, 1, 4, 2, 3]

ascending = sorted(numbers)
descending = sorted(numbers, reverse=True)

print("Ascending:", ascending)
print("Descending:", descending)
                                    `.trim(),
                                    explanations: [
                                        "sorted() creates two new sorted lists.",
                                        "reverse=True changes the ordering direction."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Ascending: [1, 2, 3, 4, 5]
Descending: [5, 4, 3, 2, 1]
                                    `.trim(),
                                    explanations: [
                                        "The same input is sorted in two directions."
                                    ]
                                }
                            },
                            {
                                description: "Stable sorting using multiple attributes.",
                                codeExample: {
                                    code: `
students = [
    {"name": "Ana", "grade": "B", "age": 20},
    {"name": "Ben", "grade": "A", "age": 22},
    {"name": "Cara", "grade": "A", "age": 19},
    {"name": "Dan", "grade": "B", "age": 18}
]

result = sorted(
    students,
    key=lambda student: (student["grade"], student["age"])
)

for student in result:
    print(student["name"], student["grade"], student["age"])
                                    `.trim(),
                                    explanations: [
                                        "The tuple key creates a primary and secondary ordering.",
                                        "Grade is considered first.",
                                        "Age breaks ties between equal grades."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Cara A 19
Ben A 22
Dan B 18
Ana B 20
                                    `.trim(),
                                    explanations: [
                                        "Students are ordered first by grade and then by age."
                                    ]
                                }
                            },
                            {
                                description: "Demonstrating stability.",
                                codeExample: {
                                    code: `
data = [
    ("red", 1),
    ("blue", 1),
    ("red", 2),
    ("blue", 2)
]

result = sorted(data, key=lambda item: item[0])
print(result)
                                    `.trim(),
                                    explanations: [
                                        "The key is the color.",
                                        "Equal colors retain their original relative order because Python sorting is stable."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[('blue', 1), ('blue', 2), ('red', 1), ('red', 2)]
                                    `.trim(),
                                    explanations: [
                                        "blue 1 remains before blue 2, and red 1 remains before red 2."
                                    ]
                                }
                            },
                            {
                                description: "Sorting strings case-insensitively.",
                                codeExample: {
                                    code: `
names = ["alice", "Bob", "charlie", "David"]

result = sorted(names, key=str.lower)
print(result)
                                    `.trim(),
                                    explanations: [
                                        "str.lower converts each name into a lowercase comparison key."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
['alice', 'Bob', 'charlie', 'David']
                                    `.trim(),
                                    explanations: [
                                        "The order is determined without treating uppercase letters as a separate priority."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To sort users by age, salary, score, or registration date.",
                            "To sort database-style records using multiple fields.",
                            "To produce leaderboard rankings.",
                            "To prepare data for display or reporting."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Input iterable
    ↓
Extract key for each element
    ↓
Timsort orders elements
    ↓
Return new list / modify existing list
    ↓
Sorted result
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Expecting list.sort() to return the sorted list.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
numbers = [3, 1, 2]
result = numbers.sort()
print(result)
                                        `.trim(),
                                        explanation: "list.sort() modifies numbers and returns None."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
numbers = [3, 1, 2]
numbers.sort()
print(numbers)
                                        `.trim(),
                                        explanation: "The sorted list is read from the original list after sorting."
                                    }
                                ]
                            },
                            {
                                description: "Calling key incorrectly.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
sorted(numbers, key=some_key())
                                        `.trim(),
                                        explanation: "some_key() calls the function immediately rather than supplying the function itself."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
sorted(numbers, key=some_key)
                                        `.trim(),
                                        explanation: "The sorting system calls some_key for each item."
                                    }
                                ]
                            },
                            {
                                description: "Sorting incompatible types.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
values = [10, "20", 30]
print(sorted(values))
                                        `.trim(),
                                        explanation: "The default ordering attempts to compare incompatible types."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
values = [10, "20", 30]
print(sorted(values, key=str))
                                        `.trim(),
                                        explanation: "All values are mapped to comparable string keys."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — Built-in Functions: sorted()",
                            "Python Documentation — Sorting Techniques / Sorting HOW TO",
                            "Python Documentation — Data Structures: list.sort()"
                        ]
                    }
                ]
            },

            {
                title: "13. Stability, In-Place Sorting, Adaptiveness, and Complexity Comparison",
                definitions: [
                    "Core Definition: Sorting properties describe how an algorithm behaves with equal elements, memory usage, existing ordering, and input size.",
                    "Technical Definition: Stability, in-place behavior, adaptiveness, and asymptotic complexity are independent dimensions used to evaluate sorting algorithms and select appropriate implementations.",
                    "Beginner-Friendly Explanation: Two algorithms can both sort correctly but differ in whether equal items stay together, how much memory they need, and how quickly they work on different kinds of input."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Checking that a result is sorted.",
                                    code: `
def is_sorted(data):
    return all(
        data[i] <= data[i + 1]
        for i in range(len(data) - 1)
    )


values = [1, 2, 2, 4, 5]
print(is_sorted(values))
                                    `.trim(),
                                    explanations: [
                                        "The generator examines every adjacent pair.",
                                        "Each pair must satisfy nondecreasing order.",
                                        "Empty and single-element lists produce True because there are no violating adjacent pairs."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Comparative reference table represented in executable data.",
                                codeExample: {
                                    code: `
algorithms = {
    "Bubble Sort": ("O(n^2)", "O(1)", True),
    "Selection Sort": ("O(n^2)", "O(1)", False),
    "Insertion Sort": ("O(n^2)", "O(1)", True),
    "Merge Sort": ("O(n log n)", "O(n)", True),
    "Quick Sort": ("O(n log n) average", "Depends", False),
    "Heap Sort": ("O(n log n)", "O(1)", False),
    "Counting Sort": ("O(n + k)", "O(n + k)", CanBeStable := True),
    "Radix Sort": ("O(dn)", "O(n + k)", True),
    "Bucket Sort": ("Average O(n)", "Depends", Depends := True)
}

for name, values in algorithms.items():
    print(name, "=>", values)
                                    `.trim(),
                                    explanations: [
                                        "The dictionary stores important comparative properties.",
                                        "The complexity notation is a general reference, not a substitute for analysis of a specific implementation.",
                                        "The final fields identify stability or implementation-dependent behavior."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Bubble Sort => ('O(n^2)', 'O(1)', True)
Selection Sort => ('O(n^2)', 'O(1)', False)
Insertion Sort => ('O(n^2)', 'O(1)', True)
Merge Sort => ('O(n log n)', 'O(n)', True)
Quick Sort => ('O(n log n) average', 'Depends', False)
Heap Sort => ('O(n log n)', 'O(1)', False)
Counting Sort => ('O(n + k)', 'O(n + k)', True)
Radix Sort => ('O(dn)', 'O(n + k)', True)
Bucket Sort => ('Average O(n)', 'Depends', True)
                                    `.trim(),
                                    explanations: [
                                        "The output provides a compact comparison of the major algorithms."
                                    ]
                                }
                            },
                            {
                                description: "Testing sorting correctness automatically.",
                                codeExample: {
                                    code: `
test_cases = [
    [],
    [1],
    [3, 1, 2],
    [5, 5, 5],
    [-3, 0, 2, -1],
    list(range(10))
]

for case in test_cases:
    expected = sorted(case)

    result = sorted(case)

    assert result == expected

print("All sorting tests passed.")
                                    `.trim(),
                                    explanations: [
                                        "Several boundary cases are tested.",
                                        "Python's built-in result is used as the expected reference.",
                                        "assert raises an error immediately if an implementation produces an incorrect result."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
All sorting tests passed.
                                    `.trim(),
                                    explanations: [
                                        "Every test case matched the expected ordering."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To preserve original transaction order when sorting records by a secondary key.",
                            "To minimize memory usage in constrained environments.",
                            "To exploit almost-sorted datasets with adaptive algorithms.",
                            "To select worst-case guarantees for high-assurance systems."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Problem requirements
        ↓
Input characteristics
        ↓
Stability requirement?
        ↓
Memory constraint?
        ↓
Distribution suitable for non-comparison sorting?
        ↓
Choose algorithm
        ↓
Implement + test
        ↓
Benchmark if required
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Assuming all O(n log n) algorithms behave identically.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "Merge Sort and Quick Sort always have identical performance.",
                                        explanation: "Both can have O(n log n) average or worst-case behavior depending on the algorithm, but their constants, memory usage, cache behavior, partitioning, and guarantees differ."
                                    },
                                    {
                                        description: "Correct",
                                        code: "Choose based on time guarantee, stability, memory, input distribution, and implementation.",
                                        explanation: "Algorithm selection requires multiple dimensions rather than only one Big-O value."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Sorting",
                            "Python Documentation — Sorting Techniques / Sorting HOW TO",
                            "Python Documentation — Built-in Functions: sorted()"
                        ]
                    }
                ]
            },

            {
                title: "14. Sorting Decision Guide",
                definitions: [
                    "Core Definition: A sorting decision guide maps input characteristics and requirements to an appropriate sorting technique.",
                    "Technical Definition: Algorithm selection is a constraint-based process involving data size, key domain, stability, memory budget, input order, and worst-case requirements.",
                    "Beginner-Friendly Explanation: The best sorting algorithm depends on what kind of data you have and what your program needs."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General selection pattern.",
                                    code: `
def choose_sorting_strategy(
    n,
    nearly_sorted=False,
    small_integer_range=False,
    fixed_width_integers=False,
    stable_required=False
):
    if n <= 20:
        return "Insertion Sort"

    if small_integer_range:
        return "Counting Sort"

    if fixed_width_integers:
        return "Radix Sort"

    if stable_required:
        return "Merge Sort or Python Timsort"

    if nearly_sorted:
        return "Insertion Sort or Python Timsort"

    return "Python built-in sort"
                                    `.trim(),
                                    explanations: [
                                        "The conditions represent simplified educational decision factors.",
                                        "Real production decisions should also account for memory, library behavior, workload, and benchmarks.",
                                        "The final branch recommends Python's built-in sorting for normal application use."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Selecting an algorithm for different scenarios.",
                                codeExample: {
                                    code: `
cases = [
    {
        "name": "Small nearly-sorted list",
        "n": 10,
        "nearly_sorted": True
    },
    {
        "name": "Scores from 0 to 100",
        "n": 1_000_000,
        "small_integer_range": True
    },
    {
        "name": "Fixed-width numeric identifiers",
        "n": 1_000_000,
        "fixed_width_integers": True
    }
]

for case in cases:
    algorithm = choose_sorting_strategy(
        case["n"],
        nearly_sorted=case.get("nearly_sorted", False),
        small_integer_range=case.get("small_integer_range", False),
        fixed_width_integers=case.get("fixed_width_integers", False)
    )

    print(case["name"], "->", algorithm)
                                    `.trim(),
                                    explanations: [
                                        "Each case describes different input characteristics.",
                                        "The decision function maps those characteristics to a candidate algorithm."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Small nearly-sorted list -> Insertion Sort
Scores from 0 to 100 -> Counting Sort
Fixed-width numeric identifiers -> Radix Sort
                                    `.trim(),
                                    explanations: [
                                        "The recommendations are based on the simplified rules encoded in the decision function."
                                    ]
                                }
                            },
                            {
                                description: "Normal Python application sorting.",
                                codeExample: {
                                    code: `
products = [
    {"name": "Keyboard", "price": 1500},
    {"name": "Mouse", "price": 800},
    {"name": "Monitor", "price": 9000}
]

products = sorted(products, key=lambda product: product["price"])

for product in products:
    print(product["name"], product["price"])
                                    `.trim(),
                                    explanations: [
                                        "The built-in sorting implementation is the normal choice for application code.",
                                        "The price field is used as the comparison key."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Mouse 800
Keyboard 1500
Monitor 9000
                                    `.trim(),
                                    explanations: [
                                        "Products are ordered by ascending price."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To choose a sorting strategy for student grades, financial records, search indexes, logs, and inventory systems.",
                            "To determine whether specialized integer sorting can outperform general-purpose comparison sorting."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Data characteristics
       ↓
Performance requirements
       ↓
Memory constraints
       ↓
Stability requirement
       ↓
Select algorithm
       ↓
Implement / use library
       ↓
Validate correctness
       ↓
Benchmark when necessary
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using Counting Sort for a huge sparse range.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
values = [1, 2, 1_000_000_000]
# Allocate a count array of size 1_000_000_001
                                        `.trim(),
                                        explanation: "The key range is enormous relative to the number of elements, causing impractical memory consumption."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
values = [1, 2, 1_000_000_000]
result = sorted(values)
print(result)
                                        `.trim(),
                                        explanation: "A general-purpose comparison sort avoids allocating a count array covering the entire sparse range."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — Sorting Techniques / Sorting HOW TO",
                            "Python Documentation — Built-in Functions: sorted()",
                            "Princeton University — Algorithms, 4th Edition, Sorting"
                        ]
                    }
                ]
            },

            {
                title: "15. DSA Sorting Complexity Quick Reference",
                definitions: [
                    "Core Definition: Sorting complexity measures the computational resources used by sorting algorithms as the input size increases.",
                    "Technical Definition: Sorting algorithms can be evaluated using asymptotic time and auxiliary-space complexity together with stability and adaptability.",
                    "Beginner-Friendly Explanation: Complexity tells us how an algorithm's work and memory needs grow when the amount of data becomes larger."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Practical complexity check using Python timing.",
                                    code: `
from time import perf_counter


def measure_sort(data):
    start = perf_counter()
    sorted(data)
    end = perf_counter()

    return end - start


values = list(range(100_000, 0, -1))

elapsed = measure_sort(values)

print("Sorting completed.")
print("Elapsed seconds:", elapsed)
                                    `.trim(),
                                    explanations: [
                                        "perf_counter() provides a high-resolution timer suitable for measuring elapsed performance.",
                                        "The data is passed to Python's built-in sorting implementation.",
                                        "The exact elapsed time varies by machine, Python version, workload, and system conditions."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Testing multiple input patterns.",
                                codeExample: {
                                    code: `
import random

n = 1000

random_data = random.sample(range(n * 10), n)
sorted_data = list(range(n))
reverse_data = list(range(n, 0, -1))
duplicate_data = [5] * n

cases = {
    "Random": random_data,
    "Sorted": sorted_data,
    "Reverse": reverse_data,
    "Duplicates": duplicate_data
}

for name, data in cases.items():
    print(name, len(data))
                                    `.trim(),
                                    explanations: [
                                        "Different input patterns can expose different algorithm behavior.",
                                        "Random, sorted, reverse-sorted, and duplicate-heavy data are important test categories."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Random 1000
Sorted 1000
Reverse 1000
Duplicates 1000
                                    `.trim(),
                                    explanations: [
                                        "All test datasets contain 1000 elements."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To evaluate whether a sorting implementation scales to millions of records.",
                            "To identify whether input ordering significantly affects performance."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Generate input
     ↓
Run sorting algorithm
     ↓
Measure elapsed time
     ↓
Repeat for other inputs
     ↓
Compare results
     ↓
Interpret using complexity theory
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Drawing conclusions from a single benchmark.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
# Run each algorithm once and declare
# the fastest algorithm universally.
                                        `.trim(),
                                        explanation: "A single measurement is insufficient because runtime depends on hardware, interpreter behavior, input distribution, and system load."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
# Use multiple trials and multiple input patterns.
                                        `.trim(),
                                        explanation: "Repeated measurements produce more reliable comparative evidence."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms, 4th Edition, Sorting",
                            "Python Documentation — Sorting Techniques / Sorting HOW TO",
                            "Python Documentation — time.perf_counter()"
                        ]
                    }
                ]
            }
        ]
    }
]