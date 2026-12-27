import { type Components } from "../../../../components/Documentation"

export const DSAQueue: Components[] = [
    {
        title: "DSA Queue (Python)",
        definitions: [
            "A queue is a linear data structure that stores elements according to the First-In, First-Out (FIFO) principle, meaning the earliest inserted element is normally the earliest element removed.",
            "Technically, a queue is an abstract data type (ADT) in which insertion occurs at the rear (back) and deletion occurs at the front, with fundamental operations such as enqueue, dequeue, peek/front, is_empty, and size.",
            "Beginner-friendly explanation: A queue works like a line of people waiting for service: the person who arrives first is normally served first."
        ],
        lists: [
            {
                title: "1. Queue Abstract Data Type (ADT) and FIFO Principle",
                definitions: [
                    "Core Definition: A queue ADT is an abstract collection in which elements are inserted at one end and removed from the other end.",
                    "Technical Definition: A FIFO queue maintains an ordering invariant in which items enter through the rear and leave through the front, preserving arrival order.",
                    "Beginner-Friendly Explanation: Whatever enters the line first gets to leave the line first."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General abstract queue operation syntax.",
                                    code: `queue = Queue()

queue.enqueue(item)
item = queue.dequeue()
front = queue.peek()
empty = queue.is_empty()
count = queue.size()`,
                                    explanations: [
                                        "`Queue()` represents creation of a queue object.",
                                        "`enqueue(item)` logically inserts an item at the rear.",
                                        "`dequeue()` removes the front item.",
                                        "`peek()` inspects the front without removal.",
                                        "`is_empty()` checks whether the queue contains no elements.",
                                        "`size()` reports the number of queued elements."
                                    ]
                                },
                                {
                                    description: "The equivalent terminology using Python's deque.",
                                    code: `from collections import deque

queue = deque()
queue.append(item)
item = queue.popleft()
front = queue[0]`,
                                    explanations: [
                                        "`deque()` creates an empty double-ended queue.",
                                        "`append()` adds an item to the right side, which can represent the rear.",
                                        "`popleft()` removes the leftmost item, which can represent the front.",
                                        "`queue[0]` accesses the first element without removing it, provided the queue is not empty."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Demonstrating basic FIFO behavior using deque.",
                                codeExample: {
                                    code: `from collections import deque

# Create an empty queue.
queue = deque()

# Enqueue three items.
queue.append("A")
queue.append("B")
queue.append("C")

# Display the queue.
print("Queue:", queue)

# Dequeue items in FIFO order.
print("Dequeued:", queue.popleft())
print("Dequeued:", queue.popleft())
print("Dequeued:", queue.popleft())`,
                                    explanations: [
                                        "The queue starts empty.",
                                        "\"A\", \"B\", and \"C\" are inserted at the rear.",
                                        "The first call to popleft() returns \"A\" because it arrived first.",
                                        "The second call returns \"B\".",
                                        "The third call returns \"C\"."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Queue: deque(['A', 'B', 'C'])
Dequeued: A
Dequeued: B
Dequeued: C`,
                                    explanations: [
                                        "The output demonstrates FIFO ordering.",
                                        "The removal order is exactly the insertion order.",
                                        "No element bypasses an older element."
                                    ]
                                }
                            },
                            {
                                description: "Checking the queue before removing an item.",
                                codeExample: {
                                    code: `from collections import deque

queue = deque(["Task 1", "Task 2"])

# Check the queue before processing.
if queue:
    print("Front:", queue[0])
    print("Removed:", queue.popleft())

print("Remaining:", queue)`,
                                    explanations: [
                                        "A non-empty deque evaluates to True in a Boolean context.",
                                        "`queue[0]` examines the front item.",
                                        "`popleft()` removes that same front item.",
                                        "The second task remains afterward."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Front: Task 1
Removed: Task 1
Remaining: deque(['Task 2'])`,
                                    explanations: [
                                        "The first task is observed and then removed.",
                                        "The second task remains in FIFO position."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A bank can use a queue to serve customers in arrival order.",
                            "A printer can queue print jobs before processing them.",
                            "A web server can queue incoming requests when processing capacity is temporarily limited.",
                            "A network system can buffer packets before transmission or processing.",
                            "A hospital registration system can model patients waiting for a service step, subject to its actual triage rules."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `Start
  ↓
Create Queue
  ↓
Enqueue A
  ↓
Enqueue B
  ↓
Enqueue C
  ↓
Queue = [A, B, C]
  ↓
Dequeue → A
  ↓
Dequeue → B
  ↓
Dequeue → C
  ↓
Queue Empty
  ↓
End`
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Removing from an empty deque.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from collections import deque

queue = deque()

print(queue.popleft())`,
                                        explanation: "The queue is empty, so popleft() raises IndexError."
                                    },
                                    {
                                        description: "Correct",
                                        code: `from collections import deque

queue = deque()

if queue:
    print(queue.popleft())
else:
    print("Queue is empty")`,
                                        explanation: "The code checks the queue state before attempting removal."
                                    }
                                ]
                            },
                            {
                                description: "Using the wrong end for FIFO removal.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from collections import deque

queue = deque(["A", "B", "C"])

print(queue.pop())`,
                                        explanation: "pop() removes the rightmost element, producing LIFO-like behavior."
                                    },
                                    {
                                        description: "Correct",
                                        code: `from collections import deque

queue = deque(["A", "B", "C"])

print(queue.popleft())`,
                                        explanation: "popleft() removes the oldest element from the front."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "OpenDSA — Queues and Queue Terminology (authoritative academic DSA resource).",
                            "Runestone Academy — Queue Abstract Data Type.",
                            "Python Documentation — collections.deque."
                        ]
                    }
                ]
            },

            {
                title: "2. Python deque as the Standard FIFO Queue Implementation",
                definitions: [
                    "Core Definition: collections.deque is a double-ended queue that can efficiently append and remove elements from either side.",
                    "Technical Definition: Python's deque provides approximately O(1) performance for append and pop operations at both ends and is explicitly recommended by Python's documentation for implementing queues.",
                    "Beginner-Friendly Explanation: deque is a Python container designed to let you add at one end and remove from the other efficiently."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Create an empty deque.",
                                    code: `from collections import deque

queue = deque()`,
                                    explanations: [
                                        "The `deque` class is imported from the collections module.",
                                        "Calling `deque()` creates an empty deque."
                                    ]
                                },
                                {
                                    description: "Create a queue with initial values.",
                                    code: `from collections import deque

queue = deque(["A", "B", "C"])`,
                                    explanations: [
                                        "The iterable is consumed in order.",
                                        "The first value becomes the leftmost/front item."
                                    ]
                                },
                                {
                                    description: "Create a bounded deque.",
                                    code: `from collections import deque

queue = deque(maxlen=3)`,
                                    explanations: [
                                        "`maxlen=3` restricts the deque to three elements.",
                                        "When the deque is full and a new item is appended to the right, an item is automatically discarded from the left."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Complete FIFO queue using deque.",
                                codeExample: {
                                    code: `from collections import deque

# Create the queue.
queue = deque()

# Add customers in arrival order.
for customer in ["Ana", "Ben", "Cara"]:
    queue.append(customer)

print("Initial queue:", queue)

# Serve customers from the front.
while queue:
    customer = queue.popleft()
    print("Serving:", customer)

print("Queue empty:", not queue)`,
                                    explanations: [
                                        "Each customer is appended to the right side.",
                                        "The while loop continues while the deque contains items.",
                                        "popleft() always returns the earliest remaining customer.",
                                        "After the final removal, the deque is empty."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Initial queue: deque(['Ana', 'Ben', 'Cara'])
Serving: Ana
Serving: Ben
Serving: Cara
Queue empty: True`,
                                    explanations: [
                                        "Customers are served in arrival order.",
                                        "The Boolean expression confirms that no elements remain."
                                    ]
                                }
                            },
                            {
                                description: "Bounded queue behavior.",
                                codeExample: {
                                    code: `from collections import deque

# Create a queue capable of storing only three items.
recent = deque(maxlen=3)

# Add four values.
recent.append("A")
recent.append("B")
recent.append("C")
recent.append("D")

print("Queue:", recent)
print("Maximum length:", recent.maxlen)`,
                                    explanations: [
                                        "A, B, and C fill the bounded deque.",
                                        "Adding D exceeds the maximum length.",
                                        "The oldest item A is automatically discarded.",
                                        "maxlen reports the configured maximum size."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Queue: deque(['B', 'C', 'D'], maxlen=3)
Maximum length: 3`,
                                    explanations: [
                                        "A is no longer present because bounded deque behavior removes the oldest entry when the right side receives a new item after the deque is full."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A web application can use deque to process pending jobs in arrival order within a single process.",
                            "A simulation can use deque to represent events awaiting processing.",
                            "A network program can use deque as an efficient buffer for incoming records.",
                            "A rolling log collector can use a bounded deque to retain only the most recent events."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `deque()
  ↓
append("A")
  ↓
append("B")
  ↓
append("C")
  ↓
deque(["A", "B", "C"])
  ↓
popleft()
  ↓
"A"
  ↓
deque(["B", "C"])`
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Importing deque incorrectly.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import deque

queue = deque()`,
                                        explanation: "deque is not a top-level module named deque."
                                    },
                                    {
                                        description: "Correct",
                                        code: `from collections import deque

queue = deque()`,
                                        explanation: "deque is imported from Python's collections module."
                                    }
                                ]
                            },
                            {
                                description: "Accessing the front of an empty queue.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from collections import deque

queue = deque()

print(queue[0])`,
                                        explanation: "There is no element at index 0, so IndexError is raised."
                                    },
                                    {
                                        description: "Correct",
                                        code: `from collections import deque

queue = deque()

if queue:
    print(queue[0])
else:
    print("Queue is empty")`,
                                        explanation: "The code checks whether an element exists before indexing."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — collections.deque.",
                            "Python Tutorial — Data Structures and the recommended queue approach."
                        ]
                    }
                ]
            },

            {
                title: "3. Queue Using Python List and Complexity Comparison",
                definitions: [
                    "Core Definition: A Python list can represent a queue by adding elements at the end and removing elements from the beginning.",
                    "Technical Definition: A list-based FIFO queue commonly uses append() for insertion and pop(0) for removal, but pop(0) requires shifting remaining elements and therefore has O(n) behavior.",
                    "Beginner-Friendly Explanation: A list can behave like a queue, but removing the first item forces the remaining items to move, making it slower as the queue grows."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "List-based enqueue and dequeue.",
                                    code: `queue = []

queue.append(item)
item = queue.pop(0)`,
                                    explanations: [
                                        "`queue.append(item)` inserts at the rear.",
                                        "`queue.pop(0)` removes and returns the front item."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic list queue.",
                                codeExample: {
                                    code: `queue = []

# Enqueue items.
queue.append("A")
queue.append("B")
queue.append("C")

print("Queue:", queue)

# Dequeue items from the front.
while queue:
    print("Removed:", queue.pop(0))

print("Final queue:", queue)`,
                                    explanations: [
                                        "The list represents the queue.",
                                        "append() places new items at the rear.",
                                        "pop(0) removes the oldest item.",
                                        "The loop continues until the list becomes empty."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Queue: ['A', 'B', 'C']
Removed: A
Removed: B
Removed: C
Final queue: []`,
                                    explanations: [
                                        "The list implementation preserves FIFO order.",
                                        "Its major weakness is performance, not basic correctness."
                                    ]
                                }
                            },
                            {
                                description: "Comparing list and deque operation choices.",
                                codeExample: {
                                    code: `from collections import deque

list_queue = []
deque_queue = deque()

# Both represent the same logical FIFO sequence.
for item in ["A", "B", "C"]:
    list_queue.append(item)
    deque_queue.append(item)

print("List front:", list_queue[0])
print("Deque front:", deque_queue[0])

print("List dequeue:", list_queue.pop(0))
print("Deque dequeue:", deque_queue.popleft())`,
                                    explanations: [
                                        "Both structures can represent the same logical queue.",
                                        "The list removes from the beginning using pop(0).",
                                        "The deque removes from the beginning using popleft().",
                                        "The deque operation is designed for efficient end removal."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `List front: A
Deque front: A
List dequeue: A
Deque dequeue: A`,
                                    explanations: [
                                        "Both produce the same logical FIFO result.",
                                        "The principal distinction is implementation efficiency."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A small educational program may use a list to demonstrate queue fundamentals before introducing deque.",
                            "A temporary queue with very few elements may use a list when performance is irrelevant.",
                            "A production system handling many queued objects should normally select a structure designed for efficient front removal."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `[]
 ↓
append("A")
 ↓
["A"]
 ↓
append("B")
 ↓
["A", "B"]
 ↓
pop(0)
 ↓
returns "A"
 ↓
["B"]`
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Calling pop(0) on an empty list.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `queue = []

queue.pop(0)`,
                                        explanation: "An empty list has no index 0, so IndexError is raised."
                                    },
                                    {
                                        description: "Correct",
                                        code: `queue = []

if queue:
    print(queue.pop(0))
else:
    print("Queue is empty")`,
                                        explanation: "The Boolean condition prevents invalid removal."
                                    }
                                ]
                            },
                            {
                                description: "Assuming list front removal is O(1).",
                                codeExamples: [
                                    {
                                        description: "Incorrect assumption",
                                        code: `queue = ["A", "B", "C", "D"]

# This is not generally an O(1) front-removal operation.
queue.pop(0)`,
                                        explanation: "The operation changes the positions of remaining elements and therefore requires linear-time movement."
                                    },
                                    {
                                        description: "Correct approach",
                                        code: `from collections import deque

queue = deque(["A", "B", "C", "D"])

# Designed for efficient front removal.
queue.popleft()`,
                                        explanation: "deque is designed for efficient operations at both ends."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — collections.deque and the performance discussion comparing deque with list.pop(0).",
                            "OpenDSA — Queue implementation and complexity concepts."
                        ]
                    }
                ]
            },

            {
                title: "4. Circular Queue",
                definitions: [
                    "Core Definition: A circular queue is a bounded queue in which the logical rear and front positions wrap around the underlying storage.",
                    "Technical Definition: A circular array queue uses modular arithmetic to reuse array positions after elements are removed, typically maintaining front, rear, and size or equivalent state information.",
                    "Beginner-Friendly Explanation: Imagine seats arranged in a circle; after reaching the last seat, the next position is the first seat again."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Core circular-index expression.",
                                    code: `next_index = (index + 1) % capacity`,
                                    explanations: [
                                        "`index + 1` advances one position.",
                                        "`% capacity` wraps the result to the beginning when the end of the storage is reached."
                                    ]
                                },
                                {
                                    description: "General bounded circular queue structure.",
                                    code: `class CircularQueue:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.capacity = capacity
        self.front = 0
        self.rear = 0
        self.size = 0`,
                                    explanations: [
                                        "`data` stores the actual elements.",
                                        "`capacity` defines maximum queue size.",
                                        "`front` points to the next element to dequeue.",
                                        "`rear` points to the next free insertion position.",
                                        "`size` identifies how many elements currently exist."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Complete circular queue implementation.",
                                codeExample: {
                                    code: `class CircularQueue:
    def __init__(self, capacity):
        # Store the maximum number of elements.
        if capacity <= 0:
            raise ValueError("Capacity must be positive")

        self.data = [None] * capacity
        self.capacity = capacity
        self.front = 0
        self.rear = 0
        self.size = 0

    def enqueue(self, item):
        # Reject insertion when the queue is full.
        if self.size == self.capacity:
            raise OverflowError("Queue is full")

        # Store the item at the rear position.
        self.data[self.rear] = item

        # Wrap the rear index when necessary.
        self.rear = (self.rear + 1) % self.capacity

        # Increase the number of stored elements.
        self.size += 1

    def dequeue(self):
        # Reject removal when the queue is empty.
        if self.size == 0:
            raise IndexError("Queue is empty")

        # Read the item at the front.
        item = self.data[self.front]

        # Clear the storage position.
        self.data[self.front] = None

        # Wrap the front index.
        self.front = (self.front + 1) % self.capacity

        # Decrease the number of stored elements.
        self.size -= 1

        return item

    def __len__(self):
        return self.size


queue = CircularQueue(3)

queue.enqueue("A")
queue.enqueue("B")
queue.enqueue("C")

print("Removed:", queue.dequeue())

# The freed slot can now be reused.
queue.enqueue("D")

print("Removed:", queue.dequeue())
print("Removed:", queue.dequeue())
print("Removed:", queue.dequeue())
print("Size:", len(queue))`,
                                    explanations: [
                                        "The constructor creates fixed-size storage.",
                                        "enqueue() checks for overflow before inserting.",
                                        "rear wraps using modulo arithmetic.",
                                        "dequeue() checks for underflow before removing.",
                                        "The released storage slot becomes available again.",
                                        "Adding D after removing A demonstrates reuse of the circular storage.",
                                        "The final size is zero after all values are processed."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Removed: A
Removed: B
Removed: C
Removed: D
Size: 0`,
                                    explanations: [
                                        "A, B, C, and D are removed in FIFO order.",
                                        "D was inserted after A was removed, showing that the freed location was reused.",
                                        "The circular arrangement does not change logical FIFO ordering."
                                    ]
                                }
                            },
                            {
                                description: "Explicit wrap-around demonstration.",
                                codeExample: {
                                    code: `class CircularQueue:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.capacity = capacity
        self.front = 0
        self.rear = 0
        self.size = 0

    def enqueue(self, value):
        if self.size == self.capacity:
            raise OverflowError("Full")
        self.data[self.rear] = value
        self.rear = (self.rear + 1) % self.capacity
        self.size += 1

    def dequeue(self):
        if self.size == 0:
            raise IndexError("Empty")
        value = self.data[self.front]
        self.data[self.front] = None
        self.front = (self.front + 1) % self.capacity
        self.size -= 1
        return value

queue = CircularQueue(3)

queue.enqueue(1)
queue.enqueue(2)
queue.enqueue(3)

print(queue.data)

queue.dequeue()
queue.dequeue()

queue.enqueue(4)
queue.enqueue(5)

print(queue.data)`,
                                    explanations: [
                                        "The first three elements occupy the initial storage positions.",
                                        "Two removals release the first two positions.",
                                        "The next insertions wrap around and reuse those positions.",
                                        "The physical arrangement may look different from the logical FIFO sequence."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[1, 2, 3]
[4, 5, 3]`,
                                    explanations: [
                                        "The second output reflects physical storage positions, not the full logical queue representation.",
                                        "The logical queue after the operations is 3, 4, 5."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A network device can use a ring buffer to hold packets awaiting processing.",
                            "Audio systems can use circular buffers for continuous sample streams.",
                            "Embedded systems can use fixed-size circular queues when memory is constrained.",
                            "Operating-system and hardware components can use ring buffers for producer-consumer data transfer."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `Capacity = 3

enqueue A → [A, _, _]
enqueue B → [A, B, _]
enqueue C → [A, B, C]
dequeue   → [_, B, C]
enqueue D → [D, B, C]

Logical FIFO order:
B → C → D`
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting modulo when advancing rear.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `self.rear = self.rear + 1`,
                                        explanation: "The index eventually becomes equal to capacity and then exceeds the valid array indexes."
                                    },
                                    {
                                        description: "Correct",
                                        code: `self.rear = (self.rear + 1) % self.capacity`,
                                        explanation: "Modulo wraps the index back to zero after reaching the final slot."
                                    }
                                ]
                            },
                            {
                                description: "Confusing full and empty states.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `if self.front == self.rear:
    print("The queue is empty")`,
                                        explanation: "front == rear can also occur in some circular implementations when the queue is full; state must be tracked unambiguously."
                                    },
                                    {
                                        description: "Correct",
                                        code: `if self.size == 0:
    print("The queue is empty")

if self.size == self.capacity:
    print("The queue is full")`,
                                        explanation: "Maintaining size explicitly distinguishes empty and full states."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "OpenDSA — Queue terminology and array-based queue implementation.",
                            "Runestone Academy — Queue Abstract Data Type."
                        ]
                    }
                ]
            },

            {
                title: "5. Queue Implementation Using a Linked List",
                definitions: [
                    "Core Definition: A linked-list queue stores each queue element in a node and maintains references to the front and rear nodes.",
                    "Technical Definition: A linked queue maintains a front pointer to the node to be removed next and a rear pointer to the last node, allowing enqueue and dequeue in O(1) time when both references are maintained.",
                    "Beginner-Friendly Explanation: Instead of storing queue items in one array, every item points to the next item, while the queue remembers the first and last item."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic node structure.",
                                    code: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None`,
                                    explanations: [
                                        "`value` stores the data.",
                                        "`next` references the next node or None."
                                    ]
                                },
                                {
                                    description: "Queue state.",
                                    code: `self.front = None
self.rear = None`,
                                    explanations: [
                                        "Both are None when the queue is empty.",
                                        "front identifies the next node for removal.",
                                        "rear identifies the node to which a new item will be linked."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Complete linked-list queue.",
                                codeExample: {
                                    code: `class Node:
    def __init__(self, value):
        # Store the data.
        self.value = value

        # Initially there is no next node.
        self.next = None


class LinkedQueue:
    def __init__(self):
        # Empty queue has no front or rear.
        self.front = None
        self.rear = None

    def enqueue(self, value):
        # Create a new node.
        new_node = Node(value)

        # If the queue is empty, the new node is both front and rear.
        if self.rear is None:
            self.front = self.rear = new_node
            return

        # Link the old rear to the new node.
        self.rear.next = new_node

        # Move rear to the new last node.
        self.rear = new_node

    def dequeue(self):
        # Reject removal from an empty queue.
        if self.front is None:
            raise IndexError("Queue is empty")

        # Save the front value.
        value = self.front.value

        # Move front to the next node.
        self.front = self.front.next

        # If the queue became empty, clear rear as well.
        if self.front is None:
            self.rear = None

        return value

    def is_empty(self):
        return self.front is None


queue = LinkedQueue()

queue.enqueue("A")
queue.enqueue("B")
queue.enqueue("C")

while not queue.is_empty():
    print("Removed:", queue.dequeue())`,
                                    explanations: [
                                        "Node represents one queue element.",
                                        "The first inserted node becomes both front and rear.",
                                        "Later nodes are attached after rear.",
                                        "dequeue() moves front to the next node.",
                                        "When the final node is removed, rear must also become None."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Removed: A
Removed: B
Removed: C`,
                                    explanations: [
                                        "The linked structure preserves FIFO ordering.",
                                        "Each dequeue removes the node currently referenced by front."
                                    ]
                                }
                            },
                            {
                                description: "Inspecting front and rear values.",
                                codeExample: {
                                    code: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None


class LinkedQueue:
    def __init__(self):
        self.front = None
        self.rear = None

    def enqueue(self, value):
        node = Node(value)

        if self.rear is None:
            self.front = self.rear = node
        else:
            self.rear.next = node
            self.rear = node

queue = LinkedQueue()

queue.enqueue(10)
queue.enqueue(20)
queue.enqueue(30)

print("Front:", queue.front.value)
print("Rear:", queue.rear.value)`,
                                    explanations: [
                                        "The first value remains at front.",
                                        "The newest value remains at rear.",
                                        "The queue therefore knows both ends without traversing the list."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Front: 10
Rear: 30`,
                                    explanations: [
                                        "10 is the oldest item and 30 is the newest item."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A dynamically growing in-memory work queue can be represented with linked nodes.",
                            "Educational implementations of queues commonly use linked nodes to illustrate references.",
                            "A system with highly dynamic queue length may conceptually map well to linked structures, although Python's built-in deque is generally preferable for application code."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `Empty
 ↓
enqueue A
 ↓
Front → A ← Rear
 ↓
enqueue B
 ↓
Front → A → B ← Rear
 ↓
dequeue
 ↓
returns A
 ↓
Front → B ← Rear`
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Failing to clear rear when the final element is removed.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `self.front = self.front.next

# rear still points to the removed node when the queue becomes empty.`,
                                        explanation: "The queue can become logically empty while rear incorrectly references an obsolete node."
                                    },
                                    {
                                        description: "Correct",
                                        code: `self.front = self.front.next

if self.front is None:
    self.rear = None`,
                                        explanation: "Both end references accurately represent the empty state."
                                    }
                                ]
                            },
                            {
                                description: "Adding a node without updating rear.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `self.rear.next = new_node
# rear is not moved`,
                                        explanation: "Future enqueues may overwrite or attach incorrectly because rear still references the previous node."
                                    },
                                    {
                                        description: "Correct",
                                        code: `self.rear.next = new_node
self.rear = new_node`,
                                        explanation: "rear must always identify the newest node."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "OpenDSA — Queue implementations using array-based and linked queues.",
                            "Runestone Academy — Queue Abstract Data Type."
                        ]
                    }
                ]
            },

            {
                title: "6. Thread-Safe Queue with queue.Queue",
                definitions: [
                    "Core Definition: queue.Queue is a synchronized FIFO queue designed for communication and work coordination between threads.",
                    "Technical Definition: Python's queue module provides multi-producer, multi-consumer queue classes with locking semantics suitable for threaded programs; Queue also supports task completion tracking through task_done() and join().",
                    "Beginner-Friendly Explanation: queue.Queue is a queue designed for multiple threads that need to safely put and get work without manually building the synchronization mechanism."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic synchronized queue.",
                                    code: `from queue import Queue

q = Queue()

q.put(item)
item = q.get()

q.task_done()
q.join()`,
                                    explanations: [
                                        "`Queue()` creates a synchronized FIFO queue.",
                                        "`put()` inserts an item.",
                                        "`get()` retrieves an item.",
                                        "`task_done()` marks the retrieved task as completed.",
                                        "`join()` waits until every enqueued task has been marked complete."
                                    ]
                                },
                                {
                                    description: "Bounded queue.",
                                    code: `from queue import Queue

q = Queue(maxsize=10)`,
                                    explanations: [
                                        "`maxsize=10` limits the number of unfinished entries allowed in the queue according to Queue's blocking semantics.",
                                        "A producer can block when the queue is full unless a non-blocking or timeout behavior is selected."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic producer-consumer workflow without explicit worker threads.",
                                codeExample: {
                                    code: `from queue import Queue

# Create a FIFO work queue.
tasks = Queue()

# Add tasks.
tasks.put("Task A")
tasks.put("Task B")
tasks.put("Task C")

# Process tasks.
while not tasks.empty():
    task = tasks.get()
    print("Processing:", task)

    # Tell the queue that this task is complete.
    tasks.task_done()

# Wait until all tasks are marked complete.
tasks.join()

print("All tasks completed")`,
                                    explanations: [
                                        "Three tasks are placed in FIFO order.",
                                        "get() removes the oldest available task.",
                                        "task_done() decreases the unfinished-task count.",
                                        "join() returns once every queued task has been marked complete."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Processing: Task A
Processing: Task B
Processing: Task C
All tasks completed`,
                                    explanations: [
                                        "The processing order follows FIFO semantics.",
                                        "join() completes because each get() has a corresponding task_done()."
                                    ]
                                }
                            },
                            {
                                description: "Real threaded producer-consumer example.",
                                codeExample: {
                                    code: `from queue import Queue
from threading import Thread
import time

# Shared thread-safe queue.
tasks = Queue()

def producer():
    # Add work to the queue.
    for item in ["A", "B", "C"]:
        print("Produced:", item)
        tasks.put(item)

def consumer():
    # Process exactly three items.
    for _ in range(3):
        item = tasks.get()

        try:
            print("Consumed:", item)
            time.sleep(0.01)
        finally:
            # Always signal completion.
            tasks.task_done()

producer_thread = Thread(target=producer)
consumer_thread = Thread(target=consumer)

producer_thread.start()
consumer_thread.start()

producer_thread.join()
tasks.join()

consumer_thread.join()

print("Finished")`,
                                    explanations: [
                                        "The producer and consumer operate in separate threads.",
                                        "Queue provides synchronized access to shared work.",
                                        "The consumer calls task_done() even if processing were to fail after get().",
                                        "tasks.join() waits for every produced task to be completed.",
                                        "Thread scheduling can affect the exact interleaving of Produced and Consumed messages, but every task is processed."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Produced: A
Produced: B
Produced: C
Consumed: A
Consumed: B
Consumed: C
Finished`,
                                    explanations: [
                                        "This sample normally produces the shown order, but thread scheduling can change the interleaving of producer and consumer print statements.",
                                        "The consumed tasks remain FIFO relative to their availability in the queue.",
                                        "The important guarantee is synchronization and completion tracking, not a deterministic console interleaving."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A web server can have worker threads consume requests from a shared work queue.",
                            "A background processing application can let producer threads enqueue jobs while worker threads process them.",
                            "A logging system can queue records before worker threads write them to storage.",
                            "An image-processing system can submit image jobs from one thread while workers process images concurrently."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `Producer
   ↓
put(Task)
   ↓
Thread-safe Queue
   ↓
get(Task)
   ↓
Consumer
   ↓
Process Task
   ↓
task_done()
   ↓
All tasks complete
   ↓
join() returns`
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting task_done().",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from queue import Queue

q = Queue()

q.put("A")
item = q.get()

q.join()`,
                                        explanation: "The queue still considers the retrieved task unfinished because task_done() was never called, so join() does not complete."
                                    },
                                    {
                                        description: "Correct",
                                        code: `from queue import Queue

q = Queue()

q.put("A")
item = q.get()

q.task_done()
q.join()

print("Done")`,
                                        explanation: "task_done() balances the get() operation for task tracking, allowing join() to return."
                                    }
                                ]
                            },
                            {
                                description: "Calling task_done() too many times.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from queue import Queue

q = Queue()
q.put("A")

q.get()

q.task_done()
q.task_done()`,
                                        explanation: "The second task_done() has no corresponding unfinished task and can raise ValueError."
                                    },
                                    {
                                        description: "Correct",
                                        code: `from queue import Queue

q = Queue()
q.put("A")

q.get()
q.task_done()`,
                                        explanation: "There is exactly one task_done() for the one retrieved task."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — queue: A Synchronized Queue Class.",
                            "Python Documentation — threading."
                        ]
                    }
                ]
            },

            {
                title: "7. Priority Queue as a Queue Variant",
                definitions: [
                    "Core Definition: A priority queue removes the item with the highest or lowest priority according to its ordering rule rather than strictly according to insertion time.",
                    "Technical Definition: Python's heapq module implements a heap-based priority queue; in a standard min-heap, the smallest item is at heap[0] and is removed by heappop().",
                    "Beginner-Friendly Explanation: A priority queue is like a waiting line where urgent or more important items can be served before items that arrived earlier."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic min-priority queue.",
                                    code: `import heapq

heap = []

heapq.heappush(heap, priority_item)
item = heapq.heappop(heap)
front = heap[0]`,
                                    explanations: [
                                        "`heap` stores the heap structure.",
                                        "`heappush()` inserts an element.",
                                        "`heappop()` removes the smallest element.",
                                        "`heap[0]` reads the current smallest element without removal."
                                    ]
                                },
                                {
                                    description: "Priority plus task.",
                                    code: `import heapq

heap = []

heapq.heappush(heap, (2, "Normal"))
heapq.heappush(heap, (1, "Urgent"))

priority, task = heapq.heappop(heap)`,
                                    explanations: [
                                        "Tuple comparison places priority first.",
                                        "The lower numeric priority is removed first in this min-heap example.",
                                        "The tuple can be unpacked into priority and task."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic priority processing.",
                                codeExample: {
                                    code: `import heapq

# Create an empty min-heap.
tasks = []

# Add tasks using (priority, name).
heapq.heappush(tasks, (3, "Write report"))
heapq.heappush(tasks, (1, "Fix outage"))
heapq.heappush(tasks, (2, "Review code"))

# Process tasks by priority.
while tasks:
    priority, task = heapq.heappop(tasks)
    print(f"Priority {priority}: {task}")`,
                                    explanations: [
                                        "A smaller numeric priority is treated as more urgent in this min-heap model.",
                                        "heappush() maintains the heap invariant.",
                                        "heappop() always returns the currently smallest tuple.",
                                        "The output is therefore ordered by priority."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Priority 1: Fix outage
Priority 2: Review code
Priority 3: Write report`,
                                    explanations: [
                                        "The task with priority 1 is processed first even though it was inserted second.",
                                        "This demonstrates why a priority queue should not be confused with FIFO."
                                    ]
                                }
                            },
                            {
                                description: "Stable priority ordering using a counter.",
                                codeExample: {
                                    code: `import heapq
import itertools

heap = []
counter = itertools.count()

def add_task(priority, task):
    # The counter breaks ties by insertion order.
    entry = (priority, next(counter), task)
    heapq.heappush(heap, entry)

add_task(1, "A")
add_task(1, "B")
add_task(1, "C")

while heap:
    priority, order, task = heapq.heappop(heap)
    print(priority, order, task)`,
                                    explanations: [
                                        "All tasks have equal priority.",
                                        "The monotonically increasing counter creates a unique tie-breaker.",
                                        "The counter preserves insertion order among equal priorities.",
                                        "The payload strings do not need to determine the tie-breaking order."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `1 0 A
1 1 B
1 2 C`,
                                    explanations: [
                                        "The tasks have equal priority, so the counter determines their extraction order.",
                                        "A, B, and C therefore leave the priority queue in insertion order."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "An operating system scheduler can prioritize urgent work over ordinary work.",
                            "A network router can prioritize packets or traffic classes.",
                            "A pathfinding algorithm can select the next lowest-cost candidate.",
                            "A hospital triage simulation can model urgent cases separately from ordinary FIFO registration.",
                            "A customer-support system can process critical incidents before routine requests."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `Insert (3, A)
Insert (1, B)
Insert (2, C)
       ↓
Heap invariant maintained
       ↓
heappop()
       ↓
(1, B)
       ↓
heappop()
       ↓
(2, C)
       ↓
heappop()
       ↓
(3, A)`
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Assuming a heap is fully sorted.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import heapq

heap = [5, 1, 4, 2, 3]
heapq.heapify(heap)

print(heap == sorted(heap))`,
                                        explanation: "A heap only guarantees the heap invariant; it is not required to be completely sorted."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import heapq

heap = [5, 1, 4, 2, 3]
heapq.heapify(heap)

while heap:
    print(heapq.heappop(heap))`,
                                        explanation: "Repeated heappop() operations produce elements in ascending priority order."
                                    }
                                ]
                            },
                            {
                                description: "Comparing non-comparable payloads when priorities are equal.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import heapq

heap = []

heapq.heappush(heap, (1, object()))
heapq.heappush(heap, (1, object()))`,
                                        explanation: "If equal priorities force comparison of payloads and the payloads are not orderable, a TypeError can occur."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import heapq
import itertools

heap = []
counter = itertools.count()

heapq.heappush(heap, (1, next(counter), object()))
heapq.heappush(heap, (1, next(counter), object()))

print(len(heap))`,
                                        explanation: "The unique counter resolves equal priorities before Python reaches the non-comparable payload objects."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — heapq: Heap Queue Algorithm.",
                            "Python Documentation — queue.PriorityQueue."
                        ]
                    }
                ]
            },

            {
                title: "8. Async FIFO Queue with asyncio.Queue",
                definitions: [
                    "Core Definition: asyncio.Queue is a FIFO queue designed for asynchronous Python programs using async/await.",
                    "Technical Definition: asyncio.Queue provides asynchronous put/get operations and is designed for communication between coroutines; unlike queue.Queue, it is not thread-safe.",
                    "Beginner-Friendly Explanation: asyncio.Queue is a queue for async tasks that need to exchange work without blocking the event loop in the same way a normal blocking thread queue would."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic asynchronous queue.",
                                    code: `import asyncio

queue = asyncio.Queue()

await queue.put(item)
item = await queue.get()

queue.task_done()
await queue.join()`,
                                    explanations: [
                                        "`asyncio.Queue()` creates an asynchronous FIFO queue.",
                                        "`await put()` asynchronously adds an item.",
                                        "`await get()` waits until an item is available.",
                                        "`task_done()` marks the retrieved item as processed.",
                                        "`await join()` waits for queued work to complete."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Complete asynchronous producer-consumer example.",
                                codeExample: {
                                    code: `import asyncio

async def producer(queue):
    # Produce three items.
    for item in ["A", "B", "C"]:
        print("Produced:", item)
        await queue.put(item)


async def consumer(queue):
    # Process three items.
    for _ in range(3):
        item = await queue.get()

        try:
            print("Consumed:", item)
        finally:
            queue.task_done()


async def main():
    # Create the asynchronous FIFO queue.
    queue = asyncio.Queue()

    # Start producer and consumer coroutines.
    producer_task = asyncio.create_task(producer(queue))
    consumer_task = asyncio.create_task(consumer(queue))

    # Wait for producer and consumer to finish.
    await producer_task
    await consumer_task

    # Ensure all queue tasks were completed.
    await queue.join()

    print("Done")


asyncio.run(main())`,
                                    explanations: [
                                        "main() creates the queue and schedules two coroutines.",
                                        "The producer places items using await queue.put().",
                                        "The consumer waits asynchronously using await queue.get().",
                                        "task_done() marks each retrieved item complete.",
                                        "queue.join() waits until all unfinished tasks are completed.",
                                        "asyncio.run() starts and manages the event loop."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Produced: A
Produced: B
Produced: C
Consumed: A
Consumed: B
Consumed: C
Done`,
                                    explanations: [
                                        "The consumer receives items in FIFO order.",
                                        "Coroutine scheduling can affect interleaving in more complex programs, but queue ordering remains FIFO."
                                    ]
                                }
                            },
                            {
                                description: "Bounded asynchronous queue.",
                                codeExample: {
                                    code: `import asyncio

async def main():
    # Limit the queue to two items.
    queue = asyncio.Queue(maxsize=2)

    await queue.put("A")
    await queue.put("B")

    print("Queue size:", queue.qsize())

    # Remove one item so another producer operation could proceed.
    print("Removed:", await queue.get())
    queue.task_done()

    await queue.join()

asyncio.run(main())`,
                                    explanations: [
                                        "maxsize=2 limits the queue capacity.",
                                        "Two items can be added immediately.",
                                        "qsize() reports the current queue size.",
                                        "Removing an item creates room for another item.",
                                        "task_done() and join() are used for completion tracking."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Queue size: 2
Removed: A`,
                                    explanations: [
                                        "The queue initially contains A and B.",
                                        "The first item removed is A, demonstrating FIFO behavior."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "An asynchronous web crawler can queue URLs awaiting processing.",
                            "An async web application can buffer background work between coroutines.",
                            "A streaming client can use a queue to transfer decoded messages between asynchronous tasks.",
                            "An asynchronous pipeline can separate data production from processing."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `async producer
      ↓
await queue.put()
      ↓
asyncio.Queue
      ↓
await queue.get()
      ↓
async consumer
      ↓
process item
      ↓
task_done()
      ↓
queue.join()
      ↓
complete`
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using a blocking queue in an asynchronous design.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from queue import Queue

queue = Queue()

# Blocking queue API in async application.
item = queue.get()`,
                                        explanation: "queue.Queue is designed for threaded synchronization and its blocking behavior does not provide the async coroutine semantics of asyncio.Queue."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import asyncio

async def main():
    queue = asyncio.Queue()

    await queue.put("A")
    item = await queue.get()

    queue.task_done()

    print(item)

asyncio.run(main())`,
                                        explanation: "The async queue uses awaitable operations compatible with asyncio."
                                    }
                                ]
                            },
                            {
                                description: "Forgetting await on an async queue operation.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import asyncio

async def main():
    queue = asyncio.Queue()
    queue.put("A")`,
                                        explanation: "put() is asynchronous and must be awaited; otherwise its coroutine is not executed as intended."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import asyncio

async def main():
    queue = asyncio.Queue()
    await queue.put("A")

asyncio.run(main())`,
                                        explanation: "await executes the asynchronous queue insertion correctly."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — asyncio queues.",
                            "Python Documentation — asyncio."
                        ]
                    }
                ]
            },

            {
                title: "9. Queue Operations, Complexity, and Implementation Selection",
                definitions: [
                    "Core Definition: Queue performance depends on how enqueue, dequeue, peek, and supporting operations are implemented.",
                    "Technical Definition: A well-designed FIFO queue should generally provide O(1) enqueue and dequeue operations, while specific Python implementations differ in their guarantees and costs.",
                    "Beginner-Friendly Explanation: Two structures can both behave like queues but can have very different speeds internally."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Complexity comparison represented in Python-oriented terms.",
                                    code: `# deque FIFO operations
queue.append(item)       # approximately O(1)
queue.popleft()          # approximately O(1)

# list FIFO operations
queue.append(item)       # amortized O(1)
queue.pop(0)             # O(n)

# heap-based priority queue
heapq.heappush(heap, item)  # O(log n)
heapq.heappop(heap)         # O(log n)`,
                                    explanations: [
                                        "The choice of operation determines the algorithmic cost.",
                                        "deque is appropriate when efficient removal from the front is central.",
                                        "list.pop(0) moves remaining values.",
                                        "heap operations maintain the heap invariant and therefore incur logarithmic cost."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Selecting deque for a large FIFO workload.",
                                codeExample: {
                                    code: `from collections import deque

queue = deque()

# Simulate a large number of enqueue operations.
for number in range(10000):
    queue.append(number)

# Process every item from the front.
count = 0

while queue:
    queue.popleft()
    count += 1

print("Processed:", count)`,
                                    explanations: [
                                        "The workload contains 10,000 FIFO insertions and removals.",
                                        "deque is designed for efficient operations at both ends.",
                                        "Each popleft() removes the current front without shifting all remaining elements."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Processed: 10000`,
                                    explanations: [
                                        "Every inserted element is processed exactly once."
                                    ]
                                }
                            },
                            {
                                description: "Demonstrating that a priority queue is different from FIFO.",
                                codeExample: {
                                    code: `import heapq

queue = []

heapq.heappush(queue, (10, "First inserted"))
heapq.heappush(queue, (1, "Highest priority"))
heapq.heappush(queue, (5, "Middle priority"))

print(heapq.heappop(queue))
print(heapq.heappop(queue))
print(heapq.heappop(queue))`,
                                    explanations: [
                                        "The first inserted item does not necessarily leave first.",
                                        "The smallest priority value is retrieved first.",
                                        "This is priority ordering rather than FIFO ordering."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `(1, 'Highest priority')
(5, 'Middle priority')
(10, 'First inserted')`,
                                    explanations: [
                                        "The smallest numeric priority is removed first."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A single-threaded FIFO algorithm generally benefits from deque.",
                            "A threaded producer-consumer system generally benefits from queue.Queue.",
                            "An async producer-consumer pipeline generally benefits from asyncio.Queue.",
                            "A fixed-capacity buffer can justify a circular queue.",
                            "A priority-driven scheduler should use a priority queue rather than a FIFO queue."
                        ]
                    },
                    {
                        header: "Program Execution Flow",
                        example: {
                            outputExample: {
                                outputCode: `Requirement
   ↓
FIFO?
 ┌─┴───────────────┐
Yes                No
 ↓                  ↓
Threaded?          Priority?
 ↓                  ↓
Queue?             heapq / PriorityQueue
 ↓
Async?
 ↓
asyncio.Queue
 ↓
Otherwise
 ↓
collections.deque`
                            }
                        }
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Choosing list.pop(0) for a high-volume FIFO workload.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `queue = []

for i in range(100000):
    queue.append(i)

while queue:
    queue.pop(0)`,
                                        explanation: "The implementation repeatedly performs linear-time front removals and can become unnecessarily expensive."
                                    },
                                    {
                                        description: "Correct",
                                        code: `from collections import deque

queue = deque()

for i in range(100000):
    queue.append(i)

while queue:
    queue.popleft()`,
                                        explanation: "deque is specifically designed for efficient append and pop operations at either end."
                                    }
                                ]
                            },
                            {
                                description: "Using FIFO when priority is required.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from collections import deque

queue = deque()

queue.append((10, "Normal"))
queue.append((1, "Urgent"))

print(queue.popleft())`,
                                        explanation: "FIFO returns the first inserted item even though the second item is more urgent."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import heapq

queue = []

heapq.heappush(queue, (10, "Normal"))
heapq.heappush(queue, (1, "Urgent"))

print(heapq.heappop(queue))`,
                                        explanation: "The priority queue returns the lowest numeric priority first."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Documentation — collections.deque.",
                            "Python Documentation — queue.",
                            "Python Documentation — asyncio queues.",
                            "Python Documentation — heapq.",
                            "OpenDSA — Queues."
                        ]
                    }
                ]
            }
        ]
    }
]