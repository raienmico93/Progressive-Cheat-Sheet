import { type Components } from "../../../../components/Documentation"

export const JavaQueuesDequeues: Components[] = [
    {
        title: "Java Queues and Dequeues - Topic Overview",
        definitions: [
            "Core Definition: A Queue is a collection designed for holding elements prior to processing, typically following a First-In-First-Out (FIFO) order. A Deque (double-ended queue) is a linear collection that supports element insertion and removal at both ends, allowing both FIFO and LIFO behavior.",
            "Technical Definition: The Queue interface (java.util.Queue) extends Collection and defines head-based operations: insertion, extraction, and inspection, each with two forms (throwing an exception or returning a special value). The Deque interface (java.util.Deque) extends Queue and adds methods to operate on both ends, serving as both a queue and a stack.",
            "Beginner-Friendly Explanation: Think of a Queue like a line at a grocery store—the first person in line is served first. A Deque is like a deck of cards where you can add or remove cards from either the top or the bottom."
        ]
    },
    {
        title: "Core Concept: Queue Interface",
        definitions: [
            "Core Definition: The Queue interface defines a collection that holds elements prior to processing, with a head (front) and tail (back), following FIFO order.",
            "Technical Definition: java.util.Queue<E> extends Collection<E> and adds methods for insertion, extraction, and inspection at the head. Each operation has two forms: one that throws an exception on failure and one that returns a special value (false or null).",
            "Beginner-Friendly Explanation: A Queue is a data structure where you add items at the back and take them from the front, just like a waiting line."
        ],
        lists: [
            {
                title: "Insertion Methods (add and offer)",
                definitions: [
                    "Core Definition: Methods to insert an element into the queue's tail.",
                    "Technical Definition: add(E e) inserts the element and throws IllegalStateException if the queue is full; offer(E e) inserts the element and returns false if the queue is full, otherwise true.",
                    "Beginner-Friendly Explanation: add is like 'I must add this or crash'; offer is like 'Can you add this? Tell me if you couldn't'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax for add and offer",
                            code: `Queue<String> queue = new LinkedList<>();
queue.add("A");      // Throws exception if full
queue.offer("B");    // Returns false if full`,
                            explanations: [
                                "queue is declared as Queue<String> using LinkedList implementation.",
                                "add inserts 'A' and will throw IllegalStateException if the queue is capacity-restricted and full.",
                                "offer inserts 'B' and returns true on success, false on failure."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using add and offer with a bounded queue",
                        codeExamples: [
                            {
                                description: "Demonstrates add throwing and offer returning false",
                                code: `import java.util.concurrent.ArrayBlockingQueue;
import java.util.Queue;

public class QueueInsertExample {
    public static void main(String[] args) {
        Queue<String> queue = new ArrayBlockingQueue<>(2); // capacity 2
        queue.add("A");
        queue.offer("B");
        System.out.println("After two inserts: " + queue);

        // Third insert with offer
        boolean result = queue.offer("C");
        System.out.println("Offer third element: " + result); // false, queue full
        System.out.println("Queue after offer: " + queue);

        // Third insert with add - will throw
        try {
            queue.add("D");
        } catch (IllegalStateException e) {
            System.out.println("Caught IllegalStateException: " + e.getMessage());
        }
    }
}`,
                                explanations: [
                                    "ArrayBlockingQueue is created with capacity 2, so only two elements can be stored.",
                                    "add('A') and offer('B') succeed, filling the queue.",
                                    "offer('C') attempts to add a third element, but the queue is full, so it returns false without throwing.",
                                    "add('D') attempts to add a fourth element, but since the queue is bounded, it throws IllegalStateException."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `After two inserts: [A, B]
Offer third element: false
Queue after offer: [A, B]
Caught IllegalStateException: Queue full`,
                            explanations: [
                                "The first two insertions fill the queue, printing [A, B].",
                                "The third offer returns false because the queue is at capacity.",
                                "The add method throws IllegalStateException with the message 'Queue full'."
                            ]
                        },
                        explanations: [
                            "This example shows the difference between add and offer when the queue is full.",
                            "Using offer is safer for bounded queues because it does not throw, allowing the program to handle failure gracefully."
                        ]
                    }
                ],
                commonCases: [
                    "Producer threads use offer to add elements without blocking or throwing exceptions.",
                    "Configuration loading uses add when the program expects the queue to have sufficient capacity."
                ]
            },
            {
                title: "Removal Methods (remove and poll)",
                definitions: [
                    "Core Definition: Methods to retrieve and remove the head element of the queue.",
                    "Technical Definition: remove() retrieves and removes the head; throws NoSuchElementException if empty. poll() retrieves and removes the head; returns null if empty.",
                    "Beginner-Friendly Explanation: remove is like 'take the first person out of line—if line is empty, it's an error'. poll is like 'take the first person, but if line is empty, just say nothing'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax for remove and poll",
                            code: `Queue<String> queue = new LinkedList<>();
String first = queue.remove(); // Throws NoSuchElementException if empty
String second = queue.poll();  // Returns null if empty`,
                            explanations: [
                                "remove retrieves and deletes the head; it throws NoSuchElementException if the queue is empty.",
                                "poll retrieves and deletes the head; it returns null if the queue is empty."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Removing elements from an empty and non-empty queue",
                        codeExamples: [
                            {
                                description: "Demonstrates remove throwing and poll returning null",
                                code: `import java.util.LinkedList;
import java.util.Queue;

public class QueueRemoveExample {
    public static void main(String[] args) {
        Queue<String> queue = new LinkedList<>();
        queue.add("A");
        queue.add("B");

        System.out.println("Poll: " + queue.poll()); // A
        System.out.println("Remove: " + queue.remove()); // B

        // Now queue is empty
        System.out.println("Poll from empty: " + queue.poll()); // null

        try {
            queue.remove();
        } catch (java.util.NoSuchElementException e) {
            System.out.println("Caught NoSuchElementException: " + e.getMessage());
        }
    }
}`,
                                explanations: [
                                    "After adding 'A' and 'B', poll retrieves and removes 'A', then remove retrieves and removes 'B'.",
                                    "When the queue is empty, poll returns null without error.",
                                    "Calling remove on an empty queue throws NoSuchElementException."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Poll: A
Remove: B
Poll from empty: null
Caught NoSuchElementException`,
                            explanations: [
                                "The first poll returns 'A' because it was the head.",
                                "The remove returns 'B' because it became the new head.",
                                "After the queue is empty, poll returns null, and remove throws NoSuchElementException."
                            ]
                        },
                        explanations: [
                            "This example illustrates the safe alternative (poll) and the strict alternative (remove).",
                            "In applications where the queue is guaranteed non-empty, remove is appropriate; otherwise poll should be used."
                        ]
                    }
                ],
                commonCases: [
                    "Consumer threads use poll with a timeout to avoid blocking indefinitely.",
                    "Algorithms that process all elements use a while loop with poll until null."
                ]
            },
            {
                title: "Inspection Methods (element and peek)",
                definitions: [
                    "Core Definition: Methods to retrieve, but not remove, the head element of the queue.",
                    "Technical Definition: element() retrieves the head and throws NoSuchElementException if empty; peek() retrieves the head and returns null if empty.",
                    "Beginner-Friendly Explanation: These methods let you look at the first item in line without removing it. element gets angry if the line is empty, peek just says 'nothing here'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax for element and peek",
                            code: `Queue<String> queue = new LinkedList<>();
String head = queue.element(); // Throws NoSuchElementException if empty
String headOrNull = queue.peek(); // Returns null if empty`,
                            explanations: [
                                "element retrieves but does not remove the head; throws if empty.",
                                "peek retrieves but does not remove the head; returns null if empty."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Inspecting the head of a queue",
                        codeExamples: [
                            {
                                description: "Shows element and peek behavior",
                                code: `import java.util.LinkedList;
import java.util.Queue;

public class QueueInspectExample {
    public static void main(String[] args) {
        Queue<String> queue = new LinkedList<>();
        queue.add("A");
        System.out.println("Peek: " + queue.peek());   // A
        System.out.println("Element: " + queue.element()); // A
        System.out.println("Queue after inspection: " + queue); // [A]

        queue.clear();
        System.out.println("Peek empty: " + queue.peek()); // null
        try {
            queue.element();
        } catch (java.util.NoSuchElementException e) {
            System.out.println("Caught NoSuchElementException");
        }
    }
}`,
                                explanations: [
                                    "peek and element both return the head 'A' without removing it.",
                                    "After clearing, peek returns null, while element throws NoSuchElementException."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Peek: A
Element: A
Queue after inspection: [A]
Peek empty: null
Caught NoSuchElementException`,
                            explanations: [
                                "Both inspection methods return 'A' and leave the queue unchanged.",
                                "After clearing, peek returns null, and element throws an exception."
                            ]
                        },
                        explanations: [
                            "Inspection methods are useful for lookahead logic without altering queue state."
                        ]
                    }
                ],
                commonCases: [
                    "A scheduler peeks at the next task to check its priority before deciding to poll.",
                    "A monitoring tool peeks at the queue head to log the next item."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using add on a full bounded queue without exception handling",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `Queue<Integer> q = new ArrayBlockingQueue<>(1);
q.add(1);
q.add(2); // throws IllegalStateException`,
                                explanations: [
                                    "ArrayBlockingQueue has capacity 1.",
                                    "The second add overflows the capacity and throws IllegalStateException, crashing the program if not caught."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `Queue<Integer> q = new ArrayBlockingQueue<>(1);
q.add(1);
boolean added = q.offer(2);
if (!added) {
    System.out.println("Queue full, could not add 2");
}`,
                                explanations: [
                                    "Using offer instead of add avoids the exception.",
                                    "The return value is checked to handle the full condition gracefully."
                                ]
                            }
                        ],
                        explanations: [
                            "The root cause is using an exception-throwing method on a bounded queue without considering capacity.",
                            "Debugging technique: Always check queue capacity and use offer when the queue may be full."
                        ]
                    },
                    {
                        description: "Ignoring null return from poll or peek when null elements are allowed",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `Queue<String> q = new LinkedList<>();
q.add(null);
String head = q.poll(); // returns null
if (head == null) {
    System.out.println("Queue was empty"); // Wrong: it had null
}`,
                                explanations: [
                                    "LinkedList permits null elements.",
                                    "poll returns null both when empty and when the head is null, causing misinterpretation."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `Queue<String> q = new LinkedList<>();
q.add(null);
String head = q.poll();
if (head == null && !q.isEmpty()) {
    System.out.println("Head was null, queue not empty");
} else if (head == null) {
    System.out.println("Queue was empty");
}`,
                                explanations: [
                                    "Checking isEmpty() disambiguates the null from poll.",
                                    "This pattern is essential when the queue implementation allows nulls."
                                ]
                            }
                        ],
                        explanations: [
                            "The error arises because null is both a valid element and a sentinel for empty.",
                            "Best practice: Prefer implementations that disallow null (e.g., ArrayDeque) to avoid ambiguity."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Queue Interface - https://docs.oracle.com/javase/8/docs/api/java/util/Queue.html",
                    "Oracle Java Collections Framework - https://docs.oracle.com/javase/tutorial/collections/interfaces/queue.html",
                    "Java Language Specification - https://docs.oracle.com/javase/specs/jls/se8/html/index.html"
                ]
            }
        ]
    },
    {
        title: "Core Concept: Deque Interface",
        definitions: [
            "Core Definition: A Deque (double-ended queue) is a linear collection that allows insertion and removal at both the head and the tail, supporting both FIFO and LIFO orders.",
            "Technical Definition: java.util.Deque<E> extends Queue<E> and defines methods for both ends: addFirst/offerFirst, removeFirst/pollFirst, getFirst/peekFirst, and corresponding addLast/offerLast, removeLast/pollLast, getLast/peekLast. It also provides stack methods push, pop, and peek.",
            "Beginner-Friendly Explanation: A Deque is like a double-ended pipe where you can put things in and take them out from either side, like a deck of cards you can deal from top or bottom."
        ],
        lists: [
            {
                title: "First-End Operations (addFirst, offerFirst, removeFirst, pollFirst, getFirst, peekFirst)",
                definitions: [
                    "Core Definition: Operations that target the head (front) of the deque.",
                    "Technical Definition: addFirst/offerFirst insert at the front; removeFirst/pollFirst retrieve and remove the front; getFirst/peekFirst inspect the front. addFirst/removeFirst/getFirst throw exceptions on failure, while offerFirst/pollFirst/peekFirst return special values.",
                    "Beginner-Friendly Explanation: These methods let you work with the front of the deque, like adding a card to the top of a deck or taking the top card."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax for first-end operations",
                            code: `Deque<String> deque = new ArrayDeque<>();
deque.addFirst("A");      // Throws if full
boolean ok = deque.offerFirst("B"); // Returns false if full
String first = deque.removeFirst(); // Throws if empty
String firstOrNull = deque.pollFirst(); // Returns null if empty
String head = deque.getFirst();    // Throws if empty
String headOrNull = deque.peekFirst(); // Returns null if empty`,
                            explanations: [
                                "addFirst/offerFirst insert at the head.",
                                "removeFirst/pollFirst retrieve and remove from the head.",
                                "getFirst/peekFirst inspect the head without removing."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using first-end operations as a stack",
                        codeExamples: [
                            {
                                description: "Push and pop from the front",
                                code: `import java.util.Deque;
import java.util.ArrayDeque;

public class DequeFirstOpsExample {
    public static void main(String[] args) {
        Deque<String> deque = new ArrayDeque<>();
        deque.addFirst("A");   // front: A
        deque.addFirst("B");   // front: B, A
        deque.addFirst("C");   // front: C, B, A

        System.out.println("Peek first: " + deque.peekFirst()); // C
        System.out.println("Poll first: " + deque.pollFirst()); // C
        System.out.println("Remove first: " + deque.removeFirst()); // B
        System.out.println("Remaining: " + deque);
    }
}`,
                                explanations: [
                                    "Adding at the front reverses the order; last added is first removed (LIFO).",
                                    "peekFirst shows 'C' without removal.",
                                    "pollFirst removes 'C', then removeFirst removes 'B', leaving 'A'."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Peek first: C
Poll first: C
Remove first: B
Remaining: [A]`,
                            explanations: [
                                "The deque behaved like a stack: C was added last and removed first.",
                                "After two removals, only 'A' remains."
                            ]
                        },
                        explanations: [
                            "This demonstrates the stack-like behavior achievable with Deque first-end operations."
                        ]
                    }
                ],
                commonCases: [
                    "Implementing a stack without the legacy Stack class.",
                    "Undo/redo functionality where the most recent action is processed first."
                ]
            },
            {
                title: "Last-End Operations (addLast, offerLast, removeLast, pollLast, getLast, peekLast)",
                definitions: [
                    "Core Definition: Operations that target the tail (back) of the deque.",
                    "Technical Definition: addLast/offerLast insert at the back; removeLast/pollLast retrieve and remove the back; getLast/peekLast inspect the back. Exception-throwing vs special-value pairs analogous to first-end.",
                    "Beginner-Friendly Explanation: These methods work with the back of the deque, like adding to the bottom of a deck or taking from the bottom."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax for last-end operations",
                            code: `Deque<String> deque = new ArrayDeque<>();
deque.addLast("A");       // Throws if full
deque.offerLast("B");     // Returns false if full
String last = deque.removeLast(); // Throws if empty
String lastOrNull = deque.pollLast(); // Returns null if empty
String tail = deque.getLast();      // Throws if empty
String tailOrNull = deque.peekLast(); // Returns null if empty`,
                            explanations: [
                                "addLast/offerLast insert at the tail.",
                                "removeLast/pollLast retrieve and remove from the tail.",
                                "getLast/peekLast inspect the tail without removal."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using last-end operations for FIFO and reverse access",
                        codeExamples: [
                            {
                                description: "Queue-like behavior with addLast and pollFirst",
                                code: `import java.util.Deque;
import java.util.ArrayDeque;

public class DequeLastOpsExample {
    public static void main(String[] args) {
        Deque<String> deque = new ArrayDeque<>();
        deque.addLast("A"); // tail: A
        deque.addLast("B"); // tail: B
        deque.addLast("C"); // tail: C

        System.out.println("Peek last: " + deque.peekLast()); // C
        System.out.println("Poll first (FIFO): " + deque.pollFirst()); // A
        System.out.println("Poll last (LIFO): " + deque.pollLast()); // C
        System.out.println("Remaining: " + deque);
    }
}`,
                                explanations: [
                                    "addLast adds to the back, so order is A, B, C.",
                                    "peekLast shows C, the tail.",
                                    "pollFirst removes A (FIFO), then pollLast removes C (reverse).",
                                    "Remaining deque contains B."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Peek last: C
Poll first (FIFO): A
Poll last (LIFO): C
Remaining: [B]`,
                            explanations: [
                                "The combination of addLast and pollFirst gives standard FIFO queue behavior.",
                                "pollLast removes the tail, demonstrating double-ended capability."
                            ]
                        },
                        explanations: [
                            "This illustrates how a Deque can act as both a queue and a stack depending on which end is used."
                        ]
                    }
                ],
                commonCases: [
                    "Implementing a standard FIFO queue using addLast and pollFirst.",
                    "Algorithms that need to remove from both ends, such as sliding window maximum."
                ]
            },
            {
                title: "Stack Methods (push, pop, peek)",
                definitions: [
                    "Core Definition: Convenience methods that mimic stack behavior by operating on the front of the deque.",
                    "Technical Definition: push(E e) is equivalent to addFirst(e); pop() is equivalent to removeFirst(); peek() (from Deque) is equivalent to peekFirst().",
                    "Beginner-Friendly Explanation: push adds an item on top of the stack, pop takes the top item off, and peek looks at the top item without removing it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax for stack methods",
                            code: `Deque<String> stack = new ArrayDeque<>();
stack.push("A");       // same as addFirst
String top = stack.peek(); // same as peekFirst, returns null if empty
String popped = stack.pop(); // same as removeFirst, throws if empty`,
                            explanations: [
                                "push inserts at the front.",
                                "peek inspects the front without removal, returning null if empty.",
                                "pop removes and returns the front, throwing NoSuchElementException if empty."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using Deque as a stack",
                        codeExamples: [
                            {
                                description: "Pushing and popping elements",
                                code: `import java.util.Deque;
import java.util.ArrayDeque;

public class DequeStackExample {
    public static void main(String[] args) {
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(1);
        stack.push(2);
        stack.push(3);
        System.out.println("Peek: " + stack.peek()); // 3
        System.out.println("Pop: " + stack.pop());   // 3
        System.out.println("Pop: " + stack.pop());   // 2
        System.out.println("Stack now: " + stack);
    }
}`,
                                explanations: [
                                    "push adds to the front, so the last pushed is at the front.",
                                    "peek shows 3, the top.",
                                    "Two pops remove 3 and 2, leaving [1]."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Peek: 3
Pop: 3
Pop: 2
Stack now: [1]`,
                            explanations: [
                                "The order is LIFO: 3 was pushed last and popped first.",
                                "After two pops, only 1 remains."
                            ]
                        },
                        explanations: [
                            "Deque is the recommended replacement for Stack because it is interface-based and supports both LIFO and FIFO."
                        ]
                    }
                ],
                commonCases: [
                    "Expression evaluation and syntax parsing.",
                    "Undo stacks in editors.",
                    "Depth-first traversal using an explicit stack."
                ]
            },
            {
                title: "Removal of First/Last Occurrence (removeFirstOccurrence, removeLastOccurrence)",
                definitions: [
                    "Core Definition: Methods that remove the first or last occurrence of a specified element from the deque.",
                    "Technical Definition: removeFirstOccurrence(Object o) traverses from head to tail and removes the first element equal to o; removeLastOccurrence(Object o) traverses from tail to head and removes the first match encountered. Both return boolean.",
                    "Beginner-Friendly Explanation: These methods let you delete a specific item from the deque, either the first one you find from the front or the first one from the back."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax for occurrence removal",
                            code: `Deque<String> deque = new ArrayDeque<>();
deque.addLast("A");
deque.addLast("B");
deque.addLast("A");
boolean removedFirst = deque.removeFirstOccurrence("A"); // removes first A
boolean removedLast = deque.removeLastOccurrence("A");  // removes last A (if exists)`,
                            explanations: [
                                "removeFirstOccurrence deletes the first 'A' encountered from head to tail.",
                                "removeLastOccurrence deletes the first 'A' encountered from tail to head (i.e., the last 'A' in order)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Removing first and last occurrences",
                        codeExamples: [
                            {
                                description: "Demonstrates directional removal",
                                code: `import java.util.Deque;
import java.util.ArrayDeque;

public class DequeOccurrenceExample {
    public static void main(String[] args) {
        Deque<String> deque = new ArrayDeque<>();
        deque.addLast("A");
        deque.addLast("B");
        deque.addLast("A");
        deque.addLast("C");
        deque.addLast("A");

        System.out.println("Original: " + deque);
        boolean first = deque.removeFirstOccurrence("A");
        System.out.println("After removeFirstOccurrence A: " + deque);
        boolean last = deque.removeLastOccurrence("A");
        System.out.println("After removeLastOccurrence A: " + deque);
    }
}`,
                                explanations: [
                                    "Original deque contains A, B, A, C, A.",
                                    "removeFirstOccurrence('A') removes the first A (index 0).",
                                    "removeLastOccurrence('A') removes the last A (now at index 3, originally index 4)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Original: [A, B, A, C, A]
After removeFirstOccurrence A: [B, A, C, A]
After removeLastOccurrence A: [B, A, C]`,
                            explanations: [
                                "First removal deletes the leftmost A.",
                                "Second removal deletes the rightmost A.",
                                "Final deque is [B, A, C]."
                            ]
                        },
                        explanations: [
                            "These methods are useful when multiple equal elements exist and direction matters."
                        ]
                    }
                ],
                commonCases: [
                    "Removing the oldest duplicate in a history deque.",
                    "Removing the most recent duplicate in an undo log."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using Stack class instead of Deque",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `Stack<String> stack = new Stack<>();
stack.push("A");
String top = stack.peek();`,
                                explanations: [
                                    "Stack is a legacy class with synchronized methods, which may be slower.",
                                    "It extends Vector, adding unnecessary overhead and a non-interface design."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `Deque<String> stack = new ArrayDeque<>();
stack.push("A");
String top = stack.peek();`,
                                explanations: [
                                    "ArrayDeque is the recommended replacement, offering better performance and interface-based usage.",
                                    "Deque provides the same push/pop/peek methods."
                                ]
                            }
                        ],
                        explanations: [
                            "Using legacy Stack can lead to performance issues and poor design.",
                            "Debugging: Replace Stack with Deque to avoid synchronization overhead."
                        ]
                    },
                    {
                        description: "Confusing addFirst with addLast when implementing a queue",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `Deque<String> deque = new ArrayDeque<>();
deque.addFirst("A");
deque.addFirst("B");
// Expect FIFO: A then B, but actual: B then A
String first = deque.pollFirst(); // returns B, not A`,
                                explanations: [
                                    "Adding at the front reverses order, so the FIFO expectation fails.",
                                    "The first polled element is B, not A."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `Deque<String> deque = new ArrayDeque<>();
deque.addLast("A");
deque.addLast("B");
String first = deque.pollFirst(); // returns A`,
                                explanations: [
                                    "Using addLast ensures FIFO order because elements are added to the tail.",
                                    "pollFirst then removes the head, preserving insertion order."
                                ]
                            }
                        ],
                        explanations: [
                            "The error is a misunderstanding of which end addFirst affects.",
                            "For FIFO, always use addLast/offerLast with pollFirst/removeFirst."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Deque Interface - https://docs.oracle.com/javase/8/docs/api/java/util/Deque.html",
                    "Oracle Tutorial - Deque Implementations - https://docs.oracle.com/javase/tutorial/collections/implementations/deque.html",
                    "Effective Java Item 47: Prefer Collection to Stream as a return type (discusses Deque) - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Core Concept: ArrayDeque Implementation",
        definitions: [
            "Core Definition: ArrayDeque is a resizable-array implementation of the Deque interface with no capacity restrictions and no null elements allowed.",
            "Technical Definition: java.util.ArrayDeque<E> is a dynamic array that grows as needed, storing elements in a circular buffer. It provides amortized O(1) time for insertion, removal, and inspection at both ends. It is not thread-safe.",
            "Beginner-Friendly Explanation: ArrayDeque is like a flexible box that can grow and lets you add or remove items from either side very quickly. It cannot hold null."
        ],
        lists: [
            {
                title: "Constructors and Capacity",
                definitions: [
                    "Core Definition: ArrayDeque provides constructors to create an empty deque, an empty deque with initial capacity, or a deque initialized with a collection.",
                    "Technical Definition: ArrayDeque() creates an empty deque with default initial capacity (16). ArrayDeque(int numElements) creates an empty deque with an initial capacity sufficient to hold numElements. ArrayDeque(Collection<? extends E> c) creates a deque containing the elements of c in iteration order.",
                    "Beginner-Friendly Explanation: You can create an empty ArrayDeque, one with a starting size, or one pre-filled with items from another collection."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Constructor syntax",
                            code: `Deque<String> deque1 = new ArrayDeque<>(); // default
Deque<String> deque2 = new ArrayDeque<>(100); // initial capacity
Deque<String> deque3 = new ArrayDeque<>(Arrays.asList("A", "B", "C"));`,
                            explanations: [
                                "The diamond operator infers the type.",
                                "Initial capacity hints help performance.",
                                "Collection constructor copies elements in iteration order."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating ArrayDeque with different constructors",
                        codeExamples: [
                            {
                                description: "Shows all constructors",
                                code: `import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;

public class ArrayDequeConstructors {
    public static void main(String[] args) {
        Deque<String> d1 = new ArrayDeque<>();
        d1.add("A");

        Deque<String> d2 = new ArrayDeque<>(20);
        d2.add("B");

        Deque<String> d3 = new ArrayDeque<>(Arrays.asList("C", "D", "E"));
        System.out.println("d1: " + d1);
        System.out.println("d2: " + d2);
        System.out.println("d3: " + d3);
    }
}`,
                                explanations: [
                                    "d1 uses default capacity and then adds 'A'.",
                                    "d2 pre-allocates capacity 20.",
                                    "d3 is initialized with 'C', 'D', 'E'."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `d1: [A]
d2: [B]
d3: [C, D, E]`,
                            explanations: [
                                "Each constructor initializes the deque as expected."
                            ]
                        },
                        explanations: [
                            "Choosing the right constructor can improve performance by reducing resizing."
                        ]
                    }
                ],
                commonCases: [
                    "Using the collection constructor to convert a List to a Deque.",
                    "Pre-allocating capacity in performance-critical loops."
                ]
            },
            {
                title: "Operations and Null Handling",
                definitions: [
                    "Core Definition: ArrayDeque supports all Deque operations with amortized constant time and rejects null elements.",
                    "Technical Definition: Because ArrayDeque uses a circular array and a head/tail index, addFirst/addLast, pollFirst/pollLast, peekFirst/peekLast are O(1). Null insertion throws NullPointerException.",
                    "Beginner-Friendly Explanation: You can quickly add or remove from both ends, but you cannot put a null inside."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic operations",
                            code: `Deque<Integer> deque = new ArrayDeque<>();
deque.addFirst(1);
deque.addLast(2);
Integer first = deque.pollFirst(); // 1
Integer last = deque.pollLast();   // 2`,
                            explanations: [
                                "addFirst and addLast insert at opposite ends.",
                                "pollFirst removes from head, pollLast from tail."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrating null rejection and performance",
                        codeExamples: [
                            {
                                description: "Attempting to add null throws exception",
                                code: `import java.util.ArrayDeque;
import java.util.Deque;

public class ArrayDequeNullExample {
    public static void main(String[] args) {
        Deque<String> deque = new ArrayDeque<>();
        try {
            deque.add(null);
        } catch (NullPointerException e) {
            System.out.println("Caught NullPointerException");
        }
    }
}`,
                                explanations: [
                                    "ArrayDeque does not allow null.",
                                    "add(null) throws NullPointerException immediately."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Caught NullPointerException`,
                            explanations: [
                                "The exception is thrown as soon as null is added, ensuring no nulls in the deque."
                            ]
                        },
                        explanations: [
                            "This behavior simplifies logic because poll/peek returning null always means empty."
                        ]
                    }
                ],
                commonCases: [
                    "Using ArrayDeque as a stack in recursive algorithms to avoid StackOverflowError.",
                    "Using as a queue in breadth-first search for efficient FIFO operations."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using ArrayDeque with null elements",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `Deque<String> deque = new ArrayDeque<>();
deque.add(null); // throws NullPointerException`,
                                explanations: [
                                    "ArrayDeque explicitly disallows null.",
                                    "This exception can crash the program if not caught."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `Deque<String> deque = new LinkedList<>();
deque.add(null); // LinkedList allows null`,
                                explanations: [
                                    "If null is required, use LinkedList instead.",
                                    "Alternatively, use a sentinel value like empty string."
                                ]
                            }
                        ],
                        explanations: [
                            "The error is using an implementation that doesn't support null when null is needed.",
                            "Debugging: Check the implementation's null policy before adding elements."
                        ]
                    },
                    {
                        description: "Assuming thread safety with ArrayDeque",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `Deque<Integer> deque = new ArrayDeque<>();
// Multiple threads calling deque.addFirst() concurrently`,
                                explanations: [
                                    "ArrayDeque is not thread-safe.",
                                    "Concurrent modification can corrupt internal state or cause data races."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `Deque<Integer> deque = new java.util.concurrent.ConcurrentLinkedDeque<>();
// Now safe for concurrent use`,
                                explanations: [
                                    "ConcurrentLinkedDeque is designed for thread-safe operations.",
                                    "For blocking behavior, use LinkedBlockingDeque."
                                ]
                            }
                        ],
                        explanations: [
                            "ArrayDeque must be externally synchronized if shared among threads.",
                            "Use concurrent collections for thread safety."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java ArrayDeque - https://docs.oracle.com/javase/8/docs/api/java/util/ArrayDeque.html",
                    "Java Collections Framework Guide - https://docs.oracle.com/javase/tutorial/collections/implementations/deque.html"
                ]
            }
        ]
    },
    {
        title: "Core Concept: LinkedList as Queue/Deque",
        definitions: [
            "Core Definition: LinkedList is a doubly-linked list implementation that implements both List and Deque, allowing it to be used as a queue, deque, or list.",
            "Technical Definition: java.util.LinkedList<E> implements List<E> and Deque<E>. It provides O(1) insertion/removal at both ends, O(n) indexed access, and permits null elements. It is not thread-safe.",
            "Beginner-Friendly Explanation: LinkedList is like a chain of boxes where each box knows its neighbors. You can easily add or remove boxes at the ends, and it can be used as a line (queue) or a deck (deque)."
        ],
        lists: [
            {
                title: "Constructors and Implementation Details",
                definitions: [
                    "Core Definition: LinkedList provides two constructors: an empty list and one initialized with a collection.",
                    "Technical Definition: LinkedList() creates an empty list; LinkedList(Collection<? extends E> c) creates a list containing the elements of c in iteration order. Internally, it uses doubly-linked nodes with head and tail pointers.",
                    "Beginner-Friendly Explanation: You can create an empty LinkedList or pre-fill it with items from another collection."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Constructor syntax",
                            code: `LinkedList<String> list = new LinkedList<>();
LinkedList<String> fromCollection = new LinkedList<>(Arrays.asList("A", "B", "C"));`,
                            explanations: [
                                "Default constructor creates empty list.",
                                "Collection constructor copies elements."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating LinkedList and using as Deque",
                        codeExamples: [
                            {
                                description: "Using LinkedList as queue and stack",
                                code: `import java.util.LinkedList;
import java.util.Deque;

public class LinkedListDequeExample {
    public static void main(String[] args) {
        Deque<String> deque = new LinkedList<>();
        deque.addLast("A"); // queue add
        deque.addLast("B");
        deque.addFirst("C"); // stack push
        System.out.println("Deque: " + deque);
        System.out.println("Poll first: " + deque.pollFirst()); // C
        System.out.println("Poll last: " + deque.pollLast()); // B
    }
}`,
                                explanations: [
                                    "LinkedList can act as Deque with addLast, addFirst, pollFirst, pollLast.",
                                    "Order after operations: C at front, then A, B.",
                                    "pollFirst returns C, pollLast returns B."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Deque: [C, A, B]
Poll first: C
Poll last: B`,
                            explanations: [
                                "The deque stores [C, A, B] because addFirst put C at front.",
                                "pollFirst removes C, pollLast removes B."
                            ]
                        },
                        explanations: [
                            "LinkedList's dual nature allows easy switching between queue and stack behavior."
                        ]
                    }
                ],
                commonCases: [
                    "When null elements must be stored.",
                    "When frequent insertions/removals at both ends are required and random access is rare."
                ]
            },
            {
                title: "Queue/Deque Operations and Null Handling",
                definitions: [
                    "Core Definition: LinkedList supports all Queue and Deque methods, and unlike ArrayDeque, it allows null elements.",
                    "Technical Definition: Because LinkedList permits null, poll()/peek() returning null is ambiguous—it can mean empty or a null head. Users must check isEmpty() to disambiguate.",
                    "Beginner-Friendly Explanation: You can put null into a LinkedList, but then when you take something out and get null, you can't be sure if it was empty or actually contained null."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using queue methods with null",
                            code: `Queue<String> queue = new LinkedList<>();
queue.offer(null);
String head = queue.poll(); // returns null
if (head == null && queue.isEmpty()) {
    System.out.println("Queue was empty");
} else {
    System.out.println("Head was null or non-null: " + head);
}`,
                            explanations: [
                                "offer(null) inserts a null element.",
                                "poll returns null; to interpret correctly, check isEmpty()."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Handling null in LinkedList queue",
                        codeExamples: [
                            {
                                description: "Correctly checking for null",
                                code: `import java.util.LinkedList;
import java.util.Queue;

public class LinkedListNullExample {
    public static void main(String[] args) {
        Queue<String> queue = new LinkedList<>();
        queue.offer(null);
        queue.offer("A");
        String first = queue.poll();
        if (first == null && !queue.isEmpty()) {
            System.out.println("First was null, queue not empty");
        }
        System.out.println("Remaining: " + queue);
    }
}`,
                                explanations: [
                                    "The queue contains null then 'A'.",
                                    "poll returns null, but isEmpty() is false, so we know the head was null.",
                                    "Output prints the special message and remaining queue [A]."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `First was null, queue not empty
Remaining: [A]`,
                            explanations: [
                                "The check correctly identifies null as a valid element.",
                                "The queue still has 'A'."
                            ]
                        },
                        explanations: [
                            "This pattern is necessary when using LinkedList because of null support."
                        ]
                    }
                ],
                commonCases: [
                    "Legacy code that uses null as a sentinel value.",
                    "When converting between List and Queue/Deque functionalities."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming poll/peek null always means empty",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `Queue<String> queue = new LinkedList<>();
queue.add(null);
String head = queue.poll();
if (head == null) {
    System.out.println("Queue empty"); // wrong
}`,
                                explanations: [
                                    "LinkedList allows null, so poll returning null does not necessarily mean empty.",
                                    "This logic would incorrectly report empty when the head was null."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `Queue<String> queue = new LinkedList<>();
queue.add(null);
String head = queue.poll();
if (head == null && queue.isEmpty()) {
    System.out.println("Queue empty");
} else if (head == null) {
    System.out.println("Head was null, but queue not empty");
}`,
                                explanations: [
                                    "Checking isEmpty() resolves ambiguity.",
                                    "This correctly distinguishes between empty and null head."
                                ]
                            }
                        ],
                        explanations: [
                            "Always check isEmpty() when using LinkedList and null may be present."
                        ]
                    },
                    {
                        description: "Using LinkedList for large queues where memory is critical",
                        codeExamples: [
                            {
                                description: "Inefficient code",
                                code: `Queue<Integer> queue = new LinkedList<>();
for (int i = 0; i < 1_000_000; i++) {
    queue.add(i);
}`,
                                explanations: [
                                    "LinkedList stores each element in a node with two references, consuming much more memory than an array-based deque.",
                                    "May lead to OutOfMemoryError sooner."
                                ]
                            },
                            {
                                description: "Better code",
                                code: `Queue<Integer> queue = new ArrayDeque<>();
for (int i = 0; i < 1_000_000; i++) {
    queue.add(i);
}`,
                                explanations: [
                                    "ArrayDeque uses a contiguous array, reducing memory overhead.",
                                    "Performance is also better due to cache locality."
                                ]
                            }
                        ],
                        explanations: [
                            "Choose ArrayDeque for large queues when nulls are not needed."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java LinkedList - https://docs.oracle.com/javase/8/docs/api/java/util/LinkedList.html",
                    "Java Collections Framework Tutorial - https://docs.oracle.com/javase/tutorial/collections/implementations/list.html"
                ]
            }
        ]
    },
    {
        title: "Core Concept: PriorityQueue",
        definitions: [
            "Core Definition: PriorityQueue is an unbounded queue that orders elements according to their natural ordering or a provided Comparator, with the head being the smallest (or highest priority) element.",
            "Technical Definition: java.util.PriorityQueue<E> is based on a binary heap (priority heap). It provides O(log n) time for enqueueing and dequeueing, O(1) for peek, and O(n) for contains/removal by object. It does not permit null elements and is not thread-safe.",
            "Beginner-Friendly Explanation: PriorityQueue is like a hospital emergency room: patients are seen based on the severity of their condition, not the order they arrived. The most urgent patient (smallest or highest priority) is treated first."
        ],
        lists: [
            {
                title: "Constructors and Comparator",
                definitions: [
                    "Core Definition: PriorityQueue provides constructors to create a queue with natural ordering or a custom comparator, optionally with initial capacity or from a collection.",
                    "Technical Definition: PriorityQueue() uses natural ordering. PriorityQueue(Comparator<? super E> comparator) uses the given comparator. PriorityQueue(int initialCapacity) and PriorityQueue(Collection<? extends E> c) are also available.",
                    "Beginner-Friendly Explanation: You can create a PriorityQueue that orders items naturally (like numbers ascending) or using your own rule (like by length of strings)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Constructor syntax",
                            code: `PriorityQueue<Integer> natural = new PriorityQueue<>();
PriorityQueue<String> byLength = new PriorityQueue<>(Comparator.comparingInt(String::length));
PriorityQueue<Integer> withCapacity = new PriorityQueue<>(100);`,
                            explanations: [
                                "natural orders integers ascending.",
                                "byLength orders strings by length.",
                                "withCapacity pre-allocates space for 100 elements."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using natural ordering and custom comparator",
                        codeExamples: [
                            {
                                description: "PriorityQueue with different comparators",
                                code: `import java.util.PriorityQueue;
import java.util.Comparator;

public class PriorityQueueConstructors {
    public static void main(String[] args) {
        PriorityQueue<Integer> numbers = new PriorityQueue<>();
        numbers.add(5);
        numbers.add(1);
        numbers.add(3);
        System.out.println("Natural order poll: " + numbers.poll()); // 1

        PriorityQueue<String> byLength = new PriorityQueue<>(Comparator.comparingInt(String::length));
        byLength.add("apple");
        byLength.add("pear");
        byLength.add("fig");
        System.out.println("By length poll: " + byLength.poll()); // fig (length 3)
    }
}`,
                                explanations: [
                                    "Natural order: smallest integer comes first.",
                                    "Custom comparator: strings ordered by length, so shortest first."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Natural order poll: 1
By length poll: fig`,
                            explanations: [
                                "poll returns the head, which is the smallest integer 1.",
                                "For strings, 'fig' (length 3) is shorter than 'pear' (4) and 'apple' (5)."
                            ]
                        },
                        explanations: [
                            "The comparator determines the head element."
                        ]
                    }
                ],
                commonCases: [
                    "Task scheduling by priority.",
                    "Dijkstra's algorithm using a min-heap."
                ]
            },
            {
                title: "Ordering and Heap Operations",
                definitions: [
                    "Core Definition: PriorityQueue maintains a binary heap where the head is the least element according to the ordering, and insertion/removal maintain heap property.",
                    "Technical Definition: add/offer insert an element and sift it up (O(log n)); poll/remove retrieve and remove the head and sift down (O(log n)); peek is O(1).",
                    "Beginner-Friendly Explanation: The queue automatically keeps the smallest/highest-priority item at the front, so you don't have to sort it manually."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic heap operations",
                            code: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.offer(10);
pq.offer(2);
pq.offer(8);
int min = pq.peek(); // 2
int removed = pq.poll(); // 2`,
                            explanations: [
                                "After offers, the heap has 2 as head.",
                                "peek returns 2 without removal; poll removes it."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrating heap order",
                        codeExamples: [
                            {
                                description: "Adding and polling elements",
                                code: `import java.util.PriorityQueue;

public class PriorityQueueOrderExample {
    public static void main(String[] args) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        pq.add(5);
        pq.add(1);
        pq.add(4);
        pq.add(2);
        pq.add(3);
        while (!pq.isEmpty()) {
            System.out.print(pq.poll() + " ");
        }
    }
}`,
                                explanations: [
                                    "Elements are added out of order.",
                                    "poll returns them in sorted order: 1 2 3 4 5."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `1 2 3 4 5`,
                            explanations: [
                                "The heap ensures the smallest element is always at the head.",
                                "Repeated polling yields ascending order."
                            ]
                        },
                        explanations: [
                            "This demonstrates priority ordering, not insertion order."
                        ]
                    }
                ],
                commonCases: [
                    "Heap sort implementation.",
                    "Real-time scheduling where the highest priority task runs first."
                ]
            },
            {
                title: "Iterator Ordering vs Poll Ordering",
                definitions: [
                    "Core Definition: The iterator of PriorityQueue does not guarantee any particular order; only poll/peek respect the priority ordering.",
                    "Technical Definition: The iterator traverses the underlying array (heap) in its internal storage order, which is not sorted. To get sorted order, poll repeatedly or copy to a sorted collection.",
                    "Beginner-Friendly Explanation: If you loop through a PriorityQueue with a for-each, you might see items in a weird order. Only when you use poll do you get them from smallest to largest."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Iterator vs poll order",
                            code: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.add(5); pq.add(1); pq.add(4); pq.add(2); pq.add(3);
for (int x : pq) {
    System.out.print(x + " "); // unpredictable, e.g., 1 2 4 5 3
}
while (!pq.isEmpty()) {
    System.out.print(pq.poll() + " "); // 1 2 3 4 5
}`,
                            explanations: [
                                "The for-each uses the iterator, which may output the heap array in level order.",
                                "poll repeatedly gives sorted order."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Comparing iterator and poll output",
                        codeExamples: [
                            {
                                description: "Shows different orders",
                                code: `import java.util.PriorityQueue;

public class PriorityQueueIteratorExample {
    public static void main(String[] args) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        pq.add(5); pq.add(1); pq.add(4); pq.add(2); pq.add(3);
        System.out.print("Iterator: ");
        for (int x : pq) System.out.print(x + " ");
        System.out.println();
        System.out.print("Poll: ");
        while (!pq.isEmpty()) System.out.print(pq.poll() + " ");
    }
}`,
                                explanations: [
                                    "Iterator output is heap array order (e.g., 1 2 4 5 3).",
                                    "Poll output is sorted: 1 2 3 4 5."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Iterator: 1 2 4 5 3 
Poll: 1 2 3 4 5`,
                            explanations: [
                                "The iterator shows the heap's level-order traversal, not sorted order.",
                                "Polling removes in priority order."
                            ]
                        },
                        explanations: [
                            "Understanding this distinction avoids subtle bugs when printing or processing the queue."
                        ]
                    }
                ],
                commonCases: [
                    "Debugging PriorityQueue contents by iterating may be misleading; use poll for ordered inspection."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using iterator to get sorted order",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.add(5); pq.add(1); pq.add(4);
for (int x : pq) {
    System.out.println(x); // May print 1 5 4, not sorted
}`,
                                explanations: [
                                    "Iterator does not guarantee sorted order.",
                                    "Output is heap internal order."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.add(5); pq.add(1); pq.add(4);
while (!pq.isEmpty()) {
    System.out.println(pq.poll()); // 1 4 5 sorted
}`,
                                explanations: [
                                    "poll removes in priority order, producing sorted output."
                                ]
                            }
                        ],
                        explanations: [
                            "Always use poll to retrieve elements in priority order."
                        ]
                    },
                    {
                        description: "Adding null to PriorityQueue",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `PriorityQueue<String> pq = new PriorityQueue<>();
pq.add(null); // throws NullPointerException`,
                                explanations: [
                                    "PriorityQueue does not permit null."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `PriorityQueue<String> pq = new PriorityQueue<>();
pq.add("A"); // valid`,
                                explanations: [
                                    "Use non-null values."
                                ]
                            }
                        ],
                        explanations: [
                            "Check the null policy of the queue implementation before adding."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java PriorityQueue - https://docs.oracle.com/javase/8/docs/api/java/util/PriorityQueue.html",
                    "Java Tutorial - Priority Queue - https://docs.oracle.com/javase/tutorial/collections/interfaces/queue.html"
                ]
            }
        ]
    },
    {
        title: "Core Concept: BlockingQueue Interface and Implementations",
        definitions: [
            "Core Definition: BlockingQueue is a Queue that supports operations that wait for the queue to become non-empty when retrieving an element, and wait for space to become available when storing an element.",
            "Technical Definition: java.util.concurrent.BlockingQueue<E> extends Queue<E> and adds methods: put(e) (blocks if full), take() (blocks if empty), offer(e, time, unit) and poll(time, unit) with timeouts. It is designed for producer-consumer scenarios and thread coordination.",
            "Beginner-Friendly Explanation: BlockingQueue is like a pipe between workers: if the pipe is full, the sender waits; if empty, the receiver waits. It automatically manages waiting so threads don't busy-wait."
        ],
        lists: [
            {
                title: "Blocking Insertion (put, offer with timeout)",
                definitions: [
                    "Core Definition: Methods to insert an element, blocking if necessary when the queue is full.",
                    "Technical Definition: put(E e) inserts the element, waiting indefinitely for space if the queue is bounded. offer(E e, long timeout, TimeUnit unit) inserts, waiting up to the specified time; returns false if timeout elapses.",
                    "Beginner-Friendly Explanation: put is like 'I'll wait as long as it takes to put this in'; offer with timeout is like 'I'll wait at most 5 seconds'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Blocking insertion syntax",
                            code: `BlockingQueue<String> queue = new ArrayBlockingQueue<>(10);
queue.put("A"); // blocks if full
boolean added = queue.offer("B", 2, TimeUnit.SECONDS); // waits up to 2s`,
                            explanations: [
                                "put blocks indefinitely if the queue is full.",
                                "offer with timeout waits for space, returns false if timeout."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Producer using put and offer with timeout",
                        codeExamples: [
                            {
                                description: "Demonstrates blocking insert on full queue",
                                code: `import java.util.concurrent.*;

public class BlockingInsertExample {
    public static void main(String[] args) throws InterruptedException {
        BlockingQueue<String> queue = new ArrayBlockingQueue<>(1);
        queue.put("A"); // fills queue
        // Now queue is full
        new Thread(() -> {
            try {
                Thread.sleep(1000);
                queue.take(); // remove one element after 1s
            } catch (InterruptedException e) {}
        }).start();

        long start = System.currentTimeMillis();
        queue.put("B"); // blocks until space available
        long end = System.currentTimeMillis();
        System.out.println("put blocked for " + (end - start) + " ms");
    }
}`,
                                explanations: [
                                    "The queue has capacity 1, so after putting 'A', it's full.",
                                    "A separate thread removes 'A' after 1 second.",
                                    "The main thread calls put('B'), which blocks until the removal, then completes.",
                                    "The blocking duration is approximately 1000 ms."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `put blocked for 1000 ms`,
                            explanations: [
                                "The exact time may vary slightly due to scheduling, but should be around 1000 ms.",
                                "This demonstrates blocking behavior."
                            ]
                        },
                        explanations: [
                            "Blocking insertion is essential for producer threads to avoid losing data when buffer is full."
                        ]
                    }
                ],
                commonCases: [
                    "Logging frameworks where producers wait if buffer fills.",
                    "Task submission to a thread pool with bounded queue."
                ]
            },
            {
                title: "Blocking Removal (take, poll with timeout)",
                definitions: [
                    "Core Definition: Methods to retrieve and remove an element, blocking if necessary when the queue is empty.",
                    "Technical Definition: take() retrieves and removes the head, waiting indefinitely if empty. poll(long timeout, TimeUnit unit) waits up to the specified time; returns null on timeout.",
                    "Beginner-Friendly Explanation: take is like 'I'll wait until there's something to take'; poll with timeout is like 'I'll wait 5 seconds, then give up'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Blocking removal syntax",
                            code: `BlockingQueue<String> queue = new LinkedBlockingQueue<>();
String item = queue.take(); // blocks if empty
String itemOrNull = queue.poll(2, TimeUnit.SECONDS); // waits 2s`,
                            explanations: [
                                "take blocks indefinitely if empty.",
                                "poll with timeout returns null if no item within 2 seconds."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Consumer using take and poll with timeout",
                        codeExamples: [
                            {
                                description: "Demonstrates blocking removal",
                                code: `import java.util.concurrent.*;

public class BlockingRemoveExample {
    public static void main(String[] args) throws InterruptedException {
        BlockingQueue<String> queue = new LinkedBlockingQueue<>();
        new Thread(() -> {
            try {
                Thread.sleep(1000);
                queue.put("Hello");
            } catch (InterruptedException e) {}
        }).start();

        long start = System.currentTimeMillis();
        String item = queue.take(); // blocks until item available
        long end = System.currentTimeMillis();
        System.out.println("Received: " + item + " after " + (end - start) + " ms");
    }
}`,
                                explanations: [
                                    "A producer thread puts 'Hello' after 1 second.",
                                    "The main thread calls take(), which blocks until that put.",
                                    "Output shows received message and approximate wait time of 1000 ms."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Received: Hello after 1000 ms`,
                            explanations: [
                                "The consumer waited for the producer to add an item.",
                                "This illustrates blocking removal."
                            ]
                        },
                        explanations: [
                            "Blocking removal is key for consumer threads to efficiently wait for work."
                        ]
                    }
                ],
                commonCases: [
                    "Worker threads in a thread pool waiting for tasks.",
                    "Message consumers in a messaging system."
                ]
            },
            {
                title: "Draining Operations (drainTo)",
                definitions: [
                    "Core Definition: drainTo transfers all available elements from the queue to a given collection, removing them from the queue.",
                    "Technical Definition: drainTo(Collection<? super E> c) removes all available elements and adds them to c. drainTo(Collection<? super E> c, int maxElements) removes up to maxElements. This operation may be more efficient than repeated polls.",
                    "Beginner-Friendly Explanation: drainTo is like pouring all items from the queue into a bucket at once, rather than taking them one by one."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "drainTo syntax",
                            code: `BlockingQueue<Integer> queue = new LinkedBlockingQueue<>();
List<Integer> list = new ArrayList<>();
queue.drainTo(list); // all elements
queue.drainTo(list, 10); // up to 10 elements`,
                            explanations: [
                                "First call moves all elements to list.",
                                "Second call moves up to 10 more if available."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using drainTo for batch processing",
                        codeExamples: [
                            {
                                description: "Draining elements in bulk",
                                code: `import java.util.concurrent.*;
import java.util.*;

public class DrainToExample {
    public static void main(String[] args) {
        BlockingQueue<Integer> queue = new LinkedBlockingQueue<>();
        for (int i = 1; i <= 5; i++) queue.add(i);

        List<Integer> batch = new ArrayList<>();
        int count = queue.drainTo(batch, 3);
        System.out.println("Drained " + count + " elements: " + batch);
        System.out.println("Remaining in queue: " + queue);
    }
}`,
                                explanations: [
                                    "Queue has 1,2,3,4,5.",
                                    "drainTo with max 3 moves first three elements (1,2,3) to batch.",
                                    "Queue remains with [4,5]."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Drained 3 elements: [1, 2, 3]
Remaining in queue: [4, 5]`,
                            explanations: [
                                "The batch list contains the first three elements.",
                                "The queue retains the rest."
                            ]
                        },
                        explanations: [
                            "drainTo is useful for batch processing to improve throughput."
                        ]
                    }
                ],
                commonCases: [
                    "Batch saving of log events to database.",
                    "Processing chunks of messages in a consumer."
                ]
            },
            {
                title: "Common Implementations (ArrayBlockingQueue, LinkedBlockingQueue, PriorityBlockingQueue, SynchronousQueue, DelayQueue)",
                definitions: [
                    "Core Definition: Several implementations of BlockingQueue provide different characteristics: ArrayBlockingQueue (bounded, array-based), LinkedBlockingQueue (optionally bounded, linked nodes), PriorityBlockingQueue (unbounded priority heap), SynchronousQueue (rendezvous, no capacity), DelayQueue (elements with delay).",
                    "Technical Definition: Each implementation has specific thread-safety, ordering, and capacity properties. For example, ArrayBlockingQueue uses a single lock; LinkedBlockingQueue uses two locks; SynchronousQueue requires a matching take for each put.",
                    "Beginner-Friendly Explanation: Different BlockingQueues are like different types of conveyor belts: some have fixed length, some can grow, some prioritize, and some require immediate handoff."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Creating different blocking queues",
                            code: `BlockingQueue<String> arrayBQ = new ArrayBlockingQueue<>(100);
BlockingQueue<String> linkedBQ = new LinkedBlockingQueue<>();
BlockingQueue<Integer> priorityBQ = new PriorityBlockingQueue<>();
BlockingQueue<String> syncQ = new SynchronousQueue<>();
BlockingQueue<Delayed> delayQ = new DelayQueue<>();`,
                            explanations: [
                                "ArrayBlockingQueue has fixed capacity 100.",
                                "LinkedBlockingQueue is unbounded by default.",
                                "PriorityBlockingQueue orders elements by natural order or comparator.",
                                "SynchronousQueue has no internal capacity; each put waits for a take.",
                                "DelayQueue holds elements until their delay has expired."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using SynchronousQueue for handoff",
                        codeExamples: [
                            {
                                description: "Producer and consumer rendezvous",
                                code: `import java.util.concurrent.*;

public class SynchronousQueueExample {
    public static void main(String[] args) throws InterruptedException {
        SynchronousQueue<String> sq = new SynchronousQueue<>();
        Thread producer = new Thread(() -> {
            try {
                sq.put("Data");
                System.out.println("Producer delivered");
            } catch (InterruptedException e) {}
        });
        Thread consumer = new Thread(() -> {
            try {
                Thread.sleep(500);
                String data = sq.take();
                System.out.println("Consumer received: " + data);
            } catch (InterruptedException e) {}
        });
        producer.start();
        consumer.start();
        producer.join();
        consumer.join();
    }
}`,
                                explanations: [
                                    "Producer calls put, which blocks until a consumer takes.",
                                    "Consumer waits 500ms then calls take.",
                                    "Both threads complete when handoff occurs."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Producer delivered
Consumer received: Data`,
                            explanations: [
                                "The output order may vary, but both messages appear after the handoff."
                            ]
                        },
                        explanations: [
                            "SynchronousQueue is useful for direct handoff between threads without buffering."
                        ]
                    }
                ],
                commonCases: [
                    "ArrayBlockingQueue for bounded producer-consumer with fairness option.",
                    "PriorityBlockingQueue for prioritized task execution in thread pools.",
                    "DelayQueue for scheduled tasks like cache eviction."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using put on an unbounded queue thinking it blocks",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `BlockingQueue<String> queue = new LinkedBlockingQueue<>();
queue.put("A"); // never blocks because unbounded`,
                                explanations: [
                                    "LinkedBlockingQueue is unbounded by default, so put always succeeds immediately.",
                                    "This may lead to uncontrolled memory growth."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `BlockingQueue<String> queue = new LinkedBlockingQueue<>(100); // bounded
queue.put("A"); // blocks if full`,
                                explanations: [
                                    "Specify capacity to make the queue bounded.",
                                    "Now put will block when 100 elements are present."
                                ]
                            }
                        ],
                        explanations: [
                            "Always check whether the blocking queue is bounded before relying on put's blocking behavior."
                        ]
                    },
                    {
                        description: "Ignoring InterruptedException from blocking methods",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `try {
    queue.put(item);
} catch (InterruptedException e) {
    // swallow exception and continue
}`,
                                explanations: [
                                    "Swallowing InterruptedException can cause threads to not terminate properly.",
                                    "The thread's interrupted status is lost."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `try {
    queue.put(item);
} catch (InterruptedException e) {
    Thread.currentThread().interrupt(); // restore interrupted status
    // handle shutdown
    return;
}`,
                                explanations: [
                                    "Restoring the interrupt status is essential for thread management.",
                                    "The method returns or breaks to stop processing."
                                ]
                            }
                        ],
                        explanations: [
                            "Proper interrupt handling is critical in concurrent applications."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java BlockingQueue - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/BlockingQueue.html",
                    "Java Concurrency Tutorial - Blocking Queues - https://docs.oracle.com/javase/tutorial/essential/concurrency/blocking.html",
                    "Concurrent Programming in Java: Design Principles and Pattern - https://www.oreilly.com/library/view/concurrent-programming-in/9780201310092/"
                ]
            }
        ]
    }
]