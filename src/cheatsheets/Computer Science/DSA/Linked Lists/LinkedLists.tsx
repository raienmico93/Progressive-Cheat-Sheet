import { type Components } from "../../../../components/Documentation"

export const DSALinkedLists: Components[] = [
    {
        title: "DSA Linked Lists",
        definitions: [
            "Core Definition: A linked list is a linear data structure composed of nodes, where each node stores data and one or more references to other nodes.",
            "Technical Definition: A linked list represents a sequence of dynamically connected nodes in which logical order is determined by links between nodes rather than by contiguous memory locations. In a singly linked list, each node normally contains a data field and a reference to the next node.",
            "Beginner-Friendly Explanation: A linked list is like a chain of boxes. Each box contains a value and information telling the program where the next box is located."
        ],
        lists: [
            {
                title: "1. Node Structure",
                definitions: [
                    "Core Definition: A node is the fundamental building block of a linked list.",
                    "Technical Definition: A linked-list node is an object containing a data field and one or more reference fields used to establish connections with other nodes.",
                    "Beginner-Friendly Explanation: A node is one box in the chain. It stores the actual value and a connection to another box."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic Node class using a constructor.",
                                    code: `
class Node:
    def __init__(self, data):
        # Store the value carried by this node.
        self.data = data

        # Initially, this node does not point to another node.
        self.next = None
                                    `.trim(),
                                    explanations: [
                                        "class Node defines a reusable node type.",
                                        "__init__ executes when a Node is created.",
                                        "self.data stores the node's payload.",
                                        "self.next stores the reference to the next node.",
                                        "None means that no next node currently exists."
                                    ]
                                },
                                {
                                    description: "Creating and connecting individual nodes.",
                                    code: `
first = Node(10)
second = Node(20)

# Connect the first node to the second node.
first.next = second

print(first.data)
print(first.next.data)
                                    `.trim(),
                                    explanations: [
                                        "first and second are separate Node objects.",
                                        "first.next = second creates the link.",
                                        "first.next.data accesses the second node's stored value through the link."
                                    ]
                                },
                                {
                                    description: "Using a dataclass for a compact educational node definition.",
                                    code: `
from dataclasses import dataclass
from typing import Optional


@dataclass
class Node:
    data: int
    next: Optional["Node"] = None
                                    `.trim(),
                                    explanations: [
                                        "@dataclass automatically provides common methods such as a useful representation and initialization behavior.",
                                        "data represents the payload.",
                                        "next is optionally another Node.",
                                        "The forward reference string allows the class to refer to itself."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Creating a simple chain of three nodes.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        # Store the node value.
        self.data = data

        # Store a reference to the next node.
        self.next = None


# Create three independent nodes.
first = Node(10)
second = Node(20)
third = Node(30)

# Connect the nodes.
first.next = second
second.next = third

# Print the chain manually.
print(first.data)
print(first.next.data)
print(first.next.next.data)
                                    `.trim(),
                                    explanations: [
                                        "Three nodes are created independently.",
                                        "The first points to the second.",
                                        "The second points to the third.",
                                        "The third still has next = None."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
10
20
30
                                    `.trim(),
                                    explanations: [
                                        "The first access reads the first node.",
                                        "The second access follows one reference.",
                                        "The third access follows two references."
                                    ]
                                }
                            },
                            {
                                description: "Detecting the end of a chain.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


node = Node("A")

print(node.next is None)
                                    `.trim(),
                                    explanations: [
                                        "A newly created node has no successor.",
                                        "The expression checks whether next is None."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
True
                                    `.trim(),
                                    explanations: [
                                        "True confirms that the node is currently the final node."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To represent one element in an undo-history chain.",
                            "To represent one neighboring item in an adjacency list.",
                            "To store sequential records where each record explicitly links to another record."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Node(10)
   |
   v
Node(20)
   |
   v
Node(30)
   |
   v
None
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Trying to access a missing node.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
node = Node(10)
print(node.next.data)
                                        `.trim(),
                                        explanation: "node.next is None, so accessing .data on it raises AttributeError."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
node = Node(10)

if node.next is not None:
    print(node.next.data)
else:
    print("No next node")
                                        `.trim(),
                                        explanation: "The code verifies that a successor exists before dereferencing it."
                                    }
                                ]
                            },
                            {
                                description: "Accidentally creating a self-loop.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
node = Node(10)
node.next = node
                                        `.trim(),
                                        explanation: "The node now points to itself, creating a cycle."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
node = Node(10)
node.next = None
                                        `.trim(),
                                        explanation: "The node correctly represents the end of a non-circular list."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — Classes and Objects",
                            "Python Documentation — Data Structures",
                            "MIT OpenCourseWare — Linked Lists and Data Structures"
                        ]
                    }
                ]
            },

            {
                title: "2. Singly Linked List",
                definitions: [
                    "Core Definition: A singly linked list is a sequence of nodes in which each node contains data and a reference to the next node.",
                    "Technical Definition: A singly linked list maintains a directed linear chain represented by a head reference, where traversal proceeds from each node to its next reference and terminates at None.",
                    "Beginner-Friendly Explanation: A singly linked list is a one-way chain: you can move from the first node to the second, then the third, but each node only tells you where the next node is."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Minimal singly linked list structure.",
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


class SinglyLinkedList:
    def __init__(self):
        # The head points to the first node.
        self.head = None
                                    `.trim(),
                                    explanations: [
                                        "Node represents one element.",
                                        "SinglyLinkedList represents the complete sequence.",
                                        "head identifies where traversal starts.",
                                        "None represents an empty list."
                                    ]
                                },
                                {
                                    description: "Adding a node at the front.",
                                    code: `
def prepend(self, data):
    # Create the new node.
    new_node = Node(data)

    # Make it point to the current first node.
    new_node.next = self.head

    # Make the new node the new first node.
    self.head = new_node
                                    `.trim(),
                                    explanations: [
                                        "The new node stores the value.",
                                        "Its next reference preserves the previous chain.",
                                        "head is updated only after the old chain is preserved."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Building and displaying a singly linked list.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


class SinglyLinkedList:
    def __init__(self):
        self.head = None

    def prepend(self, data):
        # Create the new node.
        new_node = Node(data)

        # Link the new node to the current head.
        new_node.next = self.head

        # Update the head.
        self.head = new_node

    def display(self):
        # Start traversal at the head.
        current = self.head

        # Continue until the end of the list.
        while current is not None:
            print(current.data, end=" -> ")
            current = current.next

        # Mark the end of the list.
        print("None")


linked_list = SinglyLinkedList()

linked_list.prepend(30)
linked_list.prepend(20)
linked_list.prepend(10)

linked_list.display()
                                    `.trim(),
                                    explanations: [
                                        "30 is inserted first.",
                                        "20 is inserted before 30.",
                                        "10 is inserted before 20.",
                                        "The final head is therefore 10."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
10 -> 20 -> 30 -> None
                                    `.trim(),
                                    explanations: [
                                        "Each insertion at the front places the newest value before the previous first node."
                                    ]
                                }
                            },
                            {
                                description: "Using a tail reference for efficient append.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


class SinglyLinkedList:
    def __init__(self):
        self.head = None
        self.tail = None

    def append(self, data):
        # Create the new node.
        new_node = Node(data)

        # Handle the empty-list case.
        if self.head is None:
            self.head = new_node
            self.tail = new_node
            return

        # Attach the node after the current tail.
        self.tail.next = new_node

        # Move the tail reference.
        self.tail = new_node

    def display(self):
        current = self.head

        while current is not None:
            print(current.data, end=" -> ")
            current = current.next

        print("None")


linked_list = SinglyLinkedList()

linked_list.append(10)
linked_list.append(20)
linked_list.append(30)

linked_list.display()
                                    `.trim(),
                                    explanations: [
                                        "The first insertion initializes both head and tail.",
                                        "Later insertions connect the new node directly after tail.",
                                        "Updating tail makes future append operations O(1)."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
10 -> 20 -> 30 -> None
                                    `.trim(),
                                    explanations: [
                                        "All appended nodes appear in insertion order."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To implement a stack where new elements are inserted at the head.",
                            "To represent graph adjacency lists.",
                            "To represent a sequence of dynamically allocated records.",
                            "To build simple queue implementations when a tail reference is maintained."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
head
 |
 v
[10 | next] -> [20 | next] -> [30 | None]
                                     
Traversal:
10 → 20 → 30 → stop
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Losing the existing chain during prepend.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
self.head = new_node
new_node.next = self.head
                                        `.trim(),
                                        explanation: "After head is replaced, new_node.next points back to new_node instead of the old head."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
new_node.next = self.head
self.head = new_node
                                        `.trim(),
                                        explanation: "The old head is saved inside new_node.next before head is changed."
                                    }
                                ]
                            },
                            {
                                description: "Incorrectly updating tail.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
self.tail.next = new_node
                                        `.trim(),
                                        explanation: "The new tail reference itself is not updated."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
self.tail.next = new_node
self.tail = new_node
                                        `.trim(),
                                        explanation: "Both the previous tail link and the tail reference are updated."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Singly Linked Lists",
                            "Python Language Reference — Classes and Object Model"
                        ]
                    }
                ]
            },

            {
                title: "3. Traversal and Search",
                definitions: [
                    "Core Definition: Traversal is the process of visiting linked-list nodes sequentially; searching is the process of examining nodes until a target is found or the list ends.",
                    "Technical Definition: Linked-list traversal follows the next-reference relation from a starting node, normally head, while search applies a predicate or equality test to each visited node.",
                    "Beginner-Friendly Explanation: Start at the first node, look at it, move to the next node, and keep doing that until you find what you need or reach the end."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General iterative traversal.",
                                    code: `
current = head

while current is not None:
    # Process current.data here.
    current = current.next
                                    `.trim(),
                                    explanations: [
                                        "current begins at the first node.",
                                        "The loop processes one node at a time.",
                                        "current.next advances to the next node.",
                                        "The loop ends when current becomes None."
                                    ]
                                },
                                {
                                    description: "Searching for a value.",
                                    code: `
current = head

while current is not None:
    if current.data == target:
        return True

    current = current.next

return False
                                    `.trim(),
                                    explanations: [
                                        "Each node is compared against target.",
                                        "True is returned immediately when a match is found.",
                                        "False is returned after the entire list is exhausted."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Traversing and printing every node.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


first = Node(10)
second = Node(20)
third = Node(30)

first.next = second
second.next = third

current = first

while current is not None:
    print(current.data)
    current = current.next
                                    `.trim(),
                                    explanations: [
                                        "current visits first, second, and third.",
                                        "The final node points to None, ending the loop."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
10
20
30
                                    `.trim(),
                                    explanations: [
                                        "Every node is visited exactly once."
                                    ]
                                }
                            },
                            {
                                description: "Searching for a target.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


first = Node(10)
first.next = Node(20)
first.next.next = Node(30)

target = 20
current = first
found = False

while current is not None:
    if current.data == target:
        found = True
        break

    current = current.next

print("Found:", found)
                                    `.trim(),
                                    explanations: [
                                        "The search begins at 10.",
                                        "10 does not match.",
                                        "20 matches, so found becomes True and traversal stops."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Found: True
                                    `.trim(),
                                    explanations: [
                                        "The target appears in the second node."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To find a user record in a manually implemented linked structure.",
                            "To inspect every item in a linked queue.",
                            "To calculate statistics over a linked sequence."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
head
 ↓
[10] → compare
 ↓
[20] → compare → MATCH
 ↓
stop
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to advance current.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
while current is not None:
    print(current.data)
                                        `.trim(),
                                        explanation: "current never changes, so the loop remains on the same node forever."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
while current is not None:
    print(current.data)
    current = current.next
                                        `.trim(),
                                        explanation: "current advances to the next node on every iteration."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Linked Lists",
                            "Python Documentation — Control Flow Tools"
                        ]
                    }
                ]
            },

            {
                title: "4. Insertion Operations",
                definitions: [
                    "Core Definition: Linked-list insertion adds a new node to a specified position or relationship in the existing chain.",
                    "Technical Definition: Insertion modifies one or more link references so that a newly allocated node becomes part of the list while preserving connectivity among all affected nodes.",
                    "Beginner-Friendly Explanation: Inserting means adding a new box into the chain without breaking the rest of the chain."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Prepend operation.",
                                    code: `
new_node = Node(data)
new_node.next = head
head = new_node
                                    `.trim(),
                                    explanations: [
                                        "Create the node.",
                                        "Point it to the old head.",
                                        "Update head to the new node."
                                    ]
                                },
                                {
                                    description: "Insert after a known node.",
                                    code: `
new_node = Node(data)
new_node.next = current.next
current.next = new_node
                                    `.trim(),
                                    explanations: [
                                        "The new node first points to the node that originally followed current.",
                                        "current is then redirected to the new node.",
                                        "The original remaining chain is preserved."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Insert after a specified value.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


class SinglyLinkedList:
    def __init__(self):
        self.head = None

    def append(self, data):
        new_node = Node(data)

        if self.head is None:
            self.head = new_node
            return

        current = self.head

        while current.next is not None:
            current = current.next

        current.next = new_node

    def insert_after(self, target, data):
        current = self.head

        while current is not None:
            if current.data == target:
                new_node = Node(data)

                # Preserve the old successor.
                new_node.next = current.next

                # Connect target node to new node.
                current.next = new_node
                return True

            current = current.next

        return False

    def display(self):
        current = self.head

        while current is not None:
            print(current.data, end=" -> ")
            current = current.next

        print("None")


linked_list = SinglyLinkedList()

linked_list.append(10)
linked_list.append(20)
linked_list.append(30)

linked_list.insert_after(20, 25)

linked_list.display()
                                    `.trim(),
                                    explanations: [
                                        "The list initially contains 10, 20, and 30.",
                                        "20 is located by traversal.",
                                        "25 is connected between 20 and 30.",
                                        "The old successor 30 is preserved first."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
10 -> 20 -> 25 -> 30 -> None
                                    `.trim(),
                                    explanations: [
                                        "25 becomes the successor of 20 and the predecessor of 30."
                                    ]
                                }
                            },
                            {
                                description: "Prepending multiple values.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


head = None

for value in [30, 20, 10]:
    # Create the new node.
    new_node = Node(value)

    # Connect it to the current head.
    new_node.next = head

    # Make it the new head.
    head = new_node


current = head

while current is not None:
    print(current.data, end=" -> ")
    current = current.next

print("None")
                                    `.trim(),
                                    explanations: [
                                        "Every new node becomes the first node.",
                                        "Because insertion occurs at the front, the final order is the reverse of the input sequence."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
10 -> 20 -> 30 -> None
                                    `.trim(),
                                    explanations: [
                                        "The last value inserted, 10, becomes the head."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To add a recently accessed item to the front of a linked cache.",
                            "To add tasks to the beginning of a manually implemented work queue.",
                            "To insert an event between two linked timeline records."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Before:
A -> B -> C

Insert X after B:

B.next → X
X.next → C

After:
A -> B -> X -> C
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Overwriting the successor before preserving it.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
current.next = new_node
new_node.next = current.next
                                        `.trim(),
                                        explanation: "After current.next is changed, the original successor is lost; new_node.next then points to new_node itself."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
new_node.next = current.next
current.next = new_node
                                        `.trim(),
                                        explanation: "The original successor is preserved first."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Linked List Data Structures",
                            "MIT OpenCourseWare — Data Structures and Debugging"
                        ]
                    }
                ]
            },

            {
                title: "5. Deletion Operations",
                definitions: [
                    "Core Definition: Linked-list deletion removes a node from the chain by changing references so the removed node is no longer part of the sequence.",
                    "Technical Definition: Deletion in a linked list removes a node by redirecting one or more predecessor or boundary references to bypass the target node while preserving access to the remaining nodes.",
                    "Beginner-Friendly Explanation: Deleting means removing a box from the chain and connecting the box before it directly to the box after it."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Delete the head of a singly linked list.",
                                    code: `
if head is not None:
    head = head.next
                                    `.trim(),
                                    explanations: [
                                        "The old first node is bypassed.",
                                        "The second node becomes the new head.",
                                        "If the list had one node, head becomes None."
                                    ]
                                },
                                {
                                    description: "Delete a node after a known predecessor.",
                                    code: `
if previous.next is not None:
    previous.next = previous.next.next
                                    `.trim(),
                                    explanations: [
                                        "previous.next identifies the node being removed.",
                                        "The predecessor is redirected to the removed node's successor.",
                                        "The removed node is no longer reachable from the list."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Delete the first occurrence of a value.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


class SinglyLinkedList:
    def __init__(self):
        self.head = None

    def append(self, data):
        new_node = Node(data)

        if self.head is None:
            self.head = new_node
            return

        current = self.head

        while current.next is not None:
            current = current.next

        current.next = new_node

    def delete_value(self, value):
        # Handle an empty list.
        if self.head is None:
            return False

        # Handle deletion of the head.
        if self.head.data == value:
            self.head = self.head.next
            return True

        # Search for the predecessor.
        current = self.head

        while current.next is not None:
            if current.next.data == value:
                current.next = current.next.next
                return True

            current = current.next

        return False

    def display(self):
        current = self.head

        while current is not None:
            print(current.data, end=" -> ")
            current = current.next

        print("None")


linked_list = SinglyLinkedList()

for value in [10, 20, 30, 40]:
    linked_list.append(value)

linked_list.delete_value(30)
linked_list.display()
                                    `.trim(),
                                    explanations: [
                                        "The method first handles the empty-list case.",
                                        "The head requires special treatment.",
                                        "For other nodes, the algorithm searches for the predecessor.",
                                        "The predecessor's next is redirected around the matching node."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
10 -> 20 -> 40 -> None
                                    `.trim(),
                                    explanations: [
                                        "30 is bypassed, so 20 now points directly to 40."
                                    ]
                                }
                            },
                            {
                                description: "Deleting the head repeatedly.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


head = Node(10)
head.next = Node(20)
head.next.next = Node(30)

while head is not None:
    print("Removing:", head.data)
    head = head.next

print("List is empty:", head is None)
                                    `.trim(),
                                    explanations: [
                                        "Each iteration moves head to the next node.",
                                        "Eventually head becomes None."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Removing: 10
Removing: 20
Removing: 30
List is empty: True
                                    `.trim(),
                                    explanations: [
                                        "Each old head becomes unreachable from the list."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To remove completed tasks from a linked work queue.",
                            "To remove obsolete records from a manually managed chain.",
                            "To remove an item from a graph adjacency list implemented as linked nodes."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
10 -> 20 -> 30 -> 40
          |
       delete 30
          ↓
10 -> 20 ------> 40
          ↓
10 -> 20 -> 40
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Accessing next when the list is empty.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
if self.head.data == value:
    self.head = self.head.next
                                        `.trim(),
                                        explanation: "self.head may be None, causing AttributeError."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
if self.head is not None and self.head.data == value:
    self.head = self.head.next
                                        `.trim(),
                                        explanation: "The head is checked before its data is accessed."
                                    }
                                ]
                            },
                            {
                                description: "Deleting the target but forgetting its predecessor link.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
current = current.next
                                        `.trim(),
                                        explanation: "Changing the local traversal variable does not remove the node from the actual list."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
previous.next = current.next
                                        `.trim(),
                                        explanation: "The list structure itself is changed by updating the predecessor's link."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Linked List Data Structures",
                            "Python Documentation — Object References and Classes"
                        ]
                    }
                ]
            },

            {
                title: "6. Doubly Linked List",
                definitions: [
                    "Core Definition: A doubly linked list is a linked list whose nodes contain references to both the next and previous nodes.",
                    "Technical Definition: A doubly linked list maintains bidirectional adjacency, normally using prev and next references, enabling traversal in either direction and facilitating deletion when a target node is directly available.",
                    "Beginner-Friendly Explanation: A doubly linked list is a two-way chain. Every box knows both the box before it and the box after it."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Doubly linked node.",
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None
                                    `.trim(),
                                    explanations: [
                                        "data stores the payload.",
                                        "prev references the previous node.",
                                        "next references the next node.",
                                        "Boundary nodes use None."
                                    ]
                                },
                                {
                                    description: "Insert a node after a known node.",
                                    code: `
new_node.prev = current
new_node.next = current.next

if current.next is not None:
    current.next.prev = new_node

current.next = new_node
                                    `.trim(),
                                    explanations: [
                                        "new_node.prev points backward to current.",
                                        "new_node.next points forward to the old successor.",
                                        "The old successor is redirected backward to new_node.",
                                        "current is redirected forward to new_node."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Complete doubly linked list with append and forward traversal.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None


class DoublyLinkedList:
    def __init__(self):
        self.head = None
        self.tail = None

    def append(self, data):
        new_node = Node(data)

        if self.head is None:
            self.head = self.tail = new_node
            return

        new_node.prev = self.tail
        self.tail.next = new_node
        self.tail = new_node

    def display_forward(self):
        current = self.head

        while current is not None:
            print(current.data, end=" <-> ")
            current = current.next

        print("None")

    def display_backward(self):
        current = self.tail

        while current is not None:
            print(current.data, end=" <-> ")
            current = current.prev

        print("None")


linked_list = DoublyLinkedList()

for value in [10, 20, 30]:
    linked_list.append(value)

linked_list.display_forward()
linked_list.display_backward()
                                    `.trim(),
                                    explanations: [
                                        "append establishes both forward and backward links.",
                                        "Forward traversal uses next.",
                                        "Backward traversal uses prev."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
10 <-> 20 <-> 30 <-> None
30 <-> 20 <-> 10 <-> None
                                    `.trim(),
                                    explanations: [
                                        "The first line follows next from head.",
                                        "The second line follows prev from tail."
                                    ]
                                }
                            },
                            {
                                description: "Deleting a known node from a doubly linked list.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None


def delete_node(head, target):
    if target.prev is not None:
        target.prev.next = target.next
    else:
        head = target.next

    if target.next is not None:
        target.next.prev = target.prev

    target.prev = None
    target.next = None

    return head


first = Node(10)
second = Node(20)
third = Node(30)

first.next = second
second.prev = first

second.next = third
third.prev = second

head = first
head = delete_node(head, second)

current = head

while current is not None:
    print(current.data, end=" <-> ")
    current = current.next

print("None")
                                    `.trim(),
                                    explanations: [
                                        "Because the target's predecessor is directly available, no search for the predecessor is required.",
                                        "The predecessor is connected to the target's successor.",
                                        "The successor is connected back to the predecessor.",
                                        "The target's links are cleared after removal."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
10 <-> 30 <-> None
                                    `.trim(),
                                    explanations: [
                                        "The middle node is successfully bypassed in both directions."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To implement browser-style forward and backward navigation.",
                            "To implement a deque with efficient operations at both ends.",
                            "To model previous/next relationships in editors and media applications."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
None <- [10] <-> [20] <-> [30] -> None
          ^                    ^
         head                 tail

Forward:
10 → 20 → 30

Backward:
30 → 20 → 10
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Updating only one direction.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
current.next = new_node
                                        `.trim(),
                                        explanation: "The new node's prev and the old successor's prev may remain inconsistent."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
new_node.prev = current
new_node.next = current.next

if current.next is not None:
    current.next.prev = new_node

current.next = new_node
                                        `.trim(),
                                        explanation: "All affected forward and backward references are updated."
                                    }
                                ]
                            },
                            {
                                description: "Leaving a deleted node connected.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
target.prev.next = target.next
                                        `.trim(),
                                        explanation: "The removed node may still retain references to its neighbors."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
target.prev.next = target.next
target.next.prev = target.prev
target.prev = None
target.next = None
                                        `.trim(),
                                        explanation: "The chain is repaired in both directions and the target is detached."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Data Structures",
                            "MIT OpenCourseWare — Linked List Implementations"
                        ]
                    }
                ]
            },

            {
                title: "7. Circular Linked List",
                definitions: [
                    "Core Definition: A circular linked list is a linked list in which the last node links back to the first node instead of pointing to None.",
                    "Technical Definition: A circular linked list represents a cyclic successor relation in which repeated next traversal eventually returns to the starting node.",
                    "Beginner-Friendly Explanation: A circular linked list is a chain with no end. After the last node, you go back to the first node."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Creating a two-node circular list.",
                                    code: `
first = Node("A")
second = Node("B")

first.next = second
second.next = first
                                    `.trim(),
                                    explanations: [
                                        "The first node points to the second.",
                                        "The second points back to the first.",
                                        "The structure therefore forms a cycle."
                                    ]
                                },
                                {
                                    description: "Traversing exactly one cycle.",
                                    code: `
current = head

if current is not None:
    start = current

    while True:
        print(current.data)

        current = current.next

        if current is start:
            break
                                    `.trim(),
                                    explanations: [
                                        "The starting node is stored in start.",
                                        "The traversal intentionally stops when it returns to start.",
                                        "This avoids relying on None."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Circular traversal for exactly one round.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


first = Node("A")
second = Node("B")
third = Node("C")

first.next = second
second.next = third
third.next = first

head = first
current = head

while True:
    print(current.data, end=" -> ")
    current = current.next

    if current is head:
        break

print("back to head")
                                    `.trim(),
                                    explanations: [
                                        "Three nodes form a cycle.",
                                        "Traversal stops after current returns to head.",
                                        "The identity comparison prevents indefinite traversal."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
A -> B -> C -> back to head
                                    `.trim(),
                                    explanations: [
                                        "Exactly one complete cycle is printed."
                                    ]
                                }
                            },
                            {
                                description: "Round-robin processing.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


a = Node("Task A")
b = Node("Task B")
c = Node("Task C")

a.next = b
b.next = c
c.next = a

current = a

for _ in range(7):
    print(current.data)
    current = current.next
                                    `.trim(),
                                    explanations: [
                                        "The loop deliberately performs seven steps.",
                                        "The cyclic chain causes the tasks to repeat after C."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Task A
Task B
Task C
Task A
Task B
Task C
Task A
                                    `.trim(),
                                    explanations: [
                                        "The sequence repeats because the last node points back to the first."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To implement round-robin CPU or task scheduling models.",
                            "To represent repeated playlist sequencing.",
                            "To model turn-based systems where turns continually rotate."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
A → B → C
^       |
|_______|

Next after C is A.
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using None-based traversal.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
while current is not None:
    current = current.next
                                        `.trim(),
                                        explanation: "A valid circular list never reaches None, so this loop does not terminate."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
start = current

while True:
    current = current.next

    if current is start:
        break
                                        `.trim(),
                                        explanation: "The algorithm stops when it returns to the starting node."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Data Structures",
                            "MIT OpenCourseWare — Linked List Structures"
                        ]
                    }
                ]
            },

            {
                title: "8. Reversing a Linked List",
                definitions: [
                    "Core Definition: Reversing a linked list changes the direction of its links so that the sequence appears in the opposite order.",
                    "Technical Definition: Iterative singly linked-list reversal rewires each node's next reference to its predecessor while maintaining references to the unprocessed remainder of the original list.",
                    "Beginner-Friendly Explanation: Reversing a linked list turns A → B → C into C → B → A."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Iterative reversal.",
                                    code: `
prev = None
current = head

while current is not None:
    next_node = current.next
    current.next = prev
    prev = current
    current = next_node

head = prev
                                    `.trim(),
                                    explanations: [
                                        "next_node preserves the remainder before current.next is changed.",
                                        "current.next points backward to the already reversed region.",
                                        "prev advances to the node just processed.",
                                        "current advances to the saved remainder.",
                                        "prev becomes the new head."
                                    ]
                                },
                                {
                                    description: "Recursive conceptual structure.",
                                    code: `
def reverse(node):
    if node is None or node.next is None:
        return node

    new_head = reverse(node.next)

    node.next.next = node
    node.next = None

    return new_head
                                    `.trim(),
                                    explanations: [
                                        "The base case handles an empty or single-node list.",
                                        "The recursive call reverses the remainder.",
                                        "The current node is attached after its old successor.",
                                        "node.next = None prevents the old forward link from creating a cycle.",
                                        "The new head is propagated upward."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Iteratively reverse a linked list.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


def reverse(head):
    prev = None
    current = head

    while current is not None:
        # Preserve the remaining list.
        next_node = current.next

        # Reverse the current link.
        current.next = prev

        # Advance the reversed portion.
        prev = current

        # Advance the remaining portion.
        current = next_node

    # prev is now the new head.
    return prev


def display(head):
    current = head

    while current is not None:
        print(current.data, end=" -> ")
        current = current.next

    print("None")


head = Node(10)
head.next = Node(20)
head.next.next = Node(30)

display(head)

head = reverse(head)

display(head)
                                    `.trim(),
                                    explanations: [
                                        "The original list is 10 → 20 → 30.",
                                        "Links are reversed one node at a time.",
                                        "The final head becomes 30."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
10 -> 20 -> 30 -> None
30 -> 20 -> 10 -> None
                                    `.trim(),
                                    explanations: [
                                        "The second line confirms that every link now points in the opposite direction."
                                    ]
                                }
                            },
                            {
                                description: "Reversing an empty list.",
                                codeExample: {
                                    code: `
def reverse(head):
    prev = None
    current = head

    while current is not None:
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node

    return prev


head = None
head = reverse(head)

print(head)
                                    `.trim(),
                                    explanations: [
                                        "current is initially None, so the loop performs zero iterations.",
                                        "prev remains None."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
None
                                    `.trim(),
                                    explanations: [
                                        "An empty list remains empty after reversal."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To reverse a sequence of navigation states.",
                            "To process a linked stack in the opposite direction.",
                            "To solve algorithmic problems requiring a reversed linked sequence."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Initial:
10 -> 20 -> 30 -> None

Step 1:
10 -> None
20 -> 30

Step 2:
20 -> 10 -> None
30

Step 3:
30 -> 20 -> 10 -> None

New head = 30
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Failing to preserve the next node.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
current.next = prev
current = current.next
                                        `.trim(),
                                        explanation: "After reversing current.next, the original successor is lost."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
next_node = current.next
current.next = prev
current = next_node
                                        `.trim(),
                                        explanation: "The original successor is stored before the link is modified."
                                    }
                                ]
                            },
                            {
                                description: "Forgetting to return the new head.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
reverse(head)
print(head.data)
                                        `.trim(),
                                        explanation: "Reversal changes which node is the head; the caller must receive the new head."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
head = reverse(head)
print(head.data)
                                        `.trim(),
                                        explanation: "The returned new head is assigned back to head."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Data Structures",
                            "Python Documentation — Control Flow and Functions"
                        ]
                    }
                ]
            },

            {
                title: "9. Finding Length, Middle Node, and Cycle",
                definitions: [
                    "Core Definition: Common linked-list structural queries include determining the number of nodes, locating the middle node, and detecting cycles.",
                    "Technical Definition: These operations use traversal strategies, including single-pass two-pointer techniques, to derive structural properties without requiring indexed access.",
                    "Beginner-Friendly Explanation: Because linked lists do not provide fast indexes, we use carefully designed walks through the nodes to answer questions about the structure."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Calculate length.",
                                    code: `
length = 0
current = head

while current is not None:
    length += 1
    current = current.next
                                    `.trim(),
                                    explanations: [
                                        "length counts visited nodes.",
                                        "Each iteration advances one node.",
                                        "Traversal ends at None in a normal singly linked list."
                                    ]
                                },
                                {
                                    description: "Find the middle using two pointers.",
                                    code: `
slow = head
fast = head

while fast is not None and fast.next is not None:
    slow = slow.next
    fast = fast.next.next

middle = slow
                                    `.trim(),
                                    explanations: [
                                        "slow moves one step.",
                                        "fast moves two steps.",
                                        "When fast reaches the end, slow is near the middle.",
                                        "For an even number of nodes, this standard form returns the second middle."
                                    ]
                                },
                                {
                                    description: "Detect a cycle using Floyd's algorithm.",
                                    code: `
slow = head
fast = head

has_cycle = False

while fast is not None and fast.next is not None:
    slow = slow.next
    fast = fast.next.next

    if slow is fast:
        has_cycle = True
        break
                                    `.trim(),
                                    explanations: [
                                        "The two references move at different speeds.",
                                        "In an acyclic list, fast eventually reaches None.",
                                        "In a cyclic list, the faster reference eventually catches the slower reference."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Finding the middle node.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


head = Node(10)
head.next = Node(20)
head.next.next = Node(30)
head.next.next.next = Node(40)
head.next.next.next.next = Node(50)

slow = head
fast = head

while fast is not None and fast.next is not None:
    slow = slow.next
    fast = fast.next.next

print("Middle:", slow.data)
                                    `.trim(),
                                    explanations: [
                                        "slow moves 10 → 20 → 30.",
                                        "fast moves 10 → 30 → 50.",
                                        "When fast reaches the end, slow is at 30."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Middle: 30
                                    `.trim(),
                                    explanations: [
                                        "30 is the middle node of the five-node list."
                                    ]
                                }
                            },
                            {
                                description: "Detecting a cycle.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


first = Node(10)
second = Node(20)
third = Node(30)

first.next = second
second.next = third

# Intentionally create a cycle.
third.next = second

slow = first
fast = first
has_cycle = False

while fast is not None and fast.next is not None:
    slow = slow.next
    fast = fast.next.next

    if slow is fast:
        has_cycle = True
        break

print("Has cycle:", has_cycle)
                                    `.trim(),
                                    explanations: [
                                        "third.next points back to second.",
                                        "The list therefore contains a cycle.",
                                        "slow and fast eventually reference the same node."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Has cycle: True
                                    `.trim(),
                                    explanations: [
                                        "The identity collision confirms that a cycle exists."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To validate that a linked structure has not been corrupted by accidental cycles.",
                            "To divide a linked list for merge-sort implementations.",
                            "To detect structural problems in pointer-based data structures."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Middle:
slow → 1 step
fast → 2 steps

Cycle detection:
slow → +1
fast → +2

If slow is fast:
cycle exists

If fast reaches None:
no cycle
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using value equality instead of object identity for cycle detection.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
if slow.data == fast.data:
    has_cycle = True
                                        `.trim(),
                                        explanation: "Two different nodes may contain equal values, so equal data does not prove that the references are identical."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
if slow is fast:
    has_cycle = True
                                        `.trim(),
                                        explanation: "is checks whether both variables refer to the exact same object."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Data Structures",
                            "Princeton University — Algorithms and Fundamental Data Structures"
                        ]
                    }
                ]
            },

            {
                title: "10. Sentinel / Dummy Nodes",
                definitions: [
                    "Core Definition: A sentinel node is a special node used to simplify boundary cases in a linked-list implementation.",
                    "Technical Definition: A sentinel or dummy node is an auxiliary structural node that does not represent an ordinary data element but provides a stable predecessor or boundary reference.",
                    "Beginner-Friendly Explanation: A dummy node is an extra helper box that makes insertion and deletion code easier because the beginning of the list behaves more like an ordinary middle position."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Singly linked list with a dummy head.",
                                    code: `
class Node:
    def __init__(self, data=None):
        self.data = data
        self.next = None


dummy = Node()
dummy.next = Node(10)
dummy.next.next = Node(20)

head = dummy.next
                                    `.trim(),
                                    explanations: [
                                        "dummy is structural rather than data-bearing.",
                                        "dummy.next points to the first real node.",
                                        "head can be obtained as dummy.next."
                                    ]
                                },
                                {
                                    description: "Deleting the first matching node with a sentinel.",
                                    code: `
previous = dummy

while previous.next is not None:
    if previous.next.data == target:
        previous.next = previous.next.next
        break

    previous = previous.next
                                    `.trim(),
                                    explanations: [
                                        "previous starts at the sentinel.",
                                        "The first real node therefore has a predecessor.",
                                        "The algorithm can use the same deletion logic for the first or interior node."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Delete a matching element without a special head case.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data=None):
        self.data = data
        self.next = None


dummy = Node()
dummy.next = Node(10)
dummy.next.next = Node(20)
dummy.next.next.next = Node(30)

target = 10
previous = dummy

while previous.next is not None:
    if previous.next.data == target:
        previous.next = previous.next.next
        break

    previous = previous.next

current = dummy.next

while current is not None:
    print(current.data, end=" -> ")
    current = current.next

print("None")
                                    `.trim(),
                                    explanations: [
                                        "The sentinel acts as predecessor to the first real node.",
                                        "Deleting 10 uses the same link-replacement operation as deleting a middle node."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
20 -> 30 -> None
                                    `.trim(),
                                    explanations: [
                                        "The first real node has been removed cleanly."
                                    ]
                                }
                            },
                            {
                                description: "Insert at the front using a dummy head.",
                                codeExample: {
                                    code: `
class Node:
    def __init__(self, data=None):
        self.data = data
        self.next = None


dummy = Node()

new_node = Node(10)
new_node.next = dummy.next
dummy.next = new_node

new_node = Node(5)
new_node.next = dummy.next
dummy.next = new_node

current = dummy.next

while current is not None:
    print(current.data, end=" -> ")
    current = current.next

print("None")
                                    `.trim(),
                                    explanations: [
                                        "dummy.next always identifies the first real node.",
                                        "Both insertions use exactly the same operation."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
5 -> 10 -> None
                                    `.trim(),
                                    explanations: [
                                        "The most recently inserted front element becomes the head."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To simplify interview-style linked-list manipulation algorithms.",
                            "To reduce branching in production implementations of complex linked structures.",
                            "To simplify algorithms involving repeated insertion and deletion."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
[DUMMY] -> [10] -> [20] -> [30]

Delete 10:

[DUMMY] --------> [20] -> [30]

Real head = dummy.next
                              `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Accidentally exposing the sentinel as data.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
current = dummy

while current is not None:
    print(current.data)
    current = current.next
                                        `.trim(),
                                        explanation: "The sentinel is printed even though it is not a real data node."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
current = dummy.next

while current is not None:
    print(current.data)
    current = current.next
                                        `.trim(),
                                        explanation: "Traversal begins at the first real node."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Linked List Implementations",
                            "Princeton University — Fundamental Data Structures"
                        ]
                    }
                ]
            },

            {
                title: "11. Linked List ADT: Complete Python Implementation",
                definitions: [
                    "Core Definition: A Linked List Abstract Data Type defines the operations and behavior of a linked sequence independently of its internal representation.",
                    "Technical Definition: A linked-list ADT encapsulates node management, structural invariants, traversal, insertion, deletion, searching, and size management behind a defined interface.",
                    "Beginner-Friendly Explanation: Instead of manually manipulating every node, we build a class that provides normal operations such as append, prepend, search, delete, and display."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Complete reusable singly linked-list ADT.",
                                    code: `
class Node:
    def __init__(self, data):
        # Store the user's data.
        self.data = data

        # Store the next-node reference.
        self.next = None


class LinkedList:
    def __init__(self):
        # The list starts empty.
        self.head = None

        # Track the number of real nodes.
        self.size = 0

    def is_empty(self):
        # Return True when there is no first node.
        return self.head is None

    def append(self, data):
        # Create the new node.
        new_node = Node(data)

        # Handle an empty list.
        if self.head is None:
            self.head = new_node
            self.size += 1
            return

        # Traverse to the final node.
        current = self.head

        while current.next is not None:
            current = current.next

        # Attach the new node.
        current.next = new_node

        # Update the size.
        self.size += 1

    def prepend(self, data):
        # Create the new node.
        new_node = Node(data)

        # Point it to the current head.
        new_node.next = self.head

        # Make it the new head.
        self.head = new_node

        # Update the size.
        self.size += 1

    def search(self, data):
        # Start at the head.
        current = self.head

        while current is not None:
            # Return True when a match is found.
            if current.data == data:
                return True

            # Move forward.
            current = current.next

        # No match was found.
        return False

    def delete(self, data):
        # Handle an empty list.
        if self.head is None:
            return False

        # Delete the head when it matches.
        if self.head.data == data:
            self.head = self.head.next
            self.size -= 1
            return True

        # Find the predecessor.
        current = self.head

        while current.next is not None:
            if current.next.data == data:
                current.next = current.next.next
                self.size -= 1
                return True

            current = current.next

        return False

    def to_list(self):
        # Store values in a standard Python list.
        values = []

        current = self.head

        while current is not None:
            values.append(current.data)
            current = current.next

        return values


# Create the linked list.
linked_list = LinkedList()

# Add values.
linked_list.append(20)
linked_list.append(30)
linked_list.prepend(10)

# Display state.
print("Values:", linked_list.to_list())
print("Size:", linked_list.size)
print("Contains 20:", linked_list.search(20))
print("Delete 20:", linked_list.delete(20))
print("Values after deletion:", linked_list.to_list())
print("Size after deletion:", linked_list.size)
                                    `.trim(),
                                    explanations: [
                                        "Node represents one element.",
                                        "LinkedList manages the structure.",
                                        "size tracks the number of real nodes.",
                                        "append adds to the end.",
                                        "prepend adds to the beginning.",
                                        "search traverses the list.",
                                        "delete removes the first matching node.",
                                        "to_list converts the custom structure to a standard Python list for inspection."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Complete ADT execution.",
                                codeExample: {
                                    code: `
# The complete LinkedList class from the syntax section should be
# placed in this file before executing the following program.

linked_list = LinkedList()

linked_list.append(10)
linked_list.append(20)
linked_list.append(30)

print(linked_list.to_list())

linked_list.prepend(5)

print(linked_list.to_list())

print(linked_list.search(20))

linked_list.delete(20)

print(linked_list.to_list())
                                    `.trim(),
                                    explanations: [
                                        "Three values are appended.",
                                        "5 is inserted at the front.",
                                        "20 is found by traversal.",
                                        "20 is then deleted."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[10, 20, 30]
[5, 10, 20, 30]
True
[5, 10, 30]
                                    `.trim(),
                                    explanations: [
                                        "Each output reflects the current logical contents of the linked list."
                                    ]
                                }
                            },
                            {
                                description: "Testing boundary conditions.",
                                codeExample: {
                                    code: `
linked_list = LinkedList()

print("Empty:", linked_list.is_empty())

print("Delete missing:", linked_list.delete(100))

linked_list.append(1)

print("After one insert:", linked_list.to_list())

print("Delete only node:", linked_list.delete(1))

print("Final:", linked_list.to_list())
print("Empty:", linked_list.is_empty())
                                    `.trim(),
                                    explanations: [
                                        "The empty list is tested first.",
                                        "Deleting from an empty list fails safely.",
                                        "A one-node list is then created.",
                                        "Deleting its only node restores the empty state."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Empty: True
Delete missing: False
After one insert: [1]
Delete only node: True
Final: []
Empty: True
                                    `.trim(),
                                    explanations: [
                                        "The output verifies correct handling of empty and one-node cases."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To provide a teaching implementation for linked-list operations.",
                            "To implement custom structures where the required operations differ from Python's built-in list.",
                            "To demonstrate encapsulation of a data structure."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Create LinkedList
      ↓
head = None
size = 0
      ↓
append / prepend
      ↓
Update node references
      ↓
Update size
      ↓
search / delete
      ↓
Traverse nodes
      ↓
Return result
      ↓
Verify invariants
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incorrect size maintenance.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
self.head = new_node
# size is not updated
                                        `.trim(),
                                        explanation: "The logical structure contains a new node, but size no longer represents the actual number of elements."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
self.head = new_node
self.size += 1
                                        `.trim(),
                                        explanation: "The structural and size invariants remain consistent."
                                    }
                                ]
                            },
                            {
                                description: "Decrementing size after unsuccessful deletion.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
self.delete(999)
self.size -= 1
                                        `.trim(),
                                        explanation: "The size must change only when a node was actually removed."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
if self.delete(999):
    print("Deleted")
                                        `.trim(),
                                        explanation: "The deletion method itself updates size only after a successful deletion."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — Data Structures",
                            "Python Language Reference",
                            "MIT OpenCourseWare — Data Structures and Linked Lists"
                        ]
                    }
                ]
            },

            {
                title: "12. Linked List Complexity and Comparison with Arrays",
                definitions: [
                    "Core Definition: Linked-list complexity describes the number of operations needed to access, search, insert, or delete nodes.",
                    "Technical Definition: The asymptotic cost of a linked-list operation depends on whether the required node reference is already known and whether traversal is necessary to reach it.",
                    "Beginner-Friendly Explanation: A linked list can add or remove a known nearby node very quickly, but finding a particular position usually requires walking through earlier nodes."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Linked-list traversal cost demonstration.",
                                    code: `
current = head

for _ in range(index):
    if current is None:
        break

    current = current.next
                                    `.trim(),
                                    explanations: [
                                        "Each next operation advances by one node.",
                                        "Reaching index k requires up to k link traversals.",
                                        "Therefore indexed access is linear."
                                    ]
                                },
                                {
                                    description: "Array/list direct indexing.",
                                    code: `
values = [10, 20, 30, 40, 50]

print(values[4])
                                    `.trim(),
                                    explanations: [
                                        "Python lists support indexed access.",
                                        "The list implementation is array-like and provides efficient index-based access."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Comparing common operations.",
                                codeExample: {
                                    code: `
complexities = {
    "Linked list prepend": "O(1)",
    "Linked list search": "O(n)",
    "Linked list indexed access": "O(n)",
    "Linked list append without tail": "O(n)",
    "Linked list append with tail": "O(1)",
    "Python list indexed access": "O(1)"
}

for operation, complexity in complexities.items():
    print(f"{operation}: {complexity}")
                                    `.trim(),
                                    explanations: [
                                        "The dictionary summarizes standard asymptotic operation costs.",
                                        "The exact cost of a linked-list operation depends on the implementation and whether a node reference is already available."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Linked list prepend: O(1)
Linked list search: O(n)
Linked list indexed access: O(n)
Linked list append without tail: O(n)
Linked list append with tail: O(1)
Python list indexed access: O(1)
                                    `.trim(),
                                    explanations: [
                                        "The output summarizes the central performance trade-offs."
                                    ]
                                }
                            },
                            {
                                description: "Demonstrating why linked lists are not automatically faster.",
                                codeExample: {
                                    code: `
# A Python list supports direct indexing.
values = [10, 20, 30, 40, 50]

print("Index 4:", values[4])

# A linked list must walk through the chain to reach its fifth node.
print("A linked list requires traversal to reach an equivalent position.")
                                    `.trim(),
                                    explanations: [
                                        "The Python list obtains index 4 directly.",
                                        "A linked list must follow references through preceding nodes."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Index 4: 50
A linked list requires traversal to reach an equivalent position.
                                    `.trim(),
                                    explanations: [
                                        "The example highlights the fundamental access trade-off."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To choose an array when frequent indexed access dominates.",
                            "To choose a linked structure when known-node insertion and deletion dominate.",
                            "To evaluate whether the extra reference overhead of linked nodes is justified."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Requirement
   ↓
Frequent indexing?
   ├─ Yes → Array/List is often preferable
   |
Frequent known-node insertion/deletion?
   ├─ Yes → Linked structure may be appropriate
   |
Need backward traversal?
   ├─ Yes → Consider doubly linked list
   |
Need cyclic traversal?
   └─ Yes → Consider circular list
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Claiming insertion is always O(1).",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: "Linked-list insertion is always O(1).",
                                        explanation: "Finding the insertion position may require O(n) traversal."
                                    },
                                    {
                                        description: "Correct",
                                        code: "Insertion after a known node can be O(1); finding that node may be O(n).",
                                        explanation: "Complexity must include the complete operation performed by the program."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Data Structures",
                            "MIT OpenCourseWare — Lists and Linked Lists",
                            "Python Documentation — Data Structures"
                        ]
                    }
                ]
            },

            {
                title: "13. Common Edge Cases and Testing",
                definitions: [
                    "Core Definition: Edge cases are boundary or unusual inputs that can expose structural bugs in linked-list implementations.",
                    "Technical Definition: Linked-list edge cases occur where head, tail, node count, or link topology changes in ways that differ from ordinary interior operations.",
                    "Beginner-Friendly Explanation: The tricky cases are usually empty lists, one-node lists, duplicates, deleting the first or last node, and accidentally creating cycles."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Assertion-based testing.",
                                    code: `
assert linked_list.to_list() == []
assert linked_list.size == 0
                                    `.trim(),
                                    explanations: [
                                        "assert verifies an expected condition.",
                                        "An AssertionError identifies a failed invariant or expectation."
                                    ]
                                },
                                {
                                    description: "A simple automated test sequence.",
                                    code: `
def test_linked_list(linked_list):
    assert linked_list.is_empty()

    linked_list.append(10)
    assert linked_list.to_list() == [10]

    linked_list.prepend(5)
    assert linked_list.to_list() == [5, 10]

    assert linked_list.search(10)
    assert not linked_list.search(99)

    assert linked_list.delete(5)
    assert linked_list.to_list() == [10]

    assert linked_list.delete(10)
    assert linked_list.is_empty()
                                    `.trim(),
                                    explanations: [
                                        "The test starts from an empty structure.",
                                        "Every mutation is immediately checked.",
                                        "Both successful and unsuccessful search behavior is tested.",
                                        "The final deletion verifies restoration of the empty state."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Testing an empty list and singleton list.",
                                codeExample: {
                                    code: `
linked_list = LinkedList()

assert linked_list.to_list() == []

linked_list.append(10)

assert linked_list.to_list() == [10]

linked_list.delete(10)

assert linked_list.to_list() == []

print("Edge-case test passed.")
                                    `.trim(),
                                    explanations: [
                                        "The test validates transitions between empty and singleton states."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
Edge-case test passed.
                                    `.trim(),
                                    explanations: [
                                        "No assertion failed, so all expected states were reached."
                                    ]
                                }
                            },
                            {
                                description: "Duplicate-value testing.",
                                codeExample: {
                                    code: `
linked_list = LinkedList()

linked_list.append(10)
linked_list.append(10)
linked_list.append(20)

print(linked_list.to_list())

linked_list.delete(10)

print(linked_list.to_list())
                                    `.trim(),
                                    explanations: [
                                        "Two different nodes hold the same value.",
                                        "delete removes only the first matching node in this implementation."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
[10, 10, 20]
[10, 20]
                                    `.trim(),
                                    explanations: [
                                        "Only one of the duplicate 10 values is removed."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To prevent failures when a production queue becomes empty.",
                            "To validate user records when duplicate values are permitted.",
                            "To test structural correctness before deploying custom data structures."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Empty
 ↓
One node
 ↓
Multiple nodes
 ↓
Duplicate values
 ↓
Delete head
 ↓
Delete middle
 ↓
Delete tail
 ↓
Empty again
 ↓
All assertions pass
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Not handling an empty list.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
print(linked_list.head.data)
                                        `.trim(),
                                        explanation: "head may be None for an empty list."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
if linked_list.head is not None:
    print(linked_list.head.data)
                                        `.trim(),
                                        explanation: "The code checks for the existence of a node before accessing data."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — Errors and Exceptions",
                            "Python Documentation — unittest",
                            "MIT OpenCourseWare — Data Structures and Debugging"
                        ]
                    }
                ]
            },

            {
                title: "14. Linked Lists in Higher-Level Data Structures",
                definitions: [
                    "Core Definition: Linked lists frequently act as internal building blocks for other abstract data structures.",
                    "Technical Definition: A linked list can provide the connectivity layer for stacks, queues, deques, adjacency lists, and collision chains in hash-table implementations.",
                    "Beginner-Friendly Explanation: Linked lists are often not the final structure. Instead, they are used as a component inside larger structures."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Stack using a linked list.",
                                    code: `
class Stack:
    def __init__(self):
        self.head = None

    def push(self, value):
        node = Node(value)
        node.next = self.head
        self.head = node

    def pop(self):
        if self.head is None:
            raise IndexError("pop from empty stack")

        value = self.head.data
        self.head = self.head.next
        return value
                                    `.trim(),
                                    explanations: [
                                        "push inserts at the head.",
                                        "pop removes from the head.",
                                        "Both operations can be O(1)."
                                    ]
                                },
                                {
                                    description: "Queue using head and tail references.",
                                    code: `
class Queue:
    def __init__(self):
        self.head = None
        self.tail = None

    def enqueue(self, value):
        node = Node(value)

        if self.tail is None:
            self.head = self.tail = node
            return

        self.tail.next = node
        self.tail = node

    def dequeue(self):
        if self.head is None:
            raise IndexError("dequeue from empty queue")

        value = self.head.data
        self.head = self.head.next

        if self.head is None:
            self.tail = None

        return value
                                    `.trim(),
                                    explanations: [
                                        "enqueue uses tail to add at the end.",
                                        "dequeue removes from head.",
                                        "When the queue becomes empty, tail must also become None."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using a linked structure as a stack.",
                                codeExample: {
                                    code: `
stack = Stack()

stack.push("A")
stack.push("B")
stack.push("C")

print(stack.pop())
print(stack.pop())
print(stack.pop())
                                    `.trim(),
                                    explanations: [
                                        "The newest item is always at the head.",
                                        "Therefore pop follows last-in, first-out behavior."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
C
B
A
                                    `.trim(),
                                    explanations: [
                                        "The last pushed item is removed first."
                                    ]
                                }
                            },
                            {
                                description: "Using a linked structure as a queue.",
                                codeExample: {
                                    code: `
queue = Queue()

queue.enqueue("A")
queue.enqueue("B")
queue.enqueue("C")

print(queue.dequeue())
print(queue.dequeue())
print(queue.dequeue())
                                    `.trim(),
                                    explanations: [
                                        "Items enter at tail and leave at head.",
                                        "This produces first-in, first-out behavior."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `
A
B
C
                                    `.trim(),
                                    explanations: [
                                        "The earliest inserted item is removed first."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To represent task queues.",
                            "To implement browser or editor navigation histories.",
                            "To represent graph neighbors in educational graph implementations.",
                            "To model collision chains in hash-table theory."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `
Linked Nodes
    ↓
Higher-Level Operations
    ↓
Stack / Queue / Graph / Hash Chain
    ↓
Application Behavior
                                `.trim()
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Queue tail not reset after final dequeue.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `
self.head = self.head.next
                                        `.trim(),
                                        explanation: "When the last item is removed, tail may still reference the removed node."
                                    },
                                    {
                                        description: "Correct",
                                        code: `
self.head = self.head.next

if self.head is None:
    self.tail = None
                                        `.trim(),
                                        explanation: "Both boundaries are restored to the empty-queue state."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — collections.deque",
                            "MIT OpenCourseWare — Data Structures"
                        ]
                    }
                ]
            }
        ]
    }
]