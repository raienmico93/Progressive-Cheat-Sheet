import { type Components } from "../../../../components/Documentation"

export const JavaCollections: Components[] = [
    {
        title: "Java Collections Framework (JCF)",
        definitions: [
            "Core Definition: The Java Collections Framework (JCF) is the standardized set of interfaces, implementations, algorithms, views, and utility classes used to represent and manipulate groups of objects in Java.",
            "Technical Definition: The JCF is primarily defined through the java.util collection interfaces and their implementations, including Collection, List, Set, Queue, Deque, Map, and related abstractions, together with algorithms and adapters supplied by classes such as Collections and Arrays. Modern Java also includes sequenced collection abstractions and immutable collection factories.",
            "Beginner-Friendly Explanation: JCF is Java's built-in toolkit for storing and working with groups of objects, such as lists of items, sets of unique values, maps of keys to values, and queues of tasks."
        ]
    },
    {
        title: "1. JCF Architecture and Core Interfaces",
        definitions: [
            "Core Definition: JCF architecture is the interface hierarchy and implementation model that defines common contracts for representing collections.",
            "Technical Definition: The framework uses core abstractions such as Iterable, Collection, List, Set, SequencedCollection, Queue, Deque, Map, SortedSet, NavigableSet, SortedMap, and NavigableMap, allowing algorithms to operate on interface types independently of concrete implementations.",
            "Beginner-Friendly Explanation: Java gives you interfaces such as List and Set that describe what a collection can do, while classes such as ArrayList and HashSet provide the actual implementation."
        ],
        lists: [
            {
                title: "Collection Interface",
                definitions: [
                    "Core Definition: Collection is the root interface for most JCF element-based collections.",
                    "Technical Definition: java.util.Collection<E> defines common operations for groups of objects, including adding, removing, querying, bulk operations, iteration, streams, and conversion to arrays.",
                    "Beginner-Friendly Explanation: Collection provides the common operations shared by lists, sets, queues, and similar containers."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Declare a collection using the interface type.",
                            code: `Collection<String> names = new ArrayList<>();`,
                            explanations: [
                                "`Collection<String>` specifies the abstraction and element type.",
                                "`ArrayList<>` supplies the concrete implementation.",
                                "Using the interface type reduces coupling to one implementation."
                            ]
                        },
                        {
                            description: "General Collection declaration.",
                            code: `Collection<Type> variable = new Implementation<>();`,
                            explanations: [
                                "`Type` is the element type.",
                                "`Implementation` is a concrete Collection implementation.",
                                "The implementation must satisfy the Collection contract."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using Collection with ArrayList.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.Collection;

public class Main {
    public static void main(String[] args) {
        // Create a Collection reference backed by an ArrayList.
        Collection<String> languages = new ArrayList<>();

        // Add elements to the collection.
        languages.add("Java");
        languages.add("Python");
        languages.add("JavaScript");

        // Display the number of stored elements.
        System.out.println(languages.size());

        // Check whether a particular element exists.
        System.out.println(languages.contains("Java"));
    }
}`,
                                explanations: [
                                    "Line 1 imports ArrayList.",
                                    "Line 2 imports the Collection interface.",
                                    "The collection variable uses the Collection abstraction.",
                                    "Three language names are added.",
                                    "size() returns the number of elements.",
                                    "contains() checks for logical membership."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `3
true`,
                            explanations: [
                                "Three strings were added, so size() returns 3.",
                                "Java is present, so contains(\"Java\") returns true."
                            ]
                        },
                        explanations: [
                            "Setup: save as Main.java, compile with javac Main.java, then run with java Main.",
                            "Execution flow: create collection -> add elements -> query size -> query membership -> print results."
                        ]
                    }
                ],
                commonCases: [
                    "Writing methods that accept many kinds of collection implementations.",
                    "Performing generic operations such as contains, remove, and clear.",
                    "Designing APIs around collection abstractions rather than concrete classes."
                ]
            },

            {
                title: "Iterable and Enhanced for Loop",
                definitions: [
                    "Core Definition: Iterable represents an object that can provide an Iterator for sequential traversal.",
                    "Technical Definition: java.lang.Iterable<T> defines iterator(), forEach, and spliterator-related traversal support, and enables the enhanced for statement for compatible types.",
                    "Beginner-Friendly Explanation: Iterable allows Java to loop through a collection one element at a time using the simple for-each syntax."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Enhanced for loop.",
                            code: `for (Type item : collection) {
    // process item
}`,
                            explanations: [
                                "`Type` represents the element type.",
                                "`item` is assigned each encountered element.",
                                "`collection` must be an array or an Iterable-compatible expression."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Traversing a list.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create an immutable list for demonstration.
        List<String> names = List.of("Ana", "Ben", "Cara");

        // Visit each element in encounter order.
        for (String name : names) {
            System.out.println(name);
        }
    }
}`,
                                explanations: [
                                    "List.of creates an immutable list.",
                                    "The enhanced for loop requests successive elements.",
                                    "Each name is printed on its own line."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Ana
Ben
Cara`,
                            explanations: [
                                "The list preserves its defined encounter order.",
                                "The loop processes elements from first to last."
                            ]
                        },
                        explanations: [
                            "Setup: save as Main.java, compile, and run normally.",
                            "Execution flow: create list -> obtain iteration sequence -> process each element -> print."
                        ]
                    }
                ],
                commonCases: [
                    "Simple read-only traversal.",
                    "Displaying collection elements.",
                    "Applying an operation to every element."
                ]
            },

            {
                title: "Map Interface",
                definitions: [
                    "Core Definition: Map represents associations between keys and values.",
                    "Technical Definition: java.util.Map<K,V> models a mapping from keys to values and provides views of keys, values, and key-value entries.",
                    "Beginner-Friendly Explanation: A Map lets you store information like `student ID -> student name`."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General Map declaration.",
                            code: `Map<KeyType, ValueType> map = new HashMap<>();`,
                            explanations: [
                                "`KeyType` specifies key type.",
                                "`ValueType` specifies value type.",
                                "`HashMap` provides the concrete implementation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Basic HashMap lookup.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        // Create a map from integer IDs to names.
        Map<Integer, String> students = new HashMap<>();

        // Add key-value mappings.
        students.put(101, "Ana");
        students.put(102, "Ben");

        // Retrieve the value associated with key 101.
        System.out.println(students.get(101));

        // Check whether key 102 exists.
        System.out.println(students.containsKey(102));
    }
}`,
                                explanations: [
                                    "The map uses Integer keys and String values.",
                                    "put() creates key-value associations.",
                                    "get() retrieves the value associated with a key.",
                                    "containsKey() checks whether a key exists."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Ana
true`,
                            explanations: [
                                "Key 101 maps to Ana.",
                                "Key 102 was inserted, so containsKey(102) returns true."
                            ]
                        },
                        explanations: [
                            "Setup: save, compile, and run the program.",
                            "Execution flow: create map -> insert mappings -> retrieve mapping -> test key existence -> output."
                        ]
                    }
                ],
                commonCases: [
                    "Database-style lookup tables.",
                    "Caches.",
                    "Configuration data.",
                    "Counting and grouping.",
                    "ID-to-object associations."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using a Map as though it were a Collection.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Map<String, Integer> scores = new HashMap<>();
scores.add("Ana", 95);`,
                                explanations: [
                                    "Map does not define add(key, value).",
                                    "Mappings are inserted with put(key, value)."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Map<String, Integer> scores = new HashMap<>();
scores.put("Ana", 95);`,
                                explanations: [
                                    "put() creates or replaces a key-value mapping."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: determine whether the structure stores standalone elements or key-value associations before selecting its API."
                        ]
                    },
                    {
                        description: "Using a raw collection type.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `List names = new ArrayList();
names.add("Java");
Integer value = (Integer) names.get(0);`,
                                explanations: [
                                    "The collection is raw, so compile-time generic type safety is lost.",
                                    "An invalid cast can cause ClassCastException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<String> names = new ArrayList<>();
names.add("Java");
String value = names.get(0);`,
                                explanations: [
                                    "The generic parameter states that the list contains Strings.",
                                    "The compiler prevents incompatible insertions."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: replace raw collection declarations with parameterized types and allow compiler diagnostics to identify unsafe operations."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 API Specification - https://docs.oracle.com/en/java/javase/26/docs/api/",
                    "Collection Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Collection.html",
                    "Map Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Map.html",
                    "Iterable Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Iterable.html",
                    "Java Language Specification 26 - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/index.html"
                ]
            }
        ]
    },

    {
        title: "2. List Framework",
        definitions: [
            "Core Definition: List is an ordered collection that permits positional access and generally permits duplicates.",
            "Technical Definition: java.util.List<E> extends SequencedCollection<E> and defines index-based operations, search operations, list iteration, replacement, and ordering semantics.",
            "Beginner-Friendly Explanation: A List stores items in a sequence, lets you access them by position, and normally allows duplicates."
        ],
        lists: [
            {
                title: "ArrayList",
                definitions: [
                    "Core Definition: ArrayList is a resizable-array implementation of List.",
                    "Technical Definition: java.util.ArrayList provides constant-time positional access on average and amortized constant-time append operations, while inserting or deleting away from the end generally requires shifting elements.",
                    "Beginner-Friendly Explanation: ArrayList behaves like a growable array and is the general-purpose List implementation used most often."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic ArrayList syntax.",
                            code: `List<Type> list = new ArrayList<>();`,
                            explanations: [
                                "`List<Type>` is the interface type.",
                                "`ArrayList<>` is the implementation.",
                                "The diamond operator infers the generic type from the left side."
                            ]
                        },
                        {
                            description: "Construct with initial capacity.",
                            code: `List<String> names = new ArrayList<>(100);`,
                            explanations: [
                                "100 is the initial backing-array capacity.",
                                "Capacity is not the same as logical size.",
                                "The list is still empty until elements are added."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Adding, accessing, and modifying ArrayList elements.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create an empty ArrayList.
        List<String> names = new ArrayList<>();

        // Add elements at the end.
        names.add("Ana");
        names.add("Ben");
        names.add("Cara");

        // Access element at index 1.
        System.out.println(names.get(1));

        // Replace element at index 1.
        names.set(1, "Beth");

        // Print the updated list.
        System.out.println(names);
    }
}`,
                                explanations: [
                                    "Three names are appended.",
                                    "Indexing begins at zero, so index 1 refers to Ben.",
                                    "set() replaces the existing element without changing list size.",
                                    "The final list is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Ben
[Ana, Beth, Cara]`,
                            explanations: [
                                "The element originally at index 1 is Ben.",
                                "set(1, \"Beth\") replaces Ben with Beth."
                            ]
                        },
                        explanations: [
                            "Setup: compile and run using a standard JDK.",
                            "Execution flow: construct -> add -> get -> replace -> print."
                        ]
                    }
                ],
                commonCases: [
                    "General-purpose lists.",
                    "Accumulating dynamically sized data.",
                    "Index-based access.",
                    "Replacing elements by position."
                ]
            },

            {
                title: "LinkedList",
                definitions: [
                    "Core Definition: LinkedList is a doubly linked implementation of List and Deque.",
                    "Technical Definition: java.util.LinkedList implements List and Deque by maintaining linked nodes, allowing efficient insertion and removal at known node positions and at the ends, but generally slower indexed access than ArrayList.",
                    "Beginner-Friendly Explanation: LinkedList connects elements through links and can be useful when frequent insertion or removal at list ends is important."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "LinkedList as a List.",
                            code: `List<String> items = new LinkedList<>();`,
                            explanations: [
                                "The variable uses List abstraction.",
                                "The concrete implementation is LinkedList."
                            ]
                        },
                        {
                            description: "LinkedList as a Deque.",
                            code: `Deque<String> deque = new LinkedList<>();`,
                            explanations: [
                                "LinkedList implements Deque.",
                                "This allows first/last insertion, removal, and inspection methods."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using LinkedList as a deque.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.Deque;
import java.util.LinkedList;

public class Main {
    public static void main(String[] args) {
        // Create a double-ended queue.
        Deque<String> tasks = new LinkedList<>();

        // Add to both ends.
        tasks.addFirst("Urgent");
        tasks.addLast("Normal");

        // Examine and remove the first item.
        System.out.println(tasks.removeFirst());

        // Display the remaining queue.
        System.out.println(tasks);
    }
}`,
                                explanations: [
                                    "addFirst places Urgent at the front.",
                                    "addLast places Normal at the back.",
                                    "removeFirst removes and returns Urgent.",
                                    "Normal remains in the deque."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Urgent
[Normal]`,
                            explanations: [
                                "The first element was Urgent, so removeFirst returns it.",
                                "Normal remains afterward."
                            ]
                        },
                        explanations: [
                            "Setup: compile and run.",
                            "Execution flow: create deque -> add at both ends -> remove first -> print remaining data."
                        ]
                    }
                ],
                commonCases: [
                    "Deque behavior.",
                    "Frequent operations at both ends.",
                    "Legacy code that already uses LinkedList.",
                    "Specialized linked-list use cases."
                ]
            },

            {
                title: "List.of and Immutable Lists",
                definitions: [
                    "Core Definition: List.of creates an unmodifiable List containing the supplied elements.",
                    "Technical Definition: List.of factory methods return unmodifiable list instances and reject null elements; attempts to structurally modify the resulting list throw UnsupportedOperationException.",
                    "Beginner-Friendly Explanation: List.of is a convenient way to create a list that you do not intend to modify."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Immutable list factory.",
                            code: `List<String> names = List.of("Ana", "Ben", "Cara");`,
                            explanations: [
                                "List.of creates the list.",
                                "The returned list is unmodifiable.",
                                "Null elements are rejected."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Safe use of List.of.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create an unmodifiable list.
        List<String> languages = List.of("Java", "Python");

        // Read the elements.
        System.out.println(languages);
        System.out.println(languages.size());
    }
}`,
                                explanations: [
                                    "The factory creates a two-element unmodifiable list.",
                                    "Reading is supported.",
                                    "size() returns the number of elements."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[Java, Python]
2`,
                            explanations: [
                                "The list contains Java and Python.",
                                "There are two elements."
                            ]
                        },
                        explanations: [
                            "Use ArrayList or another mutable implementation when later additions or removals are required."
                        ]
                    }
                ],
                commonCases: [
                    "Constants.",
                    "Method return values intended for read-only consumption.",
                    "Small fixed configuration collections."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using a List index outside its valid range.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `List<String> names = new ArrayList<>();
names.add("Ana");
System.out.println(names.get(1));`,
                                explanations: [
                                    "Only index 0 exists.",
                                    "Index 1 is outside the valid range.",
                                    "The program throws IndexOutOfBoundsException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<String> names = new ArrayList<>();
names.add("Ana");
System.out.println(names.get(0));`,
                                explanations: [
                                    "The first and only element is at index 0."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: print or inspect size() and verify that every requested index satisfies 0 <= index < size()."
                        ]
                    },
                    {
                        description: "Modifying an immutable List.of result.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `List<String> names = List.of("Ana", "Ben");
names.add("Cara");`,
                                explanations: [
                                    "List.of produces an unmodifiable list.",
                                    "add() therefore throws UnsupportedOperationException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<String> names = new ArrayList<>(List.of("Ana", "Ben"));
names.add("Cara");`,
                                explanations: [
                                    "The ArrayList constructor copies the supplied elements into a mutable list.",
                                    "The resulting ArrayList supports add()."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: determine whether the collection is mutable before calling mutator methods."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "List Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "ArrayList Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/ArrayList.html",
                    "LinkedList Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/LinkedList.html",
                    "Java Collections Framework Overview - https://docs.oracle.com/en/java/javase/26/core/collections-framework/index.html"
                ]
            }
        ]
    },

    {
        title: "3. Set Framework",
        definitions: [
            "Core Definition: Set is a collection designed to contain unique elements.",
            "Technical Definition: java.util.Set<E> extends Collection and defines a mathematical-set-oriented contract in which duplicate elements are not permitted according to the set's equality semantics.",
            "Beginner-Friendly Explanation: A Set stores each value at most once."
        ],
        lists: [
            {
                title: "HashSet",
                definitions: [
                    "Core Definition: HashSet is a hash-table-based Set implementation.",
                    "Technical Definition: java.util.HashSet provides expected constant-time performance for basic operations such as add, remove, contains, and size when hash distribution is suitable; it makes no guarantee of encounter order.",
                    "Beginner-Friendly Explanation: HashSet is a common choice when you need unique values and do not care about their order."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "HashSet declaration.",
                            code: `Set<String> languages = new HashSet<>();`,
                            explanations: [
                                "Set is the abstraction.",
                                "HashSet provides the hash-based implementation.",
                                "The generic parameter is String."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Automatically eliminate duplicates.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        // Create a set of strings.
        Set<String> names = new HashSet<>();

        // Add duplicate values.
        names.add("Ana");
        names.add("Ben");
        names.add("Ana");

        // Display the unique values and size.
        System.out.println(names);
        System.out.println(names.size());
    }
}`,
                                explanations: [
                                    "Ana is added twice.",
                                    "Set semantics permit only one logically equal Ana.",
                                    "The size reflects unique stored values.",
                                    "Iteration order is intentionally not relied upon."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A set containing:
Ana
Ben

2`,
                            explanations: [
                                "The exact printed order is not guaranteed by HashSet.",
                                "The important result is that only two distinct values are stored."
                            ]
                        },
                        explanations: [
                            "When teaching or documenting HashSet, avoid treating its current iteration order as a contract."
                        ]
                    }
                ],
                commonCases: [
                    "Removing duplicates.",
                    "Membership testing.",
                    "Tracking visited items.",
                    "Maintaining unique identifiers."
                ]
            },

            {
                title: "LinkedHashSet",
                definitions: [
                    "Core Definition: LinkedHashSet is a Set implementation that maintains a predictable insertion-based encounter order.",
                    "Technical Definition: LinkedHashSet extends HashSet and maintains a linked structure over its entries so that iteration reflects insertion order, subject to the collection contract.",
                    "Beginner-Friendly Explanation: LinkedHashSet gives you uniqueness like HashSet while remembering insertion order."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "LinkedHashSet declaration.",
                            code: `Set<String> names = new LinkedHashSet<>();`,
                            explanations: [
                                "The Set interface hides implementation details.",
                                "LinkedHashSet preserves insertion encounter order."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Unique values in insertion order.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.LinkedHashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        // Create an insertion-ordered set.
        Set<String> names = new LinkedHashSet<>();

        names.add("Cara");
        names.add("Ana");
        names.add("Ben");
        names.add("Ana");

        // Print in insertion encounter order.
        System.out.println(names);
    }
}`,
                                explanations: [
                                    "Cara, Ana, and Ben are inserted.",
                                    "The second Ana is ignored as a duplicate.",
                                    "Iteration follows the insertion order of the retained elements."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[Cara, Ana, Ben]`,
                            explanations: [
                                "The duplicate Ana is removed by set semantics.",
                                "The remaining elements appear in insertion order."
                            ]
                        },
                        explanations: [
                            "This is useful when uniqueness and deterministic display order are both requirements."
                        ]
                    }
                ],
                commonCases: [
                    "Deduplication while preserving original order.",
                    "User-facing lists of unique values.",
                    "Stable output generation."
                ]
            },

            {
                title: "TreeSet and Sorted/Navigable Sets",
                definitions: [
                    "Core Definition: TreeSet is a sorted Set implementation based on a tree structure.",
                    "Technical Definition: TreeSet implements NavigableSet and maintains elements according to natural ordering or a supplied Comparator.",
                    "Beginner-Friendly Explanation: TreeSet keeps values unique and automatically sorted."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Natural-order TreeSet.",
                            code: `Set<Integer> numbers = new TreeSet<>();`,
                            explanations: [
                                "Integer natural ordering determines sorted order.",
                                "Duplicate integers are rejected."
                            ]
                        },
                        {
                            description: "TreeSet with Comparator.",
                            code: `Set<String> names =
    new TreeSet<>(Comparator.reverseOrder());`,
                            explanations: [
                                "A Comparator defines descending ordering.",
                                "The set remains unique."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Automatic numerical sorting.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        // Create a sorted set.
        Set<Integer> numbers = new TreeSet<>();

        // Insert values in arbitrary order.
        numbers.add(50);
        numbers.add(10);
        numbers.add(30);
        numbers.add(10);

        // Print sorted unique values.
        System.out.println(numbers);
    }
}`,
                                explanations: [
                                    "TreeSet stores only unique values.",
                                    "Natural ordering sorts the integers.",
                                    "The second 10 is treated as a duplicate under ordering/equality semantics."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[10, 30, 50]`,
                            explanations: [
                                "The values are ordered numerically.",
                                "The duplicate 10 appears only once."
                            ]
                        },
                        explanations: [
                            "Use TreeSet when sorted uniqueness is intrinsic to the data model, not merely for occasional display sorting."
                        ]
                    }
                ],
                commonCases: [
                    "Sorted unique identifiers.",
                    "Range queries.",
                    "Ranked or ordered sets.",
                    "Navigable threshold operations."
                ]
            },

            {
                title: "Set Factory Methods",
                definitions: [
                    "Core Definition: Set.of creates an unmodifiable Set containing unique supplied elements.",
                    "Technical Definition: Set.of factory methods return unmodifiable set instances and reject null elements and duplicate elements at creation time.",
                    "Beginner-Friendly Explanation: Set.of quickly creates a fixed set of unique values."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Set factory syntax.",
                            code: `Set<String> roles = Set.of("ADMIN", "USER");`,
                            explanations: [
                                "The set is created without new.",
                                "The result is unmodifiable.",
                                "Null and duplicate elements are rejected."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Create a fixed set.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.Set;

public class Main {
    public static void main(String[] args) {
        // Create an unmodifiable set.
        Set<String> roles = Set.of("ADMIN", "USER");

        System.out.println(roles);
        System.out.println(roles.contains("ADMIN"));
    }
}`,
                                explanations: [
                                    "The set contains two unique strings.",
                                    "contains checks membership.",
                                    "Printing the set demonstrates its contents but should not be used to infer an ordering contract."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A set containing ADMIN and USER
true`,
                            explanations: [
                                "The exact textual order should not be treated as semantically significant.",
                                "ADMIN is present, so contains returns true."
                            ]
                        },
                        explanations: [
                            "Use a mutable Set implementation when runtime modification is required."
                        ]
                    }
                ],
                commonCases: [
                    "Allowed role values.",
                    "Supported status codes.",
                    "Fixed membership rules."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Expecting HashSet to preserve insertion order.",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `Set<String> values = new HashSet<>();
values.add("A");
values.add("B");
values.add("C");

// Incorrectly depending on output order:
System.out.println(values);`,
                                explanations: [
                                    "HashSet does not guarantee encounter order.",
                                    "The displayed order must not be treated as an insertion-order contract."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Set<String> values = new LinkedHashSet<>();
values.add("A");
values.add("B");
values.add("C");

System.out.println(values);`,
                                explanations: [
                                    "LinkedHashSet is designed to preserve insertion encounter order."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify the ordering guarantee required by the application before selecting the Set implementation."
                        ]
                    },
                    {
                        description: "Mutating a Set.of result.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Set<String> roles = Set.of("ADMIN", "USER");
roles.add("GUEST");`,
                                explanations: [
                                    "Set.of creates an unmodifiable set.",
                                    "add() throws UnsupportedOperationException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Set<String> roles =
    new HashSet<>(Set.of("ADMIN", "USER"));

roles.add("GUEST");`,
                                explanations: [
                                    "HashSet creates a mutable set containing the original values."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect how the set was created and whether the returned object is modifiable."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Set Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Set.html",
                    "HashSet Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/HashSet.html",
                    "LinkedHashSet Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/LinkedHashSet.html",
                    "TreeSet Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/TreeSet.html"
                ]
            }
        ]
    },

    {
        title: "4. Map Framework",
        definitions: [
            "Core Definition: The Map framework stores associations between unique keys and values.",
            "Technical Definition: Map and its subinterfaces and implementations support hash-based, insertion-ordered, sorted, navigable, and concurrent key-value structures.",
            "Beginner-Friendly Explanation: Maps are used when you want to find a value by using a key."
        ],
        lists: [
            {
                title: "HashMap",
                definitions: [
                    "Core Definition: HashMap is a hash-table-based Map implementation.",
                    "Technical Definition: HashMap provides expected constant-time performance for basic get and put operations when hashing distributes keys effectively and makes no ordering guarantee.",
                    "Beginner-Friendly Explanation: HashMap is the usual general-purpose map when you need key-based lookup without caring about order."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "HashMap declaration.",
                            code: `Map<String, Integer> scores = new HashMap<>();`,
                            explanations: [
                                "String is the key type.",
                                "Integer is the value type.",
                                "HashMap provides the implementation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Insert and replace mappings.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        // Create a map of product IDs to names.
        Map<Integer, String> products = new HashMap<>();

        // Insert mappings.
        products.put(1, "Keyboard");
        products.put(2, "Mouse");

        // Replace the value for key 1.
        products.put(1, "Mechanical Keyboard");

        // Retrieve values.
        System.out.println(products.get(1));
        System.out.println(products.size());
    }
}`,
                                explanations: [
                                    "Two mappings are initially created.",
                                    "The second put for key 1 replaces Keyboard.",
                                    "get(1) returns the new value.",
                                    "The map still contains two unique keys."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Mechanical Keyboard
2`,
                            explanations: [
                                "Key 1 now maps to Mechanical Keyboard.",
                                "There are two keys: 1 and 2."
                            ]
                        },
                        explanations: [
                            "The key, rather than the value, determines mapping replacement."
                        ]
                    }
                ],
                commonCases: [
                    "ID-to-object lookup.",
                    "Caches.",
                    "Frequency counters.",
                    "Configuration mappings."
                ]
            },

            {
                title: "LinkedHashMap",
                definitions: [
                    "Core Definition: LinkedHashMap is a hash-table-based Map that maintains a linked encounter order.",
                    "Technical Definition: LinkedHashMap maintains a doubly linked list across entries so that iteration can follow insertion order or, with a special constructor option, access order.",
                    "Beginner-Friendly Explanation: LinkedHashMap behaves like a HashMap but remembers a predictable order."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Insertion-ordered LinkedHashMap.",
                            code: `Map<String, Integer> data = new LinkedHashMap<>();`,
                            explanations: [
                                "The default ordering mode is insertion order."
                            ]
                        },
                        {
                            description: "Access-ordered LinkedHashMap.",
                            code: `Map<String, Integer> cache =
    new LinkedHashMap<>(16, 0.75f, true);`,
                            explanations: [
                                "The final true requests access-order behavior.",
                                "Reads and selected updates can affect encounter ordering.",
                                "This pattern is useful for cache eviction schemes."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Predictable insertion order.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.LinkedHashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        // Create an insertion-ordered map.
        Map<Integer, String> products = new LinkedHashMap<>();

        products.put(3, "Monitor");
        products.put(1, "Keyboard");
        products.put(2, "Mouse");

        // Iteration follows insertion order.
        for (Map.Entry<Integer, String> entry : products.entrySet()) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }
    }
}`,
                                explanations: [
                                    "Entries are inserted in the order 3, 1, 2.",
                                    "entrySet() provides key-value entry views.",
                                    "Iteration follows insertion order."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `3: Monitor
1: Keyboard
2: Mouse`,
                            explanations: [
                                "The keys are not numerically sorted.",
                                "They appear in the same order in which they were inserted."
                            ]
                        },
                        explanations: [
                            "LinkedHashMap is useful when output must be deterministic and insertion order is meaningful."
                        ]
                    }
                ],
                commonCases: [
                    "Ordered configuration.",
                    "Stable serialization.",
                    "Insertion-order caches.",
                    "Deterministic output."
                ]
            },

            {
                title: "TreeMap and NavigableMap",
                definitions: [
                    "Core Definition: TreeMap is a sorted Map implementation based on a balanced tree.",
                    "Technical Definition: TreeMap implements NavigableMap and maintains entries ordered by key according to natural ordering or a supplied Comparator.",
                    "Beginner-Friendly Explanation: TreeMap keeps keys sorted automatically and provides methods for finding nearby keys."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Natural-order TreeMap.",
                            code: `Map<Integer, String> products = new TreeMap<>();`,
                            explanations: [
                                "Integer natural ordering determines key order."
                            ]
                        },
                        {
                            description: "Comparator-based TreeMap.",
                            code: `Map<String, Integer> scores =
    new TreeMap<>(Comparator.reverseOrder());`,
                            explanations: [
                                "The comparator sorts String keys in reverse order."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Sorted map and lower-key lookup.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        // Create a sorted map.
        TreeMap<Integer, String> products = new TreeMap<>();

        products.put(30, "Monitor");
        products.put(10, "Keyboard");
        products.put(20, "Mouse");

        // Print sorted mappings.
        System.out.println(products);

        // Find the greatest key strictly below 25.
        System.out.println(products.lowerKey(25));
    }
}`,
                                explanations: [
                                    "TreeMap sorts keys numerically.",
                                    "lowerKey(25) returns the greatest key below 25.",
                                    "20 is the correct result."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `{10=Keyboard, 20=Mouse, 30=Monitor}
20`,
                            explanations: [
                                "Map iteration follows key order.",
                                "20 is the nearest key below 25."
                            ]
                        },
                        explanations: [
                            "TreeMap is appropriate when ordering and navigation are part of the data's requirements."
                        ]
                    }
                ],
                commonCases: [
                    "Range queries.",
                    "Sorted configuration.",
                    "Time or numeric thresholds.",
                    "Floor/ceiling navigation."
                ]
            },

            {
                title: "Map.Entry and Map Views",
                definitions: [
                    "Core Definition: Map.Entry represents an individual key-value mapping, while Map views expose keys, values, and entries.",
                    "Technical Definition: Map provides keySet(), values(), and entrySet() views, allowing iteration and bulk processing over the logical components of a map.",
                    "Beginner-Friendly Explanation: A map can be viewed as keys, values, or key-value pairs."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Iterate over entries.",
                            code: `for (Map.Entry<Key, Value> entry : map.entrySet()) {
    System.out.println(entry.getKey());
    System.out.println(entry.getValue());
}`,
                            explanations: [
                                "entrySet() returns a view of mappings.",
                                "Each Map.Entry contains one key and its corresponding value.",
                                "getKey() and getValue() retrieve the components."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Traverse key-value mappings.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        // Create a map.
        Map<String, Integer> scores = new HashMap<>();

        // Add scores.
        scores.put("Ana", 95);
        scores.put("Ben", 88);

        // Visit each mapping.
        for (Map.Entry<String, Integer> entry : scores.entrySet()) {
            System.out.println(entry.getKey() + " = " + entry.getValue());
        }
    }
}`,
                                explanations: [
                                    "Two entries are stored.",
                                    "entrySet exposes each key-value pair.",
                                    "Both key and value are printed for each entry."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Two lines containing:
Ana = 95
Ben = 88`,
                            explanations: [
                                "HashMap does not guarantee iteration order, so the order of the two lines should not be treated as contractual."
                            ]
                        },
                        explanations: [
                            "When order matters, use a map implementation with an explicit ordering contract such as LinkedHashMap or TreeMap."
                        ]
                    }
                ],
                commonCases: [
                    "Printing mappings.",
                    "Updating values conditionally.",
                    "Filtering or processing key-value pairs."
                ]
            },

            {
                title: "Map.of and Map.ofEntries",
                definitions: [
                    "Core Definition: Map.of and Map.ofEntries create unmodifiable maps from supplied mappings.",
                    "Technical Definition: These factory methods return unmodifiable Map instances and reject null keys/values and duplicate keys.",
                    "Beginner-Friendly Explanation: They create small fixed maps without requiring new HashMap()."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Map.of syntax.",
                            code: `Map<String, Integer> scores =
    Map.of("Ana", 95, "Ben", 88);`,
                            explanations: [
                                "Keys and values are supplied in alternating order.",
                                "The resulting map is unmodifiable.",
                                "Nulls are rejected."
                            ]
                        },
                        {
                            description: "Map.ofEntries syntax.",
                            code: `Map<Integer, String> products = Map.ofEntries(
    Map.entry(1, "Keyboard"),
    Map.entry(2, "Mouse")
);`,
                            explanations: [
                                "Map.entry creates individual mappings.",
                                "Map.ofEntries assembles them into an unmodifiable map."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating a fixed configuration map.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.Map;

public class Main {
    public static void main(String[] args) {
        // Create an unmodifiable configuration map.
        Map<String, String> config = Map.of(
            "environment", "production",
            "region", "asia"
        );

        System.out.println(config.get("environment"));
        System.out.println(config.get("region"));
    }
}`,
                                explanations: [
                                    "Map.of creates two mappings.",
                                    "get retrieves values by key.",
                                    "No mutation is required."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `production
asia`,
                            explanations: [
                                "The values associated with the two keys are printed."
                            ]
                        },
                        explanations: [
                            "Map.of is ideal when the mapping is logically fixed after creation."
                        ]
                    }
                ],
                commonCases: [
                    "Configuration constants.",
                    "Lookup tables.",
                    "HTTP/status metadata.",
                    "Fixed application settings."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming HashMap preserves insertion order.",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `Map<Integer, String> map = new HashMap<>();
map.put(3, "C");
map.put(1, "A");
map.put(2, "B");

System.out.println(map);`,
                                explanations: [
                                    "HashMap does not guarantee insertion order.",
                                    "Observed output order must not be treated as a specification."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Map<Integer, String> map = new LinkedHashMap<>();
map.put(3, "C");
map.put(1, "A");
map.put(2, "B");

System.out.println(map);`,
                                explanations: [
                                    "LinkedHashMap provides insertion-order semantics."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: explicitly identify whether insertion order, sorted order, or no order is required."
                        ]
                    },
                    {
                        description: "Using mutable keys incorrectly.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class UserKey {
    String id;

    UserKey(String id) {
        this.id = id;
    }

    @Override
    public int hashCode() {
        return id.hashCode();
    }

    @Override
    public boolean equals(Object o) {
        return o instanceof UserKey other
            && id.equals(other.id);
    }
}

// If id changes after insertion, lookup semantics can break.`,
                                explanations: [
                                    "The hash code depends on mutable state.",
                                    "Changing id after insertion can place the key in a logical location inconsistent with future lookup."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `final class UserKey {
    private final String id;

    UserKey(String id) {
        this.id = id;
    }

    @Override
    public int hashCode() {
        return id.hashCode();
    }

    @Override
    public boolean equals(Object o) {
        return o instanceof UserKey other
            && id.equals(other.id);
    }
}`,
                                explanations: [
                                    "The key state is immutable.",
                                    "Its equality and hash code remain stable after insertion."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect whether key fields participating in equals/hashCode can change after the key is inserted."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Map Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Map.html",
                    "HashMap Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/HashMap.html",
                    "LinkedHashMap Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/LinkedHashMap.html",
                    "TreeMap Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/TreeMap.html"
                ]
            }
        ]
    },

    {
        title: "5. Queue and Deque Framework",
        definitions: [
            "Core Definition: Queue and Deque model collections intended for ordered processing, with Deque additionally supporting both ends.",
            "Technical Definition: Queue defines insertion, retrieval, and inspection operations in success/failure pairs, while Deque extends Queue and SequencedCollection to support insertion, removal, and inspection at both ends.",
            "Beginner-Friendly Explanation: A Queue is commonly used like a waiting line; a Deque lets you work from either end."
        ],
        lists: [
            {
                title: "Queue",
                definitions: [
                    "Core Definition: Queue is a collection designed to hold elements before processing.",
                    "Technical Definition: Queue defines offer/add, poll/remove, and peek/element operation pairs, with different behavior on failure or emptiness.",
                    "Beginner-Friendly Explanation: Queue stores items waiting to be processed."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Queue interface syntax.",
                            code: `Queue<String> queue = new ArrayDeque<>();`,
                            explanations: [
                                "Queue is the interface.",
                                "ArrayDeque provides a high-performance general-purpose deque implementation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "FIFO processing with ArrayDeque.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayDeque;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        // Create a FIFO queue.
        Queue<String> queue = new ArrayDeque<>();

        // Insert tasks.
        queue.offer("Task 1");
        queue.offer("Task 2");
        queue.offer("Task 3");

        // Process tasks in queue order.
        while (!queue.isEmpty()) {
            System.out.println(queue.poll());
        }
    }
}`,
                                explanations: [
                                    "offer appends tasks to the queue.",
                                    "poll retrieves and removes the head.",
                                    "The loop continues until the queue is empty."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Task 1
Task 2
Task 3`,
                            explanations: [
                                "ArrayDeque behaves as a FIFO queue for these operations.",
                                "Elements are removed in insertion order."
                            ]
                        },
                        explanations: [
                            "Setup: compile and run.",
                            "Execution flow: create queue -> add tasks -> repeatedly poll head -> print until empty."
                        ]
                    }
                ],
                commonCases: [
                    "Task processing.",
                    "Breadth-first search.",
                    "Message pipelines.",
                    "Work scheduling."
                ]
            },

            {
                title: "Deque and ArrayDeque",
                definitions: [
                    "Core Definition: Deque is a double-ended queue, and ArrayDeque is a resizable-array implementation of it.",
                    "Technical Definition: Deque extends Queue and SequencedCollection and supports insertion, removal, and examination at both ends; ArrayDeque generally provides efficient end operations.",
                    "Beginner-Friendly Explanation: A Deque is a line where you can add or remove people from either the front or the back."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "ArrayDeque as Deque.",
                            code: `Deque<String> deque = new ArrayDeque<>();`,
                            explanations: [
                                "Deque defines the operations.",
                                "ArrayDeque provides the implementation."
                            ]
                        },
                        {
                            description: "Stack-like usage.",
                            code: `deque.push("A");
String value = deque.pop();`,
                            explanations: [
                                "push inserts at the front.",
                                "pop removes from the front.",
                                "This provides LIFO stack semantics."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using ArrayDeque as a stack.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        // Create a stack-like deque.
        Deque<String> stack = new ArrayDeque<>();

        // Push elements.
        stack.push("First");
        stack.push("Second");
        stack.push("Third");

        // Pop in LIFO order.
        System.out.println(stack.pop());
        System.out.println(stack.pop());
        System.out.println(stack.pop());
    }
}`,
                                explanations: [
                                    "push adds each element to the front.",
                                    "The last pushed element is removed first.",
                                    "The resulting behavior is LIFO."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Third
Second
First`,
                            explanations: [
                                "Third was pushed last and therefore popped first."
                            ]
                        },
                        explanations: [
                            "ArrayDeque is a modern general-purpose choice for stack behavior."
                        ]
                    }
                ],
                commonCases: [
                    "Stack algorithms.",
                    "Undo operations.",
                    "Breadth-first search.",
                    "Double-ended processing."
                ]
            },

            {
                title: "PriorityQueue",
                definitions: [
                    "Core Definition: PriorityQueue is a queue whose head is determined by priority rather than insertion order.",
                    "Technical Definition: java.util.PriorityQueue orders elements according to natural ordering or a supplied Comparator, with the least element according to that ordering at the head by default.",
                    "Beginner-Friendly Explanation: PriorityQueue processes the highest-priority item according to its ordering rule rather than simply processing the oldest item."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Natural-order PriorityQueue.",
                            code: `Queue<Integer> priorities = new PriorityQueue<>();`,
                            explanations: [
                                "The smallest integer according to natural ordering is the head."
                            ]
                        },
                        {
                            description: "Reverse-priority queue.",
                            code: `Queue<Integer> priorities =
    new PriorityQueue<>(Comparator.reverseOrder());`,
                            explanations: [
                                "The comparator reverses ordering so the largest integer becomes the head."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Processing values by priority.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.PriorityQueue;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        // Create a priority queue of integers.
        Queue<Integer> queue = new PriorityQueue<>();

        // Insert values in arbitrary order.
        queue.offer(30);
        queue.offer(10);
        queue.offer(20);

        // Remove values according to priority.
        while (!queue.isEmpty()) {
            System.out.println(queue.poll());
        }
    }
}`,
                                explanations: [
                                    "Values are inserted in 30, 10, 20 order.",
                                    "poll removes the smallest value first.",
                                    "Repeated polling produces ascending priority order."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `10
20
30`,
                            explanations: [
                                "Natural integer ordering makes 10 the smallest element, followed by 20 and 30."
                            ]
                        },
                        explanations: [
                            "The queue itself is not a globally sorted list; the priority guarantee is centered on the head."
                        ]
                    }
                ],
                commonCases: [
                    "Task prioritization.",
                    "Scheduling.",
                    "Dijkstra-style algorithms.",
                    "Best-first search."
                ]
            },

            {
                title: "BlockingQueue",
                definitions: [
                    "Core Definition: BlockingQueue is a thread-aware queue that can block producers or consumers when capacity or data availability requires waiting.",
                    "Technical Definition: java.util.concurrent.BlockingQueue<E> extends Queue and defines blocking and timed insertion/removal methods for producer-consumer concurrency patterns.",
                    "Beginner-Friendly Explanation: A BlockingQueue allows one thread to wait until another thread puts work into the queue or until space becomes available."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "ArrayBlockingQueue syntax.",
                            code: `BlockingQueue<String> queue =
    new ArrayBlockingQueue<>(10);`,
                            explanations: [
                                "The queue has a fixed capacity of 10.",
                                "Operations such as put and take can block."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Basic producer-consumer queue.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        // Create a bounded blocking queue.
        BlockingQueue<String> queue = new ArrayBlockingQueue<>(2);

        // Insert one work item.
        queue.put("Job A");

        // Consumer removes the item.
        System.out.println(queue.take());
    }
}`,
                                explanations: [
                                    "The queue has capacity two.",
                                    "put inserts Job A.",
                                    "take removes and returns Job A.",
                                    "InterruptedException is declared because blocking methods can react to interruption."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Job A`,
                            explanations: [
                                "The consumer retrieves the only item currently present."
                            ]
                        },
                        explanations: [
                            "In real producer-consumer systems, producer and consumer operations normally run in separate threads."
                        ]
                    }
                ],
                commonCases: [
                    "Producer-consumer systems.",
                    "Thread pools.",
                    "Work queues.",
                    "Pipeline processing."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using PriorityQueue as though iteration were sorted.",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `PriorityQueue<Integer> queue =
    new PriorityQueue<>();

queue.add(30);
queue.add(10);
queue.add(20);

for (Integer value : queue) {
    System.out.println(value);
}`,
                                explanations: [
                                    "The iterator does not guarantee sorted traversal.",
                                    "Only the head has the priority guarantee."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `PriorityQueue<Integer> queue =
    new PriorityQueue<>();

queue.add(30);
queue.add(10);
queue.add(20);

while (!queue.isEmpty()) {
    System.out.println(queue.poll());
}`,
                                explanations: [
                                    "Repeated poll operations retrieve values according to queue priority."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: determine whether the requirement is priority removal or complete sorted traversal."
                        ]
                    },
                    {
                        description: "Using null with ArrayDeque.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Deque<String> deque = new ArrayDeque<>();
deque.add(null);`,
                                explanations: [
                                    "ArrayDeque does not permit null elements.",
                                    "The operation throws NullPointerException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Deque<String> deque = new ArrayDeque<>();
deque.add("value");`,
                                explanations: [
                                    "A non-null element satisfies ArrayDeque's element requirement."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: verify the null policy of the selected Queue or Deque implementation."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Queue Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Queue.html",
                    "Deque Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Deque.html",
                    "ArrayDeque Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/ArrayDeque.html",
                    "PriorityQueue Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/PriorityQueue.html",
                    "BlockingQueue Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/BlockingQueue.html"
                ]
            }
        ]
    },

    {
        title: "6. Iteration, Traversal, and Modification",
        definitions: [
            "Core Definition: Collection traversal is the process of visiting collection elements according to an implementation's encounter-order and iteration contract.",
            "Technical Definition: JCF traversal is supported by enhanced for loops, Iterator, ListIterator, Spliterator, and stream operations, with different capabilities for mutation, parallel decomposition, and traversal guarantees.",
            "Beginner-Friendly Explanation: Java offers several ways to go through collection elements, from a simple for-each loop to advanced iterators and spliterators."
        ],
        lists: [
            {
                title: "Iterator",
                definitions: [
                    "Core Definition: Iterator provides sequential traversal over collection elements.",
                    "Technical Definition: java.util.Iterator<E> defines hasNext(), next(), and an optional remove() operation, allowing controlled traversal and supported removal during iteration.",
                    "Beginner-Friendly Explanation: Iterator lets you move through a collection one item at a time and can safely remove the current item when supported."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic Iterator syntax.",
                            code: `Iterator<Type> iterator = collection.iterator();

while (iterator.hasNext()) {
    Type item = iterator.next();
}`,
                            explanations: [
                                "iterator() creates the iterator.",
                                "hasNext() checks whether another element exists.",
                                "next() advances and returns the next element."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Remove elements during traversal safely.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create a mutable list.
        List<Integer> numbers =
            new ArrayList<>(List.of(1, 2, 3, 4));

        // Obtain an iterator.
        Iterator<Integer> iterator = numbers.iterator();

        // Traverse the list.
        while (iterator.hasNext()) {
            int number = iterator.next();

            // Remove even numbers through the iterator.
            if (number % 2 == 0) {
                iterator.remove();
            }
        }

        // Display the remaining values.
        System.out.println(numbers);
    }
}`,
                                explanations: [
                                    "The list starts with 1, 2, 3, and 4.",
                                    "The iterator visits each value.",
                                    "Even values are removed through iterator.remove().",
                                    "Odd values remain."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[1, 3]`,
                            explanations: [
                                "2 and 4 satisfy the even-number condition and are removed.",
                                "1 and 3 remain."
                            ]
                        },
                        explanations: [
                            "Using the iterator's own remove operation preserves the traversal contract for supported mutable collections."
                        ]
                    }
                ],
                commonCases: [
                    "Safe conditional removal.",
                    "Generic collection traversal.",
                    "Algorithms that need explicit traversal state."
                ]
            },

            {
                title: "ListIterator",
                definitions: [
                    "Core Definition: ListIterator is an iterator specialized for List implementations and supports bidirectional traversal and list mutation.",
                    "Technical Definition: java.util.ListIterator<E> extends Iterator and provides previous(), hasPrevious(), nextIndex(), previousIndex(), add(), and set() in addition to standard traversal.",
                    "Beginner-Friendly Explanation: ListIterator lets you move forward and backward through a List and insert or replace elements while iterating."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "ListIterator syntax.",
                            code: `ListIterator<Type> iterator = list.listIterator();

while (iterator.hasNext()) {
    Type value = iterator.next();
}

while (iterator.hasPrevious()) {
    Type value = iterator.previous();
}`,
                            explanations: [
                                "listIterator() creates a bidirectional iterator.",
                                "next() moves toward the list's end.",
                                "previous() moves toward the list's beginning."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Replace list values during traversal.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

public class Main {
    public static void main(String[] args) {
        // Create a mutable list.
        List<String> values =
            new ArrayList<>(List.of("a", "b", "c"));

        // Create a list iterator.
        ListIterator<String> iterator = values.listIterator();

        // Traverse forward and replace one value.
        while (iterator.hasNext()) {
            String value = iterator.next();

            if (value.equals("b")) {
                iterator.set("B");
            }
        }

        // Print the modified list.
        System.out.println(values);
    }
}`,
                                explanations: [
                                    "The iterator moves through the list.",
                                    "When b is returned, set replaces it with B.",
                                    "No separate index management is required."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[a, B, c]`,
                            explanations: [
                                "The element b is replaced by B."
                            ]
                        },
                        explanations: [
                            "ListIterator is appropriate when list-specific mutation during traversal is required."
                        ]
                    }
                ],
                commonCases: [
                    "Bidirectional list processing.",
                    "In-place list transformations.",
                    "Insertion and replacement while iterating."
                ]
            },

            {
                title: "Spliterator",
                definitions: [
                    "Core Definition: Spliterator provides traversal and partitioning capabilities for elements.",
                    "Technical Definition: java.util.Spliterator supports sequential and potentially parallel traversal, controlled splitting, and characteristics describing the source.",
                    "Beginner-Friendly Explanation: Spliterator is an advanced iterator designed especially for efficient traversal and parallel stream processing."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic Spliterator traversal.",
                            code: `Spliterator<String> spliterator = list.spliterator();

spliterator.forEachRemaining(
    item -> System.out.println(item)
);`,
                            explanations: [
                                "spliterator() obtains the traversal object.",
                                "forEachRemaining processes each remaining element."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Simple Spliterator traversal.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.List;
import java.util.Spliterator;

public class Main {
    public static void main(String[] args) {
        // Create a list.
        List<String> values = List.of("A", "B", "C");

        // Obtain its spliterator.
        Spliterator<String> spliterator = values.spliterator();

        // Traverse all elements.
        spliterator.forEachRemaining(System.out::println);
    }
}`,
                                explanations: [
                                    "The list exposes a Spliterator.",
                                    "forEachRemaining visits each element.",
                                    "The method reference points to System.out.println."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A
B
C`,
                            explanations: [
                                "The list's encounter order is maintained during sequential traversal."
                            ]
                        },
                        explanations: [
                            "Most application code can rely on higher-level iteration APIs unless explicit splitting or stream integration is required."
                        ]
                    }
                ],
                commonCases: [
                    "Stream processing.",
                    "Parallel traversal infrastructure.",
                    "Custom collection implementations."
                ]
            },

            {
                title: "ConcurrentModificationException and Fail-Fast Traversal",
                definitions: [
                    "Core Definition: ConcurrentModificationException indicates that a collection was structurally modified during traversal in a way detected by a fail-fast iterator.",
                    "Technical Definition: Many non-concurrent collection implementations provide best-effort fail-fast iterators that detect structural modification outside the iterator and may throw ConcurrentModificationException.",
                    "Beginner-Friendly Explanation: If you change a normal collection while a loop is using its iterator, Java may stop the loop with an exception."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Unsafe direct modification during enhanced for traversal.",
                            code: `for (String value : values) {
    values.remove(value);
}`,
                            explanations: [
                                "The enhanced for loop internally uses iteration machinery.",
                                "Direct structural removal can invalidate that traversal."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Safe conditional removal using removeIf.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create a mutable list.
        List<Integer> values =
            new ArrayList<>(List.of(1, 2, 3, 4));

        // Remove even numbers using the collection API.
        values.removeIf(value -> value % 2 == 0);

        // Print the result.
        System.out.println(values);
    }
}`,
                                explanations: [
                                    "removeIf performs the conditional removal through the collection's supported API.",
                                    "Even values satisfy the predicate.",
                                    "Odd values remain."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[1, 3]`,
                            explanations: [
                                "2 and 4 are removed because they are even."
                            ]
                        },
                        explanations: [
                            "removeIf is usually clearer than manually modifying a list inside an enhanced for loop."
                        ]
                    }
                ],
                commonCases: [
                    "Safe removal during traversal.",
                    "Debugging collection modification errors.",
                    "Understanding fail-fast versus weakly consistent iterators."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Removing directly inside an enhanced for loop.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `List<String> values =
    new ArrayList<>(List.of("A", "B", "C"));

for (String value : values) {
    if (value.equals("B")) {
        values.remove(value);
    }
}`,
                                explanations: [
                                    "The collection is structurally modified while its iterator is active.",
                                    "A ConcurrentModificationException may be thrown."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<String> values =
    new ArrayList<>(List.of("A", "B", "C"));

values.removeIf(value -> value.equals("B"));`,
                                explanations: [
                                    "removeIf performs supported conditional modification."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: locate the structural mutation occurring inside the traversal and replace it with iterator.remove or removeIf where appropriate."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Iterator Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Iterator.html",
                    "ListIterator Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/ListIterator.html",
                    "Spliterator Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Spliterator.html",
                    "ConcurrentModificationException, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/ConcurrentModificationException.html",
                    "Java Language Specification 26, Enhanced for Statement - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-14.html#jls-14.14.2"
                ]
            }
        ]
    },

    {
        title: "7. Ordering, Sorting, and Comparison",
        definitions: [
            "Core Definition: JCF ordering determines how collection elements are compared, arranged, and navigated.",
            "Technical Definition: Java supports natural ordering through Comparable and external ordering through Comparator, with sorting operations provided by List, Collections, Arrays, and sorted collection implementations.",
            "Beginner-Friendly Explanation: Comparable lets an object define its normal order, while Comparator lets you define different sorting rules externally."
        ],
        lists: [
            {
                title: "Comparable",
                definitions: [
                    "Core Definition: Comparable defines a type's natural ordering.",
                    "Technical Definition: java.lang.Comparable<T> declares compareTo(T), which establishes the natural ordering used by sorting operations and ordered collections when no Comparator is supplied.",
                    "Beginner-Friendly Explanation: A class implements Comparable when it wants to define its normal sorting rule."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Comparable implementation.",
                            code: `class Student implements Comparable<Student> {
    private final int score;

    Student(int score) {
        this.score = score;
    }

    @Override
    public int compareTo(Student other) {
        return Integer.compare(this.score, other.score);
    }
}`,
                            explanations: [
                                "Student declares a natural ordering against Student.",
                                "compareTo compares scores.",
                                "Integer.compare avoids manual subtraction overflow problems."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Sort custom objects naturally.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class Student implements Comparable<Student> {
    private final String name;
    private final int score;

    Student(String name, int score) {
        this.name = name;
        this.score = score;
    }

    @Override
    public int compareTo(Student other) {
        return Integer.compare(this.score, other.score);
    }

    @Override
    public String toString() {
        return name + ":" + score;
    }
}

public class Main {
    public static void main(String[] args) {
        // Create mutable student data.
        List<Student> students = new ArrayList<>();

        students.add(new Student("Ana", 90));
        students.add(new Student("Ben", 75));
        students.add(new Student("Cara", 85));

        // Sort using the natural ordering.
        Collections.sort(students);

        // Print the sorted list.
        System.out.println(students);
    }
}`,
                                explanations: [
                                    "Student defines natural ordering by score.",
                                    "Three students are inserted.",
                                    "Collections.sort uses compareTo.",
                                    "The list is arranged from lowest score to highest score."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[Ben:75, Cara:85, Ana:90]`,
                            explanations: [
                                "75 is less than 85, which is less than 90, so the students appear in ascending score order."
                            ]
                        },
                        explanations: [
                            "Setup: compile the complete file and run it.",
                            "Execution flow: create objects -> add to list -> sort using natural ordering -> print."
                        ]
                    }
                ],
                commonCases: [
                    "Default object ordering.",
                    "TreeSet natural ordering.",
                    "TreeMap key ordering.",
                    "Sorting collections with Collections.sort or List.sort(null)."
                ]
            },

            {
                title: "Comparator",
                definitions: [
                    "Core Definition: Comparator defines an external ordering between objects.",
                    "Technical Definition: java.util.Comparator<T> represents a comparison strategy and can be passed to sorting algorithms and ordered collections.",
                    "Beginner-Friendly Explanation: Comparator lets you sort objects by a rule without changing the class itself."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Lambda Comparator.",
                            code: `Comparator<String> byLength =
    (a, b) -> Integer.compare(a.length(), b.length());`,
                            explanations: [
                                "The lambda compares two strings.",
                                "String length is the sorting criterion.",
                                "Integer.compare safely returns the comparison result."
                            ]
                        },
                        {
                            description: "Comparator.comparing.",
                            code: `Comparator<Student> byScore =
    Comparator.comparingInt(Student::getScore);`,
                            explanations: [
                                "comparingInt extracts an int sorting key.",
                                "The method reference identifies the getter."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Sort objects by name then score.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

record Student(String name, int score) {}

public class Main {
    public static void main(String[] args) {
        // Create students.
        List<Student> students = new ArrayList<>(List.of(
            new Student("Ben", 90),
            new Student("Ana", 95),
            new Student("Ana", 80)
        ));

        // Sort by name, then by score.
        students.sort(
            Comparator.comparing(Student::name)
                .thenComparingInt(Student::score)
        );

        // Print sorted students.
        students.forEach(System.out::println);
    }
}`,
                                explanations: [
                                    "The first comparator sorts by name.",
                                    "thenComparingInt breaks ties using score.",
                                    "The list's sort method applies the resulting comparator."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Student[name=Ana, score=80]
Student[name=Ana, score=95]
Student[name=Ben, score=90]`,
                            explanations: [
                                "Ana precedes Ben alphabetically.",
                                "Among the two Ana records, score 80 precedes 95."
                            ]
                        },
                        explanations: [
                            "This illustrates why Comparator is powerful: the same Student type can be sorted by many independent criteria."
                        ]
                    }
                ],
                commonCases: [
                    "Sorting by user-defined fields.",
                    "Descending order.",
                    "Multi-level ordering.",
                    "Sorting third-party or immutable domain classes."
                ]
            },

            {
                title: "Collections.sort and List.sort",
                definitions: [
                    "Core Definition: Collections.sort and List.sort arrange mutable lists according to natural ordering or a supplied Comparator.",
                    "Technical Definition: List.sort and Collections.sort provide stable sorting for List implementations using natural or explicitly supplied ordering.",
                    "Beginner-Friendly Explanation: These methods rearrange list elements into a chosen order."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Sort natural order.",
                            code: `list.sort(null);`,
                            explanations: [
                                "null requests natural ordering.",
                                "The list is sorted in place."
                            ]
                        },
                        {
                            description: "Sort with Comparator.",
                            code: `list.sort(Comparator.reverseOrder());`,
                            explanations: [
                                "The comparator defines reverse ordering.",
                                "The existing list is mutated if it supports sorting."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Descending integer sort.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create a mutable list.
        List<Integer> numbers =
            new ArrayList<>(List.of(10, 40, 20, 30));

        // Sort in descending order.
        numbers.sort(Comparator.reverseOrder());

        // Print the sorted list.
        System.out.println(numbers);
    }
}`,
                                explanations: [
                                    "The ArrayList is mutable.",
                                    "Comparator.reverseOrder produces descending order.",
                                    "sort changes the list in place."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[40, 30, 20, 10]`,
                            explanations: [
                                "The numbers are arranged from greatest to smallest."
                            ]
                        },
                        explanations: [
                            "Use List.sort in modern Java code when working directly with a list."
                        ]
                    }
                ],
                commonCases: [
                    "Sorting user records.",
                    "Displaying ranked values.",
                    "Preparing ordered data for output."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Subtracting integers directly in compareTo.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `@Override
public int compareTo(Student other) {
    return this.score - other.score;
}`,
                                explanations: [
                                    "Integer subtraction can overflow for extreme values.",
                                    "Overflow can produce an incorrect comparison result."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `@Override
public int compareTo(Student other) {
    return Integer.compare(this.score, other.score);
}`,
                                explanations: [
                                    "Integer.compare performs a safe comparison without relying on arithmetic subtraction."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: whenever integer comparison determines ordering, prefer comparison helpers rather than arithmetic subtraction."
                        ]
                    },
                    {
                        description: "TreeSet comparator treating distinct objects as equal.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `TreeSet<String> names =
    new TreeSet<>((a, b) -> 0);

names.add("Ana");
names.add("Ben");`,
                                explanations: [
                                    "The comparator reports every pair as equal.",
                                    "The TreeSet therefore treats all elements as equivalent for ordering purposes."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `TreeSet<String> names =
    new TreeSet<>(Comparator.naturalOrder());

names.add("Ana");
names.add("Ben");`,
                                explanations: [
                                    "Natural ordering distinguishes the two different strings."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: verify that comparator zero means ordering equivalence, not merely 'I do not care which comes first'."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Comparable Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Comparable.html",
                    "Comparator Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Comparator.html",
                    "List.sort, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Collections Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Collections.html"
                ]
            }
        ]
    },

    {
        title: "8. Collections Utility Algorithms, Wrappers, and Factory Methods",
        definitions: [
            "Core Definition: JCF utility facilities provide reusable algorithms, wrappers, views, copying operations, and collection factories.",
            "Technical Definition: java.util.Collections supplies static algorithms and wrappers, while collection interfaces such as List, Set, and Map provide factory methods for compact unmodifiable collections.",
            "Beginner-Friendly Explanation: Java already provides many common collection operations so you do not have to implement sorting, searching, reversing, wrapping, or fixed collection creation yourself."
        ],
        lists: [
            {
                title: "Collections Utility Algorithms",
                definitions: [
                    "Core Definition: The Collections class provides algorithms operating primarily on Collection and List instances.",
                    "Technical Definition: java.util.Collections includes static methods for sorting, searching, reversing, shuffling, filling, copying, replacing, frequency counting, and other collection operations.",
                    "Beginner-Friendly Explanation: Collections is a toolbox containing useful operations for existing collections."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Common utility syntax.",
                            code: `Collections.reverse(list);
Collections.shuffle(list);
Collections.sort(list);
int count = Collections.frequency(list, value);`,
                            explanations: [
                                "reverse changes list ordering in place.",
                                "shuffle randomizes the list.",
                                "sort orders the list.",
                                "frequency counts equal occurrences."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Reverse and frequency operations.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create a mutable list.
        List<String> values =
            new ArrayList<>(List.of("A", "B", "A"));

        // Count A.
        System.out.println(Collections.frequency(values, "A"));

        // Reverse the list in place.
        Collections.reverse(values);

        System.out.println(values);
    }
}`,
                                explanations: [
                                    "frequency counts equal occurrences of A.",
                                    "reverse changes the order of the existing list.",
                                    "The list is mutable, so both operations succeed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2
[A, B, A]`,
                            explanations: [
                                "A occurs twice.",
                                "The original sequence A, B, A is symmetric, so reversing it produces the same visible order."
                            ]
                        },
                        explanations: [
                            "The example deliberately uses a symmetric sequence so the frequency operation and reverse semantics can be inspected independently."
                        ]
                    }
                ],
                commonCases: [
                    "Sorting.",
                    "Reversing.",
                    "Shuffling.",
                    "Searching.",
                    "Frequency counting."
                ]
            },

            {
                title: "Unmodifiable Views",
                definitions: [
                    "Core Definition: An unmodifiable collection is a collection through which mutation operations are not supported.",
                    "Technical Definition: Collections.unmodifiableX methods return views that prohibit mutation through the returned reference while reflecting supported changes made directly to the backing collection.",
                    "Beginner-Friendly Explanation: An unmodifiable view prevents callers from changing the collection through that view, but the original collection can still change."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Unmodifiable list view.",
                            code: `List<String> readOnly =
    Collections.unmodifiableList(mutableList);`,
                            explanations: [
                                "The returned object is a read-only view.",
                                "The backing list remains mutable through its original reference."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read-only view over mutable data.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create a mutable backing list.
        List<String> mutable =
            new ArrayList<>(List.of("A", "B"));

        // Create a read-only view.
        List<String> readOnly =
            Collections.unmodifiableList(mutable);

        // Change the original list.
        mutable.add("C");

        // The view reflects the backing-list change.
        System.out.println(readOnly);
    }
}`,
                                explanations: [
                                    "readOnly cannot perform mutation itself.",
                                    "The original mutable reference adds C.",
                                    "Because readOnly is a view, it reflects C."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[A, B, C]`,
                            explanations: [
                                "The unmodifiable view observes the updated backing list."
                            ]
                        },
                        explanations: [
                            "Use List.copyOf when an independent unmodifiable snapshot is more appropriate."
                        ]
                    }
                ],
                commonCases: [
                    "Read-only API exposure.",
                    "Encapsulation boundaries.",
                    "Legacy APIs requiring wrapper-based immutability."
                ]
            },

            {
                title: "Immutable Collection Factories and Copy Methods",
                definitions: [
                    "Core Definition: Factory and copy methods such as List.of, Set.of, Map.of, List.copyOf, Set.copyOf, and Map.copyOf create unmodifiable collection instances.",
                    "Technical Definition: These methods provide convenient unmodifiable collections, with copy methods producing collections that are not backed by the original collection in the same manner as an unmodifiable view.",
                    "Beginner-Friendly Explanation: These methods give you convenient read-only collections and, with copy methods, a safer snapshot-like result."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Copy a collection into an unmodifiable list.",
                            code: `List<String> safe =
    List.copyOf(original);`,
                            explanations: [
                                "copyOf creates an unmodifiable list.",
                                "The result is not a mutation-enabled view of the original collection."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Create an unmodifiable copy.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create mutable source data.
        List<String> original =
            new ArrayList<>(List.of("A", "B"));

        // Create an unmodifiable copy.
        List<String> snapshot = List.copyOf(original);

        // Change the original collection.
        original.add("C");

        // The copy remains unchanged.
        System.out.println(original);
        System.out.println(snapshot);
    }
}`,
                                explanations: [
                                    "original is mutable.",
                                    "snapshot is created from the current contents.",
                                    "Adding C to original does not mutate snapshot."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[A, B, C]
[A, B]`,
                            explanations: [
                                "The original collection changes.",
                                "The copied collection retains the contents captured by copyOf."
                            ]
                        },
                        explanations: [
                            "This distinction is important: an unmodifiable view and an unmodifiable copy solve different design problems."
                        ]
                    }
                ],
                commonCases: [
                    "Returning read-only values from methods.",
                    "Defensive copying.",
                    "Configuration snapshots.",
                    "API boundary protection."
                ]
            },

            {
                title: "Synchronized Collection Wrappers",
                definitions: [
                    "Core Definition: Synchronized wrappers provide synchronized access to a collection through a wrapper object.",
                    "Technical Definition: Collections.synchronizedCollection and corresponding methods wrap ordinary collections with synchronization around individual collection operations.",
                    "Beginner-Friendly Explanation: A synchronized wrapper adds locking around basic collection access, but callers still need correct synchronization during iteration."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Synchronized list.",
                            code: `List<String> safe =
    Collections.synchronizedList(new ArrayList<>());`,
                            explanations: [
                                "The wrapper synchronizes supported list operations.",
                                "The underlying ArrayList remains the backing data structure."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Synchronized list with protected traversal.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create a synchronized list wrapper.
        List<String> values =
            Collections.synchronizedList(new ArrayList<>());

        values.add("A");
        values.add("B");

        // Synchronize explicitly while iterating.
        synchronized (values) {
            for (String value : values) {
                System.out.println(value);
            }
        }
    }
}`,
                                explanations: [
                                    "The synchronized wrapper protects individual list operations.",
                                    "The API requires explicit synchronization when iterating.",
                                    "The lock is taken on the returned wrapper."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A
B`,
                            explanations: [
                                "Both elements are traversed while holding the collection's monitor."
                            ]
                        },
                        explanations: [
                            "For heavily concurrent applications, java.util.concurrent specialized collections are often preferable."
                        ]
                    }
                ],
                commonCases: [
                    "Legacy synchronized collection designs.",
                    "Simple shared-list scenarios.",
                    "Compatibility with older synchronization approaches."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Trying to modify an unmodifiable wrapper.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `List<String> mutable =
    new ArrayList<>(List.of("A"));

List<String> readOnly =
    Collections.unmodifiableList(mutable);

readOnly.add("B");`,
                                explanations: [
                                    "The wrapper rejects mutation.",
                                    "add throws UnsupportedOperationException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<String> mutable =
    new ArrayList<>(List.of("A"));

mutable.add("B");

List<String> readOnly =
    Collections.unmodifiableList(mutable);`,
                                explanations: [
                                    "The backing list is modified through its mutable reference.",
                                    "The read-only view then reflects the new contents."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify whether a collection reference is the mutable owner, an unmodifiable view, or an immutable copy."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Collections Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Collections.html",
                    "List Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Set Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Set.html",
                    "Map Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Map.html"
                ]
            }
        ]
    },

    {
        title: "9. Modern Sequenced Collections",
        definitions: [
            "Core Definition: Sequenced collections are JCF abstractions for collections with a well-defined encounter order and operations at both ends.",
            "Technical Definition: Java introduced SequencedCollection, SequencedSet, and SequencedMap in Java 21 to unify APIs for collections whose elements or mappings have an explicit encounter order and reversible views.",
            "Beginner-Friendly Explanation: Sequenced collections give modern Java a common way to work with the first item, last item, and reversed order when the collection has a defined sequence."
        ],
        lists: [
            {
                title: "SequencedCollection",
                definitions: [
                    "Core Definition: SequencedCollection is an ordered collection abstraction with first/last operations and reverse views.",
                    "Technical Definition: java.util.SequencedCollection<E> extends Collection<E> and defines addFirst, addLast, getFirst, getLast, removeFirst, removeLast, and reversed.",
                    "Beginner-Friendly Explanation: It gives different ordered collections a common first-and-last API."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "SequencedCollection syntax.",
                            code: `SequencedCollection<String> values =
    new ArrayList<>();`,
                            explanations: [
                                "ArrayList implements SequencedCollection in modern Java.",
                                "The interface exposes common sequence-oriented operations."
                            ]
                        },
                        {
                            description: "Reverse view.",
                            code: `SequencedCollection<String> reversed =
    values.reversed();`,
                            explanations: [
                                "reversed() returns a reverse-ordered view.",
                                "The view reflects the underlying collection."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Use first, last, and reversed operations.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.SequencedCollection;

public class Main {
    public static void main(String[] args) {
        // Create a mutable sequenced collection.
        SequencedCollection<String> values =
            new ArrayList<>();

        // Add elements.
        values.addLast("A");
        values.addLast("B");
        values.addFirst("Start");

        // Inspect both ends.
        System.out.println(values.getFirst());
        System.out.println(values.getLast());

        // Display a reverse-ordered view.
        System.out.println(values.reversed());
    }
}`,
                                explanations: [
                                    "addLast adds elements at the end.",
                                    "addFirst adds Start at the beginning.",
                                    "getFirst returns Start.",
                                    "getLast returns B.",
                                    "reversed presents the sequence from last to first."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Start
B
[B, A, Start]`,
                            explanations: [
                                "The forward sequence is Start, A, B.",
                                "The reverse view therefore reports B, A, Start."
                            ]
                        },
                        explanations: [
                            "SequencedCollection is a Java 21+ API and is relevant to modern Java collection design."
                        ]
                    }
                ],
                commonCases: [
                    "Modern ordered collection APIs.",
                    "Deque-like first/last operations.",
                    "Reverse-order views."
                ]
            },

            {
                title: "SequencedSet",
                definitions: [
                    "Core Definition: SequencedSet combines Set uniqueness with defined encounter order.",
                    "Technical Definition: java.util.SequencedSet<E> extends Set<E> and SequencedCollection<E>, adding sequence semantics while retaining set equality requirements.",
                    "Beginner-Friendly Explanation: SequencedSet is a unique-value collection that also remembers a meaningful order."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using LinkedHashSet as SequencedSet.",
                            code: `SequencedSet<String> names =
    new LinkedHashSet<>();`,
                            explanations: [
                                "LinkedHashSet is a SequencedSet implementation in modern Java.",
                                "The set retains uniqueness and encounter order."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Insertion-ordered unique values.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.LinkedHashSet;
import java.util.SequencedSet;

public class Main {
    public static void main(String[] args) {
        // Create a sequenced set.
        SequencedSet<String> values =
            new LinkedHashSet<>();

        values.add("A");
        values.add("B");
        values.add("A");

        System.out.println(values);
        System.out.println(values.reversed());
    }
}`,
                                explanations: [
                                    "A duplicate A is ignored.",
                                    "The remaining elements are A and B in insertion order.",
                                    "reversed exposes B followed by A."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[A, B]
[B, A]`,
                            explanations: [
                                "Set uniqueness keeps only one A.",
                                "SequencedSet retains encounter order and supplies its reverse view."
                            ]
                        },
                        explanations: [
                            "This abstraction simplifies code that needs both set uniqueness and explicit encounter order."
                        ]
                    }
                ],
                commonCases: [
                    "Ordered deduplication.",
                    "Navigation through first and last unique values.",
                    "Modern APIs with sequence semantics."
                ]
            },

            {
                title: "SequencedMap",
                definitions: [
                    "Core Definition: SequencedMap extends Map with defined encounter order for mappings.",
                    "Technical Definition: java.util.SequencedMap<K,V> defines ordered map operations and views such as first/last entries and sequenced key, value, and entry views.",
                    "Beginner-Friendly Explanation: SequencedMap is a map that knows which mapping comes first and which comes last."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using LinkedHashMap as SequencedMap.",
                            code: `SequencedMap<Integer, String> products =
    new LinkedHashMap<>();`,
                            explanations: [
                                "LinkedHashMap supports sequenced-map semantics in modern Java.",
                                "Insertion order is preserved by default."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "First and last entries.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.LinkedHashMap;
import java.util.SequencedMap;

public class Main {
    public static void main(String[] args) {
        // Create an insertion-ordered map.
        SequencedMap<Integer, String> products =
            new LinkedHashMap<>();

        products.put(1, "Keyboard");
        products.put(2, "Mouse");
        products.put(3, "Monitor");

        // Display first and last mappings.
        System.out.println(products.firstEntry());
        System.out.println(products.lastEntry());

        // Display reverse order.
        System.out.println(products.reversed());
    }
}`,
                                explanations: [
                                    "Three mappings are inserted in sequence.",
                                    "firstEntry returns the first mapping.",
                                    "lastEntry returns the final mapping.",
                                    "reversed exposes the mappings in reverse encounter order."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `1=Keyboard
3=Monitor
{3=Monitor, 2=Mouse, 1=Keyboard}`,
                            explanations: [
                                "The first mapping is key 1.",
                                "The last mapping is key 3.",
                                "The reverse view starts with key 3."
                            ]
                        },
                        explanations: [
                            "SequencedMap is especially useful for modern APIs that need explicit map ordering without requiring key sorting."
                        ]
                    }
                ],
                commonCases: [
                    "Ordered lookup tables.",
                    "Deque-like map operations.",
                    "Reverse-ordered presentation of mappings."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Confusing insertion order with sorted order.",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `SequencedMap<Integer, String> map =
    new LinkedHashMap<>();

map.put(3, "C");
map.put(1, "A");
map.put(2, "B");

// Incorrectly expecting numeric sorting.`,
                                explanations: [
                                    "LinkedHashMap preserves insertion order, not numeric key order.",
                                    "The sequence is 3, 1, 2."
                                ]
                            },
                            {
                                description: "Correct for key sorting",
                                code: `NavigableMap<Integer, String> map =
    new TreeMap<>();

map.put(3, "C");
map.put(1, "A");
map.put(2, "B");`,
                                explanations: [
                                    "TreeMap sorts keys according to natural or supplied ordering."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: distinguish encounter-order requirements from sorting requirements."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "SequencedCollection, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/SequencedCollection.html",
                    "SequencedSet, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/SequencedSet.html",
                    "SequencedMap, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/SequencedMap.html",
                    "Java SE 26 New API List - https://docs.oracle.com/en/java/javase/26/docs/api/new-list.html"
                ]
            }
        ]
    },

    {
        title: "10. Concurrent Collections",
        definitions: [
            "Core Definition: Concurrent collections are collection implementations designed for safe access by multiple threads under defined concurrency semantics.",
            "Technical Definition: java.util.concurrent supplies thread-safe collection implementations such as ConcurrentHashMap, ConcurrentLinkedQueue, ConcurrentSkipListMap, ConcurrentSkipListSet, CopyOnWriteArrayList, BlockingQueue implementations, and related classes.",
            "Beginner-Friendly Explanation: These collections are designed for multithreaded programs where multiple threads need to use shared data safely."
        ],
        lists: [
            {
                title: "ConcurrentHashMap",
                definitions: [
                    "Core Definition: ConcurrentHashMap is a scalable concurrent Map implementation.",
                    "Technical Definition: ConcurrentHashMap supports concurrent retrievals and updates with strong thread-safety properties and does not permit null keys or values.",
                    "Beginner-Friendly Explanation: ConcurrentHashMap is a common choice when many threads need to read and update shared map data."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "ConcurrentHashMap declaration.",
                            code: `ConcurrentMap<String, Integer> counts =
    new ConcurrentHashMap<>();`,
                            explanations: [
                                "ConcurrentMap expresses the concurrent map abstraction.",
                                "ConcurrentHashMap provides the implementation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Thread-safe frequency update.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.concurrent.ConcurrentHashMap;

public class Main {
    public static void main(String[] args) {
        // Create a concurrent frequency map.
        ConcurrentHashMap<String, Integer> counts =
            new ConcurrentHashMap<>();

        // Atomically initialize or increment the count.
        counts.merge("Java", 1, Integer::sum);
        counts.merge("Java", 1, Integer::sum);
        counts.merge("Python", 1, Integer::sum);

        // Display the counts.
        System.out.println(counts.get("Java"));
        System.out.println(counts.get("Python"));
    }
}`,
                                explanations: [
                                    "merge atomically combines an existing value with a new value.",
                                    "The Java count is incremented twice.",
                                    "Python is inserted once."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2
1`,
                            explanations: [
                                "Java is merged twice, giving count 2.",
                                "Python is inserted once, giving count 1."
                            ]
                        },
                        explanations: [
                            "merge is preferable to a separate get-followed-by-put sequence when the operation itself needs to be atomic."
                        ]
                    }
                ],
                commonCases: [
                    "Shared caches.",
                    "Concurrent frequency counters.",
                    "Thread-safe registries.",
                    "Server-side shared state."
                ]
            },

            {
                title: "CopyOnWriteArrayList",
                definitions: [
                    "Core Definition: CopyOnWriteArrayList is a thread-safe List optimized for scenarios dominated by reads and traversals.",
                    "Technical Definition: java.util.concurrent.CopyOnWriteArrayList creates a new backing array for each mutative operation and provides snapshot-style traversal semantics.",
                    "Beginner-Friendly Explanation: It is useful when many threads read a list and changes happen only occasionally."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "CopyOnWriteArrayList syntax.",
                            code: `List<String> listeners =
    new CopyOnWriteArrayList<>();`,
                            explanations: [
                                "The list uses copy-on-write semantics.",
                                "The interface can remain List."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read-heavy listener list.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

public class Main {
    public static void main(String[] args) {
        // Create a thread-safe list.
        List<String> listeners =
            new CopyOnWriteArrayList<>();

        // Add listeners.
        listeners.add("EmailListener");
        listeners.add("LogListener");

        // Traverse safely.
        for (String listener : listeners) {
            System.out.println(listener);
        }
    }
}`,
                                explanations: [
                                    "The list supports thread-safe operations.",
                                    "Iteration can proceed using snapshot-style semantics."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `EmailListener
LogListener`,
                            explanations: [
                                "Both registered listeners are traversed in encounter order."
                            ]
                        },
                        explanations: [
                            "This design is common for observer lists where reads greatly outnumber updates."
                        ]
                    }
                ],
                commonCases: [
                    "Event listener registries.",
                    "Configuration observers.",
                    "Read-heavy shared lists."
                ]
            },

            {
                title: "ConcurrentLinkedQueue",
                definitions: [
                    "Core Definition: ConcurrentLinkedQueue is a non-blocking thread-safe FIFO queue.",
                    "Technical Definition: java.util.concurrent.ConcurrentLinkedQueue is an unbounded concurrent queue based on linked nodes and supports non-blocking thread-safe operations.",
                    "Beginner-Friendly Explanation: It is a queue that multiple threads can use safely without blocking for capacity."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Concurrent queue syntax.",
                            code: `Queue<String> queue =
    new ConcurrentLinkedQueue<>();`,
                            explanations: [
                                "Queue is the abstraction.",
                                "ConcurrentLinkedQueue provides thread-safe non-blocking behavior."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Concurrent queue operations.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.Queue;
import java.util.concurrent.ConcurrentLinkedQueue;

public class Main {
    public static void main(String[] args) {
        // Create a concurrent queue.
        Queue<String> queue =
            new ConcurrentLinkedQueue<>();

        // Add work items.
        queue.offer("Job A");
        queue.offer("Job B");

        // Consume items.
        System.out.println(queue.poll());
        System.out.println(queue.poll());
    }
}`,
                                explanations: [
                                    "Two work items are inserted.",
                                    "poll removes them in FIFO order."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Job A
Job B`,
                            explanations: [
                                "The queue preserves FIFO ordering."
                            ]
                        },
                        explanations: [
                            "Choose BlockingQueue instead when producers or consumers must wait for capacity or availability."
                        ]
                    }
                ],
                commonCases: [
                    "Concurrent task queues.",
                    "Message handoff.",
                    "Non-blocking pipelines."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using ConcurrentHashMap with null values.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `ConcurrentHashMap<String, String> map =
    new ConcurrentHashMap<>();

map.put("name", null);`,
                                explanations: [
                                    "ConcurrentHashMap does not allow null keys or null values.",
                                    "The operation throws NullPointerException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `ConcurrentHashMap<String, String> map =
    new ConcurrentHashMap<>();

map.put("name", "Ana");`,
                                explanations: [
                                    "The key and value are non-null."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: check the null policy of the concurrent implementation; it may differ from HashMap."
                        ]
                    },
                    {
                        description: "Using CopyOnWriteArrayList for heavy writes.",
                        codeExamples: [
                            {
                                description: "Problematic design",
                                code: `List<Integer> values =
    new CopyOnWriteArrayList<>();

for (int i = 0; i < 1_000_000; i++) {
    values.add(i);
}`,
                                explanations: [
                                    "Every structural write may copy the backing array.",
                                    "Repeated large writes can become extremely expensive."
                                ]
                            },
                            {
                                description: "Correct alternative",
                                code: `List<Integer> values =
    new ArrayList<>();

for (int i = 0; i < 1_000_000; i++) {
    values.add(i);
}`,
                                explanations: [
                                    "ArrayList is generally better for a single-threaded or properly synchronized write-heavy workload."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: profile the workload's read/write ratio before choosing a concurrent collection."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "java.util.concurrent Package Summary, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/package-summary.html",
                    "ConcurrentHashMap Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html",
                    "CopyOnWriteArrayList Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/CopyOnWriteArrayList.html",
                    "ConcurrentLinkedQueue Class, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/ConcurrentLinkedQueue.html",
                    "BlockingQueue Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/BlockingQueue.html"
                ]
            }
        ]
    },

    {
        title: "11. JCF Design Principles and Implementation Selection",
        definitions: [
            "Core Definition: JCF design is based on choosing a collection according to required semantics, access patterns, ordering guarantees, mutability, and concurrency requirements.",
            "Technical Definition: Effective collection selection evaluates the abstract data model, operational complexity, memory behavior, ordering requirements, null/duplicate policy, and thread-safety characteristics of candidate implementations.",
            "Beginner-Friendly Explanation: Do not choose a collection just because it is familiar; choose it because its behavior matches what the program needs."
        ],
        lists: [
            {
                title: "Programming to Interfaces",
                definitions: [
                    "Core Definition: Programming to interfaces means declaring variables, parameters, and return values using collection abstractions whenever possible.",
                    "Technical Definition: Interface-oriented collection design decouples client code from specific implementation classes and allows implementations to change with fewer dependencies.",
                    "Beginner-Friendly Explanation: Write `List<String>` instead of `ArrayList<String>` when the code only needs List behavior."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Interface-oriented declaration.",
                            code: `List<String> users = new ArrayList<>();`,
                            explanations: [
                                "The variable depends on List.",
                                "ArrayList can be replaced by another List implementation if appropriate."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Method accepting any appropriate List.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class Main {
    // The method depends only on List behavior.
    static void printFirst(List<String> values) {
        if (!values.isEmpty()) {
            System.out.println(values.getFirst());
        }
    }

    public static void main(String[] args) {
        // ArrayList can be passed.
        printFirst(new ArrayList<>(List.of("A", "B")));

        // LinkedList can also be passed.
        printFirst(new LinkedList<>(List.of("X", "Y")));
    }
}`,
                                explanations: [
                                    "The method parameter is List.",
                                    "Different List implementations can satisfy it.",
                                    "The method uses only behavior defined by the abstraction."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A\nX`,
                            explanations: [
                                "The first element of the ArrayList is A.",
                                "The first element of the LinkedList is X."
                            ]
                        },
                        explanations: [
                            "This design demonstrates polymorphism and lowers implementation coupling."
                        ]
                    }
                ],
                commonCases: [
                    "Library APIs.",
                    "Service-layer methods.",
                    "Testable application components."
                ]
            },

            {
                title: "Implementation Selection Matrix",
                definitions: [
                    "Core Definition: Implementation selection is matching a collection class to required semantics and workload.",
                    "Technical Definition: Selection considers interface semantics, expected operational complexity, ordering contract, mutation model, memory requirements, and concurrency behavior.",
                    "Beginner-Friendly Explanation: Different collections solve different problems, so selecting one should be based on what you need the collection to do."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Typical collection choices.",
                            code: `List<String> list = new ArrayList<>();
Set<String> unique = new HashSet<>();
Set<String> orderedUnique = new LinkedHashSet<>();
Map<String, Integer> lookup = new HashMap<>();
Map<String, Integer> sortedLookup = new TreeMap<>();
Deque<String> stack = new ArrayDeque<>();`,
                            explanations: [
                                "ArrayList is a general-purpose list.",
                                "HashSet provides unique membership without order guarantees.",
                                "LinkedHashSet adds insertion order.",
                                "HashMap provides general key lookup.",
                                "TreeMap provides sorted-key behavior.",
                                "ArrayDeque provides efficient deque and stack operations."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Selecting collections for an application.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        // Ordered, duplicate-allowing data.
        var list = new ArrayList<>(java.util.List.of("A", "B", "A"));

        // Unique, unordered data.
        Set<String> unique = new HashSet<>(list);

        // Unique, insertion-ordered data.
        Set<String> orderedUnique = new LinkedHashSet<>(list);

        // Key-value lookup.
        Map<Integer, String> users = new HashMap<>();
        users.put(1, "Ana");

        // Stack/deque behavior.
        var stack = new ArrayDeque<String>();
        stack.push("Task");

        System.out.println(list);
        System.out.println(unique);
        System.out.println(orderedUnique);
        System.out.println(users);
        System.out.println(stack.pop());
    }
}`,
                                explanations: [
                                    "The same source data can be represented by different structures according to different requirements.",
                                    "The List keeps duplicates.",
                                    "The HashSet removes duplicates without an ordering guarantee.",
                                    "The LinkedHashSet removes duplicates while retaining insertion order.",
                                    "The Map provides key-based lookup.",
                                    "ArrayDeque supplies stack operations."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `List retains duplicate A.
HashSet contains unique A and B.
LinkedHashSet contains A and B in insertion order.
Map contains key 1 mapped to Ana.
Task`,
                            explanations: [
                                "The exact HashSet display order is unspecified.",
                                "The structural semantics, not incidental printed ordering, determine correctness."
                            ]
                        },
                        explanations: [
                            "This example demonstrates a central JCF principle: collection selection should follow data semantics."
                        ]
                    }
                ],
                commonCases: [
                    "Choosing a default collection for a new feature.",
                    "Refactoring legacy collection code.",
                    "Performance analysis and optimization."
                ]
            },
            {
                header: "References",
                references: [
                    "Java Collections Framework Overview - https://docs.oracle.com/en/java/javase/26/core/collections-framework/index.html",
                    "Java SE 26 API Specification - https://docs.oracle.com/en/java/javase/26/docs/api/",
                    "Collection Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Collection.html",
                    "Map Interface, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Map.html"
                ]
            }
        ]
    }
]/* [
    {
        title: 'What is Java Collections Framework?',
        definitions: [
            `The Java Collections Framework (JCF) is a unified architecture providing pre-built classes and interfaces to store and manipulate groups of objects.`,
            `It eliminates the need to build custom data structures from scratch, saving significant development time and improving code efficiency.`
        ]
    }, {
        title: 'List (Ordered, allows duplicates)', definitions: [
            `An ordered collection that allows duplicate elements. Maintains insertion order and provides index-based access.`,
            <><strong>Implementations</strong><ul>
                <li><strong>ArrayList</strong>: Resizable array, fast random access, slow insertions/deletions in the middle.</li>
                <li><strong>LinkedList</strong>: Doubly-linked list, fast insertions/deletions, slow random access.</li>
                <li><strong>Vector</strong>: Synchronized arraylist (legacy, rarely used).</li>
            </ul></>
        ],
        example: {
            codeExample: {
                code: `List<String> list = new ArrayList<>();
list.add("Apple");
list.add("Banana");
list.add("Apple"); // Duplicates allowed

System.out.println(list.get(0)); // "Apple"`
            }
        }
    }, {
        title: 'Set (Unordered, no duplicates)', definitions: [
            `A collection that does not allow duplicate elements. Useful for membership testing and uniqueness enforcement`,
            <><strong>Implementations</strong><ul>
                <li><strong>HashSet</strong>: Unordered, uses hash codes, fast lookup (O(1)).</li>
                <li><strong>LinkedHashSet</strong>: Maintains insertion order.</li>
                <li><strong>TreeSet</strong>: Sorted order (Red-Black tree), supports navigation methods.</li>
            </ul></>
        ],
        example: {
            codeExample: {
                code: `Set<String> set = new HashSet<>();
set.add("Apple");
set.add("Banana");
set.add("Apple"); // Ignored, already exists

System.out.println(set.size()); // 2`
            }
        }
    }, {
        title: 'Map (Key-Value pairs, no duplicate keys)', definitions: [
            `An object that maps keys to values. No duplicate keys allowed; each key maps to at most one value.`,
            <><strong>Implementations</strong><ul>
                <li><strong>HashMap</strong>: Unordered, allows one null key and multiple null values.</li>
                <li><strong>LinkedHashMap</strong>: Maintains insertion order.</li>
                <li><strong>TreeMap</strong>: Sorted by keys (Red-Black tree).</li>
                <li><strong>Hashtable</strong>: Synchronized, does not allow null keys/values (legacy).</li>
            </ul></>
        ],
        example: {
            codeExample: {
                code: `Map<Integer, String> map = new HashMap<>();
map.put(1, "One");
map.put(2, "Two");

System.out.println(map.get(1)); // "One"`
            }
        }
    }, {
        title: 'Queue (FIFO - First In First Out)', definitions: [
            `A collection designed for holding elements before processing. Typically, but not necessarily, FIFO.`,
            <><strong>Implementations</strong><ul>
                <li><strong>PriorityQueue</strong>: Elements ordered by priority (natural or custom).</li>
                <li><strong>ArrayDeque</strong>: Resizable array, can act as both queue and stack.</li>
            </ul></>
        ],
        example: {
            codeExample: {
                code: `Queue<String> queue = new LinkedList<>();
queue.offer("First");
queue.offer("Second");

System.out.println(queue.poll()); // "First"`
            }
        }
    }, {
        title: 'Deque (Double-Ended Queue)', definitions: [`A linear collection supporting element insertion/removal at both ends.`],
        example: {
            codeExample: {
                code: `Deque<String> deque = new ArrayDeque<>();
deque.addFirst("A");
deque.addLast("B");

System.out.println(deque.removeFirst()); // "A"`
            }
        }
    }
]


, {
        title: '', definitions: [
            ``,
            <><strong></strong><ul>
                <li><strong></strong></li>
                <li><strong></strong></li>
                <li><strong></strong></li>
            </ul></>
        ],
        example: {
            codeExample: {
                code: ``
            }
        }
    }
*/