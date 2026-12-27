import { type Components } from "../../../../components/Documentation"

export const DSASearch: Components[] = [
    {
        title: "DSA Searching Algorithms",
        definitions: [
            "Core Definition: Searching is the process of locating a target value, record, position, or condition within a collection or data structure.",
            "Technical Definition: A searching algorithm is a computational procedure that examines a data structure according to a defined strategy to determine whether a target exists and, when applicable, to return its location or associated information.",
            "Beginner-Friendly Explanation: Searching means looking through data to find something you need, such as finding a student's name, a number, a product, or a node."
        ],
        lists: [
            {
                title: "1. Searching Fundamentals",
                definitions: [
                    "Core Definition: Searching fundamentals describe the basic problem of locating a target and evaluating the strategies available for solving it.",
                    "Technical Definition: A search problem consists of a search space, a target or predicate, an access mechanism, and a criterion for determining whether a candidate satisfies the search condition.",
                    "Beginner-Friendly Explanation: Every search starts with three basic questions: Where should I look, what am I looking for, and how do I know I found it?"
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General search function.",
                                    code: `
def search(data, target):
    # Examine the collection.
    for index, value in enumerate(data):
        # Test whether the current value matches the target.
        if value == target:
            # Return the matching position.
            return index

    # Return a sentinel when no value was found.
    return -1
                                    `.trim(),
                                    explanations: [
                                        "data is the collection being searched.",
                                        "target is the value being located.",
                                        "enumerate() supplies both index and value.",
                                        "The function immediately returns when a match is discovered.",
                                        "-1 is a common sentinel for 'not found' in educational index-returning functions."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Searching a small list.",
                                codeExample: {
                                    code: `
def search(data, target):
    for index, value in enumerate(data):
        if value == target:
            return index

    return -1


numbers = [10, 20, 30, 40]
print(search(numbers, 30))
print(search(numbers, 99))
                                    `.trim(),
                                    explanations: [
                                        "30 is located at index 2.",
                                        "99 is absent, so the function returns -1."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
2
-1
                                    `.trim(),
                                    explanations: [
                                        "The first result is the matching index.",
                                        "The second result is the not-found sentinel."
                                    ]
                                }
                            },
                            {
                                description: "Predicate-based searching.",
                                codeExample: {
                                    code: `
numbers = [3, 7, 10, 14, 21]

result = next(
    (value for value in numbers if value > 10),
    None
)

print(result)
                                    `.trim(),
                                    explanations: [
                                        "The generator examines values in order.",
                                        "The first value greater than 10 is 14.",
                                        "next(..., None) returns None if no value satisfies the condition."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
14
                                    `.trim(),
                                    explanations: [
                                        "14 is the first value satisfying value > 10."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To locate a customer record in a collection.",
                            "To determine whether an inventory item exists.",
                            "To find a matching transaction identifier.",
                            "To identify the first record satisfying a business condition."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Input
  ↓
Identify target
  ↓
Examine candidates
  ↓
Compare candidate with target
  ↓
Match?
  ├── Yes → Return result
  └── No  → Continue
  ↓
Search exhausted
  ↓
Return not-found result
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to return when a match is found.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
def search(data, target):
    for index, value in enumerate(data):
        if value == target:
            index
    return -1
                                        `.trim(),
                                        explanation: "Writing index without returning it discards the successful result."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
def search(data, target):
    for index, value in enumerate(data):
        if value == target:
            return index
    return -1
                                        `.trim(),
                                        explanation: "return immediately sends the matching index to the caller."
                                    }
                                ]
                            },
                            {
                                description: "Using a value as an index.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
values = [10, 20, 30]
print(values[30])
                                        `.trim(),
                                        explanation: "30 is a value, not a valid index in the list."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
print(values[2])
                                        `.trim(),
                                        explanation: "Index 2 contains the value 30."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — Built-in Functions",
                            "MIT OpenCourseWare — Introduction to Computer Science and Programming",
                            "Princeton University — Algorithms"
                        ]
                    }
                ]
            },

            {
                title: "2. Linear Search / Sequential Search",
                definitions: [
                    "Core Definition: Linear Search examines elements one after another until the target is found or the collection is exhausted.",
                    "Technical Definition: Linear Search is a sequential searching algorithm with worst-case time complexity O(n), requiring no ordering assumption on the input.",
                    "Beginner-Friendly Explanation: Linear Search checks items from the beginning one by one until it finds the item you want."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Linear Search returning the first matching index.",
                                    code: `
def linear_search(data, target):
    # Visit every element from left to right.
    for index, value in enumerate(data):
        # Test whether the current value matches the target.
        if value == target:
            # Return immediately when the target is found.
            return index

    # No match was found.
    return -1
                                    `.trim(),
                                    explanations: [
                                        "enumerate() supplies each element's index and value.",
                                        "The equality condition defines an exact match.",
                                        "The first successful comparison terminates the search.",
                                        "-1 indicates that no match was found."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Searching an unsorted list.",
                                codeExample: {
                                    code: `
def linear_search(data, target):
    for index, value in enumerate(data):
        if value == target:
            return index
    return -1


numbers = [42, 17, 8, 91, 23]

print("Index of 91:", linear_search(numbers, 91))
print("Index of 50:", linear_search(numbers, 50))
                                    `.trim(),
                                    explanations: [
                                        "91 occurs at index 3.",
                                        "50 does not occur, so the function returns -1."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Index of 91: 3
Index of 50: -1
                                    `.trim(),
                                    explanations: [
                                        "The target 91 is found after four comparisons.",
                                        "50 requires checking all five values."
                                    ]
                                }
                            },
                            {
                                description: "Finding the first occurrence of a duplicate.",
                                codeExample: {
                                    code: `
def linear_search(data, target):
    for index, value in enumerate(data):
        if value == target:
            return index
    return -1


values = [4, 7, 2, 7, 9, 7]
print(linear_search(values, 7))
                                    `.trim(),
                                    explanations: [
                                        "The first 7 occurs at index 1.",
                                        "The function returns immediately, so later 7 values are not examined."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
1
                                    `.trim(),
                                    explanations: [
                                        "Index 1 is the first matching position."
                                    ]
                                }
                            },
                            {
                                description: "Linear search using a predicate.",
                                codeExample: {
                                    code: `
def linear_search_condition(data, condition):
    for index, value in enumerate(data):
        if condition(value):
            return index
    return -1


numbers = [4, 9, 12, 17, 25]

print(linear_search_condition(numbers, lambda x: x % 2 == 0))
                                    `.trim(),
                                    explanations: [
                                        "The search condition tests whether a value is even.",
                                        "4 is the first even number."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
0
                                    `.trim(),
                                    explanations: [
                                        "The first matching element is at index 0."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To find an item in a short unsorted list.",
                            "To search a stream of records where random access is unavailable.",
                            "To locate the first record satisfying a condition."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
[42, 17, 8, 91, 23]
       ↓
42 == 91? No
       ↓
17 == 91? No
       ↓
8 == 91? No
       ↓
91 == 91? Yes
       ↓
Return index 3
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Returning the value instead of the index.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "return value",
                                        explanation: "This returns the matching element rather than its position."
                                    },
                                    {
                                        description: "Correct",
                                        code: "return index",
                                        explanation: "The function contract returns the target's position."
                                    }
                                ]
                            },
                            {
                                description: "Starting from the wrong range.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
for index in range(1, len(data)):
    ...
                                        `.trim(),
                                        explanation: "Index 0 is skipped."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
for index in range(len(data)):
    ...
                                        `.trim(),
                                        explanation: "The entire collection is searched."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Search and Binary Search",
                            "Princeton University — Elementary Symbol Tables"
                        ]
                    }
                ]
            },

            {
                title: "3. Binary Search",
                definitions: [
                    "Core Definition: Binary Search repeatedly divides an ordered search interval in half to locate a target.",
                    "Technical Definition: Binary Search is a divide-and-conquer search algorithm that uses the ordering invariant of a sorted search space to eliminate approximately half of the remaining candidates after each comparison.",
                    "Beginner-Friendly Explanation: Binary Search checks the middle value and then decides whether to continue searching the left half or the right half."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Iterative Binary Search using inclusive bounds.",
                                    code: `
def binary_search(data, target):
    # Set the initial search boundaries.
    low = 0
    high = len(data) - 1

    # Continue while the search interval is valid.
    while low <= high:
        # Calculate the middle index safely.
        mid = low + (high - low) // 2

        # Check the middle value.
        if data[mid] == target:
            return mid

        # Target must be in the right half.
        if data[mid] < target:
            low = mid + 1
        # Target must be in the left half.
        else:
            high = mid - 1

    # Search interval became empty.
    return -1
                                    `.trim(),
                                    explanations: [
                                        "low and high define the active search interval.",
                                        "mid identifies the midpoint.",
                                        "An equality match returns immediately.",
                                        "If data[mid] is smaller, all indexes at or below mid can be discarded.",
                                        "Otherwise all indexes at or above mid can be discarded."
                                    ]
                                },
                                {
                                    description: "General lower-bound style binary search.",
                                    code: `
def lower_bound(data, target):
    low = 0
    high = len(data)

    while low < high:
        mid = (low + high) // 2

        if data[mid] < target:
            low = mid + 1
        else:
            high = mid

    return low
                                    `.trim(),
                                    explanations: [
                                        "This version uses a half-open interval [low, high).",
                                        "The function returns the first position whose value is greater than or equal to target.",
                                        "The returned position can equal len(data) when every value is smaller than target."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Successful Binary Search.",
                                codeExample: {
                                    code: `
def binary_search(data, target):
    low = 0
    high = len(data) - 1

    while low <= high:
        mid = low + (high - low) // 2

        if data[mid] == target:
            return mid

        if data[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1


numbers = [3, 7, 11, 18, 24, 31, 42]

print(binary_search(numbers, 24))
                                    `.trim(),
                                    explanations: [
                                        "The target is compared with the middle value.",
                                        "The ordering determines which half can be discarded.",
                                        "The target 24 is eventually found at index 4."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
4
                                    `.trim(),
                                    explanations: [
                                        "Index 4 contains 24."
                                    ]
                                }
                            },
                            {
                                description: "Searching for a missing value.",
                                codeExample: {
                                    code: `
numbers = [2, 4, 6, 8, 10, 12]

print(binary_search(numbers, 7))
                                    `.trim(),
                                    explanations: [
                                        "The search repeatedly removes impossible ranges until low exceeds high."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
-1
                                    `.trim(),
                                    explanations: [
                                        "-1 indicates that 7 is not present."
                                    ]
                                }
                            },
                            {
                                description: "Finding the first occurrence of duplicates.",
                                codeExample: {
                                    code: `
def first_occurrence(data, target):
    low = 0
    high = len(data) - 1
    result = -1

    while low <= high:
        mid = (low + high) // 2

        if data[mid] == target:
            result = mid
            high = mid - 1
        elif data[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return result


values = [1, 2, 2, 2, 3, 4]
print(first_occurrence(values, 2))
                                    `.trim(),
                                    explanations: [
                                        "When a match is found, the algorithm records it but continues searching left.",
                                        "The final recorded position is the first occurrence."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
1
                                    `.trim(),
                                    explanations: [
                                        "The first 2 occurs at index 1."
                                    ]
                                }
                            },
                            {
                                description: "Lower bound / insertion position.",
                                codeExample: {
                                    code: `
def lower_bound(data, target):
    low = 0
    high = len(data)

    while low < high:
        mid = (low + high) // 2

        if data[mid] < target:
            low = mid + 1
        else:
            high = mid

    return low


values = [10, 20, 20, 30, 40]

print(lower_bound(values, 20))
print(lower_bound(values, 25))
                                    `.trim(),
                                    explanations: [
                                        "For 20, the first position where 20 can appear is index 1.",
                                        "For 25, the insertion position before 30 is index 3."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
1
3
                                    `.trim(),
                                    explanations: [
                                        "The results are insertion-point positions rather than necessarily exact-match positions."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To search sorted customer identifiers.",
                            "To locate a timestamp in an ordered log.",
                            "To find a threshold position in a sorted numeric dataset.",
                            "To implement search operations in ordered symbol tables and indexes."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
[3, 7, 11, 18, 24, 31, 42]
             ↓
mid = 18
             ↓
24 > 18
             ↓
Search right half
             ↓
mid = 31
             ↓
24 < 31
             ↓
Search left section
             ↓
24 found
             ↓
Return index 4
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using Binary Search on unsorted data.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
values = [30, 10, 40, 20]
print(binary_search(values, 20))
                                        `.trim(),
                                        explanation: "The algorithm's half-discarding logic depends on sorted order."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
values = [10, 20, 30, 40]
print(binary_search(values, 20))
                                        `.trim(),
                                        explanation: "The data satisfies the sorted-order precondition."
                                    }
                                ]
                            },
                            {
                                description: "Incorrect boundary update.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
if data[mid] < target:
    low = mid
                                        `.trim(),
                                        explanation: "When mid is already examined and too small, leaving low at mid can repeat the same midpoint indefinitely."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
if data[mid] < target:
    low = mid + 1
                                        `.trim(),
                                        explanation: "The examined midpoint is excluded from the next interval."
                                    }
                                ]
                            },
                            {
                                description: "Off-by-one high bound.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
high = len(data)
while low <= high:
    ...
                                        `.trim(),
                                        explanation: "With inclusive bounds, len(data) is outside the valid index range."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
high = len(data) - 1
                                        `.trim(),
                                        explanation: "The inclusive high bound refers to the final valid index."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — bisect — Array Bisection Algorithm",
                            "MIT OpenCourseWare — Introduction to Computer Science and Programming",
                            "Princeton University — Algorithms, Ordered Symbol Tables"
                        ]
                    }
                ]
            },

            {
                title: "4. Jump Search",
                definitions: [
                    "Core Definition: Jump Search searches a sorted sequence by jumping ahead in fixed-size blocks and then performing a linear search within the relevant block.",
                    "Technical Definition: Jump Search is a block-based ordered-search algorithm that reduces the number of inspected elements by skipping groups before linearly scanning the candidate block.",
                    "Beginner-Friendly Explanation: Instead of checking every item, Jump Search skips ahead several positions at a time and then checks the small section where the target could be."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Jump Search using sqrt(n) blocks.",
                                    code: `
import math

def jump_search(data, target):
    n = len(data)

    if n == 0:
        return -1

    block = int(math.sqrt(n))
    left = 0
    right = block

    while left < n and data[min(right, n) - 1] < target:
        left = right
        right += block

        if left >= n:
            return -1

    for index in range(left, min(right, n)):
        if data[index] == target:
            return index

    return -1
                                    `.trim(),
                                    explanations: [
                                        "math.sqrt(n) provides the approximate optimal block size for the classical model.",
                                        "The while loop jumps across blocks.",
                                        "The boundary check prevents indexing beyond the list.",
                                        "A linear scan searches only the candidate block."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Successful Jump Search.",
                                codeExample: {
                                    code: `
import math


def jump_search(data, target):
    n = len(data)

    if n == 0:
        return -1

    block = int(math.sqrt(n))
    left = 0
    right = block

    while left < n and data[min(right, n) - 1] < target:
        left = right
        right += block

        if left >= n:
            return -1

    for index in range(left, min(right, n)):
        if data[index] == target:
            return index

    return -1


values = [1, 3, 5, 7, 9, 11, 13, 15, 17]
print(jump_search(values, 13))
                                    `.trim(),
                                    explanations: [
                                        "The algorithm skips through sorted blocks.",
                                        "It then linearly inspects the block that may contain 13."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
6
                                    `.trim(),
                                    explanations: [
                                        "13 occurs at index 6."
                                    ]
                                }
                            },
                            {
                                description: "Missing target.",
                                codeExample: {
                                    code: `
values = [2, 4, 6, 8, 10, 12, 14]
print(jump_search(values, 11))
                                    `.trim(),
                                    explanations: [
                                        "The algorithm identifies the candidate range but cannot find the target."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
-1
                                    `.trim(),
                                    explanations: [
                                        "-1 indicates that the target is absent."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To demonstrate block-based searching on sorted data.",
                            "To search sequential-access or block-organized data where jumping between blocks is useful."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Sorted data
    ↓
Jump by block
    ↓
Target may be in block?
    ↓
Yes
    ↓
Linear scan within block
    ↓
Found / Not found
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting that Jump Search requires sorted data.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "values = [10, 2, 8, 4, 6]",
                                        explanation: "The block-elimination logic is invalid without sorted order."
                                    },
                                    {
                                        description: "Correct",
                                        code: "values = [2, 4, 6, 8, 10]",
                                        explanation: "The ordering invariant allows whole blocks to be skipped."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "GeeksforGeeks — Jump Search",
                            "Princeton University — Searching Algorithms"
                        ]
                    }
                ]
            },

            {
                title: "5. Interpolation Search",
                definitions: [
                    "Core Definition: Interpolation Search estimates the likely position of a target based on the values at the boundaries of a sorted numeric sequence.",
                    "Technical Definition: Interpolation Search is a distribution-sensitive ordered-search algorithm that computes a probe position using a linear interpolation formula.",
                    "Beginner-Friendly Explanation: Instead of always checking the middle, Interpolation Search guesses where the target should be based on its numerical value."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Iterative Interpolation Search.",
                                    code: `
def interpolation_search(data, target):
    low = 0
    high = len(data) - 1

    while (
        low <= high
        and data[low] <= target <= data[high]
    ):
        if data[low] == data[high]:
            if data[low] == target:
                return low
            return -1

        position = low + (
            (target - data[low]) * (high - low)
            // (data[high] - data[low])
        )

        if data[position] == target:
            return position

        if data[position] < target:
            low = position + 1
        else:
            high = position - 1

    return -1
                                    `.trim(),
                                    explanations: [
                                        "The current range must contain the target's possible value.",
                                        "The equal-boundary case avoids division by zero.",
                                        "The interpolation formula estimates where the target belongs.",
                                        "The search interval is reduced after each probe."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Uniformly distributed values.",
                                codeExample: {
                                    code: `
def interpolation_search(data, target):
    low = 0
    high = len(data) - 1

    while low <= high and data[low] <= target <= data[high]:
        if data[low] == data[high]:
            return low if data[low] == target else -1

        position = low + (
            (target - data[low]) * (high - low)
            // (data[high] - data[low])
        )

        if data[position] == target:
            return position

        if data[position] < target:
            low = position + 1
        else:
            high = position - 1

    return -1


values = [10, 20, 30, 40, 50, 60, 70]
print(interpolation_search(values, 50))
                                    `.trim(),
                                    explanations: [
                                        "The target value is numerically close to the expected corresponding position.",
                                        "The interpolation formula can therefore make a useful estimate."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
4
                                    `.trim(),
                                    explanations: [
                                        "50 occurs at index 4."
                                    ]
                                }
                            },
                            {
                                description: "All values equal.",
                                codeExample: {
                                    code: `
values = [5, 5, 5, 5]

print(interpolation_search(values, 5))
print(interpolation_search(values, 9))
                                    `.trim(),
                                    explanations: [
                                        "When boundary values are equal, the denominator would otherwise be zero.",
                                        "The special case safely handles the situation."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
0
-1
                                    `.trim(),
                                    explanations: [
                                        "5 is found, while 9 is absent."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To search uniformly distributed numerical identifiers.",
                            "To demonstrate distribution-aware search algorithms.",
                            "To explore alternatives to midpoint-based Binary Search."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Low value + High value
        ↓
Estimate target position
        ↓
Probe estimated position
        ↓
Target?
 ├─ Yes → Return
 ├─ Too small → Search right
 └─ Too large → Search left
        ↓
Repeat
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Division by zero.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
position = low + (
    (target - data[low]) * (high - low)
    // (data[high] - data[low])
)
                                        `.trim(),
                                        explanation: "If data[low] equals data[high], the denominator becomes zero."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
if data[low] == data[high]:
    return low if data[low] == target else -1
                                        `.trim(),
                                        explanation: "Equal boundary values are handled before the interpolation formula is evaluated."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms",
                            "MIT OpenCourseWare — Searching and Algorithm Analysis"
                        ]
                    }
                ]
            },

            {
                title: "6. Exponential Search",
                definitions: [
                    "Core Definition: Exponential Search finds a search range by exponentially increasing an index and then applies Binary Search within that range.",
                    "Technical Definition: Exponential Search is an ordered-search strategy that first determines a bounded interval whose size grows geometrically and then performs Binary Search over that interval.",
                    "Beginner-Friendly Explanation: Exponential Search quickly expands the search area—1, 2, 4, 8, 16, and so on—until it passes the target, then searches inside that smaller area."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Exponential Search with a reusable Binary Search helper.",
                                    code: `
def binary_search_range(data, target, low, high):
    while low <= high:
        mid = (low + high) // 2

        if data[mid] == target:
            return mid

        if data[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1


def exponential_search(data, target):
    n = len(data)

    if n == 0:
        return -1

    if data[0] == target:
        return 0

    bound = 1

    while bound < n and data[bound] < target:
        bound *= 2

    return binary_search_range(
        data,
        target,
        bound // 2,
        min(bound, n - 1)
    )
                                    `.trim(),
                                    explanations: [
                                        "Index 0 is checked first.",
                                        "bound doubles on each iteration.",
                                        "When the target could lie in the current interval, Binary Search takes over.",
                                        "min() protects the upper bound from exceeding the list."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Searching with exponentially growing bounds.",
                                codeExample: {
                                    code: `
values = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

print(exponential_search(values, 18))
                                    `.trim(),
                                    explanations: [
                                        "The bound moves 1, 2, 4, 8 and then the target is known to lie in the resulting interval.",
                                        "Binary Search completes the lookup."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
8
                                    `.trim(),
                                    explanations: [
                                        "18 occurs at index 8."
                                    ]
                                }
                            },
                            {
                                description: "Target near the beginning.",
                                codeExample: {
                                    code: `
values = list(range(0, 100, 2))
print(exponential_search(values, 4))
                                    `.trim(),
                                    explanations: [
                                        "The target is encountered quickly during the early search-bound phase."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
2
                                    `.trim(),
                                    explanations: [
                                        "4 occurs at index 2."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To search conceptually unbounded sorted data where the upper limit is not initially known.",
                            "To search large ordered datasets when a target may occur relatively close to the beginning."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Index 0
  ↓
Bound = 1
  ↓
Bound = 2
  ↓
Bound = 4
  ↓
Bound = 8
  ↓
Target lies in [4, 8]
  ↓
Binary Search
  ↓
Found
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Searching the full list rather than the discovered range.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "return binary_search_range(data, target, 0, n - 1)",
                                        explanation: "This loses the principal advantage of first establishing an exponential bound."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
return binary_search_range(
    data,
    target,
    bound // 2,
    min(bound, n - 1)
)
                                        `.trim(),
                                        explanation: "Binary Search is restricted to the relevant interval."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms",
                            "MIT OpenCourseWare — Searching Algorithms"
                        ]
                    }
                ]
            },

            {
                title: "7. Fibonacci Search",
                definitions: [
                    "Core Definition: Fibonacci Search uses Fibonacci numbers to divide a sorted sequence into progressively smaller search ranges.",
                    "Technical Definition: Fibonacci Search is an ordered-search algorithm that uses Fibonacci-number offsets rather than midpoint calculations to partition the candidate range.",
                    "Beginner-Friendly Explanation: Fibonacci Search is similar to Binary Search, but it uses Fibonacci numbers to decide which positions to inspect."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Fibonacci Search implementation.",
                                    code: `
def fibonacci_search(data, target):
    n = len(data)

    fib_m_minus_2 = 0
    fib_m_minus_1 = 1
    fib_m = fib_m_minus_1 + fib_m_minus_2

    while fib_m < n:
        fib_m_minus_2 = fib_m_minus_1
        fib_m_minus_1 = fib_m
        fib_m = fib_m_minus_1 + fib_m_minus_2

    offset = -1

    while fib_m > 1:
        index = min(
            offset + fib_m_minus_2,
            n - 1
        )

        if data[index] < target:
            fib_m = fib_m_minus_1
            fib_m_minus_1 = fib_m_minus_2
            fib_m_minus_2 = fib_m - fib_m_minus_1
            offset = index

        elif data[index] > target:
            fib_m = fib_m_minus_2
            fib_m_minus_1 -= fib_m_minus_2
            fib_m_minus_2 = fib_m - fib_m_minus_1

        else:
            return index

    if (
        fib_m_minus_1
        and offset + 1 < n
        and data[offset + 1] == target
    ):
        return offset + 1

    return -1
                                    `.trim(),
                                    explanations: [
                                        "The initial Fibonacci numbers expand until the search range covers the input.",
                                        "offset tracks the eliminated prefix.",
                                        "Each comparison reduces the Fibonacci search range.",
                                        "The final position handles the remaining candidate."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Search for an existing target.",
                                codeExample: {
                                    code: `
values = [10, 20, 30, 40, 50, 60, 70, 80]

print(fibonacci_search(values, 60))
                                    `.trim(),
                                    explanations: [
                                        "The Fibonacci partitioning repeatedly narrows the sorted range."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
5
                                    `.trim(),
                                    explanations: [
                                        "60 occurs at index 5."
                                    ]
                                }
                            },
                            {
                                description: "Missing target.",
                                codeExample: {
                                    code: `
values = [1, 3, 5, 7, 9]
print(fibonacci_search(values, 6))
                                    `.trim(),
                                    explanations: [
                                        "The algorithm exhausts the possible search positions without finding 6."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
-1
                                    `.trim(),
                                    explanations: [
                                        "-1 represents the unsuccessful search."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To study alternative logarithmic search strategies.",
                            "To understand how different partitioning schemes can provide similar asymptotic complexity."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Sorted array
    ↓
Build Fibonacci range
    ↓
Choose Fibonacci-based probe
    ↓
Compare
    ↓
Shrink Fibonacci interval
    ↓
Repeat
    ↓
Found / Not found
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Failing to check the last candidate.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
# Stop immediately when fib_m <= 1.
return -1
                                        `.trim(),
                                        explanation: "A remaining final candidate may still contain the target."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
if (
    fib_m_minus_1
    and offset + 1 < n
    and data[offset + 1] == target
):
    return offset + 1
                                        `.trim(),
                                        explanation: "The final possible position is explicitly verified."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms",
                            "MIT OpenCourseWare — Algorithms and Searching"
                        ]
                    }
                ]
            },

            {
                title: "8. Ternary Search",
                definitions: [
                    "Core Definition: Ternary Search divides an ordered search interval into approximately three sections.",
                    "Technical Definition: For a discrete sorted array, Ternary Search compares two internal positions to eliminate one or more thirds of the candidate interval; in optimization, ternary search can also locate extrema of suitable unimodal functions.",
                    "Beginner-Friendly Explanation: Instead of splitting a search range into two parts, Ternary Search uses two middle positions to divide it into three parts."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Ternary Search for a sorted array.",
                                    code: `
def ternary_search(data, target):
    left = 0
    right = len(data) - 1

    while left <= right:
        third = (right - left) // 3
        mid1 = left + third
        mid2 = right - third

        if data[mid1] == target:
            return mid1

        if data[mid2] == target:
            return mid2

        if target < data[mid1]:
            right = mid1 - 1
        elif target > data[mid2]:
            left = mid2 + 1
        else:
            left = mid1 + 1
            right = mid2 - 1

    return -1
                                    `.trim(),
                                    explanations: [
                                        "mid1 and mid2 divide the current interval into three regions.",
                                        "If target is smaller than data[mid1], only the first third remains possible.",
                                        "If target is greater than data[mid2], only the final third remains possible.",
                                        "Otherwise the target can only be between the two internal positions."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Finding a value.",
                                codeExample: {
                                    code: `
values = [10, 20, 30, 40, 50, 60, 70, 80, 90]

print(ternary_search(values, 70))
                                    `.trim(),
                                    explanations: [
                                        "The search uses two internal positions and eliminates two-thirds of the impossible regions as appropriate."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
6
                                    `.trim(),
                                    explanations: [
                                        "70 occurs at index 6."
                                    ]
                                }
                            },
                            {
                                description: "Missing target.",
                                codeExample: {
                                    code: `
values = [1, 2, 3, 4, 5, 6]
print(ternary_search(values, 10))
                                    `.trim(),
                                    explanations: [
                                        "The search interval eventually becomes empty."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
-1
                                    `.trim(),
                                    explanations: [
                                        "10 is not present."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To study multi-partition divide-and-conquer algorithms.",
                            "To solve suitable unimodal optimization problems, where the objective is to locate an extremum rather than an exact array value."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Search interval
      ↓
mid1      mid2
  ↓         ↓
Compare target
      ↓
Select one of three regions
      ↓
Repeat
      ↓
Found / Not found
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incorrect middle-point calculation.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
mid1 = (left + right) // 3
                                        `.trim(),
                                        explanation: "This does not offset the first division point from the actual left boundary."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
third = (right - left) // 3
mid1 = left + third
mid2 = right - third
                                        `.trim(),
                                        explanation: "The two division points are computed relative to the current interval."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Princeton University — Algorithms",
                            "MIT OpenCourseWare — Divide and Conquer Algorithms"
                        ]
                    }
                ]
            },

            {
                title: "9. Hash-Based Searching",
                definitions: [
                    "Core Definition: Hash-based searching uses a hash table to map keys to locations so that values can usually be retrieved directly.",
                    "Technical Definition: Hash-based search computes a hash-derived location for a key and uses a hash table's collision-resolution mechanism to retrieve the associated entry.",
                    "Beginner-Friendly Explanation: Instead of checking every item, a hash table calculates where the item should be stored and then goes directly to that area."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Dictionary lookup.",
                                    code: `
students = {
    "S001": "Ana",
    "S002": "Ben",
    "S003": "Cara"
}

student = students.get("S002")

print(student)
                                    `.trim(),
                                    explanations: [
                                        "The dictionary maps each identifier to a student name.",
                                        "get() searches for the key and returns its associated value.",
                                        "If the key is absent, get() can return None or a supplied default."
                                    ]
                                },
                                {
                                    description: "Set membership search.",
                                    code: `
registered_ids = {"A100", "A200", "A300"}

print("A200" in registered_ids)
print("A999" in registered_ids)
                                    `.trim(),
                                    explanations: [
                                        "The in operator performs membership testing.",
                                        "A200 exists in the set.",
                                        "A999 does not."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Fast key lookup with a dictionary.",
                                codeExample: {
                                    code: `
students = {
    "2026-001": "Alice",
    "2026-002": "Brian",
    "2026-003": "Carla"
}

print(students.get("2026-002"))
print(students.get("2026-999", "Not found"))
                                    `.trim(),
                                    explanations: [
                                        "The first key exists and returns Brian.",
                                        "The second key does not exist, so the supplied default is returned."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Brian
Not found
                                    `.trim(),
                                    explanations: [
                                        "The dictionary performs key-based lookup without a manual linear scan."
                                    ]
                                }
                            },
                            {
                                description: "Detecting duplicates using a set.",
                                codeExample: {
                                    code: `
numbers = [4, 7, 2, 7, 9, 4]

seen = set()
duplicates = set()

for value in numbers:
    if value in seen:
        duplicates.add(value)
    else:
        seen.add(value)

print(sorted(duplicates))
                                    `.trim(),
                                    explanations: [
                                        "seen stores values already encountered.",
                                        "A value found again is added to duplicates.",
                                        "The duplicates are sorted only for deterministic display."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[4, 7]
                                    `.trim(),
                                    explanations: [
                                        "4 and 7 occur more than once."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To retrieve users by unique identifiers.",
                            "To check whether a username has already been registered.",
                            "To implement caches and indexes.",
                            "To detect duplicates efficiently."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Key
 ↓
Hash operation
 ↓
Hash-table location
 ↓
Lookup entry
 ↓
Match?
 ├─ Yes → Return value
 └─ No  → Missing-key handling
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using an unhashable list as a dictionary key.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
data = {
    [1, 2]: "value"
}
                                        `.trim(),
                                        explanation: "Lists are mutable and unhashable, so they cannot be dictionary keys."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
data = {
    (1, 2): "value"
}
                                        `.trim(),
                                        explanation: "A tuple containing hashable elements can be used as a key."
                                    }
                                ]
                            },
                            {
                                description: "Accessing a missing key with bracket syntax.",
                                codeExamples: [
                                    {
                                        description: "Incorrect when missing keys are expected",
                                        code: `
value = students["missing"]
                                        `.trim(),
                                        explanation: "A missing key causes KeyError."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
value = students.get("missing", "Not found")
                                        `.trim(),
                                        explanation: "get() provides controlled missing-key handling."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — Built-in Types: Mapping Types",
                            "Python Documentation — Built-in Types: Set Types"
                        ]
                    }
                ]
            },

            {
                title: "10. Breadth-First Search (BFS)",
                definitions: [
                    "Core Definition: Breadth-First Search explores a graph or tree level by level from a starting vertex.",
                    "Technical Definition: BFS is a graph traversal algorithm that uses a queue to visit vertices in nondecreasing distance from the starting vertex in an unweighted graph.",
                    "Beginner-Friendly Explanation: BFS explores nearby nodes first, then moves farther away, like searching one floor of a building before moving to the next floor."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "BFS on an adjacency-list graph.",
                                    code: `
from collections import deque

def bfs(graph, start):
    # Store vertices waiting to be processed.
    queue = deque([start])

    # Record vertices already discovered.
    visited = {start}

    # Store traversal order.
    order = []

    while queue:
        # Remove the oldest queued vertex.
        current = queue.popleft()

        # Record the visit.
        order.append(current)

        # Examine neighboring vertices.
        for neighbor in graph[current]:
            # Process only undiscovered neighbors.
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return order
                                    `.trim(),
                                    explanations: [
                                        "deque provides efficient queue operations.",
                                        "visited prevents repeated processing.",
                                        "popleft() removes vertices in FIFO order.",
                                        "Neighbors are discovered and queued."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "BFS traversal.",
                                codeExample: {
                                    code: `
from collections import deque


def bfs(graph, start):
    queue = deque([start])
    visited = {start}
    order = []

    while queue:
        current = queue.popleft()
        order.append(current)

        for neighbor in graph[current]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return order


graph = {
    "A": ["B", "C"],
    "B": ["D", "E"],
    "C": ["F"],
    "D": [],
    "E": [],
    "F": []
}

print(bfs(graph, "A"))
                                    `.trim(),
                                    explanations: [
                                        "A is processed first.",
                                        "B and C are discovered next.",
                                        "D, E, and F are processed afterward.",
                                        "The queue guarantees level-by-level traversal."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
['A', 'B', 'C', 'D', 'E', 'F']
                                    `.trim(),
                                    explanations: [
                                        "The output represents BFS order."
                                    ]
                                }
                            },
                            {
                                description: "Shortest path distance in an unweighted graph.",
                                codeExample: {
                                    code: `
from collections import deque


def shortest_distance(graph, start, target):
    queue = deque([(start, 0)])
    visited = {start}

    while queue:
        current, distance = queue.popleft()

        if current == target:
            return distance

        for neighbor in graph[current]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, distance + 1))

    return -1


graph = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["D"],
    "D": []
}

print(shortest_distance(graph, "A", "D"))
                                    `.trim(),
                                    explanations: [
                                        "BFS explores all nodes one edge away before two edges away.",
                                        "D is two edges from A, so the returned distance is 2."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
2
                                    `.trim(),
                                    explanations: [
                                        "The shortest path contains two edges."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To find the minimum number of unweighted network hops.",
                            "To determine the fewest moves in a puzzle with equal move costs.",
                            "To process hierarchical levels such as organizational or filesystem structures."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
A
↓
B C
↓
D E F
↓
Queue empty
↓
Traversal complete
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using a stack instead of a queue.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
current = queue.pop()
                                        `.trim(),
                                        explanation: "pop() removes the newest element and changes the behavior toward stack-based traversal."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
current = queue.popleft()
                                        `.trim(),
                                        explanation: "popleft() provides FIFO queue behavior required by BFS."
                                    }
                                ]
                            },
                            {
                                description: "Failing to mark nodes visited.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
queue.append(neighbor)
                                        `.trim(),
                                        explanation: "Without visited tracking, cyclic graphs may repeatedly enqueue the same vertices."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
if neighbor not in visited:
    visited.add(neighbor)
    queue.append(neighbor)
                                        `.trim(),
                                        explanation: "The vertex is recorded before being queued."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — collections.deque",
                            "MIT OpenCourseWare — Graph Algorithms"
                        ]
                    }
                ]
            },

            {
                title: "11. Depth-First Search (DFS)",
                definitions: [
                    "Core Definition: Depth-First Search explores a graph or tree by following one path as deeply as possible before backtracking.",
                    "Technical Definition: DFS is a graph traversal algorithm implemented with recursion or an explicit stack that explores descendants before unvisited sibling vertices.",
                    "Beginner-Friendly Explanation: DFS keeps going deeper into one branch until it cannot continue, then goes back and tries another branch."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Recursive DFS.",
                                    code: `
def dfs(graph, vertex, visited=None):
    # Create a visited set on the initial call.
    if visited is None:
        visited = set()

    # Mark the current vertex.
    visited.add(vertex)

    # Visit each unvisited neighbor recursively.
    for neighbor in graph[vertex]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)

    return visited
                                    `.trim(),
                                    explanations: [
                                        "visited is initialized once for the overall traversal.",
                                        "The current vertex is marked before exploring neighbors.",
                                        "Each unvisited neighbor receives a recursive DFS call."
                                    ]
                                },
                                {
                                    description: "Iterative DFS with a stack.",
                                    code: `
def dfs_iterative(graph, start):
    stack = [start]
    visited = set()
    order = []

    while stack:
        current = stack.pop()

        if current in visited:
            continue

        visited.add(current)
        order.append(current)

        for neighbor in reversed(graph[current]):
            if neighbor not in visited:
                stack.append(neighbor)

    return order
                                    `.trim(),
                                    explanations: [
                                        "The list acts as an explicit LIFO stack.",
                                        "pop() removes the most recently added vertex.",
                                        "reversed() can be used to produce a predictable traversal order for a chosen adjacency ordering."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Recursive DFS.",
                                codeExample: {
                                    code: `
def dfs(graph, vertex, visited=None):
    if visited is None:
        visited = set()

    visited.add(vertex)

    for neighbor in graph[vertex]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)

    return visited


graph = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["E"],
    "D": [],
    "E": []
}

print(sorted(dfs(graph, "A")))
                                    `.trim(),
                                    explanations: [
                                        "DFS recursively explores connected vertices.",
                                        "sorted() is used only to make the set output deterministic for the example."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
['A', 'B', 'C', 'D', 'E']
                                    `.trim(),
                                    explanations: [
                                        "All vertices reachable from A are visited."
                                    ]
                                }
                            },
                            {
                                description: "Iterative DFS traversal.",
                                codeExample: {
                                    code: `
def dfs_iterative(graph, start):
    stack = [start]
    visited = set()
    order = []

    while stack:
        current = stack.pop()

        if current in visited:
            continue

        visited.add(current)
        order.append(current)

        for neighbor in reversed(graph[current]):
            if neighbor not in visited:
                stack.append(neighbor)

    return order


graph = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["E"],
    "D": [],
    "E": []
}

print(dfs_iterative(graph, "A"))
                                    `.trim(),
                                    explanations: [
                                        "The explicit stack reproduces depth-first behavior without recursion."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
['A', 'B', 'D', 'C', 'E']
                                    `.trim(),
                                    explanations: [
                                        "The traversal follows A → B → D before backtracking to C → E."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To explore file-system-like directory structures.",
                            "To detect cycles or connectivity in graphs.",
                            "To perform dependency analysis.",
                            "To support maze solving and backtracking."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
A
↓
B
↓
D
↓
Backtrack
↓
C
↓
E
↓
Complete
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Infinite recursion caused by missing visited tracking.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
def dfs(graph, vertex):
    for neighbor in graph[vertex]:
        dfs(graph, neighbor)
                                        `.trim(),
                                        explanation: "A cycle such as A → B → A causes recursive calls forever."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
def dfs(graph, vertex, visited=None):
    if visited is None:
        visited = set()

    if vertex in visited:
        return

    visited.add(vertex)

    for neighbor in graph[vertex]:
        dfs(graph, neighbor, visited)
                                        `.trim(),
                                        explanation: "Visited tracking prevents repeated traversal of the same vertex."
                                    }
                                ]
                            },
                            {
                                description: "Recursion depth on very deep structures.",
                                codeExamples: [
                                    {
                                        description: "Potentially unsafe for extremely deep graphs",
                                        code: `
dfs(very_deep_graph, start)
                                        `.trim(),
                                        explanation: "Python recursion has a finite recursion-depth limit; extremely deep recursive traversal may raise RecursionError."
                                    },
                                    {
                                        description: "Correct alternative",
                                        code: `
dfs_iterative(very_deep_graph, start)
                                        `.trim(),
                                        explanation: "An explicit stack avoids consuming Python's recursive call stack for every graph edge."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — Built-in Types: Set",
                            "MIT OpenCourseWare — Graph Algorithms"
                        ]
                    }
                ]
            },

            {
                title: "12. Python Built-in Searching and Membership Operations",
                definitions: [
                    "Core Definition: Python provides built-in operations for searching and membership testing in common data structures.",
                    "Technical Definition: Python sequence methods, membership operators, dictionary operations, set operations, and standard-library modules provide specialized mechanisms for locating or testing data.",
                    "Beginner-Friendly Explanation: Python already provides several ways to search without manually implementing an algorithm every time."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "List membership and index.",
                                    code: `
values = [10, 20, 30, 40]

print(30 in values)
print(values.index(30))
                                    `.trim(),
                                    explanations: [
                                        "in returns a Boolean membership result.",
                                        "index() returns the first matching position."
                                    ]
                                },
                                {
                                    description: "String searching.",
                                    code: `
text = "Data Structures"

print(text.find("Structures"))
print("Data" in text)
                                    `.trim(),
                                    explanations: [
                                        "find() returns the starting position of the substring.",
                                        "The in operator returns whether the substring occurs."
                                    ]
                                },
                                {
                                    description: "Dictionary membership.",
                                    code: `
users = {
    "A001": "Alice",
    "A002": "Brian"
}

print("A002" in users)
print(users.get("A002"))
                                    `.trim(),
                                    explanations: [
                                        "Dictionary membership checks keys.",
                                        "get() retrieves the value associated with the key."
                                    ]
                                },
                                {
                                    description: "bisect insertion-point search.",
                                    code: `
from bisect import bisect_left

values = [10, 20, 20, 30, 40]

position = bisect_left(values, 20)

print(position)
                                    `.trim(),
                                    explanations: [
                                        "bisect_left() finds the insertion point before existing equal values.",
                                        "The list must already be sorted according to the ordering used."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Membership versus index lookup.",
                                codeExample: {
                                    code: `
values = ["red", "green", "blue"]

print("green" in values)
print(values.index("green"))
                                    `.trim(),
                                    explanations: [
                                        "The membership test confirms existence.",
                                        "index() identifies the exact position."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
True
1
                                    `.trim(),
                                    explanations: [
                                        "green exists at index 1."
                                    ]
                                }
                            },
                            {
                                description: "Handling missing list items.",
                                codeExample: {
                                    code: `
values = [10, 20, 30]

try:
    print(values.index(99))
except ValueError:
    print("Not found")
                                    `.trim(),
                                    explanations: [
                                        "index() raises ValueError because 99 is absent.",
                                        "The exception is caught and converted into a friendly message."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Not found
                                    `.trim(),
                                    explanations: [
                                        "The missing-element exception is handled."
                                    ]
                                }
                            },
                            {
                                description: "Using bisect to find insertion positions.",
                                codeExample: {
                                    code: `
from bisect import bisect_left, bisect_right

values = [10, 20, 20, 30]

print(bisect_left(values, 20))
print(bisect_right(values, 20))
                                    `.trim(),
                                    explanations: [
                                        "bisect_left() returns the position before existing equal entries.",
                                        "bisect_right() returns the position after existing equal entries."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
1
3
                                    `.trim(),
                                    explanations: [
                                        "The equal range for 20 occupies indexes 1 and 2."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To quickly test whether a permission exists in a set.",
                            "To find a record position in a list.",
                            "To locate a substring in text.",
                            "To maintain a sorted list using insertion-point operations."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Search requirement
       ↓
Existence?
 → use in
       ↓
Position?
 → use index()/find()
       ↓
Key lookup?
 → use dict
       ↓
Membership?
 → use set
       ↓
Sorted insertion point?
 → use bisect
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using index() without handling a missing item.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
values = [1, 2, 3]
print(values.index(9))
                                        `.trim(),
                                        explanation: "ValueError is raised because 9 is absent."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
values = [1, 2, 3]

if 9 in values:
    print(values.index(9))
else:
    print("Not found")
                                        `.trim(),
                                        explanation: "Membership is checked before requesting the position."
                                    }
                                ]
                            },
                            {
                                description: "Using bisect on unsorted input.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
from bisect import bisect_left

values = [30, 10, 20]
print(bisect_left(values, 20))
                                        `.trim(),
                                        explanation: "bisect assumes the sequence is already ordered according to the search criterion."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
from bisect import bisect_left

values = [10, 20, 30]
print(bisect_left(values, 20))
                                        `.trim(),
                                        explanation: "The sorted-order precondition is satisfied."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — Built-in Types",
                            "Python Documentation — bisect: Array Bisection Algorithm",
                            "Python Documentation — Built-in Functions"
                        ]
                    }
                ]
            },

            {
                title: "13. Searching for First, Last, Any, and All Matches",
                definitions: [
                    "Core Definition: Search-result strategies determine whether an algorithm returns one matching element, the first match, the last match, or every match.",
                    "Technical Definition: Search result semantics define the cardinality and ordering requirements of returned matches and may require modified search boundaries or complete traversal.",
                    "Beginner-Friendly Explanation: Searching is not always just 'found or not found'; sometimes you need the first match, last match, or every matching item."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Find all indexes matching a target.",
                                    code: `
def find_all(data, target):
    # Create a list for every matching position.
    matches = []

    # Examine every item.
    for index, value in enumerate(data):
        # Save each matching index.
        if value == target:
            matches.append(index)

    return matches
                                    `.trim(),
                                    explanations: [
                                        "matches stores every successful index.",
                                        "Unlike a first-match search, the loop does not terminate after the first match."
                                    ]
                                },
                                {
                                    description: "Use any() for existence.",
                                    code: `
values = [3, 7, 10, 12]

exists = any(value == 10 for value in values)

print(exists)
                                    `.trim(),
                                    explanations: [
                                        "The generator produces Boolean conditions.",
                                        "any() stops conceptually as soon as a true condition is available."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Find all occurrences.",
                                codeExample: {
                                    code: `
def find_all(data, target):
    matches = []

    for index, value in enumerate(data):
        if value == target:
            matches.append(index)

    return matches


values = [5, 2, 5, 7, 5, 9]
print(find_all(values, 5))
                                    `.trim(),
                                    explanations: [
                                        "The function records every index containing 5."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[0, 2, 4]
                                    `.trim(),
                                    explanations: [
                                        "5 appears at indexes 0, 2, and 4."
                                    ]
                                }
                            },
                            {
                                description: "Find the first and last position using boundaries.",
                                codeExample: {
                                    code: `
from bisect import bisect_left, bisect_right

values = [1, 2, 2, 2, 3, 4]

first = bisect_left(values, 2)
last_exclusive = bisect_right(values, 2)

print(first)
print(last_exclusive - 1)
                                    `.trim(),
                                    explanations: [
                                        "bisect_left returns the first possible position of 2.",
                                        "bisect_right returns the position immediately after the equal range.",
                                        "Subtracting one gives the final occurrence."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
1
3
                                    `.trim(),
                                    explanations: [
                                        "The equal range is indexes 1 through 3."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To find every transaction made by a particular account.",
                            "To locate the complete range of duplicate scores in sorted results.",
                            "To determine whether at least one record satisfies a condition."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Target
  ↓
Match?
 ├─ First → Return immediately
 ├─ Any   → Return True
 ├─ Last  → Continue toward right boundary
 └─ All   → Record every match
  ↓
Return result
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Stopping after the first match when all matches are required.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
if value == target:
    return index
                                        `.trim(),
                                        explanation: "This returns only the first match."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
if value == target:
    matches.append(index)
                                        `.trim(),
                                        explanation: "The loop continues so additional matching indexes can be collected."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — bisect",
                            "Python Documentation — Built-in Functions: any() and all()"
                        ]
                    }
                ]
            },

            {
                title: "14. Search Complexity and Algorithm Selection",
                definitions: [
                    "Core Definition: Search complexity describes how the computational cost of searching changes as input size increases.",
                    "Technical Definition: Search algorithm analysis evaluates time complexity, auxiliary space, data-order requirements, access model, and distribution assumptions.",
                    "Beginner-Friendly Explanation: Complexity helps determine whether a search will remain practical when the dataset becomes much larger."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic benchmarking of search operations.",
                                    code: `
from time import perf_counter


def measure(function, *args):
    # Record the starting time.
    start = perf_counter()

    # Execute the operation.
    result = function(*args)

    # Record the ending time.
    end = perf_counter()

    return result, end - start


values = list(range(1_000_000))

result, elapsed = measure(
    lambda data, target: target in data,
    values,
    999_999
)

print("Found:", result)
print("Completed timing.")
                                    `.trim(),
                                    explanations: [
                                        "perf_counter() measures elapsed wall-clock time with high resolution.",
                                        "The measured result confirms correctness.",
                                        "Exact elapsed time is machine-dependent and should not be treated as a universal value."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Search strategy comparison.",
                                codeExample: {
                                    code: `
def linear_search(data, target):
    for index, value in enumerate(data):
        if value == target:
            return index
    return -1


def binary_search(data, target):
    low = 0
    high = len(data) - 1

    while low <= high:
        mid = (low + high) // 2

        if data[mid] == target:
            return mid

        if data[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1


values = list(range(1_000))
target = 999

print(linear_search(values, target))
print(binary_search(values, target))
                                    `.trim(),
                                    explanations: [
                                        "Both algorithms return the same logical result.",
                                        "Linear Search may inspect almost every element.",
                                        "Binary Search repeatedly halves the candidate interval."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
999
999
                                    `.trim(),
                                    explanations: [
                                        "The target is located at index 999 by both algorithms."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To decide whether a one-time lookup should use Linear Search or whether preprocessing is worthwhile.",
                            "To select BFS versus DFS for graph problems.",
                            "To determine when dictionaries or sets are better than repeated list searches."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Input characteristics
        ↓
Ordered?
 ├─ No → Linear / Hash-based
 └─ Yes
      ↓
Random access?
 ├─ Yes → Binary / specialized ordered search
 └─ No → Consider sequential/block strategies
        ↓
Repeated lookup?
        ↓
Consider indexing / hashing
        ↓
Benchmark and validate
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Sorting once without considering total workload.",
                                codeExamples: [
                                    {
                                        description: "Potentially inefficient",
                                        code: `
for target in targets:
    data.sort()
    binary_search(data, target)
                                        `.trim(),
                                        explanation: "Sorting inside every search repeats expensive preprocessing."
                                    },
                                    {
                                        description: "Correct when many searches are required",
                                        code: `
data.sort()

for target in targets:
    binary_search(data, target)
                                        `.trim(),
                                        explanation: "The preprocessing cost is paid once and reused."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Introduction to Computer Science and Programming",
                            "Princeton University — Algorithms",
                            "Python Documentation — bisect",
                            "Python Documentation — Built-in Types"
                        ]
                    }
                ]
            },

            {
                title: "15. Comprehensive Searching Algorithm Decision Guide",
                definitions: [
                    "Core Definition: A search decision guide selects a search method according to data organization, workload, ordering, access pattern, and result requirements.",
                    "Technical Definition: Search-algorithm selection is a constraint-based design process that considers search-space structure, preprocessing cost, asymptotic complexity, data distribution, memory constraints, and required result semantics.",
                    "Beginner-Friendly Explanation: The best search method depends on what your data looks like and what you need to find."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Educational algorithm-selection function.",
                                    code: `
def choose_search_strategy(
    sorted_data=False,
    random_access=True,
    repeated_lookup=False,
    numeric_uniform_data=False,
    graph=False,
    shortest_unweighted_path=False
):
    if graph:
        if shortest_unweighted_path:
            return "BFS"
        return "DFS"

    if repeated_lookup and not sorted_data:
        return "Set or Dictionary"

    if sorted_data and random_access:
        if numeric_uniform_data:
            return "Binary Search or Interpolation Search"
        return "Binary Search"

    return "Linear Search"
                                    `.trim(),
                                    explanations: [
                                        "The function first checks whether the problem is a graph problem.",
                                        "Repeated unsorted key lookup suggests hashing.",
                                        "Sorted random-access data enables Binary Search.",
                                        "Linear Search remains the general fallback."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Choosing a search method for common scenarios.",
                                codeExample: {
                                    code: `
scenarios = [
    {
        "name": "Small unsorted list",
        "sorted_data": False
    },
    {
        "name": "Large sorted numeric list",
        "sorted_data": True,
        "random_access": True
    },
    {
        "name": "Repeated user-ID lookup",
        "sorted_data": False,
        "repeated_lookup": True
    },
    {
        "name": "Shortest path in unweighted graph",
        "graph": True,
        "shortest_unweighted_path": True
    },
    {
        "name": "Deep graph traversal",
        "graph": True,
        "shortest_unweighted_path": False
    }
]

for scenario in scenarios:
    strategy = choose_search_strategy(
        sorted_data=scenario.get("sorted_data", False),
        random_access=scenario.get("random_access", True),
        repeated_lookup=scenario.get("repeated_lookup", False),
        numeric_uniform_data=scenario.get("numeric_uniform_data", False),
        graph=scenario.get("graph", False),
        shortest_unweighted_path=scenario.get(
            "shortest_unweighted_path",
            False
        )
    )

    print(scenario["name"], "->", strategy)
                                    `.trim(),
                                    explanations: [
                                        "Each scenario expresses structural properties of the problem.",
                                        "The decision function selects a candidate strategy based on those properties."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Small unsorted list -> Linear Search
Large sorted numeric list -> Binary Search
Repeated user-ID lookup -> Set or Dictionary
Shortest path in unweighted graph -> BFS
Deep graph traversal -> DFS
                                    `.trim(),
                                    explanations: [
                                        "The output demonstrates how input properties guide algorithm selection."
                                    ]
                                }
                            },
                            {
                                description: "Repeated-search preprocessing.",
                                codeExample: {
                                    code: `
# Initial unsorted data.
data = [42, 7, 19, 3, 25]

# Sort once before many searches.
data.sort()

targets = [19, 25, 100]

for target in targets:
    print(target, "->", binary_search(data, target))
                                    `.trim(),
                                    explanations: [
                                        "The data is sorted once.",
                                        "Binary Search can then be reused for multiple lookups.",
                                        "This strategy is useful when many searches are performed against relatively static data."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
19 -> 2
25 -> 3
100 -> -1
                                    `.trim(),
                                    explanations: [
                                        "The sorted array is [3, 7, 19, 25, 42].",
                                        "19 is at index 2, 25 is at index 3, and 100 is absent."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To select Linear Search for a small one-time lookup.",
                            "To select Binary Search for repeated lookup in a sorted array.",
                            "To select a dictionary for repeated identifier lookup.",
                            "To select BFS for minimum-edge-distance problems.",
                            "To select DFS for deep structural exploration and backtracking."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Identify search problem
        ↓
Identify data structure
        ↓
Ordered?
 ├─ No
 │   ├─ Repeated key lookup → Hashing
 │   └─ Otherwise → Linear Search
 │
 └─ Yes
     ↓
Random access?
     ↓
Binary / specialized ordered search
        ↓
Graph?
 ├─ Shortest unweighted path → BFS
 └─ Deep exploration → DFS
        ↓
Validate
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
                                description: "Choosing Binary Search merely because it is faster theoretically.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
data = [9, 3, 5, 1]
binary_search(data, 5)
                                        `.trim(),
                                        explanation: "Binary Search requires ordered data, which this collection does not provide."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
data = [1, 3, 5, 9]
binary_search(data, 5)
                                        `.trim(),
                                        explanation: "The required sorted-order invariant is satisfied."
                                    }
                                ]
                            },
                            {
                                description: "Using BFS for an arbitrary weighted shortest-path problem.",
                                codeExamples: [
                                    {
                                        description: "Incorrect assumption",
                                        code: "BFS always finds the shortest weighted path.",
                                        explanation: "BFS measures shortest paths by number of edges under equal edge costs; arbitrary weights require an appropriate weighted shortest-path algorithm."
                                    },
                                    {
                                        description: "Correct",
                                        code: "Use BFS for unweighted/equal-cost edges and an appropriate weighted-graph algorithm otherwise.",
                                        explanation: "The algorithm must match the graph's cost model."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — bisect — Array bisection algorithm",
                            "Python Documentation — Built-in Types",
                            "Python Documentation — Built-in Functions",
                            "MIT OpenCourseWare — Introduction to Computer Science and Programming",
                            "Princeton University — Algorithms, Searching and Symbol Tables"
                        ]
                    }
                ]
            }
        ]
    }
]