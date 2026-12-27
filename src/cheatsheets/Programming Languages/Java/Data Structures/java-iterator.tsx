import { type Components } from "../../../../components/Documentation"

export const JavaIterator: Components[] = [
    {
        title: "Java Iterators",
        definitions: [
            "An iterator is an object that enables traversal of a collection, exposing elements one by one and allowing removal of elements during iteration.",
            "In Java, the Iterator<E> interface (java.util.Iterator) provides methods hasNext(), next(), and remove() to iterate over a collection and optionally remove elements. It is part of the Java Collections Framework and is obtained from Collection.iterator().",
            "Think of an iterator as a pointer that moves through a collection. You can ask if there are more elements, get the next one, or remove the last element you got."
        ],
        lists: [
            {
                title: "The Iterator Interface",
                definitions: [
                    "The Iterator interface provides methods to traverse a collection and optionally remove elements.",
                    "Iterator<E> is a generic interface with three methods: boolean hasNext(), E next(), and default void remove(). The remove() method removes from the underlying collection the last element returned by next().",
                    "Iterator is like a cursor that moves forward only. You can check if there are more elements, get the next element, and remove the last element you got."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic usage of Iterator.",
                                    code: "Iterator<String> it = collection.iterator();\nwhile (it.hasNext()) {\n    String element = it.next();\n    // process element\n    // optionally: it.remove();\n}",
                                    explanations: [
                                        "collection.iterator() returns an Iterator over the collection.",
                                        "hasNext() returns true if there are more elements.",
                                        "next() returns the next element and advances the cursor.",
                                        "remove() can be called once per next() to remove the last returned element."
                                    ]
                                },
                                {
                                    description: "Iterator interface definition (simplified).",
                                    code: "public interface Iterator<E> {\n    boolean hasNext();\n    E next();\n    default void remove() {\n        throw new UnsupportedOperationException(\"remove\");\n    }\n}",
                                    explanations: [
                                        "The interface is generic with type E.",
                                        "hasNext() and next() are abstract.",
                                        "remove() has a default implementation throwing UnsupportedOperationException, making it optional."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Iterating over a List and removing elements.",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating Iterator usage and removal.",
                                        code: "import java.util.ArrayList;\nimport java.util.Iterator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> fruits = new ArrayList<>();\n        fruits.add(\"Apple\");\n        fruits.add(\"Banana\");\n        fruits.add(\"Cherry\");\n        fruits.add(\"Date\");\n        \n        Iterator<String> it = fruits.iterator();\n        while (it.hasNext()) {\n            String fruit = it.next();\n            if (fruit.startsWith(\"B\")) {\n                it.remove(); // remove \"Banana\"\n            }\n        }\n        \n        System.out.println(fruits);\n    }\n}",
                                        explanations: [
                                            "An Iterator is obtained from the list.",
                                            "The while loop iterates as long as hasNext() returns true.",
                                            "Inside the loop, next() retrieves the current element.",
                                            "If the fruit starts with 'B', the iterator's remove() is called, removing the last element returned by next().",
                                            "After iteration, the list contains only non-B fruits."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "[Apple, Cherry, Date]",
                                    explanations: [
                                        "Original list: Apple, Banana, Cherry, Date.",
                                        "Banana starts with 'B', so it is removed.",
                                        "The remaining list is printed."
                                    ]
                                },
                                explanations: [
                                    "This example shows safe removal using iterator.remove() during iteration.",
                                    "Using collection.remove() directly would cause ConcurrentModificationException."
                                ]
                            },
                            {
                                description: "Using Iterator with a Set (HashSet).",
                                codeExamples: [
                                    {
                                        description: "Iterating over a HashSet and printing elements.",
                                        code: "import java.util.HashSet;\nimport java.util.Iterator;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<Integer> numbers = new HashSet<>();\n        numbers.add(10);\n        numbers.add(20);\n        numbers.add(30);\n        \n        Iterator<Integer> it = numbers.iterator();\n        System.out.println(\"Elements:\");\n        while (it.hasNext()) {\n            System.out.println(it.next());\n        }\n    }\n}",
                                        explanations: [
                                            "HashSet does not guarantee order, so output may vary.",
                                            "Iterator works uniformly for all Set implementations.",
                                            "hasNext() and next() are used to traverse."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Elements:\n20\n10\n30",
                                    explanations: [
                                        "The order is implementation-specific for HashSet.",
                                        "Each element is printed on a new line.",
                                        "The exact order may differ between runs."
                                    ]
                                },
                                explanations: [
                                    "This illustrates that Iterator works for any Collection, regardless of underlying storage.",
                                    "The iteration order is determined by the collection's own ordering."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Iterating through a list of database records to process them one by one.",
                            "Removing expired items from a cache implemented as a collection.",
                            "Traversing a graph using a collection of nodes with an iterator.",
                            "Iterating over a set of configuration entries and applying filters."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Calling next() without checking hasNext(), causing NoSuchElementException.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: calling next() after exhausting iterator.",
                                        code: "List<String> list = Arrays.asList(\"a\", \"b\");\nIterator<String> it = list.iterator();\nSystem.out.println(it.next());\nSystem.out.println(it.next());\nSystem.out.println(it.next()); // NoSuchElementException",
                                        explanations: [
                                            "The list has two elements, but next() is called three times.",
                                            "After the second next(), the iterator has no more elements.",
                                            "The third next() throws NoSuchElementException."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using hasNext() in a loop.",
                                        code: "List<String> list = Arrays.asList(\"a\", \"b\");\nIterator<String> it = list.iterator();\nwhile (it.hasNext()) {\n    System.out.println(it.next());\n}",
                                        explanations: [
                                            "The loop condition ensures next() is only called when an element exists.",
                                            "No exception occurs."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use hasNext() before next() unless you are certain of the size.",
                                    "For each remaining element, call next() exactly once."
                                ]
                            },
                            {
                                description: "Calling remove() without a preceding next(), or calling remove() twice in a row.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: remove() called before next() or twice.",
                                        code: "List<String> list = new ArrayList<>(Arrays.asList(\"a\", \"b\"));\nIterator<String> it = list.iterator();\n// it.remove(); // IllegalStateException: next() not called\nit.next();\nit.remove();\n// it.remove(); // IllegalStateException: remove() already called",
                                        explanations: [
                                            "remove() can only be called once per next() and only after next() has been called at least once.",
                                            "Calling remove() before any next() or calling it twice in a row throws IllegalStateException.",
                                            "The commented lines illustrate the errors."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: proper sequence.",
                                        code: "List<String> list = new ArrayList<>(Arrays.asList(\"a\", \"b\"));\nIterator<String> it = list.iterator();\nwhile (it.hasNext()) {\n    String s = it.next();\n    if (s.equals(\"a\")) {\n        it.remove(); // ok: after next()\n    }\n}",
                                        explanations: [
                                            "remove() is called immediately after next() and only once per element.",
                                            "The sequence is valid."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The remove() method is tied to the last returned element.",
                                    "Must ensure correct order: next() then remove() (if needed) before next() again."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Iterator Interface - https://docs.oracle.com/javase/8/docs/api/java/util/Iterator.html",
                            "Java Tutorials: Collections - https://docs.oracle.com/javase/tutorial/collections/interfaces/collection.html"
                        ]
                    }
                ]
            },
            {
                title: "Iterable Interface and Enhanced For Loop",
                definitions: [
                    "The Iterable interface is implemented by collection classes to indicate that they provide an Iterator via the iterator() method, enabling them to be used in the enhanced for loop.",
                    "Iterable<T> is a generic interface with a single method Iterator<T> iterator(). It is the parent of Collection, so all standard collections are iterable. The enhanced for loop (for-each) uses this method implicitly.",
                    "If a class implements Iterable, you can use the for-each loop on it. That loop automatically gets an iterator and calls hasNext/next for you."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using enhanced for loop on an Iterable collection.",
                                    code: "List<String> list = new ArrayList<>();\nfor (String s : list) {\n    System.out.println(s);\n}",
                                    explanations: [
                                        "The for-each loop works on any object that implements Iterable.",
                                        "It internally calls iterator() and then hasNext()/next().",
                                        "The loop variable 's' receives each element."
                                    ]
                                },
                                {
                                    description: "Custom class implementing Iterable.",
                                    code: "class MyCollection<T> implements Iterable<T> {\n    private List<T> data = new ArrayList<>();\n    @Override\n    public Iterator<T> iterator() {\n        return data.iterator();\n    }\n}",
                                    explanations: [
                                        "The class implements Iterable<T>.",
                                        "The iterator() method returns an iterator over internal data.",
                                        "Now MyCollection can be used in a for-each loop."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using enhanced for loop with a List and a Set.",
                                codeExamples: [
                                    {
                                        description: "Complete program iterating over List and Set.",
                                        code: "import java.util.ArrayList;\nimport java.util.HashSet;\nimport java.util.List;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add(\"Apple\");\n        list.add(\"Banana\");\n        list.add(\"Cherry\");\n        \n        System.out.println(\"List elements:\");\n        for (String fruit : list) {\n            System.out.println(fruit);\n        }\n        \n        Set<Integer> set = new HashSet<>();\n        set.add(10);\n        set.add(20);\n        set.add(30);\n        \n        System.out.println(\"\\nSet elements:\");\n        for (Integer num : set) {\n            System.out.println(num);\n        }\n    }\n}",
                                        explanations: [
                                            "The enhanced for loop works uniformly on List and Set because both implement Iterable.",
                                            "For List, iteration order is insertion order.",
                                            "For HashSet, order is unspecified.",
                                            "The loop variable is of the element type."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "List elements:\nApple\nBanana\nCherry\n\nSet elements:\n20\n10\n30",
                                    explanations: [
                                        "List prints in insertion order.",
                                        "Set order is implementation-dependent.",
                                        "No explicit iterator needed."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates the simplicity of enhanced for loop.",
                                    "It is the preferred way when no removal is needed."
                                ]
                            },
                            {
                                description: "Custom Iterable implementation used in for-each.",
                                codeExamples: [
                                    {
                                        description: "A simple range class that is iterable.",
                                        code: "import java.util.Iterator;\nimport java.util.NoSuchElementException;\n\nclass Range implements Iterable<Integer> {\n    private final int start;\n    private final int end;\n    \n    public Range(int start, int end) {\n        this.start = start;\n        this.end = end;\n    }\n    \n    @Override\n    public Iterator<Integer> iterator() {\n        return new Iterator<Integer>() {\n            private int current = start;\n            @Override\n            public boolean hasNext() {\n                return current <= end;\n            }\n            @Override\n            public Integer next() {\n                if (!hasNext()) throw new NoSuchElementException();\n                return current++;\n            }\n        };\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Range range = new Range(1, 5);\n        for (int i : range) {\n            System.out.println(i);\n        }\n    }\n}",
                                        explanations: [
                                            "Range implements Iterable<Integer> and returns an anonymous Iterator.",
                                            "The iterator generates numbers from start to end inclusive.",
                                            "The enhanced for loop automatically uses the iterator.",
                                            "Output prints numbers 1 through 5."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "1\n2\n3\n4\n5",
                                    explanations: [
                                        "The custom iterator generates consecutive integers.",
                                        "Each iteration calls hasNext() and next().",
                                        "The for-each loop terminates when hasNext() returns false."
                                    ]
                                },
                                explanations: [
                                    "This example shows how to create a custom Iterable to use in for-each.",
                                    "It demonstrates the power of the Iterable interface."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Iterating over a collection of entities in a service layer without exposing internal storage.",
                            "Using for-each to process elements of a custom data structure like a tree or graph.",
                            "Streamlining code by using for-each instead of explicit iterator when removal not needed.",
                            "Implementing pagination or lazy loading by returning a custom Iterable."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Attempting to modify collection during enhanced for loop.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: removing element inside for-each.",
                                        code: "List<String> list = new ArrayList<>(Arrays.asList(\"a\", \"b\", \"c\"));\nfor (String s : list) {\n    if (s.equals(\"b\")) {\n        list.remove(s); // ConcurrentModificationException\n    }\n}",
                                        explanations: [
                                            "The for-each loop uses an iterator internally, but we are calling list.remove directly.",
                                            "This modifies the collection structurally without using iterator.remove, causing a fail-fast exception.",
                                            "The exception may be thrown immediately or later depending on collection."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using iterator explicitly.",
                                        code: "List<String> list = new ArrayList<>(Arrays.asList(\"a\", \"b\", \"c\"));\nIterator<String> it = list.iterator();\nwhile (it.hasNext()) {\n    String s = it.next();\n    if (s.equals(\"b\")) {\n        it.remove();\n    }\n}",
                                        explanations: [
                                            "Now removal is done via iterator.remove(), which is safe.",
                                            "No ConcurrentModificationException."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The enhanced for loop does not expose the iterator, so you cannot call its remove().",
                                    "For removal during iteration, always use an explicit Iterator."
                                ]
                            },
                            {
                                description: "Using enhanced for loop on a null collection.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: collection is null.",
                                        code: "List<String> list = null;\nfor (String s : list) { // NullPointerException\n    System.out.println(s);\n}",
                                        explanations: [
                                            "The for-each loop calls iterator() on the collection, which is null.",
                                            "This results in NullPointerException at runtime.",
                                            "Ensure the collection is not null before iteration."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: check for null.",
                                        code: "List<String> list = null;\nif (list != null) {\n    for (String s : list) {\n        System.out.println(s);\n    }\n}",
                                        explanations: [
                                            "Adding a null check prevents the exception.",
                                            "Alternatively, initialize the collection to an empty list instead of null."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always guard against null collections when using enhanced for loop.",
                                    "Better practice: avoid null collections by using empty collections."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Iterable Interface - https://docs.oracle.com/javase/8/docs/api/java/lang/Iterable.html",
                            "Java Tutorials: The for-each Loop - https://docs.oracle.com/javase/tutorial/java/nutsandbolts/for.html"
                        ]
                    }
                ]
            },
            {
                title: "ListIterator",
                definitions: [
                    "ListIterator is an iterator for lists that allows bidirectional traversal and modification of elements (add, set, remove).",
                    "ListIterator<E> extends Iterator<E> and is obtained from List.listIterator() or List.listIterator(int index). It adds methods: hasPrevious(), previous(), nextIndex(), previousIndex(), set(E e), add(E e), and inherits remove().",
                    "ListIterator is a more powerful cursor that can move forward and backward, and also modify the list by adding or replacing elements."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic ListIterator usage for forward and backward traversal.",
                                    code: "List<String> list = new ArrayList<>();\nListIterator<String> it = list.listIterator();\nwhile (it.hasNext()) {\n    String s = it.next();\n    // forward\n}\nwhile (it.hasPrevious()) {\n    String s = it.previous();\n    // backward\n}",
                                    explanations: [
                                        "list.listIterator() returns a ListIterator starting at index 0.",
                                        "hasNext()/next() move forward.",
                                        "hasPrevious()/previous() move backward from current position.",
                                        "The same iterator can be used for both directions."
                                    ]
                                },
                                {
                                    description: "Using ListIterator to add and set elements.",
                                    code: "ListIterator<String> it = list.listIterator();\nwhile (it.hasNext()) {\n    String current = it.next();\n    if (current.equals(\"old\")) {\n        it.set(\"new\"); // replace current element\n    }\n    if (current.equals(\"insertAfter\")) {\n        it.add(\"inserted\"); // insert after current element\n    }\n}",
                                    explanations: [
                                        "set(E e) replaces the last element returned by next() or previous().",
                                        "add(E e) inserts the element at the current position, before the element that would be returned by next().",
                                        "Both operations are allowed during iteration."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Traversing a list forward and backward using ListIterator.",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating bidirectional traversal.",
                                        code: "import java.util.ArrayList;\nimport java.util.List;\nimport java.util.ListIterator;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add(\"A\");\n        list.add(\"B\");\n        list.add(\"C\");\n        \n        ListIterator<String> it = list.listIterator();\n        \n        System.out.println(\"Forward:\");\n        while (it.hasNext()) {\n            System.out.print(it.next() + \" \");\n        }\n        System.out.println();\n        \n        System.out.println(\"Backward:\");\n        while (it.hasPrevious()) {\n            System.out.print(it.previous() + \" \");\n        }\n        System.out.println();\n    }\n}",
                                        explanations: [
                                            "list.listIterator() starts at beginning.",
                                            "First loop moves forward printing A, B, C.",
                                            "After forward traversal, iterator is at end; previous() moves backward printing C, B, A.",
                                            "Output shows both directions."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Forward:\nA B C \nBackward:\nC B A",
                                    explanations: [
                                        "Forward: A B C",
                                        "Backward: C B A",
                                        "The iterator successfully traverses both ways."
                                    ]
                                },
                                explanations: [
                                    "This example shows the basic bidirectional capability.",
                                    "Note that after forward loop, the iterator is at the end, so previous() works."
                                ]
                            },
                            {
                                description: "Using add() and set() with ListIterator.",
                                codeExamples: [
                                    {
                                        description: "Replacing elements and inserting new ones.",
                                        code: "import java.util.ArrayList;\nimport java.util.List;\nimport java.util.ListIterator;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add(\"one\");\n        list.add(\"two\");\n        list.add(\"three\");\n        \n        ListIterator<String> it = list.listIterator();\n        while (it.hasNext()) {\n            String s = it.next();\n            if (s.equals(\"two\")) {\n                it.set(\"TWO\"); // replace \"two\" with \"TWO\"\n                it.add(\"inserted\"); // insert \"inserted\" after \"TWO\"\n            }\n        }\n        System.out.println(list);\n    }\n}",
                                        explanations: [
                                            "While iterating, when element equals 'two', we call set('TWO') to replace it.",
                                            "Then add('inserted') inserts a new element after the current position (after 'TWO').",
                                            "The final list is printed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "[one, TWO, inserted, three]",
                                    explanations: [
                                        "Original: one, two, three.",
                                        "'two' replaced by 'TWO', then 'inserted' added after it.",
                                        "Result: one, TWO, inserted, three."
                                    ]
                                },
                                explanations: [
                                    "set() replaces the last returned element.",
                                    "add() inserts after the current position, before the next element.",
                                    "Both operations are safe during iteration."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Editing a list in-place while iterating, such as updating records.",
                            "Traversing a list backward to find the last occurrence of an element.",
                            "Implementing undo/redo functionality using bidirectional cursor.",
                            "Inserting elements at specific positions during a pass through a list."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Calling add() or set() after remove() without a subsequent next()/previous().",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: invalid state for set() after remove().",
                                        code: "ListIterator<String> it = list.listIterator();\nit.next();\nit.remove();\nit.set(\"x\"); // IllegalStateException",
                                        explanations: [
                                            "After remove(), the last returned element is undefined; set() cannot be called until next() or previous() is called again.",
                                            "This throws IllegalStateException.",
                                            "Similarly, add() cannot be called after remove() without a next()."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: call next() before set().",
                                        code: "ListIterator<String> it = list.listIterator();\nit.next();\nit.remove();\nit.next();\nit.set(\"x\"); // ok",
                                        explanations: [
                                            "After remove(), calling next() moves to the next element, making set() valid.",
                                            "Or call previous() to go back."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "ListIterator maintains a cursor; certain operations leave it in a state where set/add are not allowed.",
                                    "Always check documentation for operation sequences."
                                ]
                            },
                            {
                                description: "Using ListIterator on a non-List collection (compile error).",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: trying to get ListIterator from a Set.",
                                        code: "Set<String> set = new HashSet<>();\nListIterator<String> it = set.listIterator(); // Compilation error",
                                        explanations: [
                                            "Set does not have listIterator() method.",
                                            "ListIterator is only for lists.",
                                            "Compilation fails because method not found."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: use Iterator for Set.",
                                        code: "Set<String> set = new HashSet<>();\nIterator<String> it = set.iterator();",
                                        explanations: [
                                            "Sets use Iterator, not ListIterator.",
                                            "If bidirectional needed, convert to a List first."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "ListIterator is specific to List interface.",
                                    "Use the appropriate iterator type based on collection."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle ListIterator Interface - https://docs.oracle.com/javase/8/docs/api/java/util/ListIterator.html",
                            "Java Tutorials: List Interface - https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html"
                        ]
                    }
                ]
            },
            {
                title: "Fail-Fast vs Fail-Safe Iterators",
                definitions: [
                    "Fail-fast iterators throw ConcurrentModificationException if the collection is structurally modified after the iterator is created, except through the iterator's own methods.",
                    "Fail-safe iterators do not throw exceptions when the collection is modified during iteration; they operate on a copy of the collection or use other mechanisms to avoid inconsistency.",
                    "Fail-fast is like a safety alarm: if someone changes the collection while you're iterating, it stops immediately with an error. Fail-safe is like working on a snapshot, so changes don't affect your iteration."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Fail-fast behavior demonstration.",
                                    code: "List<String> list = new ArrayList<>();\nlist.add(\"a\");\nIterator<String> it = list.iterator();\nlist.add(\"b\"); // structural modification\nit.next(); // throws ConcurrentModificationException",
                                    explanations: [
                                        "ArrayList's iterator is fail-fast.",
                                        "After obtaining iterator, adding element to list increments modCount.",
                                        "When next() is called, iterator checks modCount and throws exception."
                                    ]
                                },
                                {
                                    description: "Fail-safe example with CopyOnWriteArrayList.",
                                    code: "List<String> list = new CopyOnWriteArrayList<>();\nlist.add(\"a\");\nIterator<String> it = list.iterator();\nlist.add(\"b\"); // modification\nit.next(); // no exception, iterator sees original snapshot",
                                    explanations: [
                                        "CopyOnWriteArrayList is fail-safe; its iterator works on a snapshot.",
                                        "Modifications after iterator creation do not affect the iterator.",
                                        "No ConcurrentModificationException is thrown."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Demonstrating fail-fast behavior and catching the exception.",
                                codeExamples: [
                                    {
                                        description: "Program that triggers ConcurrentModificationException.",
                                        code: "import java.util.ArrayList;\nimport java.util.Iterator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>();\n        list.add(1);\n        list.add(2);\n        list.add(3);\n        \n        Iterator<Integer> it = list.iterator();\n        while (it.hasNext()) {\n            Integer num = it.next();\n            if (num == 2) {\n                list.remove(num); // structural modification\n            }\n        }\n    }\n}",
                                        explanations: [
                                            "While iterating, we remove an element using list.remove(), not iterator.remove().",
                                            "This modifies the list, causing the iterator's modCount check to fail.",
                                            "The exception is thrown at next() after modification.",
                                            "Output will show stack trace with ConcurrentModificationException."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Exception in thread \"main\" java.util.ConcurrentModificationException\n\tat java.base/java.util.ArrayList$Itr.checkForComodification(ArrayList.java:1043)\n\tat java.base/java.util.ArrayList$Itr.next(ArrayList.java:997)\n\tat Main.main(Main.java:14)",
                                    explanations: [
                                        "The exact stack trace may vary but includes ConcurrentModificationException.",
                                        "Line numbers indicate where the exception occurred."
                                    ]
                                },
                                explanations: [
                                    "This example shows the typical mistake of using collection.remove during iteration.",
                                    "Fail-fast iterator detects the modification and throws an exception."
                                ]
                            },
                            {
                                description: "Demonstrating fail-safe iterator with CopyOnWriteArrayList.",
                                codeExamples: [
                                    {
                                        description: "Program that modifies list while iterating without exception.",
                                        code: "import java.util.Iterator;\nimport java.util.List;\nimport java.util.concurrent.CopyOnWriteArrayList;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new CopyOnWriteArrayList<>();\n        list.add(\"A\");\n        list.add(\"B\");\n        list.add(\"C\");\n        \n        Iterator<String> it = list.iterator();\n        while (it.hasNext()) {\n            String s = it.next();\n            System.out.print(s + \" \");\n            if (s.equals(\"A\")) {\n                list.add(\"D\"); // modification\n            }\n        }\n        System.out.println(\"\\nAfter iteration: \" + list);\n    }\n}",
                                        explanations: [
                                            "CopyOnWriteArrayList's iterator works on a snapshot of the list at the time iterator was created.",
                                            "Adding 'D' during iteration does not affect the current iterator.",
                                            "The iterator prints A, B, C; after iteration, the list contains A, B, C, D.",
                                            "No exception is thrown."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "A B C \nAfter iteration: [A, B, C, D]",
                                    explanations: [
                                        "The iterator sees original three elements.",
                                        "After iteration, the list includes the added element.",
                                        "Output confirms fail-safe behavior."
                                    ]
                                },
                                explanations: [
                                    "This example shows how fail-safe iterators allow modification without throwing exceptions.",
                                    "The trade-off is that the iterator may not see the latest changes."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Iterating over a list in a multi-threaded environment where one thread modifies and another iterates: fail-fast helps detect bugs; fail-safe prevents crashes.",
                            "Using CopyOnWriteArrayList for event listener lists where listeners may be added/removed during notification.",
                            "Using ConcurrentHashMap for concurrent access; its iterators are weakly consistent (fail-safe).",
                            "Detecting accidental modification of collections in single-threaded code during iteration."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Ignoring ConcurrentModificationException in multi-threaded scenario and assuming it's a one-time glitch.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: catching and ignoring exception.",
                                        code: "try {\n    for (String s : sharedList) {\n        // process\n    }\n} catch (ConcurrentModificationException e) {\n    // ignore\n}",
                                        explanations: [
                                            "Ignoring the exception may lead to inconsistent data or infinite loops.",
                                            "The exception indicates a real concurrency issue.",
                                            "Instead, use concurrent collections or proper synchronization."
                                        ]
                                    },
                                    {
                                        description: "Corrected approach: use thread-safe collection or synchronization.",
                                        code: "List<String> list = Collections.synchronizedList(new ArrayList<>());\n// or use CopyOnWriteArrayList\n// Ensure synchronization on the list during iteration if using synchronizedList\nsynchronized(list) {\n    for (String s : list) {\n        // process\n    }\n}",
                                        explanations: [
                                            "Using synchronizedList requires manual synchronization during iteration.",
                                            "Alternatively, use CopyOnWriteArrayList which provides fail-safe iterators.",
                                            "This prevents unexpected exceptions."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "ConcurrentModificationException is a signal, not something to ignore.",
                                    "Choose appropriate collection type for concurrent modifications."
                                ]
                            },
                            {
                                description: "Assuming all collections are fail-safe.",
                                codeExamples: [
                                    {
                                        description: "Incorrect assumption: using fail-fast collection in concurrent modification scenario without synchronization.",
                                        code: "List<String> list = new ArrayList<>();\n// Thread A iterates, Thread B adds -> likely ConcurrentModificationException",
                                        explanations: [
                                            "ArrayList is not thread-safe and its iterators are fail-fast.",
                                            "Concurrent modification can cause exception or corrupted state.",
                                            "Must use thread-safe alternatives."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use CopyOnWriteArrayList or synchronize.",
                                        code: "List<String> list = new CopyOnWriteArrayList<>();\n// Now iterators are fail-safe; no exception on concurrent modification",
                                        explanations: [
                                            "CopyOnWriteArrayList is designed for concurrent access.",
                                            "Its iterators do not throw ConcurrentModificationException."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Know the behavior of your collection type.",
                                    "Choose fail-safe collections when concurrent modifications are possible."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Collections Framework - https://docs.oracle.com/javase/8/docs/technotes/guides/collections/index.html",
                            "CopyOnWriteArrayList API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/CopyOnWriteArrayList.html"
                        ]
                    }
                ]
            },
            {
                title: "Removing Elements During Iteration",
                definitions: [
                    "Removing elements during iteration must be done using the iterator's remove() method to avoid ConcurrentModificationException.",
                    "The Iterator.remove() method removes from the underlying collection the last element returned by next(). It can be called only once per call to next() and is optional.",
                    "When you are iterating and want to remove elements, use the iterator's own remove button instead of the collection's remove, or the iterator will detect the change and throw an error."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Correct removal using iterator.remove().",
                                    code: "Iterator<String> it = collection.iterator();\nwhile (it.hasNext()) {\n    String s = it.next();\n    if (shouldRemove(s)) {\n        it.remove();\n    }\n}",
                                    explanations: [
                                        "Call it.remove() after it.next().",
                                        "This removes the element returned by the last next() call.",
                                        "No ConcurrentModificationException."
                                    ]
                                },
                                {
                                    description: "Java 8+ removeIf method (preferred).",
                                    code: "collection.removeIf(s -> shouldRemove(s));",
                                    explanations: [
                                        "removeIf is a default method on Collection that uses an internal iterator and safely removes elements.",
                                        "It is more concise and efficient.",
                                        "Avoids manual iterator handling."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Filtering a list by removing elements that match a condition.",
                                codeExamples: [
                                    {
                                        description: "Using iterator to remove even numbers from a list.",
                                        code: "import java.util.ArrayList;\nimport java.util.Iterator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = new ArrayList<>();\n        for (int i = 1; i <= 10; i++) {\n            numbers.add(i);\n        }\n        \n        Iterator<Integer> it = numbers.iterator();\n        while (it.hasNext()) {\n            int num = it.next();\n            if (num % 2 == 0) {\n                it.remove(); // remove even numbers\n            }\n        }\n        System.out.println(numbers);\n    }\n}",
                                        explanations: [
                                            "List contains numbers 1 to 10.",
                                            "Iterator traverses and removes even numbers.",
                                            "After loop, only odd numbers remain.",
                                            "Output: [1, 3, 5, 7, 9]"
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "[1, 3, 5, 7, 9]",
                                    explanations: [
                                        "Even numbers 2,4,6,8,10 removed.",
                                        "Remaining odd numbers in insertion order.",
                                        "No exception because removal done via iterator."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates safe removal during iteration.",
                                    "The iterator's remove() is essential for this pattern."
                                ]
                            },
                            {
                                description: "Using removeIf as a modern alternative.",
                                codeExamples: [
                                    {
                                        description: "Same filtering using removeIf.",
                                        code: "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = new ArrayList<>();\n        for (int i = 1; i <= 10; i++) {\n            numbers.add(i);\n        }\n        \n        numbers.removeIf(n -> n % 2 == 0);\n        System.out.println(numbers);\n    }\n}",
                                        explanations: [
                                            "removeIf accepts a Predicate and removes all matching elements.",
                                            "It is implemented using an iterator internally, so no concurrent modification issue.",
                                            "More concise and readable.",
                                            "Output same as previous example."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "[1, 3, 5, 7, 9]",
                                    explanations: [
                                        "Even numbers removed.",
                                        "Result identical to manual iterator approach."
                                    ]
                                },
                                explanations: [
                                    "removeIf is preferred when you have Java 8+ and a simple condition.",
                                    "It simplifies code and reduces chance of errors."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Cleaning up expired entries from a cache.",
                            "Removing invalid user inputs from a list before processing.",
                            "Filtering out null or empty strings from a collection.",
                            "Pruning obsolete objects from an in-memory data structure."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using collection.remove() inside iterator loop causing ConcurrentModificationException.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: direct list.remove during iteration.",
                                        code: "List<String> list = new ArrayList<>(Arrays.asList(\"a\", \"b\", \"c\"));\nfor (String s : list) {\n    if (s.equals(\"b\")) {\n        list.remove(s); // fails\n    }\n}",
                                        explanations: [
                                            "Enhanced for uses iterator, but list.remove modifies collection without iterator's knowledge.",
                                            "Iterator's modCount check fails on next() call.",
                                            "Throws ConcurrentModificationException."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: use iterator.remove or removeIf.",
                                        code: "list.removeIf(s -> s.equals(\"b\")); // simplest\n// or explicit iterator with it.remove()",
                                        explanations: [
                                            "removeIf uses safe removal.",
                                            "Explicit iterator also works."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Never call collection.remove during iteration unless using iterator's remove.",
                                    "Use removeIf for simple filtering."
                                ]
                            },
                            {
                                description: "Calling remove() multiple times after a single next().",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: double remove.",
                                        code: "Iterator<String> it = list.iterator();\nit.next();\nit.remove();\nit.remove(); // IllegalStateException",
                                        explanations: [
                                            "The second remove() is called without a preceding next().",
                                            "This is invalid state and throws IllegalStateException.",
                                            "Remove can only be called once per next()."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: call next() again before another remove.",
                                        code: "Iterator<String> it = list.iterator();\nwhile (it.hasNext()) {\n    String s = it.next();\n    if (condition1) {\n        it.remove();\n    }\n    // If need to remove again, must call next() first\n}",
                                        explanations: [
                                            "Ensure each remove corresponds to a fresh next().",
                                            "The while loop naturally does this."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand the iterator state machine.",
                                    "Each next() enables one remove() call."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Iterator Interface - https://docs.oracle.com/javase/8/docs/api/java/util/Iterator.html",
                            "Java Tutorials: Collections - https://docs.oracle.com/javase/tutorial/collections/interfaces/collection.html"
                        ]
                    }
                ]
            },
            {
                title: "Custom Iterator Implementation",
                definitions: [
                    "A custom iterator is an implementation of the Iterator or ListIterator interface for a user-defined data structure.",
                    "To create a custom iterator, you implement Iterator<E> (or ListIterator) and provide hasNext(), next(), and optionally remove(). It is typically returned by the iterator() method of an Iterable class.",
                    "You can make your own collection-like class iterable by writing an iterator that knows how to traverse your internal data."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic custom iterator skeleton.",
                                    code: "public class MyIterator<E> implements Iterator<E> {\n    @Override\n    public boolean hasNext() {\n        // return true if there are more elements\n    }\n    \n    @Override\n    public E next() {\n        // return next element and advance cursor\n        // throw NoSuchElementException if none\n    }\n    \n    // optionally override remove()\n}",
                                    explanations: [
                                        "Implement Iterator<E>.",
                                        "Provide hasNext() and next().",
                                        "next() should throw NoSuchElementException if no more elements.",
                                        "remove() is optional and can be implemented to remove last returned element."
                                    ]
                                },
                                {
                                    description: "Example: iterating over an array.",
                                    code: "public class ArrayIterator<T> implements Iterator<T> {\n    private final T[] array;\n    private int index = 0;\n    \n    public ArrayIterator(T[] array) {\n        this.array = array;\n    }\n    \n    @Override\n    public boolean hasNext() {\n        return index < array.length;\n    }\n    \n    @Override\n    public T next() {\n        if (!hasNext()) throw new NoSuchElementException();\n        return array[index++];\n    }\n}",
                                    explanations: [
                                        "Stores reference to array and current index.",
                                        "hasNext checks if index is within bounds.",
                                        "next returns element at current index and increments.",
                                        "Throws NoSuchElementException if at end."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Implementing a custom Iterable range class with iterator.",
                                codeExamples: [
                                    {
                                        description: "Range class that is iterable using a custom iterator.",
                                        code: "import java.util.Iterator;\nimport java.util.NoSuchElementException;\n\nclass Range implements Iterable<Integer> {\n    private final int start;\n    private final int end;\n    \n    public Range(int start, int end) {\n        this.start = start;\n        this.end = end;\n    }\n    \n    @Override\n    public Iterator<Integer> iterator() {\n        return new Iterator<Integer>() {\n            private int current = start;\n            \n            @Override\n            public boolean hasNext() {\n                return current <= end;\n            }\n            \n            @Override\n            public Integer next() {\n                if (!hasNext()) throw new NoSuchElementException();\n                return current++;\n            }\n        };\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Range range = new Range(3, 6);\n        for (int i : range) {\n            System.out.println(i);\n        }\n    }\n}",
                                        explanations: [
                                            "Range implements Iterable<Integer>, providing iterator().",
                                            "The iterator is an anonymous class that keeps current starting at start.",
                                            "hasNext returns true until current > end.",
                                            "next returns current and increments.",
                                            "The for-each loop prints 3,4,5,6."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "3\n4\n5\n6",
                                    explanations: [
                                        "The range is inclusive of start and end.",
                                        "Each number printed on new line.",
                                        "Iterator ends after returning 6."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates a simple custom iterator.",
                                    "The Iterable interface allows use in for-each."
                                ]
                            },
                            {
                                description: "Custom iterator for a simple linked list.",
                                codeExamples: [
                                    {
                                        description: "A basic singly linked list with an iterator.",
                                        code: "import java.util.Iterator;\nimport java.util.NoSuchElementException;\n\nclass Node {\n    int data;\n    Node next;\n    Node(int data) { this.data = data; }\n}\n\nclass LinkedList implements Iterable<Integer> {\n    private Node head;\n    \n    public void add(int data) {\n        Node newNode = new Node(data);\n        if (head == null) {\n            head = newNode;\n        } else {\n            Node current = head;\n            while (current.next != null) {\n                current = current.next;\n            }\n            current.next = newNode;\n        }\n    }\n    \n    @Override\n    public Iterator<Integer> iterator() {\n        return new Iterator<Integer>() {\n            private Node current = head;\n            \n            @Override\n            public boolean hasNext() {\n                return current != null;\n            }\n            \n            @Override\n            public Integer next() {\n                if (!hasNext()) throw new NoSuchElementException();\n                int data = current.data;\n                current = current.next;\n                return data;\n            }\n        };\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList list = new LinkedList();\n        list.add(1);\n        list.add(2);\n        list.add(3);\n        \n        for (int val : list) {\n            System.out.println(val);\n        }\n    }\n}",
                                        explanations: [
                                            "LinkedList implements Iterable<Integer>.",
                                            "The iterator traverses nodes starting from head.",
                                            "hasNext returns true until current is null.",
                                            "next returns the data and advances.",
                                            "Output: 1,2,3 each on new line."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "1\n2\n3",
                                    explanations: [
                                        "Elements printed in list order.",
                                        "Iterator stops when current becomes null."
                                    ]
                                },
                                explanations: [
                                    "This shows a more realistic custom iterator for a data structure.",
                                    "It encapsulates traversal of linked nodes."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing a custom tree traversal iterator (pre-order, in-order).",
                            "Creating an iterator for a paginated API that lazily fetches next page.",
                            "Providing iteration over a custom graph structure.",
                            "Wrapping an existing data source (e.g., database result set) with an iterator interface."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to throw NoSuchElementException in next() when exhausted.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: next() returns null instead of throwing.",
                                        code: "public T next() {\n    if (!hasNext()) return null; // wrong\n    return ...;\n}",
                                        explanations: [
                                            "Returning null for no more elements can confuse callers.",
                                            "The Iterator contract requires throwing NoSuchElementException.",
                                            "This can lead to null pointer exceptions later."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: throw exception.",
                                        code: "public T next() {\n    if (!hasNext()) throw new NoSuchElementException();\n    return ...;\n}",
                                        explanations: [
                                            "Now conforms to contract.",
                                            "Callers can rely on exception for end-of-iteration."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always throw NoSuchElementException when next() is called with no more elements."
                                ]
                            },
                            {
                                description: "Not maintaining independent cursor per iterator instance, leading to shared state between iterators.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: iterator uses a static or shared field.",
                                        code: "class BadCollection implements Iterable<Integer> {\n    private static int cursor; // static, shared across all iterators\n    @Override\n    public Iterator<Integer> iterator() {\n        return new Iterator<Integer>() {\n            @Override\n            public boolean hasNext() { return cursor < size; }\n            @Override\n            public Integer next() { return data[cursor++]; }\n        };\n    }\n}",
                                        explanations: [
                                            "Using static cursor means all iterators share the same position.",
                                            "Iterating over the collection multiple times concurrently will interfere.",
                                            "Each iterator should have its own cursor instance variable."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: instance field in iterator.",
                                        code: "class GoodCollection implements Iterable<Integer> {\n    @Override\n    public Iterator<Integer> iterator() {\n        return new Iterator<Integer>() {\n            private int cursor = 0; // per-iterator state\n            @Override\n            public boolean hasNext() { return cursor < size; }\n            @Override\n            public Integer next() { return data[cursor++]; }\n        };\n    }\n}",
                                        explanations: [
                                            "Now each iterator has its own cursor.",
                                            "Multiple iterators can be used independently."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Iterator state must be per instance, not shared.",
                                    "Avoid static fields in iterator implementations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Iterator Interface - https://docs.oracle.com/javase/8/docs/api/java/util/Iterator.html",
                            "Effective Java, Item 47: Know and Use the Libraries - https://www.oreilly.com/library/view/effective-java/9780134686097/ (for guidance on iterators)"
                        ]
                    }
                ]
            },
            {
                title: "Modern Iteration: forEach and Spliterator",
                definitions: [
                    "Java 8 introduced new ways to iterate: the Iterable.forEach default method and the Spliterator interface for parallel iteration.",
                    "forEach(Consumer<? super T> action) performs the given action for each element of the Iterable. Spliterator is an iterator-like interface designed for parallel traversal and bulk operations, supporting trySplit(), tryAdvance(), and forEachRemaining().",
                    "forEach is a modern loop that takes a lambda and applies it to each element. Spliterator is a more advanced cursor that can split the collection for parallel processing."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using forEach with a lambda.",
                                    code: "collection.forEach(element -> System.out.println(element));",
                                    explanations: [
                                        "forEach is a default method on Iterable.",
                                        "It internally uses an iterator or spliterator.",
                                        "The lambda is applied to each element in order (for ordered collections)."
                                    ]
                                },
                                {
                                    description: "Basic Spliterator usage.",
                                    code: "Spliterator<String> spliterator = collection.spliterator();\nwhile (spliterator.tryAdvance(System.out::println)) {\n    // process elements one by one\n}",
                                    explanations: [
                                        "spliterator() returns a Spliterator.",
                                        "tryAdvance(Consumer) processes the next element if exists, returns false when done.",
                                        "forEachRemaining(Consumer) can process all remaining elements."
                                    ]
                                },
                                {
                                    description: "Splitting for parallel processing.",
                                    code: "Spliterator<String> s1 = collection.spliterator();\nSpliterator<String> s2 = s1.trySplit(); // may return null if not splittable\n// s1 and s2 can now be processed in parallel",
                                    explanations: [
                                        "trySplit() attempts to split the spliterator into two parts.",
                                        "The original remains as one part, the returned is the other.",
                                        "Enables parallel traversal using Fork/Join framework."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using forEach to print all elements.",
                                codeExamples: [
                                    {
                                        description: "Complete program with forEach.",
                                        code: "import java.util.Arrays;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> colors = Arrays.asList(\"Red\", \"Green\", \"Blue\");\n        \n        // forEach with lambda\n        colors.forEach(color -> System.out.println(color));\n        \n        // forEach with method reference\n        colors.forEach(System.out::println);\n    }\n}",
                                        explanations: [
                                            "Both calls to forEach iterate over the list.",
                                            "First uses lambda, second uses method reference.",
                                            "Output will print each color twice (once per forEach).",
                                            "Order is preserved as list order."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Red\nGreen\nBlue\nRed\nGreen\nBlue",
                                    explanations: [
                                        "First forEach prints Red, Green, Blue.",
                                        "Second forEach prints same again.",
                                        "Total six lines."
                                    ]
                                },
                                explanations: [
                                    "forEach is simple and concise.",
                                    "Method references make it even cleaner."
                                ]
                            },
                            {
                                description: "Using Spliterator to process elements in chunks.",
                                codeExamples: [
                                    {
                                        description: "Splitting a list and processing parts.",
                                        code: "import java.util.Arrays;\nimport java.util.List;\nimport java.util.Spliterator;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6);\n        \n        Spliterator<Integer> s1 = numbers.spliterator();\n        Spliterator<Integer> s2 = s1.trySplit();\n        \n        System.out.println(\"First spliterator:\");\n        s1.forEachRemaining(System.out::println);\n        \n        System.out.println(\"Second spliterator:\");\n        if (s2 != null) {\n            s2.forEachRemaining(System.out::println);\n        }\n    }\n}",
                                        explanations: [
                                            "numbers.spliterator() returns a spliterator.",
                                            "trySplit() attempts to split it into two; for an ArrayList, it may split roughly in half.",
                                            "The first spliterator processes remaining elements (after split), the second processes the split-off part.",
                                            "Order of output may vary because split is not guaranteed to preserve order across the two, but within each, order is preserved."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "First spliterator:\n4\n5\n6\nSecond spliterator:\n1\n2\n3",
                                    explanations: [
                                        "For an ArrayList, the split often divides at midpoint, so s1 gets latter half, s2 gets first half.",
                                        "The exact split point is implementation-dependent.",
                                        "Both parts are processed sequentially here."
                                    ]
                                },
                                explanations: [
                                    "Spliterator is useful for parallel processing.",
                                    "The split allows two threads to work on different parts."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Using forEach for concise iteration in modern Java code.",
                            "Parallel stream processing uses Spliterator internally to divide work across threads.",
                            "Custom collections can implement Spliterator for efficient parallel iteration.",
                            "Bulk operations like removeIf, replaceAll use internal iterators and spliterators."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Attempting to modify collection inside forEach causing ConcurrentModificationException.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: removing element inside forEach.",
                                        code: "List<String> list = new ArrayList<>(Arrays.asList(\"a\", \"b\", \"c\"));\nlist.forEach(s -> {\n    if (s.equals(\"b\")) {\n        list.remove(s); // ConcurrentModificationException\n    }\n});",
                                        explanations: [
                                            "forEach uses an internal iterator; modifying collection externally triggers fail-fast.",
                                            "Exception thrown during iteration.",
                                            "Use removeIf instead."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: use removeIf.",
                                        code: "list.removeIf(s -> s.equals(\"b\"));",
                                        explanations: [
                                            "removeIf is designed for conditional removal.",
                                            "No concurrent modification issue."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "forEach is for read-only operations; do not modify the source collection."
                                ]
                            },
                            {
                                description: "Misunderstanding Spliterator order after split.",
                                codeExamples: [
                                    {
                                        description: "Assuming total order across split parts.",
                                        code: "Spliterator<Integer> s1 = list.spliterator();\nSpliterator<Integer> s2 = s1.trySplit();\n// Process s1 then s2 expecting original order, but may be interleaved",
                                        explanations: [
                                            "After splitting, elements are divided; processing s1 then s2 does not guarantee the original order unless both spliterators are ORDERED and you process them in a specific way.",
                                            "For ordered collections, the elements in s1 are all after elements in s2, but if you process s1 first, you get latter half then former half.",
                                            "Need to combine results appropriately if order matters."
                                        ]
                                    },
                                    {
                                        description: "Corrected approach: if order matters, don't split or recombine carefully.",
                                        code: "// Use forEach or process in original order, or if parallel, use Stream which preserves order for ordered sources.",
                                        explanations: [
                                            "Java streams handle ordering automatically even when parallel.",
                                            "Avoid manual splitting unless you know what you're doing."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand characteristics like ORDERED before using Spliterator for order-sensitive tasks."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Iterable forEach - https://docs.oracle.com/javase/8/docs/api/java/lang/Iterable.html#forEach-java.util.function.Consumer-",
                            "Oracle Spliterator Interface - https://docs.oracle.com/javase/8/docs/api/java/util/Spliterator.html"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: 'What is Iterator?', definitions: [
            `An Iterator in Java is an interface that allows you to traverse a collection, access its elements, and safely remove elements during traversal.`,
            `It prevents ConcurrentModificationException and provides a universal cursor for List, Set, and Queue collections.`
        ],
        example: {
            codeExamples: [
                {description: 'Syntax', code: `public interface Iterator<E>`, explanations: ['E = type of element stored in the collection.']},
                {description: 'Import', code: `import java.util.Iterator;`},
            ]
        }
    }, {
        title: 'Basic Example', example: {
            codeExample: {
                code: `import java.util.ArrayList;\nimport java.util.Iterator;\n\npublic class Main {\n    public static void main(String[] args) {
        ArrayList<String> cars = new ArrayList<String>();\n        cars.add("Volvo");\n        cars.add("BMW");\n        cars.add("Ford");\n
        // Get the iterator\n        Iterator<String> it = cars.iterator();\n
        // Loop through the collection\n        while(it.hasNext()) {\n            System.out.println(it.next());\n        }\n    }\n}\n`
            },
            explanations: [
                `cars.iterator() creates a pointer before the first element.`,
                `it.hasNext() checks if an element exists, and it.next() moves the pointer forward and returns the value.`
            ]
        }
    }, {
        title: 'Iterator Methods', lists: [
            {
                title: 'hasNext()', definition: 'Checks if there are more elements in the collection to traverse.', example: {
                    codeExample: {code: `List<String> list = new ArrayList<>(Arrays.asList("A", "B", "C"));\n\nIterator<String> it = list.iterator();\n\nwhile(it.hasNext()) { // Checks if next element exists\n    System.out.println(it.next());\n}`},
                    outputExample: {outputCode: `A\nB\nC`},
                    explanation: 'Used typically in a while loop to ensure next() does not throw a NoSuchElementException.'
                }
            }, {
                title: 'next()', definition: 'Returns the next element in the iteration and moves the iterator cursor forward.', example: {
                    codeExample: {code: `Iterator<String> it = list.iterator();\n\nString first = it.next(); // Returns "A"\nString second = it.next(); // Returns "B"\n\nSystem.out.println(first);\nSystem.out.println(second);`},
                    outputExample: {outputCode: `A\nB`},
                    explanation: 'Retrieves the next object in the collection. Throws NoSuchElementException if no more elements exist.'
                }
            }, {
                title: 'remove()', definition: 'Removes from the underlying collection the last element returned by this iterator.', example: {
                    codeExample: {code: `Iterator<String> it = list.iterator();\n\nwhile(it.hasNext()) {\n    if(it.next().equals("B")) {\n        it.remove(); // Safely removes "B"\n    }\n}\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `['A', 'C']`},
                    explanation: 'This is the only safe way to remove an element during iteration. It can only be called once per next() call, otherwise it throws IllegalStateException.'
                }
            }, {
                title: 'forEachRemaining(Consumer<? super E> action)', definition: 'Performs the given action for each remaining element until all elements have been processed or the action throws an exception.', example: {
                    codeExample: {code: `Iterator<String> it = list.iterator();\nit.next(); // Skip first element\n\nit.forEachRemaining(System.out::println); // Prints rest`},
                    outputExample: {outputCode: `B\nC`},
                    explanation: 'A convenient way to process the remainder of a collection using a lambda expression.'
                }
            }, 
        ]
    }
]*/