import { type Components } from "../../../../components/Documentation"

export const DSAStack: Components[] = [
    {
        title: "DSA Stack (Python)",

        definitions: [
            "Core Definition: A Stack is a linear Abstract Data Type (ADT) in which elements are inserted and removed from the same logical end, called the top, following the Last-In, First-Out (LIFO) principle.",
            "Technical Definition: A stack is a restricted sequence interface that supports insertion at the top, removal from the top, and inspection of the top element. The fundamental operations are commonly expressed as push, pop, and peek/top.",
            "Beginner-Friendly Explanation: A stack works like a pile of plates: the last plate placed on top is the first plate that can be removed."
        ],
        lists: [
            {
                title: "1. Stack Abstract Data Type (ADT) and LIFO Principle",

                definitions: [
                    "Core Definition: The Stack ADT specifies a collection where insertion and removal occur at the same end called the top.",
                    "Technical Definition: A stack is an ADT whose interface typically includes push(x), pop(), and peek()/top(), along with status operations such as is_empty() and optionally size(). Its behavior is defined by LIFO ordering rather than by a particular storage implementation.",
                    "Beginner-Friendly Explanation: You can only add something to the top and take something from the top, so the newest item comes out before older items."
                ],

                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General Stack Operation Syntax",
                                    code: `stack = []

stack.append(item)   # Push
item = stack.pop()   # Pop
top = stack[-1]      # Peek
empty = len(stack) == 0
size = len(stack)`,
                                    explanations: [
                                        "stack = [] creates an empty Python list that will act as the stack.",
                                        "stack.append(item) adds item to the end, which is treated as the stack top.",
                                        "stack.pop() removes and returns the last element.",
                                        "stack[-1] accesses the last element without removing it.",
                                        "len(stack) == 0 checks whether the stack is empty.",
                                        "len(stack) returns the number of elements."
                                    ]
                                },

                                {
                                    description: "Generic ADT Interface Syntax",
                                    code: `push(item)
pop()
peek()
is_empty()
size()`,
                                    explanations: [
                                        "push(item) represents insertion.",
                                        "pop() represents removal and normally returns the removed item.",
                                        "peek() represents inspection without removal.",
                                        "is_empty() indicates whether the stack contains no elements.",
                                        "size() reports the number of stored elements."
                                    ]
                                },

                                {
                                    description: "State Transition Syntax",
                                    code: `Initial: []
push(A) -> [A]
push(B) -> [A, B]
push(C) -> [A, B, C]
pop()   -> [A, B]
pop()   -> [A]`,
                                    explanations: [
                                        "The rightmost item represents the top.",
                                        "C is inserted after A and B, so C becomes the top.",
                                        "The first pop removes C.",
                                        "The next pop removes B."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic LIFO Demonstration",

                                codeExample: {
                                    code: `
# Create an empty stack.
stack = []

# Push three values onto the stack.
stack.append("A")
stack.append("B")
stack.append("C")

# Display the current stack.
print("Stack:", stack)

# Pop the top element.
removed = stack.pop()

# Display the removed element.
print("Removed:", removed)

# Display the remaining stack.
print("Remaining:", stack)
`,
                                    explanations: [
                                        "The stack begins empty.",
                                        "A becomes the first item.",
                                        "B is placed above A.",
                                        "C is placed above B and becomes the top.",
                                        "pop() removes C because C was inserted last.",
                                        "The remaining elements are A and B."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
Stack: ['A', 'B', 'C']
Removed: C
Remaining: ['A', 'B']
`,
                                    explanations: [
                                        "C appears as the removed value because it is the most recently pushed item.",
                                        "A and B remain in their original relative order."
                                    ]
                                }
                            },

                            {
                                description: "Push, Peek, Pop, and Empty Check",

                                codeExample: {
                                    code: `
# Create an empty stack.
stack = []

# Add values.
stack.append(10)
stack.append(20)
stack.append(30)

# Peek at the top without removing it.
print("Top:", stack[-1])

# Check whether the stack is empty.
print("Empty:", len(stack) == 0)

# Remove the top value.
print("Popped:", stack.pop())

# Show the remaining stack.
print("Stack:", stack)
`,
                                    explanations: [
                                        "Three integers are pushed onto the stack.",
                                        "stack[-1] accesses 30 without removing it.",
                                        "The stack is not empty, so the empty check returns False.",
                                        "pop() removes 30.",
                                        "The remaining stack contains 10 and 20."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
Top: 30
Empty: False
Popped: 30
Stack: [10, 20]
`,
                                    explanations: [
                                        "30 is the top value.",
                                        "The stack contains elements, therefore Empty is False.",
                                        "30 is removed first because of LIFO."
                                    ]
                                }
                            },

                            {
                                description: "Demonstrating LIFO Order",

                                codeExample: {
                                    code: `
# Create a stack and push values in order.
stack = []

for value in [1, 2, 3, 4, 5]:
    stack.append(value)

# Remove every item.
while stack:
    print(stack.pop())
`,
                                    explanations: [
                                        "The for loop pushes 1 through 5.",
                                        "5 becomes the top because it is inserted last.",
                                        "The while loop continues until the stack becomes empty.",
                                        "Each pop removes the current top.",
                                        "Therefore the values are printed in reverse insertion order."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
5
4
3
2
1
`,
                                    explanations: [
                                        "The output is the reverse of the insertion sequence.",
                                        "This demonstrates the defining LIFO behavior of stacks."
                                    ]
                                }
                            }

                        ]
                    },

                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To represent browser history where the most recently visited state can be returned to first.",
                            "To support undo operations where the latest action is reversed first.",
                            "To process nested function calls through an execution stack.",
                            "To evaluate nested expressions and delimiters.",
                            "To implement backtracking in puzzles and search algorithms."
                        ]
                    },
                    {
                        header: "Program Execution Flow",

                        example: {
                            outputExample: {
                                outputCode: `
Start
  ↓
Create empty stack
  ↓
Push A
  ↓
Push B
  ↓
Push C
  ↓
Peek → C
  ↓
Pop → C
  ↓
Stack contains A, B
  ↓
End
`
                            }
                        }
                    },

                    {
                        header: "Common Errors",

                        examples: [

                            {
                                description: "Calling pop() on an empty Python list",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
stack = []
print(stack.pop())
`,
                                        explanation: "The list is empty, so pop() raises IndexError: pop from empty list."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
stack = []

if stack:
    print(stack.pop())
else:
    print("Stack is empty.")
`,
                                        explanation: "The conditional checks whether the stack contains an element before attempting pop()."
                                    }
                                ]
                            },

                            {
                                description: "Using the wrong end inconsistently",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
stack = []

stack.append(10)
stack.append(20)

# Removes from the front instead of the top.
item = stack.pop(0)

print(item)
`,
                                        explanation: "pop(0) removes the first element, which does not match the usual efficient stack implementation using the list's end."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
stack = []

stack.append(10)
stack.append(20)

item = stack.pop()

print(item)
`,
                                        explanation: "Both insertion and removal use the end of the list, so the LIFO rule is preserved efficiently."
                                    }
                                ]
                            },

                            {
                                description: "Confusing peek with pop",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
stack = [10, 20, 30]

top = stack.pop()

print("Top:", top)
print("Stack:", stack)
`,
                                        explanation: "pop() changes the stack, so it is a removal operation rather than a pure peek."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
stack = [10, 20, 30]

top = stack[-1]

print("Top:", top)
print("Stack:", stack)
`,
                                        explanation: "Index -1 reads the final element without changing the stack."
                                    }
                                ]
                            }

                        ]
                    },
                    {
                        header: "References",

                        references: [
                            "Python Documentation - Data Structures: https://docs.python.org/3/tutorial/datastructures.html",
                            "Python Documentation - collections.deque: https://docs.python.org/3/library/collections.html#collections.deque",
                            "MIT OpenCourseWare - Introduction to Algorithms, Lecture 2: https://live.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf",
                            "MIT OpenCourseWare - Stacks and Queues: https://ocw.mit.edu/courses/1-00-introduction-to-computers-and-engineering-problem-solving-spring-2012/86ffe1bca574b95472301b05d8469aad_MIT1_00S12_Lec_35.pdf"
                        ]
                    }

                ]
            },

            {
                title: "2. Stack Implementation Using Python list",

                definitions: [
                    "Core Definition: A Python list can serve as a stack when its end is consistently used as the stack top.",
                    "Technical Definition: Python's mutable list provides append() for adding an item to the right/end and pop() for removing and returning the rightmost item, making the end of the list a natural stack top.",
                    "Beginner-Friendly Explanation: A normal Python list can behave like a stack by adding new items with append() and taking the newest item away with pop()."
                ],

                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [

                                {
                                    description: "Push",
                                    code: `
stack.append(value)
`,
                                    explanations: [
                                        "stack is the list used as the stack.",
                                        "append(value) inserts value at the end.",
                                        "The newly appended element becomes the top."
                                    ]
                                },

                                {
                                    description: "Pop",
                                    code: `
value = stack.pop()
`,
                                    explanations: [
                                        "pop() removes the last item.",
                                        "The removed item is returned and assigned to value."
                                    ]
                                },

                                {
                                    description: "Peek",
                                    code: `
value = stack[-1]
`,
                                    explanations: [
                                        "Index -1 selects the final element.",
                                        "No element is removed."
                                    ]
                                }

                            ],
                        }
                    },

                    {
                        header: "Examples",

                        examples: [

                            {
                                description: "List-Based Stack",

                                codeExample: {
                                    code: `
# Use a Python list as a stack.
stack = []

# Push values.
stack.append("Python")
stack.append("Java")
stack.append("C++")

# View the stack.
print(stack)

# Remove the top value.
print(stack.pop())

# Show the remaining values.
print(stack)
`,
                                    explanations: [
                                        "The list starts empty.",
                                        "Three programming languages are added at the end.",
                                        "C++ is the newest item.",
                                        "pop() returns and removes C++."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
['Python', 'Java', 'C++']
C++
['Python', 'Java']
`,
                                    explanations: [
                                        "The first line shows all pushed elements.",
                                        "C++ is removed first because it was pushed last.",
                                        "Python and Java remain."
                                    ]
                                }
                            },

                            {
                                description: "A Reusable Stack Class",

                                codeExample: {
                                    code: `
class Stack:
    def __init__(self):
        # Store stack elements in a list.
        self.items = []

    def push(self, item):
        # Add the item to the top.
        self.items.append(item)

    def pop(self):
        # Raise an error if the stack is empty.
        if not self.items:
            raise IndexError("pop from empty stack")

        # Remove and return the top item.
        return self.items.pop()

    def peek(self):
        # Raise an error if the stack is empty.
        if not self.items:
            raise IndexError("peek from empty stack")

        # Return the top item without removing it.
        return self.items[-1]

    def is_empty(self):
        # Return True when the stack contains no items.
        return not self.items


stack = Stack()

stack.push("A")
stack.push("B")
stack.push("C")

print("Peek:", stack.peek())
print("Pop:", stack.pop())
print("Empty:", stack.is_empty())
`,
                                    explanations: [
                                        "Stack encapsulates the underlying list.",
                                        "push() inserts an element.",
                                        "pop() validates the empty condition before removing the top.",
                                        "peek() reads the top without removal.",
                                        "is_empty() returns the Boolean state of the stack."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
Peek: C
Pop: C
Empty: False
`,
                                    explanations: [
                                        "C is the most recently inserted item.",
                                        "peek() sees C.",
                                        "pop() removes C.",
                                        "A and B still remain, so the stack is not empty."
                                    ]
                                }
                            },

                            {
                                description: "Typed Generic Stack for Modern Python",

                                codeExample: {
                                    code: `
from typing import Generic, TypeVar

T = TypeVar("T")


class Stack(Generic[T]):
    def __init__(self):
        self.items: list[T] = []

    def push(self, item: T) -> None:
        self.items.append(item)

    def pop(self) -> T:
        if not self.items:
            raise IndexError("pop from empty stack")
        return self.items.pop()

    def peek(self) -> T:
        if not self.items:
            raise IndexError("peek from empty stack")
        return self.items[-1]


numbers = Stack[int]()

numbers.push(10)
numbers.push(20)

print(numbers.peek())
print(numbers.pop())
print(numbers.pop())
`,
                                    explanations: [
                                        "TypeVar allows the class to describe a stack of a particular element type.",
                                        "items is annotated as list[T].",
                                        "Stack[int] communicates that this particular stack stores integers.",
                                        "Type annotations are primarily useful to static type checkers and development tools; Python does not generally enforce them at runtime."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
20
20
10
`,
                                    explanations: [
                                        "20 is the newest item and therefore the first top value.",
                                        "The first pop returns 20.",
                                        "The next pop returns 10."
                                    ]
                                }
                            }

                        ]
                    },

                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To implement a lightweight undo stack.",
                            "To reverse sequences of values.",
                            "To store DFS traversal states.",
                            "To process tokens during parsing.",
                            "To manage temporary work items in iterative algorithms."
                        ]
                    },
                    {
                        header: "Program Execution Flow",

                        example: {
                            outputExample: {
                                outputCode: `
stack = []
    ↓
append(10)
    ↓
[10]
    ↓
append(20)
    ↓
[10, 20]
    ↓
peek()
    ↓
20
    ↓
pop()
    ↓
20 removed
    ↓
[10]
`
                            }
                        }
                    },

                    {
                        header: "Common Errors",

                        examples: [

                            {
                                description: "Incorrectly using insert at the front",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
stack = []

stack.insert(0, "A")
stack.insert(0, "B")

print(stack.pop())
`,
                                        explanation: "Although this can represent LIFO behavior, mixing front insertion with another end convention can introduce unnecessary overhead and make the stack direction less clear."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
stack = []

stack.append("A")
stack.append("B")

print(stack.pop())
`,
                                        explanation: "Both operations use the list's end and clearly model the stack top."
                                    }
                                ]
                            },

                            {
                                description: "Accessing a nonexistent top",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
stack = []
print(stack[-1])
`,
                                        explanation: "Negative indexing does not magically create a top element; an empty list raises IndexError."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
stack = []

if stack:
    print(stack[-1])
else:
    print("Stack is empty.")
`,
                                        explanation: "The condition prevents invalid indexing."
                                    }
                                ]
                            }

                        ]
                    },
                    {
                        header: "References",

                        references: [
                            "Python Documentation - Data Structures: https://docs.python.org/3/tutorial/datastructures.html",
                            "Python Documentation - Built-in Types / list: https://docs.python.org/3/library/stdtypes.html#list",
                            "Python Documentation - typing: https://docs.python.org/3/library/typing.html",
                            "Python Documentation - Type Parameter Syntax: https://docs.python.org/3/reference/compound_stmts.html#generic-classes"
                        ]
                    }

                ]
            },

            {
                title: "3. Stack Implementation Using collections.deque",

                definitions: [
                    "Core Definition: collections.deque is a double-ended queue that can be used as a stack by inserting and removing elements from one end.",
                    "Technical Definition: Python's deque supports efficient append and pop operations at either end and is appropriate when an algorithm may need efficient operations on both ends.",
                    "Beginner-Friendly Explanation: A deque is like a container with two doors; for a stack, you can simply choose one door as the top."
                ],

                sublists: [
                    {
                        header: "Syntax",

                        syntax: {

                            codeExamples: [

                                {
                                    description: "Create a deque stack",
                                    code: `
from collections import deque

stack = deque()
`,
                                    explanations: [
                                        "deque is imported from collections.",
                                        "deque() constructs an empty double-ended queue.",
                                        "The variable stack will use the right side as its logical top."
                                    ]
                                },

                                {
                                    description: "Push and Pop",
                                    code: `
stack.append(value)
value = stack.pop()
`,
                                    explanations: [
                                        "append(value) adds to the right.",
                                        "pop() removes from the right.",
                                        "Using both on the same side provides LIFO behavior."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic deque Stack",

                                codeExample: {
                                    code: `from collections import deque\n
# Create an empty stack.\nstack = deque()\n
# Push items.\nstack.append("A")\nstack.append("B")\nstack.append("C")\n
# Show the current stack.\nprint(stack)\n
# Pop the top.\nprint(stack.pop())\n
# Show remaining values.\nprint(stack)`,
                                    explanations: [
                                        "The deque starts empty.",
                                        "append() adds A, B, and C to the right.",
                                        "C is therefore the logical top.",
                                        "pop() removes C from the right."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `deque(['A', 'B', 'C'])\nC\ndeque(['A', 'B'])`,
                                    explanations: [
                                        "The deque representation shows all elements.",
                                        "C is removed first because it is the newest element."
                                    ]
                                }
                            }, {
                                description: "Using deque for a Stack Class",
                                codeExample: {code: `from collections import deque

class Stack:
    def __init__(self):
        self._items = deque()

    def push(self, item):
        self._items.append(item)

    def pop(self):
        if not self._items:
            raise IndexError("pop from empty stack")
        return self._items.pop()

    def peek(self):
        if not self._items:
            raise IndexError("peek from empty stack")
        return self._items[-1]

    def is_empty(self):
        return not self._items


stack = Stack()

for value in [100, 200, 300]:
    stack.push(value)

print("Top:", stack.peek())
print("Pop:", stack.pop())
print("Pop:", stack.pop())`,
                                    explanations: [
                                        "deque is hidden behind a Stack interface.",
                                        "push and pop operate on the right side.",
                                        "300 is the first removed item.",
                                        "200 is the next removed item."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `\nTop: 300\nPop: 300\nPop: 200`,
                                    explanations: [
                                        "300 is the latest pushed element and therefore the top.",
                                        "After 300 is removed, 200 becomes the top."
                                    ]
                                }
                            }
                        ]
                    },

                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To create an explicit stack for graph traversal.",
                            "To implement algorithms that may later require efficient operations at both ends.",
                            "To manage parsing states where a deque may transition between stack-like and queue-like behavior.",
                            "To process work items in algorithms requiring flexible end operations."
                        ]
                    },
                    {
                        header: "Program Execution Flow",

                        example: {
                            outputExample: {
                                outputCode: `
deque()
  ↓
append(10)
  ↓
[10]
  ↓
append(20)
  ↓
[10, 20]
  ↓
append(30)
  ↓
[10, 20, 30]
  ↓
pop()
  ↓
30
  ↓
[10, 20]
`
                            }
                        }
                    },

                    {
                        header: "Common Errors",

                        examples: [

                            {
                                description: "Mixing the two ends unintentionally",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
from collections import deque

stack = deque()

stack.append(10)
stack.appendleft(20)

print(stack.pop())
`,
                                        explanation: "The implementation inserts items at different ends, so the logical definition of the stack top becomes inconsistent."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
from collections import deque

stack = deque()

stack.append(10)
stack.append(20)

print(stack.pop())
`,
                                        explanation: "All pushes and pops occur on the right side, preserving a clear LIFO convention."
                                    }
                                ]
                            },

                            {
                                description: "Confusing deque with a sorted or priority structure",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
from collections import deque

stack = deque([30, 10, 20])

# A deque does not automatically pop the smallest item.
print(stack.pop())
`,
                                        explanation: "deque implements ordered end operations; it is not a priority queue."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
from collections import deque

stack = deque([30, 10, 20])

# The rightmost item is the stack top.
print(stack.pop())
`,
                                        explanation: "The stack removes according to LIFO order, not numerical priority."
                                    }
                                ]
                            }

                        ]
                    },
                    {
                        header: "References",

                        references: [
                            "Python Documentation - collections.deque: https://docs.python.org/3/library/collections.html#collections.deque",
                            "Python Documentation - collections: https://docs.python.org/3/library/collections.html"
                        ]
                    }

                ]
            },

            {
                title: "4. Stack Implementation Using a Linked List",

                definitions: [
                    "Core Definition: A linked-list stack stores each stack element in a node containing data and a reference to another node, with the head node representing the stack top.",
                    "Technical Definition: A singly linked-list implementation supports push and pop by inserting and removing nodes at the head, avoiding the need to shift elements.",
                    "Beginner-Friendly Explanation: Instead of putting stack items in an array-like container, each item points to the next item, and the first node is treated as the top."
                ],

                sublists: [
                    {
                        header: "Syntax",

                        syntax: {

                            codeExamples: [

                                {
                                    description: "Node Structure",
                                    code: `
class Node:
    def __init__(self, data, next_node=None):
        self.data = data
        self.next = next_node
`,
                                    explanations: [
                                        "data stores the node value.",
                                        "next stores a reference to another node.",
                                        "None means there is currently no next node."
                                    ]
                                },

                                {
                                    description: "Push at Head",
                                    code: `
new_node = Node(value)
new_node.next = self.top
self.top = new_node
`,
                                    explanations: [
                                        "Create a node for the new value.",
                                        "Make the new node point to the current top.",
                                        "Move top to the new node.",
                                        "The new node becomes the most recently inserted element."
                                    ]
                                },

                                {
                                    description: "Pop from Head",
                                    code: `
value = self.top.data
self.top = self.top.next
return value
`,
                                    explanations: [
                                        "Read the value stored by the current top node.",
                                        "Advance top to the next node.",
                                        "Return the removed value."
                                    ]
                                }
                            ],
                        }
                    },

                    {
                        header: "Examples",

                        examples: [

                            {
                                description: "Complete Linked-List Stack",

                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data, next_node=None):
        # Store the value.
        self.data = data

        # Store the reference to the next node.
        self.next = next_node


class Stack:
    def __init__(self):
        # top refers to the first node.
        self.top = None

    def push(self, data):
        # Create a new node.
        new_node = Node(data)

        # Link it to the current top.
        new_node.next = self.top

        # Make it the new top.
        self.top = new_node

    def pop(self):
        # Reject removal from an empty stack.
        if self.top is None:
            raise IndexError("pop from empty stack")

        # Save the top value.
        value = self.top.data

        # Move top to the next node.
        self.top = self.top.next

        # Return the removed value.
        return value

    def peek(self):
        # Reject peeking at an empty stack.
        if self.top is None:
            raise IndexError("peek from empty stack")

        # Return the top value without removing it.
        return self.top.data


stack = Stack()

stack.push("A")
stack.push("B")
stack.push("C")

print("Peek:", stack.peek())
print("Pop:", stack.pop())
print("Pop:", stack.pop())
`,
                                    explanations: [
                                        "Node represents one linked-list element.",
                                        "top points to the first node in the stack.",
                                        "Each push creates a new node and links it to the previous top.",
                                        "Each pop moves top to the next node.",
                                        "The structure therefore maintains LIFO behavior."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
Peek: C
Pop: C
Pop: B
`,
                                    explanations: [
                                        "C is the latest pushed node.",
                                        "C is removed first.",
                                        "B becomes and is then removed as the next top."
                                    ]
                                }
                            },

                            {
                                description: "Visualizing the Linked Stack",

                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data, next_node=None):
        self.data = data
        self.next = next_node


top = Node("C")
top.next = Node("B")
top.next.next = Node("A")

current = top

while current is not None:
    print(current.data)
    current = current.next
`,
                                    explanations: [
                                        "The first node is C and therefore represents the top.",
                                        "C points to B.",
                                        "B points to A.",
                                        "The traversal follows links until None is reached."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
C
B
A
`,
                                    explanations: [
                                        "Traversal starts from the top node.",
                                        "Each next reference leads to the older item."
                                    ]
                                }
                            }

                        ]
                    },

                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To teach pointer/reference-based data structures.",
                            "To model systems where nodes are dynamically linked.",
                            "To build educational implementations without relying on Python's sequence abstractions.",
                            "To demonstrate how stack behavior can be composed from a linked-list primitive."
                        ]
                    },
                    {
                        header: "Program Execution Flow",

                        example: {
                            outputExample: {
                                outputCode: `
Initial:
top → None

push(A):
top → [A] → None

push(B):
top → [B] → [A] → None

push(C):
top → [C] → [B] → [A] → None

pop():
returns C
top → [B] → [A] → None
`
                            }
                        }
                    },

                    {
                        header: "Common Errors",

                        examples: [

                            {
                                description: "Losing the remaining linked list",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
def pop(self):
    value = self.top.data
    self.top = None
    return value
`,
                                        explanation: "Setting top to None discards access to every remaining node instead of advancing to the next node."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
def pop(self):
    value = self.top.data
    self.top = self.top.next
    return value
`,
                                        explanation: "Advancing top preserves access to the remaining chain."
                                    }
                                ]
                            },

                            {
                                description: "Dereferencing an empty top",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
def pop(self):
    return self.top.data
`,
                                        explanation: "When top is None, accessing .data causes AttributeError."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
def pop(self):
    if self.top is None:
        raise IndexError("pop from empty stack")

    value = self.top.data
    self.top = self.top.next
    return value
`,
                                        explanation: "The empty state is checked before dereferencing the node."
                                    }
                                ]
                            }

                        ]
                    },
                    {
                        header: "References",

                        references: [
                            "MIT OpenCourseWare - Stacks and Data Structures: https://ocw.mit.edu/courses/6-087-practical-programming-in-c-january-iap-2010/02aef29b821a0258e53ba95a6482079f_MIT6_087IAP10_lec08.pdf",
                            "MIT OpenCourseWare - Introduction to Algorithms: https://live.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf"
                        ]
                    }

                ]
            },

            {
                title: "5. Stack Operations and Time/Space Complexity",

                definitions: [
                    "Core Definition: Stack operations are the fundamental actions performed on a stack, especially push, pop, peek, is_empty, and size.",
                    "Technical Definition: A conventional stack implementation supports insertion and deletion at its top, with well-designed implementations providing O(1) time for push, pop, and peek.",
                    "Beginner-Friendly Explanation: The main things you do with a stack are add an item, remove the newest item, look at the newest item, and check how many items remain."
                ],

                sublists: [
                    {
                        header: "Syntax",

                        syntax: {

                            codeExamples: [

                                {
                                    description: "Complexity Table Representation",
                                    code: `
push(item)      # O(1) amortized with Python list
pop()           # O(1)
peek()          # O(1)
is_empty()      # O(1)
size()          # O(1)
traverse()      # O(n)
`,
                                    explanations: [
                                        "push and pop at the end are constant-time operations in the usual amortized analysis for Python lists.",
                                        "peek accesses one element.",
                                        "Checking emptiness is constant time.",
                                        "len is constant-time for Python's built-in list/deque size information.",
                                        "Traversing all n elements is linear."
                                    ]
                                }
                            ],
                        }
                    },

                    {
                        header: "Examples",

                        examples: [

                            {
                                description: "Measuring Stack Operation Counts",

                                codeExample: {
                                    code: `
stack = []

operations = 0

for number in range(1, 6):
    stack.append(number)
    operations += 1

while stack:
    stack.pop()
    operations += 1

print("Operations:", operations)
`,
                                    explanations: [
                                        "Five pushes are performed.",
                                        "Five pops are performed.",
                                        "The algorithm therefore executes ten explicit stack operations.",
                                        "Each operation is conceptually constant-time for the chosen end of a Python list."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
Operations: 10
`,
                                    explanations: [
                                        "There are five push operations and five pop operations."
                                    ]
                                }
                            },

                            {
                                description: "Comparing Efficient End Removal with Front Removal",

                                codeExample: {
                                    code: `
# Stack-style removal.
stack = [1, 2, 3]
print(stack.pop())

# Front removal.
queue_like = [1, 2, 3]
print(queue_like.pop(0))
`,
                                    explanations: [
                                        "The first pop removes the final element.",
                                        "The second operation removes the first element.",
                                        "Front removal requires shifting later elements and is therefore not the preferred stack operation."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
3
1
`,
                                    explanations: [
                                        "The stack-style operation removes 3.",
                                        "The front operation removes 1."
                                    ]
                                }
                            }

                        ]
                    },

                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To select between list and deque based on operation requirements.",
                            "To estimate whether an algorithm will scale to large input sizes.",
                            "To justify an implementation choice in academic algorithm analysis.",
                            "To identify bottlenecks caused by inappropriate list-end operations."
                        ]
                    },
                    {
                        header: "Program Execution Flow",

                        example: {
                            outputExample: {
                                outputCode: `
Input size n
   ↓
Create stack
   ↓
n pushes
   ↓
Process top
   ↓
n pops
   ↓
Stack empty
   ↓
Total stack storage: O(n)
Typical push/pop/peek: O(1)
`
                            }
                        }
                    },

                    {
                        header: "Common Errors",

                        examples: [

                            {
                                description: "Calling front deletion O(1)",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
items = [1, 2, 3, 4]
items.pop(0)  # Claimed as O(1)
`,
                                        explanation: "Front deletion can require shifting the remaining list elements, so it is not the appropriate constant-time stack removal operation."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
items = [1, 2, 3, 4]
items.pop()   # Stack-style end removal
`,
                                        explanation: "Removing from the list's end is the natural stack operation."
                                    }
                                ]
                            }

                        ]
                    },
                    {
                        header: "References",

                        references: [
                            "Python Documentation - Data Structures: https://docs.python.org/3/tutorial/datastructures.html",
                            "Python Documentation - collections.deque: https://docs.python.org/3/library/collections.html#collections.deque",
                            "MIT OpenCourseWare - Introduction to Algorithms: https://live.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf"
                        ]
                    }

                ]
            },

            {
                title: "6. Stack Applications",

                definitions: [
                    "Core Definition: Stack applications are algorithms and systems that naturally require the most recently created or processed state to be handled first.",
                    "Technical Definition: LIFO semantics make stacks particularly appropriate for nested structures, reverse-order processing, state restoration, expression parsing, DFS, backtracking, and monotonic nearest-element algorithms.",
                    "Beginner-Friendly Explanation: Whenever the newest unfinished task must be handled before older unfinished tasks, a stack is often a natural choice."
                ],

                sublists: [
                    {
                        header: "Syntax",

                        syntax: {

                            codeExamples: [

                                {
                                    description: "Balanced Parentheses Pattern",
                                    code: `
for char in expression:
    if char == "(":
        stack.append(char)
    elif char == ")":
        if not stack:
            return False
        stack.pop()

return not stack
`,
                                    explanations: [
                                        "Opening parentheses are pushed.",
                                        "A closing parenthesis must match the most recent unmatched opening parenthesis.",
                                        "A closing parenthesis with an empty stack indicates an unmatched closer.",
                                        "A final empty stack indicates that all opening parentheses were matched."
                                    ]
                                },

                                {
                                    description: "Explicit DFS Pattern",
                                    code: `
stack = [start]
visited = set()

while stack:
    node = stack.pop()

    if node in visited:
        continue

    visited.add(node)

    for neighbor in graph[node]:
        if neighbor not in visited:
            stack.append(neighbor)
`,
                                    explanations: [
                                        "The start node is initially placed on the stack.",
                                        "The newest pending node is processed first.",
                                        "visited prevents repeated processing.",
                                        "Neighbors are pushed for later traversal."
                                    ]
                                }
                            ],
                        }
                    },

                    {
                        header: "Examples",

                        examples: [

                            {
                                description: "Balanced Parentheses Checker",

                                codeExample: {
                                    code: `
def is_balanced(text):
    stack = []

    # Examine each character.
    for char in text:
        if char == "(":
            # Store every opening parenthesis.
            stack.append(char)

        elif char == ")":
            # A closing parenthesis requires an opening match.
            if not stack:
                return False

            # Remove the most recent opening parenthesis.
            stack.pop()

    # Balanced means no opening delimiters remain.
    return not stack


tests = ["(A + B)", "((A + B)", "(A + B))"]

for text in tests:
    print(text, "=>", is_balanced(text))
`,
                                    explanations: [
                                        "Each opening parenthesis is pushed.",
                                        "Each closing parenthesis removes the most recent opening parenthesis.",
                                        "An early closing parenthesis produces False.",
                                        "The final stack must be empty for a balanced expression."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
(A + B) => True
((A + B) => False
(A + B)) => False
`,
                                    explanations: [
                                        "The first expression has matching parentheses.",
                                        "The second has one unmatched opening parenthesis.",
                                        "The third has one extra closing parenthesis."
                                    ]
                                }
                            },

                            {
                                description: "Iterative Depth-First Search",

                                codeExample: {
                                    code: `
graph = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["E"],
    "D": [],
    "E": []
}

stack = ["A"]
visited = set()
order = []

while stack:
    node = stack.pop()

    if node in visited:
        continue

    visited.add(node)
    order.append(node)

    # Reverse for a predictable traversal order.
    for neighbor in reversed(graph[node]):
        if neighbor not in visited:
            stack.append(neighbor)

print(order)
`,
                                    explanations: [
                                        "A is initially on the stack.",
                                        "A is processed first.",
                                        "Its neighbors B and C are pushed.",
                                        "B is processed before C because of the chosen push order.",
                                        "D is processed before returning to C.",
                                        "The stack controls which pending node is visited next."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
['A', 'B', 'D', 'C', 'E']
`,
                                    explanations: [
                                        "The exact DFS order depends on the neighbor ordering used in the graph and push loop.",
                                        "Reversing the neighbor iteration makes the demonstrated order deterministic for this example."
                                    ]
                                }
                            },

                            {
                                description: "Undo Stack",

                                codeExample: {
                                    code: `
undo_stack = []

def record_action(action):
    # Save the newest action.
    undo_stack.append(action)


def undo():
    # Return None when there is nothing to undo.
    if not undo_stack:
        return None

    # Remove the most recent action.
    return undo_stack.pop()


record_action("Typed Hello")
record_action("Typed World")
record_action("Applied Bold")

print("Undo:", undo())
print("Undo:", undo())
print("Remaining:", undo_stack)
`,
                                    explanations: [
                                        "Every completed action is pushed onto the undo stack.",
                                        "The most recent action is popped first.",
                                        "Applied Bold is therefore undone before Typed World.",
                                        "Typed Hello remains after two undo operations."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
Undo: Applied Bold
Undo: Typed World
Remaining: ['Typed Hello']
`,
                                    explanations: [
                                        "The output follows reverse chronological order."
                                    ]
                                }
                            }

                        ]
                    },

                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To validate balanced HTML/XML-like delimiters and programming-language parentheses.",
                            "To implement browser backtracking and undo mechanisms.",
                            "To perform depth-first graph and tree traversal.",
                            "To support compiler/parser processing.",
                            "To solve maze and puzzle backtracking.",
                            "To implement monotonic-stack solutions for stock-span and next-greater-element problems."
                        ]
                    },
                    {
                        header: "Program Execution Flow",

                        example: {
                            outputExample: {
                                outputCode: `
Problem state
    ↓
Push initial state
    ↓
Pop newest pending state
    ↓
Process state
    ↓
Generate new states
    ↓
Push new states
    ↓
Repeat
    ↓
Stack empty or goal found
    ↓
Return result
`
                            }
                        }
                    },

                    {
                        header: "Common Errors",

                        examples: [

                            {
                                description: "Forgetting to check for an empty stack",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
while stack:
    item = stack.pop()

print(stack.pop())
`,
                                        explanation: "The while loop empties the stack, so the final pop operates on an empty stack."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
while stack:
    item = stack.pop()

if stack:
    print(stack.pop())
else:
    print("No remaining item.")
`,
                                        explanation: "The code checks the state before performing a second removal."
                                    }
                                ]
                            },

                            {
                                description: "Using a stack when FIFO behavior is required",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
stack = ["A", "B", "C"]

while stack:
    print(stack.pop())
`,
                                        explanation: "This deliberately produces LIFO behavior and therefore does not implement a FIFO traversal."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
from collections import deque

queue = deque(["A", "B", "C"])

while queue:
    print(queue.popleft())
`,
                                        explanation: "popleft() removes the oldest item first, giving FIFO behavior appropriate for queue-based processing."
                                    }
                                ]
                            }

                        ]
                    },
                    {
                        header: "References",

                        references: [
                            "MIT OpenCourseWare - Introduction to Algorithms: https://live.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf",
                            "MIT OpenCourseWare - Stacks: https://ocw.mit.edu/courses/6-087-practical-programming-in-c-january-iap-2010/02aef29b821a0258e53ba95a6482079f_MIT6_087IAP10_lec08.pdf"
                        ]
                    }

                ]
            },

            {
                title: "7. Monotonic Stack",

                definitions: [
                    "Core Definition: A Monotonic Stack is a specialized stack maintained so that its stored elements remain monotonically increasing or decreasing according to a defined invariant.",
                    "Technical Definition: A monotonic stack combines LIFO processing with an invariant that causes obsolete candidate elements to be removed while scanning input, enabling many nearest-greater, nearest-smaller, stock-span, and histogram problems to be solved in linear time.",
                    "Beginner-Friendly Explanation: Instead of keeping everything, a monotonic stack removes values that can no longer be useful, leaving only candidates that satisfy an increasing or decreasing pattern."
                ],

                sublists: [
                    {
                        header: "Syntax",

                        syntax: {

                            codeExamples: [

                                {
                                    description: "Next Greater Element Pattern",
                                    code: `
stack = []
result = [-1] * len(values)

for i, value in enumerate(values):
    while stack and values[stack[-1]] < value:
        previous = stack.pop()
        result[previous] = value

    stack.append(i)
`,
                                    explanations: [
                                        "The stack stores indices whose next greater element has not yet been found.",
                                        "When the current value is greater than the candidate at the top, that candidate has found its next greater element.",
                                        "The candidate is popped and assigned the current value.",
                                        "The current index is then added as a future candidate."
                                    ]
                                }
                            ],
                        }
                    },

                    {
                        header: "Examples",

                        examples: [

                            {
                                description: "Next Greater Element",

                                codeExample: {
                                    code: `
def next_greater(values):
    # Result defaults to -1 when no greater value exists.
    result = [-1] * len(values)

    # Store indices whose next greater value is unknown.
    stack = []

    for i, value in enumerate(values):

        # Resolve smaller candidates.
        while stack and values[stack[-1]] < value:
            previous = stack.pop()
            result[previous] = value

        # Current value becomes a candidate.
        stack.append(i)

    return result


values = [2, 1, 2, 4, 3]

print(next_greater(values))
`,
                                    explanations: [
                                        "The algorithm scans the list once.",
                                        "Indices remain on the stack while no greater value has appeared.",
                                        "A larger current value resolves smaller previous candidates.",
                                        "Unresolved candidates remain -1 after the scan.",
                                        "Each index is pushed once and popped at most once."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
[4, 2, 4, -1, -1]
`,
                                    explanations: [
                                        "2 has next greater value 4.",
                                        "1 has next greater value 2.",
                                        "The second 2 has next greater value 4.",
                                        "4 has no greater value to its right.",
                                        "3 has no greater value to its right."
                                    ]
                                }
                            },

                            {
                                description: "Stock Span",

                                codeExample: {
                                    code: `
def stock_span(prices):
    spans = [0] * len(prices)
    stack = []

    for i, price in enumerate(prices):

        # Remove previous prices that are smaller
        # or equal to today's price.
        while stack and prices[stack[-1]] <= price:
            stack.pop()

        # If no greater price remains, span reaches to day 0.
        if not stack:
            spans[i] = i + 1
        else:
            spans[i] = i - stack[-1]

        # Keep today's index as a candidate.
        stack.append(i)

    return spans


prices = [100, 80, 60, 70, 60, 75, 85]

print(stock_span(prices))
`,
                                    explanations: [
                                        "The stack maintains indices of useful previous prices.",
                                        "Prices that are less than or equal to today's price cannot remain useful for the next span calculation.",
                                        "The closest remaining greater price determines the boundary.",
                                        "The resulting spans count consecutive previous days with prices less than or equal to today's price."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
[1, 1, 1, 2, 1, 4, 6]
`,
                                    explanations: [
                                        "The span for 75 is 4 because 75 is greater than 60, 70, and 60, but the earlier 80 stops the span.",
                                        "The span for 85 is 6 because all six preceding prices are less than or equal to 85."
                                    ]
                                }
                            }

                        ]
                    },

                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To identify the next larger stock price.",
                            "To calculate stock spans in financial time-series processing.",
                            "To solve largest-rectangle-in-histogram problems.",
                            "To determine nearest taller or shorter elements in arrays.",
                            "To process range-boundary problems in competitive programming and algorithmic systems."
                        ]
                    },
                    {
                        header: "Program Execution Flow",

                        example: {
                            outputExample: {
                                outputCode: `
Current value
    ↓
Check stack
    ↓
Does current value invalidate top candidate?
    ├── Yes → Pop candidate → Resolve answer → Check again
    └── No
    ↓
Push current candidate
    ↓
Continue scan
`
                            }
                        }
                    },

                    {
                        header: "Common Errors",

                        examples: [

                            {
                                description: "Choosing the wrong comparison operator",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
while stack and values[stack[-1]] <= value:
    previous = stack.pop()
`,
                                        explanation: "This removes equal candidates. That may be incorrect when duplicate values should remain valid candidates for the specific problem."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
while stack and values[stack[-1]] < value:
    previous = stack.pop()
`,
                                        explanation: "This keeps equal values on the stack, which is correct for the demonstrated next-strictly-greater-element definition."
                                    }
                                ]
                            },

                            {
                                description: "Storing values when indices are required",

                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
stack.append(value)
`,
                                        explanation: "If the result requires the position or distance to the candidate, storing only the value loses the original index."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
stack.append(i)
`,
                                        explanation: "The index allows the algorithm to recover the original position and calculate distances."
                                    }
                                ]
                            }

                        ]
                    },
                    {
                        header: "References",

                        references: [
                            "MIT OpenCourseWare - Introduction to Algorithms: https://live.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf",
                            "Python Documentation - Built-in Data Structures: https://docs.python.org/3/tutorial/datastructures.html"
                        ]
                    }

                ]
            },

            {
                title: "8. Python Stack Best-Practice Reference and Complexity Summary",

                definitions: [
                    "Core Definition: Stack best practices are implementation and algorithm-design guidelines that preserve LIFO semantics, correctness, efficiency, clarity, and maintainability.",
                    "Technical Definition: A practical Python stack should use a container and endpoint whose required stack operations have appropriate complexity while exposing a clear abstraction for client code.",
                    "Beginner-Friendly Explanation: Use a simple container, always treat the same side as the top, check empty cases, and choose the implementation that matches what your program actually needs."
                ],

                sublists: [
                    {
                        header: "Syntax",

                        syntax: {

                            codeExamples: [

                                {
                                    description: "Recommended Basic Stack",
                                    code: `stack = []

stack.append(item)   # push
top = stack[-1]      # peek
item = stack.pop()   # pop
empty = not stack    # is_empty
size = len(stack)    # size`,
                                    explanations: [
                                        "This is the simplest standard Python stack representation.",
                                        "append performs the insertion at the end.",
                                        "[-1] accesses the top without removing it.",
                                        "pop removes and returns the top.",
                                        "not stack checks whether there are zero elements.",
                                        "len gives the stack size."
                                    ]
                                },

                                {
                                    description: "Recommended Deque Alternative",
                                    code: `from collections import deque

stack = deque()

stack.append(item)
top = stack[-1]
item = stack.pop()`,
                                    explanations: [
                                        "deque provides double-ended operations.",
                                        "The right end is selected as the stack top.",
                                        "append and pop at the same end provide stack behavior."
                                    ]
                                }
                            ],
                        }
                    },

                    {
                        header: "Examples",

                        examples: [

                            {
                                description: "Implementation Comparison",

                                codeExample: {
                                    code: `
from collections import deque

# List-based stack.
list_stack = []
list_stack.append(1)
list_stack.append(2)

# Deque-based stack.
deque_stack = deque()
deque_stack.append(1)
deque_stack.append(2)

print(list_stack.pop())
print(deque_stack.pop())
`,
                                    explanations: [
                                        "Both structures use the same logical top: the right/end side.",
                                        "Both therefore return 2 first.",
                                        "The appropriate choice depends on the wider requirements of the application."
                                    ]
                                },

                                outputExample: {
                                    outputCode: `
2
2
`,
                                    explanations: [
                                        "Both implementations obey LIFO semantics."
                                    ]
                                }
                            },

                            {
                                description: "Full Practical Stack API",

                                codeExample: {
                                    code: `class Stack:
    def __init__(self):
        self._items = []

    def push(self, item):
        self._items.append(item)

    def pop(self):
        if not self._items:
            raise IndexError("pop from empty stack")
        return self._items.pop()

    def peek(self):
        if not self._items:
            raise IndexError("peek from empty stack")
        return self._items[-1]

    def is_empty(self):
        return not self._items

    def size(self):
        return len(self._items)


stack = Stack()

stack.push("A")
stack.push("B")

print("Size:", stack.size())
print("Peek:", stack.peek())
print("Pop:", stack.pop())
print("Size:", stack.size())`,
                                    explanations: [
                                        "The private _items list stores the data.",
                                        "push adds to the end.",
                                        "pop validates and removes.",
                                        "peek validates and reads without removal.",
                                        "is_empty returns the current state.",
                                        "size reports the number of elements."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Size: 2\nPeek: B\nPop: B\nSize: 1`,
                                    explanations: ["Two elements are initially stored.","B is the top.","B is removed first.","A remains, so the final size is one."]
                                }
                            }

                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To build production Python utilities that require LIFO behavior.",
                            "To implement algorithmic interview and academic exercises.",
                            "To support graph and tree traversal.",
                            "To implement parser and expression-processing routines.",
                            "To provide undo/redo and backtracking mechanisms."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation - Data Structures: https://docs.python.org/3/tutorial/datastructures.html",
                            "Python Documentation - collections.deque: https://docs.python.org/3/library/collections.html#collections.deque",
                            "Python Documentation - typing: https://docs.python.org/3/library/typing.html",
                            "MIT OpenCourseWare - Introduction to Algorithms: https://live.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf",
                            "MIT OpenCourseWare - Stacks: https://ocw.mit.edu/courses/6-087-practical-programming-in-c-january-iap-2010/02aef29b821a0258e53ba95a6482079f_MIT6_087IAP10_lec08.pdf"
                        ]
                    }

                ]
            }
        ]
    }
]