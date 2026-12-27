import { type Components } from "../../../../components/Documentation"

export const JavaLists: Components[] = [
    {
        title: "Java List",
        definitions: [
            "Core Definition: Java List is an ordered collection interface in the Java Collections Framework that stores elements in a sequence and allows access based on element position.",
            "Technical Definition: java.util.List<E> is a generic interface that extends Collection<E>, Iterable<E>, and, in Java SE 21+, SequencedCollection<E>. It specifies positional access, ordered iteration, duplicate-element semantics, search operations, replacement, range-view operations, and sequence-oriented operations.",
            "Beginner-Friendly Explanation: A List is a Java data structure used when you need to keep several values in a specific order, access them by position, and usually allow the same value to appear more than once."
        ]
    },
    {
        title: "List Interface Fundamentals",
        definitions: [
            "Core Definition: List fundamentals describe the ordering, indexing, duplication, equality, and contract rules that define List behavior.",
            "Technical Definition: The List interface specifies a sequence-oriented collection contract in which element position is significant and operations such as indexed access, insertion, replacement, and range views have defined semantics.",
            "Beginner-Friendly Explanation: This feature set explains the basic rules that make a List different from an ordinary collection or a Set."
        ],
        lists: [
            {
                title: "Ordered Elements and Duplicate Values",
                definitions: [
                    "Core Definition: A List maintains elements in sequence order and generally permits multiple equal elements.",
                    "Technical Definition: The List contract permits distinct positions to contain elements that are equal according to equals, and iteration occurs according to the list's defined encounter order.",
                    "Beginner-Friendly Explanation: The first item stays first, the second item stays second, and the same value can appear multiple times."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General declaration syntax",
                            code: `
import java.util.ArrayList;
import java.util.List;

public class ListOrderDemo {
    public static void main(String[] args) {
        // Declare a List reference using the interface type.
        List<String> names = new ArrayList<>();

        // Add elements in a defined order.
        names.add("Ana");
        names.add("Ben");
        names.add("Ana");

        // Display the list.
        System.out.println(names);
    }
}
`,
                            explanations: [
                                "List<String> declares a list whose element type is String.",
                                "new ArrayList<>() creates a resizable-array implementation.",
                                "The first Ana, Ben, and second Ana occupy three distinct positions.",
                                "The resulting list preserves the order [Ana, Ben, Ana]."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrating ordering and duplicates",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class ListOrderExample {
    public static void main(String[] args) {
        // Step 1: Create a mutable list.
        List<String> subjects = new ArrayList<>();

        // Step 2: Add values in a specific order.
        subjects.add("Java");
        subjects.add("SQL");
        subjects.add("Java");

        // Step 3: Print the complete sequence.
        System.out.println(subjects);

        // Step 4: Access the first occurrence by position.
        System.out.println(subjects.get(0));

        // Step 5: Access the second occurrence of Java by position.
        System.out.println(subjects.get(2));
    }
}
`,
                                explanations: [
                                    "Compile with: javac ListOrderExample.java",
                                    "Run with: java ListOrderExample",
                                    "The list contains three positions: 0, 1, and 2.",
                                    "Java appears twice because List permits duplicates.",
                                    "The order remains Java, SQL, Java."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[Java, SQL, Java]
Java
Java
`,
                            explanations: [
                                "The first line is the list's ordered representation.",
                                "get(0) returns Java because Java occupies index 0.",
                                "get(2) also returns Java because a duplicate value exists at index 2."
                            ]
                        },
                        explanations: [
                            "List is appropriate because both order and repeated values matter.",
                            "A Set would not model this requirement as directly because Set represents uniqueness rather than positional sequence."
                        ]
                    }
                ],
                commonCases: [
                    "Representing an ordered sequence of tasks.",
                    "Storing repeated user selections.",
                    "Maintaining event histories where chronological order matters.",
                    "Representing ranked or prioritized data."
                ]
            },
            {
                title: "Index-Based Positional Access",
                definitions: [
                    "Core Definition: Positional access allows a program to retrieve, replace, insert, or remove an element using its integer index.",
                    "Technical Definition: List provides index-based methods such as get(int), set(int,E), add(int,E), and remove(int), all governed by zero-based indexing and index-range validation.",
                    "Beginner-Friendly Explanation: Every item has a position number starting from 0, and you can use that number to work with the item."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General positional syntax",
                            code: `
List<Type> list = new ArrayList<>();

Type value = list.get(index);
list.set(index, newValue);
list.add(index, value);
Type removed = list.remove(index);
`,
                            explanations: [
                                "get(index) reads the element.",
                                "set(index, value) replaces the element at index.",
                                "add(index, value) inserts before the current element at that index.",
                                "remove(index) removes and returns the element at that index."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Reading, replacing, inserting, and removing by index",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class ListIndexExample {
    public static void main(String[] args) {
        // Step 1: Create an initial list.
        List<String> colors = new ArrayList<>(List.of("Red", "Blue", "Green"));

        // Step 2: Read the element at index 1.
        System.out.println(colors.get(1));

        // Step 3: Replace the element at index 1.
        colors.set(1, "Yellow");

        // Step 4: Insert an element at index 1.
        colors.add(1, "Orange");

        // Step 5: Remove the element at index 2.
        String removed = colors.remove(2);

        // Step 6: Display the removed value.
        System.out.println(removed);

        // Step 7: Display the final list.
        System.out.println(colors);
    }
}
`,
                                explanations: [
                                    "The initial list is [Red, Blue, Green].",
                                    "Index 1 initially refers to Blue.",
                                    "set(1, Yellow) changes Blue to Yellow.",
                                    "add(1, Orange) inserts Orange before Yellow.",
                                    "remove(2) removes Yellow because the indexes shifted after insertion."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
Blue
Yellow
[Red, Orange, Green]
`,
                            explanations: [
                                "Blue is returned from get(1).",
                                "Yellow is returned from remove(2) after the insertion changes the positions.",
                                "The final sequence is Red, Orange, Green."
                            ]
                        },
                        explanations: [
                            "Index-based mutations are useful when exact positions have semantic meaning.",
                            "Care should be taken because insertion and removal shift subsequent indexes."
                        ]
                    }
                ],
                commonCases: [
                    "Editing a record at a known position.",
                    "Inserting menu items at a required position.",
                    "Removing a selected item from a user-visible ordered list."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java SE 26 Collection Framework API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/package-summary.html",
                    "Java Collections Framework Overview - https://docs.oracle.com/en/java/javase/21/core/java-collections-framework.html",
                    "Java Language Specification, Java SE 25 - https://docs.oracle.com/en/java/javase/25/docs/specs/jls/index.html"
                ]
            }
        ]
    },

    {
        title: "Creating and Initializing Lists",
        definitions: [
            "Core Definition: List creation involves selecting an implementation or factory mechanism and initializing it with zero or more elements.",
            "Technical Definition: Java provides mutable implementations such as ArrayList and LinkedList, fixed-size adapters such as Arrays.asList, and unmodifiable factory methods such as List.of and List.copyOf.",
            "Beginner-Friendly Explanation: There are several ways to make a List, and the best choice depends on whether you need to change it later."
        ],
        lists: [
            {
                title: "ArrayList Initialization",
                definitions: [
                    "Core Definition: ArrayList is a resizable-array implementation of List.",
                    "Technical Definition: ArrayList stores elements in an internally managed array, provides efficient indexed access, and automatically grows as elements are appended.",
                    "Beginner-Friendly Explanation: ArrayList is usually the default choice for an everyday Java List."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Common ArrayList declarations",
                            code: `
List<String> names = new ArrayList<>();

List<Integer> numbers = new ArrayList<>(List.of(10, 20, 30));

ArrayList<String> concrete = new ArrayList<>();
`,
                            explanations: [
                                "The interface type List is usually preferred for variable declarations.",
                                "The constructor creates a mutable list.",
                                "The diamond operator <> allows Java to infer the generic type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Constructing a mutable ArrayList",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class ArrayListCreationExample {
    public static void main(String[] args) {
        // Step 1: Create an empty mutable List.
        List<String> languages = new ArrayList<>();

        // Step 2: Add initial values.
        languages.add("Java");
        languages.add("Python");
        languages.add("C++");

        // Step 3: Print the result.
        System.out.println(languages);
    }
}
`,
                                explanations: [
                                    "Compile with: javac ArrayListCreationExample.java",
                                    "Run with: java ArrayListCreationExample",
                                    "new ArrayList<>() creates a mutable resizable list.",
                                    "Each add operation appends an element."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[Java, Python, C++]
`,
                            explanations: [
                                "The list prints elements in insertion order."
                            ]
                        },
                        explanations: [
                            "ArrayList is the common default when random indexed access and general-purpose performance are important."
                        ]
                    }
                ],
                commonCases: [
                    "General application collections.",
                    "Lists that are frequently read or traversed.",
                    "Collections where indexed lookup is common."
                ]
            },
            {
                title: "List.of and List.copyOf",
                definitions: [
                    "Core Definition: List.of and List.copyOf provide convenient ways to create unmodifiable List instances.",
                    "Technical Definition: List.of creates an unmodifiable list from supplied elements, while List.copyOf creates an unmodifiable list containing the elements of another Collection.",
                    "Beginner-Friendly Explanation: These methods are useful when you want a list that callers should not change."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Factory-method syntax",
                            code: `
List<String> roles = List.of("ADMIN", "USER");

List<String> copied = List.copyOf(existingCollection);
`,
                            explanations: [
                                "List.of accepts the listed elements directly.",
                                "List.copyOf accepts an existing Collection.",
                                "The returned lists do not support structural modification."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating an unmodifiable list",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.List;

public class UnmodifiableListExample {
    public static void main(String[] args) {
        // Step 1: Create an unmodifiable list.
        List<String> days = List.of("Monday", "Tuesday", "Wednesday");

        // Step 2: Read the list.
        System.out.println(days);

        // Step 3: Attempting mutation would throw UnsupportedOperationException.
        // days.add("Thursday");
    }
}
`,
                                explanations: [
                                    "Compile with: javac UnmodifiableListExample.java",
                                    "Run with: java UnmodifiableListExample",
                                    "The commented mutation is intentionally disabled so the example completes normally.",
                                    "Uncommenting days.add(\"Thursday\") causes UnsupportedOperationException."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[Monday, Tuesday, Wednesday]
`,
                            explanations: [
                                "The factory list can be read but does not support structural mutation."
                            ]
                        },
                        explanations: [
                            "Use List.of for fixed application data, configuration values, or API constants where modification should not be permitted."
                        ]
                    }
                ],
                commonCases: [
                    "Constant lookup values.",
                    "Read-only API return values.",
                    "Configuration lists.",
                    "Test data that should not change."
                ]
            },
            {
                title: "Arrays.asList",
                definitions: [
                    "Core Definition: Arrays.asList converts an array or varargs sequence into a fixed-size List.",
                    "Technical Definition: Arrays.asList returns a List backed by the supplied array; changes to supported set operations are reflected between the list and backing array.",
                    "Beginner-Friendly Explanation: It lets an array be viewed like a List, but you cannot change its size."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `
String[] data = {"A", "B", "C"};
List<String> list = Arrays.asList(data);
`,
                            explanations: [
                                "The array supplies the storage.",
                                "The list is fixed in size.",
                                "set is supported, while add and remove are not."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrating a fixed-size array-backed list",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.Arrays;
import java.util.List;

public class ArraysAsListExample {
    public static void main(String[] args) {
        // Step 1: Create an array.
        String[] values = {"A", "B", "C"};

        // Step 2: Create a List view backed by the array.
        List<String> list = Arrays.asList(values);

        // Step 3: Change an element using set.
        list.set(1, "X");

        // Step 4: Display both objects.
        System.out.println(list);
        System.out.println(Arrays.toString(values));
    }
}
`,
                                explanations: [
                                    "Compile with: javac ArraysAsListExample.java",
                                    "Run with: java ArraysAsListExample",
                                    "set is allowed because it does not alter the list size.",
                                    "The list and array reflect the same element storage relationship."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[A, X, C]
[A, X, C]
`,
                            explanations: [
                                "Changing index 1 through the List changes the corresponding array element."
                            ]
                        },
                        explanations: [
                            "Arrays.asList is useful for bridging legacy array-oriented code and modern collection APIs."
                        ]
                    }
                ],
                commonCases: [
                    "Converting an existing reference array to a List view.",
                    "Passing a fixed group of values to an API expecting List.",
                    "Short initialization in compatibility-oriented code."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java SE 26 ArrayList API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/ArrayList.html",
                    "Java SE 26 Arrays API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Arrays.html"
                ]
            }
        ]
    },

    {
        title: "Adding, Removing, and Updating Elements",
        definitions: [
            "Core Definition: List mutation operations change the contents or order of a mutable list.",
            "Technical Definition: The List contract defines optional operations including add, add at index, addAll, set, remove by index, remove by object, removeAll, retainAll, replaceAll, and clear.",
            "Beginner-Friendly Explanation: These methods let you put items in, change items, and take items out."
        ],
        lists: [
            {
                title: "Adding Elements",
                definitions: [
                    "Core Definition: Adding inserts one or more elements into a List.",
                    "Technical Definition: add(E) appends an element, add(int,E) inserts at a position, and addAll variants insert multiple elements.",
                    "Beginner-Friendly Explanation: You can add one item to the end, insert one item at a specific spot, or add many items together."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General addition syntax",
                            code: `
list.add(element);
list.add(index, element);
list.addAll(otherList);
list.addAll(index, otherList);
`,
                            explanations: [
                                "add(element) appends.",
                                "add(index, element) inserts.",
                                "addAll adds all elements of another collection.",
                                "addAll(index, collection) inserts the incoming sequence at a specified position."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Adding individual and multiple elements",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class ListAddExample {
    public static void main(String[] args) {
        // Step 1: Create a mutable list.
        List<String> fruits = new ArrayList<>();

        // Step 2: Append individual elements.
        fruits.add("Apple");
        fruits.add("Banana");

        // Step 3: Insert at index 1.
        fruits.add(1, "Mango");

        // Step 4: Append multiple elements.
        fruits.addAll(List.of("Orange", "Grape"));

        // Step 5: Display the final result.
        System.out.println(fruits);
    }
}
`,
                                explanations: [
                                    "The first two elements are appended.",
                                    "Mango is inserted before Banana.",
                                    "Orange and Grape are appended by addAll."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[Apple, Mango, Banana, Orange, Grape]
`,
                            explanations: [
                                "The final ordering reflects the precise insertion positions."
                            ]
                        },
                        explanations: [
                            "This pattern is common when constructing a sequence dynamically."
                        ]
                    }
                ],
                commonCases: [
                    "Building shopping carts.",
                    "Appending log or event records.",
                    "Inserting UI menu items.",
                    "Combining multiple data sources."
                ]
            },
            {
                title: "Replacing Elements with set",
                definitions: [
                    "Core Definition: set replaces the element at an existing index without changing the size of the List.",
                    "Technical Definition: set(int,E) assigns a new element to an existing position and returns the element previously stored there.",
                    "Beginner-Friendly Explanation: It swaps the value in one position for another."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General replacement syntax",
                            code: `
E previous = list.set(index, newElement);
`,
                            explanations: [
                                "index identifies the existing position.",
                                "newElement becomes the new value.",
                                "The return value is the element previously stored at that position."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Updating a score",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class ListSetExample {
    public static void main(String[] args) {
        // Step 1: Create a mutable list of scores.
        List<Integer> scores = new ArrayList<>(List.of(70, 85, 90));

        // Step 2: Replace the score at index 1.
        int oldScore = scores.set(1, 95);

        // Step 3: Display the old value and new list.
        System.out.println(oldScore);
        System.out.println(scores);
    }
}
`,
                                explanations: [
                                    "Index 1 initially contains 85.",
                                    "set replaces 85 with 95.",
                                    "The returned value is 85.",
                                    "The size remains three."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
85
[70, 95, 90]
`,
                            explanations: [
                                "The first line is the replaced value.",
                                "The second line is the updated List."
                            ]
                        },
                        explanations: [
                            "set is the correct operation when the position already exists and only the stored value needs to change."
                        ]
                    }
                ],
                commonCases: [
                    "Updating values loaded from a database.",
                    "Editing a record in an ordered in-memory collection.",
                    "Replacing UI state at a known position."
                ]
            },
            {
                title: "Removing Elements",
                definitions: [
                    "Core Definition: Removal deletes elements from a List by index, by value, or through bulk predicates and collection operations.",
                    "Technical Definition: List provides remove(int), remove(Object), removeAll, retainAll, clear, and related inherited mutation operations.",
                    "Beginner-Friendly Explanation: You can remove something by where it is, what value it has, or whether it matches a larger removal rule."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General removal syntax",
                            code: `
E removed = list.remove(index);
boolean changed = list.remove(object);

list.removeAll(collection);
list.retainAll(collection);
list.clear();
`,
                            explanations: [
                                "remove(index) uses positional semantics.",
                                "remove(object) uses object-equality semantics.",
                                "removeAll removes elements matching another collection.",
                                "retainAll removes elements not present in another collection.",
                                "clear removes all elements."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrating integer-list removal ambiguity",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class IntegerRemoveExample {
    public static void main(String[] args) {
        // Step 1: Create a mutable Integer list.
        List<Integer> numbers = new ArrayList<>(List.of(10, 20, 30));

        // Step 2: Remove by index.
        numbers.remove(1);

        // Step 3: Add 20 back.
        numbers.add(20);

        // Step 4: Remove by value explicitly using Integer.valueOf.
        numbers.remove(Integer.valueOf(20));

        // Step 5: Display the final list.
        System.out.println(numbers);
    }
}
`,
                                explanations: [
                                    "remove(1) selects index 1 and therefore removes 20.",
                                    "Integer.valueOf(20) forces the Object overload and removes the value 20.",
                                    "The explicit conversion avoids ambiguity in integer lists."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[10, 30]
`,
                            explanations: [
                                "The original index-based removal removes the first 20.",
                                "The second 20 is later removed by value."
                            ]
                        },
                        explanations: [
                            "When working with List<Integer>, explicitly use Integer.valueOf(value) when the intended operation is removal by value."
                        ]
                    }
                ],
                commonCases: [
                    "Deleting records from an ordered collection.",
                    "Removing selected objects from a user interface.",
                    "Clearing temporary processing state.",
                    "Filtering unwanted elements through bulk operations."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java SE 26 Collection API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Collection.html"
                ]
            }
        ]
    },

    {
        title: "Iterating and Traversing Lists",
        definitions: [
            "Core Definition: List traversal means visiting elements in their encounter order or through specialized positional navigation.",
            "Technical Definition: List can be traversed through enhanced for loops, Iterator, ListIterator, indexed loops, forEach, streams, and sequenced operations.",
            "Beginner-Friendly Explanation: Iteration is how a program goes through the list one item at a time."
        ],
        lists: [
            {
                title: "Enhanced for Loop",
                definitions: [
                    "Core Definition: The enhanced for loop traverses each List element without requiring explicit indexes.",
                    "Technical Definition: Java translates the enhanced for iteration over Iterable objects into iterator-based traversal semantics.",
                    "Beginner-Friendly Explanation: It is the simplest way to read every item in a List."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General enhanced-for syntax",
                            code: `
for (Type item : list) {
    // Process item.
}
`,
                            explanations: [
                                "Type must match or be compatible with the list element type.",
                                "item represents the current element.",
                                "The loop proceeds through the List in encounter order."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Traversing a list of students",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.List;

public class EnhancedForExample {
    public static void main(String[] args) {
        // Step 1: Create an immutable list for read-only traversal.
        List<String> students = List.of("Ana", "Ben", "Cara");

        // Step 2: Visit every element.
        for (String student : students) {
            // Step 3: Print the current element.
            System.out.println(student);
        }
    }
}
`,
                                explanations: [
                                    "Compile with: javac EnhancedForExample.java",
                                    "Run with: java EnhancedForExample",
                                    "The loop automatically visits each element in order."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
Ana
Ben
Cara
`,
                            explanations: [
                                "The output order matches the List encounter order."
                            ]
                        },
                        explanations: [
                            "Enhanced for is typically preferred for simple read-only sequential traversal."
                        ]
                    }
                ],
                commonCases: [
                    "Printing list contents.",
                    "Calculating totals.",
                    "Validating every record.",
                    "Transforming each element into another representation."
                ]
            },
            {
                title: "ListIterator",
                definitions: [
                    "Core Definition: ListIterator is a specialized iterator for List objects that supports forward and backward traversal.",
                    "Technical Definition: ListIterator extends Iterator and adds previous, hasPrevious, nextIndex, previousIndex, add, and set operations.",
                    "Beginner-Friendly Explanation: ListIterator lets you move both forward and backward through a list and edit the list during iteration."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General ListIterator syntax",
                            code: `
ListIterator<Type> iterator = list.listIterator();

while (iterator.hasNext()) {
    Type item = iterator.next();
}

while (iterator.hasPrevious()) {
    Type item = iterator.previous();
}
`,
                            explanations: [
                                "listIterator() starts before index 0.",
                                "next() moves forward.",
                                "previous() moves backward.",
                                "add, set, and remove operate according to iterator-state rules."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Replacing values with ListIterator",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

public class ListIteratorExample {
    public static void main(String[] args) {
        // Step 1: Create a mutable list.
        List<String> items = new ArrayList<>(List.of("a", "b", "c"));

        // Step 2: Obtain a ListIterator.
        ListIterator<String> iterator = items.listIterator();

        // Step 3: Traverse forward.
        while (iterator.hasNext()) {
            String value = iterator.next();

            // Step 4: Replace b with B.
            if (value.equals("b")) {
                iterator.set("B");
            }
        }

        // Step 5: Print the updated list.
        System.out.println(items);
    }
}
`,
                                explanations: [
                                    "The iterator visits a, b, and c.",
                                    "When b is found, set replaces it with B.",
                                    "The iteration then continues normally."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[a, B, c]
`,
                            explanations: [
                                "Only the second element changes because only b satisfies the condition."
                            ]
                        },
                        explanations: [
                            "ListIterator is useful when traversal and controlled in-place modification must happen together."
                        ]
                    }
                ],
                commonCases: [
                    "Bidirectional editors.",
                    "List transformations requiring iterator-based replacement.",
                    "Insertion or removal while traversing a List."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java SE 26 ListIterator API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/ListIterator.html",
                    "Java SE 26 Iterator API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Iterator.html"
                ]
            }
        ]
    },

    {
        title: "Searching, Filtering, and Bulk Operations",
        definitions: [
            "Core Definition: List search and bulk operations identify elements or perform operations over groups of elements.",
            "Technical Definition: List provides contains, indexOf, lastIndexOf, containsAll, removeAll, retainAll, replaceAll, removeIf, and inherited Collection predicates and transformations.",
            "Beginner-Friendly Explanation: These operations help you find things, check whether values exist, and process groups of items."
        ],
        lists: [
            {
                title: "contains, indexOf, and lastIndexOf",
                definitions: [
                    "Core Definition: These methods determine membership and positions of matching values.",
                    "Technical Definition: contains tests equality-based membership, indexOf returns the first matching index, and lastIndexOf returns the last matching index.",
                    "Beginner-Friendly Explanation: They answer whether an item exists and where it appears."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Search syntax",
                            code: `
boolean exists = list.contains(value);
int first = list.indexOf(value);
int last = list.lastIndexOf(value);
`,
                            explanations: [
                                "contains returns true or false.",
                                "indexOf returns -1 when the value is not found.",
                                "lastIndexOf also returns -1 when no match exists."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Finding duplicate values",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class ListSearchExample {
    public static void main(String[] args) {
        // Step 1: Create a list with duplicates.
        List<String> values = new ArrayList<>(List.of("A", "B", "A", "C"));

        // Step 2: Test membership.
        System.out.println(values.contains("B"));

        // Step 3: Find the first A.
        System.out.println(values.indexOf("A"));

        // Step 4: Find the last A.
        System.out.println(values.lastIndexOf("A"));
    }
}
`,
                                explanations: [
                                    "B exists in the list.",
                                    "The first A is at index 0.",
                                    "The last A is at index 2."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
true
0
2
`,
                            explanations: [
                                "The results directly correspond to the positions of the elements."
                            ]
                        },
                        explanations: [
                            "Search methods are useful for validation, locating records, and conditional updates."
                        ]
                    }
                ],
                commonCases: [
                    "Checking whether a selected value exists.",
                    "Locating the first matching record.",
                    "Finding repeated values in an ordered sequence."
                ]
            },
            {
                title: "removeIf and replaceAll",
                definitions: [
                    "Core Definition: removeIf conditionally removes elements while replaceAll transforms every element according to a unary operation.",
                    "Technical Definition: removeIf accepts a Predicate and removes elements satisfying it; replaceAll applies a UnaryOperator to every element.",
                    "Beginner-Friendly Explanation: removeIf deletes matching items, while replaceAll changes every item using a rule."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Bulk transformation syntax",
                            code: `
list.removeIf(element -> condition(element));

list.replaceAll(element -> transformedValue(element));
`,
                            explanations: [
                                "removeIf accepts a boolean-producing predicate.",
                                "replaceAll accepts a function that returns a replacement value."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Removing and transforming elements",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class BulkOperationsExample {
    public static void main(String[] args) {
        // Step 1: Create a mutable list.
        List<Integer> numbers = new ArrayList<>(List.of(1, 2, 3, 4, 5));

        // Step 2: Remove even numbers.
        numbers.removeIf(number -> number % 2 == 0);

        // Step 3: Double every remaining number.
        numbers.replaceAll(number -> number * 2);

        // Step 4: Display the result.
        System.out.println(numbers);
    }
}
`,
                                explanations: [
                                    "removeIf first removes 2 and 4.",
                                    "The remaining values are 1, 3, and 5.",
                                    "replaceAll then transforms them into 2, 6, and 10."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[2, 6, 10]
`,
                            explanations: [
                                "The output reflects the two transformations performed in sequence."
                            ]
                        },
                        explanations: [
                            "These methods are concise alternatives to manually constructing equivalent mutation loops."
                        ]
                    }
                ],
                commonCases: [
                    "Removing invalid records.",
                    "Filtering inactive objects.",
                    "Normalizing strings.",
                    "Updating every numeric value according to a rule."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java SE 26 Collection API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Collection.html",
                    "Java SE 26 Predicate API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/function/Predicate.html",
                    "Java SE 26 UnaryOperator API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/function/UnaryOperator.html"
                ]
            }
        ]
    },

    {
        title: "SubList, Views, and List Equality",
        definitions: [
            "Core Definition: A List can expose portions or alternate views of its sequence without necessarily creating an independent copy.",
            "Technical Definition: subList returns a backed range view, while equals and hashCode are defined according to ordered element comparison.",
            "Beginner-Friendly Explanation: A sublist can act like a window into part of another list, so changing one can affect the other."
        ],
        lists: [
            {
                title: "subList",
                definitions: [
                    "Core Definition: subList creates a view of a specified range of a List.",
                    "Technical Definition: subList(fromIndex,toIndex) returns a half-open range view where fromIndex is inclusive and toIndex is exclusive.",
                    "Beginner-Friendly Explanation: It gives you a smaller window into part of the original list."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Range-view syntax",
                            code: `
List<Type> part = list.subList(fromIndex, toIndex);
`,
                            explanations: [
                                "fromIndex is inclusive.",
                                "toIndex is exclusive.",
                                "The returned object is a view backed by the original list."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Modifying a subList view",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class SubListExample {
    public static void main(String[] args) {
        // Step 1: Create the original list.
        List<String> numbers = new ArrayList<>(
            List.of("One", "Two", "Three", "Four", "Five")
        );

        // Step 2: Create a range view containing indexes 1 through 3.
        List<String> middle = numbers.subList(1, 4);

        // Step 3: Replace one value through the view.
        middle.set(1, "THREE");

        // Step 4: Display both lists.
        System.out.println(middle);
        System.out.println(numbers);
    }
}
`,
                                explanations: [
                                    "The sublist includes Two, Three, and Four.",
                                    "middle.set(1, THREE) changes the original list's index 2.",
                                    "The modification is therefore visible in both references."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[Two, THREE, Four]
[One, Two, THREE, Four, Five]
`,
                            explanations: [
                                "The first line shows the range view.",
                                "The second line shows the backing list after the view modification."
                            ]
                        },
                        explanations: [
                            "Use subList when a live range view is desirable; use new ArrayList<>(list.subList(...)) when an independent copy is required."
                        ]
                    }
                ],
                commonCases: [
                    "Paginating ordered data.",
                    "Processing a contiguous range.",
                    "Batching portions of a larger list.",
                    "Applying range-specific transformations."
                ]
            },
            {
                title: "List Equality and hashCode",
                definitions: [
                    "Core Definition: Two Lists are equal when they contain equal elements in the same order.",
                    "Technical Definition: List equality is sequence-sensitive and requires corresponding elements to be equal in pairwise order; hashCode is defined consistently with equality.",
                    "Beginner-Friendly Explanation: Two lists are equal when they have the same values in the same positions."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Equality syntax",
                            code: `
boolean same = list1.equals(list2);
int hash = list1.hashCode();
`,
                            explanations: [
                                "equals compares the ordered contents.",
                                "hashCode produces a sequence-dependent hash consistent with equals."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Comparing two ordered Lists",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.List;

public class ListEqualityExample {
    public static void main(String[] args) {
        // Step 1: Create two lists with the same order.
        List<String> first = List.of("A", "B", "C");
        List<String> second = List.of("A", "B", "C");

        // Step 2: Compare them.
        System.out.println(first.equals(second));

        // Step 3: Create a differently ordered list.
        List<String> third = List.of("C", "B", "A");

        // Step 4: Compare again.
        System.out.println(first.equals(third));
    }
}
`,
                                explanations: [
                                    "first and second contain equal elements in identical positions.",
                                    "first and third contain the same values but in different order."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
true
false
`,
                            explanations: [
                                "Order-sensitive equality makes the first comparison true and the second false."
                            ]
                        },
                        explanations: [
                            "List equality is useful in testing, validation, caching logic, and API comparisons where sequence order matters."
                        ]
                    }
                ],
                commonCases: [
                    "JUnit assertions comparing expected and actual sequences.",
                    "Comparing ordered API responses.",
                    "Validating sorted or ranked results."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java SE 26 AbstractList API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/AbstractList.html"
                ]
            }
        ]
    },

    {
        title: "Sorting, Reversing, and Sequenced Operations",
        definitions: [
            "Core Definition: List ordering can be rearranged through sorting, reversing, and, in modern Java, explicit first/last sequence operations.",
            "Technical Definition: List provides sort(Comparator), while Java SE 21+ provides first/last and reversed-sequence operations through SequencedCollection inheritance.",
            "Beginner-Friendly Explanation: Java can arrange a List into sorted order or work with it from either end."
        ],
        lists: [
            {
                title: "Sorting with sort",
                definitions: [
                    "Core Definition: sort orders the elements of a mutable List according to a comparator.",
                    "Technical Definition: List.sort(Comparator<? super E>) sorts the list in place according to natural ordering when the comparator is null or according to the supplied comparison strategy otherwise.",
                    "Beginner-Friendly Explanation: sort rearranges the list so the items follow a chosen order."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Sorting syntax",
                            code: `
list.sort(null);

list.sort((a, b) -> a.compareTo(b));

list.sort(Comparator.comparing(ObjectType::getProperty));
`,
                            explanations: [
                                "sort(null) requests natural ordering.",
                                "A lambda can define custom comparison logic.",
                                "Comparator.comparing is useful for sorting objects by a property."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Natural and custom sorting",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class ListSortExample {
    public static void main(String[] args) {
        // Step 1: Create a mutable list.
        List<String> names = new ArrayList<>(List.of("Cara", "Ana", "Ben"));

        // Step 2: Sort alphabetically.
        names.sort(null);

        // Step 3: Display ascending order.
        System.out.println(names);

        // Step 4: Sort by reverse alphabetical order.
        names.sort(Comparator.reverseOrder());

        // Step 5: Display descending order.
        System.out.println(names);
    }
}
`,
                                explanations: [
                                    "The first sort uses natural String ordering.",
                                    "The reverseOrder comparator then changes the same list to descending order."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[Ana, Ben, Cara]
[Cara, Ben, Ana]
`,
                            explanations: [
                                "The first result is ascending alphabetical order.",
                                "The second result is descending alphabetical order."
                            ]
                        },
                        explanations: [
                            "In-place sorting is appropriate when the existing List itself should be reordered."
                        ]
                    }
                ],
                commonCases: [
                    "Sorting names alphabetically.",
                    "Sorting products by price.",
                    "Sorting records by date.",
                    "Sorting domain objects by multiple properties."
                ]
            },
            {
                title: "First, Last, and Reversed Views",
                definitions: [
                    "Core Definition: Modern Java List provides standardized operations for the beginning, end, and reverse-order view of a sequence.",
                    "Technical Definition: Since Java SE 21, List inherits SequencedCollection methods including getFirst, getLast, addFirst, addLast, removeFirst, removeLast, and reversed.",
                    "Beginner-Friendly Explanation: Newer Java versions let you work with the first and last items directly and obtain a view that reads the list backward."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Java SE 21+ sequenced operations",
                            code: `
E first = list.getFirst();
E last = list.getLast();

list.addFirst(value);
list.addLast(value);

E removedFirst = list.removeFirst();
E removedLast = list.removeLast();

List<E> reverse = list.reversed();
`,
                            explanations: [
                                "getFirst and getLast retrieve sequence endpoints.",
                                "addFirst and addLast modify the sequence endpoints when supported.",
                                "removeFirst and removeLast remove endpoint elements when supported.",
                                "reversed returns a reverse-ordered view."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using Java 21+ endpoint and reversed operations",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class SequencedListExample {
    public static void main(String[] args) {
        // Step 1: Create a mutable List.
        List<String> values = new ArrayList<>(List.of("A", "B", "C"));

        // Step 2: Read the first and last elements.
        System.out.println(values.getFirst());
        System.out.println(values.getLast());

        // Step 3: Add an element at each end.
        values.addFirst("START");
        values.addLast("END");

        // Step 4: Obtain a reverse-order view.
        List<String> reverse = values.reversed();

        // Step 5: Display both sequences.
        System.out.println(values);
        System.out.println(reverse);
    }
}
`,
                                explanations: [
                                    "Compile with Java 21 or later.",
                                    "getFirst returns A and getLast returns C before modification.",
                                    "addFirst and addLast extend the sequence from both ends.",
                                    "reversed exposes the same sequence in reverse encounter order."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
A
C
[START, A, B, C, END]
[END, C, B, A, START]
`,
                            explanations: [
                                "The original list begins with START and ends with END after mutation.",
                                "The reversed view presents END first and START last."
                            ]
                        },
                        explanations: [
                            "This API simplifies endpoint-oriented code and is particularly useful for sequence abstractions that must support both directions."
                        ]
                    }
                ],
                commonCases: [
                    "Deque-like endpoint handling on List implementations that support the operations.",
                    "Reverse-order display.",
                    "Algorithms that need to inspect data from the end without copying."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java SE 26 SequencedCollection API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/SequencedCollection.html",
                    "Java SE 26 Comparator API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Comparator.html",
                    "Java SE 21 Java Collections Framework Documentation - https://docs.oracle.com/en/java/javase/21/core/java-collections-framework.html"
                ]
            }
        ]
    },

    {
        title: "Choosing List Implementations",
        definitions: [
            "Core Definition: A List interface can be implemented by different data structures with different performance, memory, and concurrency properties.",
            "Technical Definition: Standard Java implementations include ArrayList, LinkedList, CopyOnWriteArrayList, and legacy Vector, with implementation-specific guarantees and intended use cases.",
            "Beginner-Friendly Explanation: List describes what you can do; the implementation determines how those operations are actually performed."
        ],
        lists: [
            {
                title: "ArrayList",
                definitions: [
                    "Core Definition: ArrayList is a resizable-array implementation of List.",
                    "Technical Definition: ArrayList provides constant-time positional access and amortized constant-time appends, with linear-time characteristics for operations that require shifting or searching.",
                    "Beginner-Friendly Explanation: ArrayList is usually the first List implementation to consider."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Typical implementation choice",
                            code: `
List<String> values = new ArrayList<>();
`,
                            explanations: [
                                "The List interface is used for abstraction.",
                                "ArrayList supplies the concrete implementation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Basic ArrayList workload",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class ArrayListSelectionExample {
    public static void main(String[] args) {
        // Step 1: Select ArrayList through the List interface.
        List<Integer> values = new ArrayList<>();

        // Step 2: Add values.
        for (int i = 1; i <= 5; i++) {
            values.add(i);
        }

        // Step 3: Access an element by index.
        System.out.println(values.get(4));
    }
}
`,
                                explanations: [
                                    "The example performs repeated appends and indexed access.",
                                    "These are common ArrayList workloads."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
5
`,
                            explanations: [
                                "Index 4 contains the fifth element, which is 5."
                            ]
                        },
                        explanations: [
                            "ArrayList is a strong default when efficient random access is important."
                        ]
                    }
                ],
                commonCases: [
                    "Most general-purpose application lists.",
                    "Read-heavy collections with occasional insertion/removal.",
                    "Algorithms that use indexes heavily."
                ]
            },
            {
                title: "LinkedList",
                definitions: [
                    "Core Definition: LinkedList is a doubly linked implementation of both List and Deque.",
                    "Technical Definition: LinkedList maintains node links and traverses indexed positions from the closer end, making arbitrary index access generally linear-time while endpoint operations are efficient.",
                    "Beginner-Friendly Explanation: LinkedList stores elements as connected nodes and is useful when sequence-end operations or linked-node behavior is important."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Typical LinkedList declaration",
                            code: `
List<String> values = new LinkedList<>();

LinkedList<String> dequeCapable = new LinkedList<>();
`,
                            explanations: [
                                "A List reference keeps the variable independent from the concrete implementation.",
                                "Using LinkedList directly exposes implementation-specific methods when required."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using LinkedList as a List and Deque",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.LinkedList;
import java.util.List;

public class LinkedListExample {
    public static void main(String[] args) {
        // Step 1: Create a LinkedList.
        LinkedList<String> values = new LinkedList<>();

        // Step 2: Add values.
        values.add("B");
        values.addFirst("A");
        values.addLast("C");

        // Step 3: Print the sequence.
        System.out.println(values);
    }
}
`,
                                explanations: [
                                    "LinkedList supports both List and Deque operations.",
                                    "addFirst and addLast operate directly on sequence endpoints."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[A, B, C]
`,
                            explanations: [
                                "The endpoints are updated in the expected sequence."
                            ]
                        },
                        explanations: [
                            "LinkedList can be useful when a program genuinely needs Deque behavior together with List compatibility."
                        ]
                    }
                ],
                commonCases: [
                    "Deque-oriented applications.",
                    "Frequent endpoint insertion and removal.",
                    "Algorithms naturally modeled around linked-node sequences."
                ]
            },
            {
                title: "CopyOnWriteArrayList",
                definitions: [
                    "Core Definition: CopyOnWriteArrayList is a thread-safe List implementation that copies its underlying array for mutating operations.",
                    "Technical Definition: CopyOnWriteArrayList provides snapshot-style iteration and is designed for workloads where traversal greatly outnumbers mutation.",
                    "Beginner-Friendly Explanation: It is designed for situations where many threads read a list often but changes happen rarely."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Typical concurrent-list declaration",
                            code: `
List<String> listeners = new CopyOnWriteArrayList<>();
`,
                            explanations: [
                                "CopyOnWriteArrayList is selected when its concurrency semantics fit the workload.",
                                "Each mutating operation may create a new backing array."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Snapshot-style iteration",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

public class CopyOnWriteExample {
    public static void main(String[] args) {
        // Step 1: Create a thread-safe list.
        List<String> values = new CopyOnWriteArrayList<>();

        // Step 2: Add initial values.
        values.add("A");
        values.add("B");

        // Step 3: Create an iterator snapshot.
        var iterator = values.iterator();

        // Step 4: Mutate the list after iterator creation.
        values.add("C");

        // Step 5: Print the live list.
        System.out.println(values);

        // Step 6: Print the snapshot iteration.
        while (iterator.hasNext()) {
            System.out.println(iterator.next());
        }
    }
}
`,
                                explanations: [
                                    "The list receives C after the iterator is created.",
                                    "The iterator sees the array state from its creation point and therefore does not include C."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[A, B, C]
A
B
`,
                            explanations: [
                                "The live List contains three elements.",
                                "The earlier iterator snapshot contains only A and B."
                            ]
                        },
                        explanations: [
                            "CopyOnWriteArrayList is useful for listener registries and other collections that are read far more frequently than they are modified."
                        ]
                    }
                ],
                commonCases: [
                    "Listener or observer registries.",
                    "Read-mostly shared configuration.",
                    "Concurrent traversal where snapshot semantics are useful."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 ArrayList API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/ArrayList.html",
                    "Java SE 26 LinkedList API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/LinkedList.html",
                    "Java SE 26 CopyOnWriteArrayList API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/CopyOnWriteArrayList.html",
                    "Java Collections Framework Implementation Guide - https://docs.oracle.com/javase/tutorial/collections/implementations/list.html"
                ]
            }
        ]
    },

    {
        title: "Unmodifiable, Synchronized, and Concurrent List Design",
        definitions: [
            "Core Definition: Advanced List design requires distinguishing ordinary mutable lists from unmodifiable views, synchronized wrappers, and concurrent implementations.",
            "Technical Definition: Java provides API mechanisms such as Collections.unmodifiableList and Collections.synchronizedList, while CopyOnWriteArrayList provides specialized concurrent semantics.",
            "Beginner-Friendly Explanation: Not every List should be freely editable, and not every shared List is automatically safe for multiple threads."
        ],
        lists: [
            {
                title: "Collections.unmodifiableList",
                definitions: [
                    "Core Definition: unmodifiableList produces an unmodifiable view of another List.",
                    "Technical Definition: Collections.unmodifiableList(List) returns a forwarding view that rejects modifying operations while reflecting supported changes made through the backing list.",
                    "Beginner-Friendly Explanation: It prevents a particular reference from changing the list directly, but it is still connected to the original list."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Unmodifiable-view syntax",
                            code: `List<Type> readOnly = Collections.unmodifiableList(mutableList);`,
                            explanations: [
                                "The returned object is a view.",
                                "Calling mutating methods through the read-only view throws UnsupportedOperationException."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using an unmodifiable view",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class UnmodifiableViewExample {
    public static void main(String[] args) {
        // Step 1: Create the mutable backing list.
        List<String> mutable = new ArrayList<>(List.of("A", "B"));

        // Step 2: Create a read-only view.
        List<String> readOnly = Collections.unmodifiableList(mutable);

        // Step 3: Change the backing list through the owning reference.
        mutable.add("C");

        // Step 4: Observe the change through the read-only view.
        System.out.println(readOnly);
    }
}
`,
                                explanations: [
                                    "The wrapper blocks mutation through readOnly.",
                                    "The owner still has access to the mutable backing list.",
                                    "The view therefore reflects the newly added C."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[A, B, C]
`,
                            explanations: [
                                "The view is read-only through its own reference but is not an immutable snapshot."
                            ]
                        },
                        explanations: [
                            "Use unmodifiableList when read-only exposure is needed while retaining a single mutable backing owner."
                        ]
                    }
                ],
                commonCases: [
                    "Returning collection data from a service API without exposing mutation.",
                    "Defensive API design.",
                    "Read-only views over internally managed collections."
                ]
            },
            {
                title: "Collections.synchronizedList",
                definitions: [
                    "Core Definition: synchronizedList wraps a List with synchronized method access.",
                    "Technical Definition: Collections.synchronizedList(List) returns a thread-safe wrapper for individual collection method calls; iteration still requires external synchronization according to the API contract.",
                    "Beginner-Friendly Explanation: It adds synchronization around normal List operations, but developers must follow the iteration synchronization rules."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Synchronized-wrapper syntax",
                            code: `
List<Type> synchronizedList =
    Collections.synchronizedList(new ArrayList<>());
`,
                            explanations: [
                                "The returned wrapper delegates to the backing list.",
                                "Synchronized methods provide serialized access to individual operations."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Correctly synchronizing traversal",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class SynchronizedListExample {
    public static void main(String[] args) {
        // Step 1: Create a synchronized List wrapper.
        List<String> values =
            Collections.synchronizedList(new ArrayList<>(List.of("A", "B", "C")));

        // Step 2: Synchronize explicitly during iteration.
        synchronized (values) {
            for (String value : values) {
                // Step 3: Safely read each element under the required lock.
                System.out.println(value);
            }
        }
    }
}
`,
                                explanations: [
                                    "The wrapper synchronizes ordinary method access.",
                                    "The API requires explicit synchronization during iteration.",
                                    "The synchronized block uses the wrapper object as the monitor."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
A
B
C
`,
                            explanations: [
                                "Iteration proceeds through the three values in sequence."
                            ]
                        },
                        explanations: [
                            "This approach is suitable when synchronized-wrapper semantics are adequate and application concurrency is relatively straightforward."
                        ]
                    }
                ],
                commonCases: [
                    "Legacy shared mutable collections.",
                    "Moderate-concurrency applications where wrapper synchronization is acceptable.",
                    "Retrofitting synchronization around an existing List implementation."
                ]
            },
            {
                title: "ConcurrentModificationException and Structural Modification",
                definitions: [
                    "Core Definition: ConcurrentModificationException can occur when a fail-fast iterator detects an unsupported structural modification during traversal.",
                    "Technical Definition: Many standard List iterators are fail-fast on a best-effort basis; the exception is a bug-detection mechanism rather than a synchronization guarantee.",
                    "Beginner-Friendly Explanation: Changing a list directly while looping through it can make the iterator fail."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Unsafe versus safe mutation pattern",
                            code: `
// Unsafe structural modification during enhanced-for traversal.
for (String value : list) {
    if (value.equals("A")) {
        // list.remove(value); // Can cause ConcurrentModificationException.
    }
}

// Safe iterator removal pattern.
Iterator<String> iterator = list.iterator();

while (iterator.hasNext()) {
    String value = iterator.next();

    if (value.equals("A")) {
        iterator.remove();
    }
}
`,
                            explanations: [
                                "The unsafe example modifies the collection directly while its iterator is active.",
                                "The safe pattern delegates removal to the iterator itself."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Safely removing items during traversal",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class SafeRemovalExample {
    public static void main(String[] args) {
        // Step 1: Create a mutable list.
        List<String> values = new ArrayList<>(List.of("A", "B", "A"));

        // Step 2: Obtain an iterator.
        Iterator<String> iterator = values.iterator();

        // Step 3: Traverse the list.
        while (iterator.hasNext()) {
            String value = iterator.next();

            // Step 4: Remove matching elements through the iterator.
            if (value.equals("A")) {
                iterator.remove();
            }
        }

        // Step 5: Print the final list.
        System.out.println(values);
    }
}
`,
                                explanations: [
                                    "The iterator owns the removal operations.",
                                    "Every A is removed without directly modifying the list behind the iterator."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[B]
`,
                            explanations: [
                                "Both A elements are removed, leaving B."
                            ]
                        },
                        explanations: [
                            "For simple predicate-based removal, removeIf can be even clearer; Iterator.remove is valuable when explicit iterator traversal is required."
                        ]
                    }
                ],
                commonCases: [
                    "Removing elements during manual iteration.",
                    "Debugging unexpected ConcurrentModificationException.",
                    "Implementing stateful iterator-based transformations."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 Collections API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Collections.html",
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java SE 26 Iterator API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Iterator.html",
                    "Java SE 26 ConcurrentModificationException API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/ConcurrentModificationException.html",
                    "Java SE 26 CopyOnWriteArrayList API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/CopyOnWriteArrayList.html"
                ]
            }
        ]
    },

    {
        title: "Functional and Stream-Based List Processing",
        definitions: [
            "Core Definition: Functional processing applies predicates, functions, and stream pipelines to List data.",
            "Technical Definition: List integrates with Java's Iterable and Collection abstractions and can be converted to Stream through stream() and parallelStream(), enabling declarative filtering, mapping, reduction, and collection.",
            "Beginner-Friendly Explanation: Instead of writing every step of a loop manually, you can describe what should happen to the List data."
        ],
        lists: [
            {
                title: "Stream Pipeline from a List",
                definitions: [
                    "Core Definition: A stream pipeline processes List elements through a sequence of intermediate and terminal operations.",
                    "Technical Definition: stream() creates a sequential Stream whose source is the List, after which operations such as filter and map may be composed before a terminal operation such as collect.",
                    "Beginner-Friendly Explanation: A List can be processed as a flow of values where you filter, transform, and finally produce a result."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Typical stream pipeline",
                            code: `
List<ResultType> result =
    list.stream()
        .filter(element -> condition)
        .map(element -> transformation)
        .toList();
`,
                            explanations: [
                                "stream creates a stream.",
                                "filter retains matching elements.",
                                "map transforms each retained element.",
                                "toList collects the processed sequence into a List result."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Filtering and transforming numbers",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.List;

public class ListStreamExample {
    public static void main(String[] args) {
        // Step 1: Create the source List.
        List<Integer> numbers = List.of(1, 2, 3, 4, 5);

        // Step 2: Keep only odd numbers.
        // Step 3: Multiply each remaining number by 10.
        // Step 4: Materialize the result into a List.
        List<Integer> result = numbers.stream()
            .filter(number -> number % 2 != 0)
            .map(number -> number * 10)
            .toList();

        // Step 5: Display the result.
        System.out.println(result);
    }
}
`,
                                explanations: [
                                    "filter keeps 1, 3, and 5.",
                                    "map transforms them into 10, 30, and 50.",
                                    "toList materializes the resulting sequence."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[10, 30, 50]
`,
                            explanations: [
                                "Only odd numbers survive the filter, then each is multiplied by 10."
                            ]
                        },
                        explanations: [
                            "Streams are useful when the processing logic naturally forms a readable sequence of transformations."
                        ]
                    }
                ],
                commonCases: [
                    "Filtering API results.",
                    "Transforming domain entities into DTO-like values.",
                    "Aggregating numeric data.",
                    "Building derived lists."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java SE 26 Stream API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/stream/Stream.html",
                    "Java SE 26 Collectors API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/stream/Collectors.html"
                ]
            }
        ]
    },

    {
        title: "Primitive Values, Generics, and Type Safety",
        definitions: [
            "Core Definition: Java Lists store reference types, so primitive values are represented through wrapper classes such as Integer, Double, and Boolean.",
            "Technical Definition: List<E> is a generic interface whose type parameter E must be a reference type because Java generics do not directly instantiate parameterized types with primitive types.",
            "Beginner-Friendly Explanation: A List<Integer> stores Integer objects rather than raw int values, while Java automatically converts between int and Integer in many contexts."
        ],
        lists: [
            {
                title: "Wrapper Types and Autoboxing",
                definitions: [
                    "Core Definition: Wrapper classes allow primitive-like values to be stored in generic collections.",
                    "Technical Definition: Autoboxing converts primitives to their corresponding wrapper objects, while unboxing converts wrapper objects back to primitives.",
                    "Beginner-Friendly Explanation: Java automatically wraps an int into Integer when putting it into a List<Integer>."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic wrapper syntax",
                            code: `
List<Integer> numbers = new ArrayList<>();
numbers.add(10);

int value = numbers.get(0);
`,
                            explanations: [
                                "10 is autoboxed from int to Integer when added.",
                                "get returns Integer and unboxing converts it back to int when assigned."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using List<Integer>",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class WrapperListExample {
    public static void main(String[] args) {
        // Step 1: Create a List of Integer objects.
        List<Integer> numbers = new ArrayList<>();

        // Step 2: Java autoboxes int values into Integer objects.
        numbers.add(10);
        numbers.add(20);

        // Step 3: Java unboxes the Integer when assigned to int.
        int total = numbers.get(0) + numbers.get(1);

        // Step 4: Display the result.
        System.out.println(total);
    }
}
`,
                                explanations: [
                                    "The two int literals are boxed into Integer objects.",
                                    "The retrieved Integer values are unboxed for arithmetic.",
                                    "The sum is 30."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
30
`,
                            explanations: [
                                "10 + 20 produces 30 after automatic boxing and unboxing."
                            ]
                        },
                        explanations: [
                            "Generic Lists require reference types, making wrapper classes fundamental when representing primitive values in collections."
                        ]
                    }
                ],
                commonCases: [
                    "Lists of IDs.",
                    "Lists of quantities.",
                    "Lists of scores.",
                    "Lists of Boolean state values."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java Language Specification, Boxing and Unboxing Conversion - https://docs.oracle.com/javase/specs/jls/se25/html/jls-5.html",
                    "Java SE 26 Integer API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Integer.html"
                ]
            }
        ]
    },

    {
        title: "Java List Errors, Debugging, and Best Practices",
        definitions: [
            "Core Definition: Effective List programming requires recognizing indexing errors, unsupported operations, equality mistakes, mutation hazards, and implementation-performance mismatches.",
            "Technical Definition: Common List-related failures include IndexOutOfBoundsException, UnsupportedOperationException, ConcurrentModificationException, null-related failures, integer remove overload confusion, and misuse of implementation-specific assumptions.",
            "Beginner-Friendly Explanation: Most List bugs happen because the program uses the wrong index, tries to change a list that cannot change, or modifies it incorrectly while looping."
        ],
        lists: [
            {
                title: "IndexOutOfBoundsException",
                definitions: [
                    "Core Definition: IndexOutOfBoundsException occurs when an operation receives an invalid list index.",
                    "Technical Definition: List operations validate indexes against the permitted range defined by each method's contract.",
                    "Beginner-Friendly Explanation: The program asked for a position that does not exist."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Safe bounds check pattern",
                            code: `
if (index >= 0 && index < list.size()) {
    Type value = list.get(index);
}
`,
                            explanations: [
                                "index >= 0 prevents negative positions.",
                                "index < size() guarantees an existing element position.",
                                "The check prevents invalid get operations."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Validating an index before get",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.List;

public class BoundsCheckExample {
    public static void main(String[] args) {
        // Step 1: Create an immutable list.
        List<String> values = List.of("A", "B", "C");

        // Step 2: Choose an index.
        int index = 2;

        // Step 3: Verify the index before access.
        if (index >= 0 && index < values.size()) {
            System.out.println(values.get(index));
        } else {
            System.out.println("Invalid index");
        }
    }
}
`,
                                explanations: [
                                    "The list has indexes 0, 1, and 2.",
                                    "Index 2 is therefore valid.",
                                    "The program safely retrieves C."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
C
`,
                            explanations: [
                                "C occupies the final valid position."
                            ]
                        },
                        explanations: [
                            "Use size() to determine the valid element-index range rather than assuming a fixed number of elements."
                        ]
                    }
                ],
                commonCases: [
                    "User-selected indexes.",
                    "Loops with off-by-one errors.",
                    "Access after removals have shifted positions."
                ]
            },
            {
                title: "UnsupportedOperationException",
                definitions: [
                    "Core Definition: UnsupportedOperationException indicates that a List implementation does not support the requested mutation operation.",
                    "Technical Definition: List mutation methods are optional operations, so fixed-size, unmodifiable, and immutable-style lists may reject add, remove, or set as appropriate.",
                    "Beginner-Friendly Explanation: The List exists, but that particular List is not allowed to be changed in the way you attempted."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Diagnosing an immutable-list mutation",
                            code: `
List<String> values = List.of("A", "B");

// This throws UnsupportedOperationException.
// values.add("C");
`,
                            explanations: [
                                "List.of produces an unmodifiable List.",
                                "add is therefore unsupported."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating a mutable copy before mutation",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.List;

public class MutableCopyExample {
    public static void main(String[] args) {
        // Step 1: Start with an unmodifiable source list.
        List<String> source = List.of("A", "B");

        // Step 2: Create a mutable copy.
        List<String> mutable = new ArrayList<>(source);

        // Step 3: Mutate the copy.
        mutable.add("C");

        // Step 4: Display the result.
        System.out.println(mutable);
    }
}
`,
                                explanations: [
                                    "source remains unmodifiable.",
                                    "The ArrayList constructor copies its elements into a mutable structure.",
                                    "The new C can then be added safely."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[A, B, C]
`,
                            explanations: [
                                "The mutation is performed on the mutable copy."
                            ]
                        },
                        explanations: [
                            "new ArrayList<>(source) is a common way to obtain a mutable copy of a List."
                        ]
                    }
                ],
                commonCases: [
                    "Attempting to add to List.of.",
                    "Attempting to remove from Arrays.asList.",
                    "Attempting to mutate an unmodifiable view."
                ]
            },
            {
                title: "Performance and Implementation Selection",
                definitions: [
                    "Core Definition: List performance depends on the selected implementation and operation pattern.",
                    "Technical Definition: ArrayList generally offers constant-time indexed access and amortized constant-time append, whereas LinkedList generally has linear indexed access and different endpoint characteristics; CopyOnWriteArrayList trades mutation cost for concurrent traversal behavior.",
                    "Beginner-Friendly Explanation: Pick the List type based on how your program actually uses it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Implementation-selection pattern",
                            code: `
// General-purpose default.
List<String> values = new ArrayList<>();

// Double-ended sequence behavior.
LinkedList<String> deque = new LinkedList<>();

// Read-mostly concurrent sequence.
List<String> shared = new CopyOnWriteArrayList<>();
`,
                            explanations: [
                                "ArrayList is the normal default for general-purpose List usage.",
                                "LinkedList can be considered when Deque semantics are genuinely required.",
                                "CopyOnWriteArrayList is for specific read-heavy concurrent workloads."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Comparing appropriate abstraction choices",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class ImplementationSelectionExample {
    public static void main(String[] args) {
        // Step 1: Use ArrayList for ordinary indexed List processing.
        List<String> arrayBased = new ArrayList<>(List.of("A", "B", "C"));

        // Step 2: Use LinkedList when List + Deque behavior is useful.
        LinkedList<String> linked = new LinkedList<>(List.of("A", "B", "C"));

        // Step 3: Demonstrate the sequences.
        System.out.println(arrayBased);
        System.out.println(linked);
    }
}
`,
                                explanations: [
                                    "Both implementations satisfy the List abstraction.",
                                    "The correct selection depends on the dominant operations and constraints."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `
[A, B, C]
[A, B, C]
`,
                            explanations: [
                                "Both implementations produce the same logical sequence even though their internal data structures differ."
                            ]
                        },
                        explanations: [
                            "The interface abstracts what operations are available; implementation selection determines how those operations are supported."
                        ]
                    }
                ],
                commonCases: [
                    "ArrayList for general-purpose application code.",
                    "LinkedList when deque functionality is significant.",
                    "CopyOnWriteArrayList for read-mostly concurrent collections."
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html",
                    "Java SE 26 ArrayList API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/ArrayList.html",
                    "Java SE 26 LinkedList API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/LinkedList.html",
                    "Java SE 26 CopyOnWriteArrayList API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/CopyOnWriteArrayList.html",
                    "Java SE 26 Collections API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Collections.html"
                ]
            }
        ]
    },
]

export const JavaArrayList: Components[] = [
    {
        title: 'What is ArrayList?', definitions: [
            `ArrayList is a resizable array implementation of the List interface in Java.`,
            `It is part of the Java Collections Framework and provides dynamic array functionality where the size can grow and shrink as needed.`,
            `Unlike regular Java arrays (String[], int[]), ArrayList can resize itself automatically when elements are added or removed.`
        ]
    }, {
        title: 'Constructors', example: {
            codeExamples: [
                {description: 'Default', code: `ArrayList<E> list = new ArrayList<>();`, explanation: 'Creates an empty ArrayList with initial capacity of 10. Capacity grows automatically as elements are added.'},
                {description: 'Initial Capacity', code: `ArrayList<E> list = new ArrayList<>(100);`, explanation: 'Creates an empty ArrayList with specified initial capacity. Useful when you know the approximate number of elements and want to avoid resizing.'},
                {description: 'From Collection', code: `Collection<E> collection = Arrays.asList(1, 2, 3);\nArrayList<E> list = new ArrayList<>(collection);`, explanation: 'Creates a new ArrayList containing all elements from the given collection, in the order returned by the collection\'s iterator.'},
            ]
        }
    }, {
        title: 'Adding Elements', lists: [
            {
                title: 'add(Object o)', definition: 'Appends an element to the end of the ArrayList.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }, {
                title: 'add(int index, Object element)', definition: 'Inserts an element at a specific position.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Orange");\nfruits.add(1, "Banana");\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Apple, Banana, Orange]`}
                }
            }, {
                title: 'addAll(Collection c)', definition: 'Adds all elements from another collection to the end.', example: {
                    codeExample: {code: `ArrayList<String> list1 = new ArrayList<>();\nlist1.add("Apple");\n\nArrayList<String> list2 = new ArrayList<>();\nlist2.add("Banana");\nlist2.add("Orange");\n\nlist1.addAll(list2);\n\nSystem.out.println(list1);`},
                    outputExample: {outputCode: `[Apple, Banana, Orange]`}
                }
            }, {
                title: 'addAll(int index, Collection c)', definition: 'Inserts all elements from another collection at a specified index.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Orange");\n\nArrayList<String> moreFruits = new ArrayList<>();\nmoreFruits.add("Banana");\nmoreFruits.add("Mango");\n\nfruits.addAll(1, moreFruits);\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Apple, Banana, Mango, Orange]`}
                }
            }
        ]
    }, {
        title: 'Accessing Elements', lists: [
            {
                title: 'get(int index)', definition: 'Returns the element at the specified index.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nSystem.out.println(fruits.get(1));`},
                    outputExample: {outputCode: `Banana`}
                }
            }, {
                title: 'subList(int fromIndex, int toIndex)', definition: 'Returns a portion of the list.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Orange");\nfruits.add("Mango");\n\nSystem.out.println(fruits.subList(1, 3));`},
                    outputExample: {outputCode: `[Banana, Orange]`}
                }
            },
        ]
    }, {
        title: 'Updating Elements', lists: [
            {
                title: 'set(int index, E element)', definition: 'Replaces an element at a specific index.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nfruits.set(1, "Mango");\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Apple, Mango]`}
                }
            },
        ]
    }, {
        title: 'Removing Elements', lists: [
            {
                title: 'remove(int index)', definition: 'Removes the element at the specified index.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nfruits.remove(0);\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Banana]`}
                }
            }, {
                title: 'remove(Object o)', definition: 'Removes the first occurrence of an element.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Apple");\n\nfruits.remove("Apple");\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Banana, Apple]`}
                }
            }, {
                title: 'removeAll(Collection c)', definition: 'Removes all elements found in another collection.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Orange");\n\nArrayList<String> removeList = new ArrayList<>();\nremoveList.add("Banana");\nremoveList.add("Orange");\n\nfruits.removeAll(removeList);\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Apple]`}
                }
            }, {
                title: 'removeIf(Predicate filter)', definition: 'Removes elements that satisfy a condition.', example: {
                    codeExample: {code: `ArrayList<Integer> numbers = new ArrayList<>();\n\nnumbers.add(10);\nnumbers.add(15);\nnumbers.add(20);\n\nnumbers.removeIf(num -> num > 12);\n\nSystem.out.println(numbers);`},
                    outputExample: {outputCode: `[10]`}
                }
            }, {
                title: 'removeRange(int fromIndex, int toIndex)', definition: 'Removes elements within a range.', example: {
                    codeExample: {code: `// Protected method, usually used in subclasses\n\nlist.removeRange(1, 3);\n\n//Removes elements at index 1 and 2.`},
                }
            }, {
                title: 'clear()', definition: 'Removes all elements.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nfruits.clear();\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[]`}
                }
            }
        ]
    }, {
        title: 'Searching Elements', lists: [
            {
                title: 'contains(Object o)', definition: 'Checks if an element exists.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\n\nSystem.out.println(fruits.contains("Apple"));`},
                    outputExample: {outputCode: `true`}
                }
            }, {
                title: 'indexOf(Object o)', definition: 'Returns the first occurrence index.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Apple");\n\nSystem.out.println(fruits.indexOf("Apple"));`},
                    outputExample: {outputCode: `0`}
                }
            }, {
                title: 'lastIndexOf(Object o)', definition: 'Returns the last occurrence index.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Apple");\n\nSystem.out.println(fruits.lastIndexOf("Apple"));`},
                    outputExample: {outputCode: `2`}
                }
            },
        ]
    }, {
        title: 'List Information', lists: [
            {
                title: 'size()', definition: 'Returns the number of elements.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nSystem.out.println(fruits.size());`},
                    outputExample: {outputCode: `2`}
                }
            }, {
                title: 'isEmpty()', definition: 'Checks whether the list is empty.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nSystem.out.println(fruits.isEmpty());`},
                    outputExample: {outputCode: `true`}
                }
            }
        ]
    }, {
        title: 'Iterating Through Elements', lists: [
            {
                title: 'forEach(Consumer action)', definition: 'Performs an action on every element.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nfruits.forEach(fruit -> System.out.println(fruit));`},
                    outputExample: {outputCode: `Apple\nBanana`}
                }
            }, {
                title: 'listIterator()', definition: '', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nListIterator<String> itr = fruits.listIterator();\n\nwhile (itr.hasNext()) {\n    System.out.println(itr.next());\n}`},
                    outputExample: {outputCode: `Apple\nBanana`}
                }
            }, {
                title: 'listIterator(int index)', definition: '', example: {
                    codeExample: {code: `ListIterator<String> itr = fruits.listIterator(1);\n\nwhile (itr.hasNext()) {\n    System.out.println(itr.next());\n}`},
                    outputExample: {outputCode: `Banana`}
                }
            }, {
                title: 'spliterator()', definition: '', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nSpliterator<String> sp = fruits.spliterator();\n\nsp.forEachRemaining(System.out::println);`},
                    outputExample: {outputCode: ``}
                }
            }
        ]
    }, {
        title: 'Capacity Management', lists: [
            {
                title: 'ensureCapacity(int minCapacity)', definition: 'Increases internal storage capacity.', example: {
                    codeExample: {code: `ArrayList<Integer> numbers = new ArrayList<>();\n\nnumbers.ensureCapacity(100);`},
                    explanation: 'Useful when you know many elements will be added.'
                }
            }, {
                title: 'trimToSize()', definition: 'Reduces capacity to current size.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nfruits.trimToSize();`},
                    explanation: 'Helps save memory.'
                }
            }
        ]
    }, {
        title: 'Conversion Methods', lists: [
            {
                title: 'toArray()', definition: '', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nObject[] arr = fruits.toArray();\n\nSystem.out.println(Arrays.toString(arr));`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }, {
                title: 'toArray(T[] a)', definition: '', example: {
                    codeExample: {code: `String[] arr = fruits.toArray(new String[0]);\n\nSystem.out.println(Arrays.toString(arr));`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }
        ]
    }, {
        title: 'Copying and Cloning', lists: [
            {
                title: 'clone()', definition: 'Creates a shallow copy.', example: {
                    codeExample: {code: `ArrayList<String> fruits = new ArrayList<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nArrayList<String> copy = (ArrayList<String>) fruits.clone();\n\nSystem.out.println(copy);`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            },
        ]
    }, {
        title: 'Collection Operations', lists: [
            {
                title: 'retainAll(Collection c)', definition: 'Keeps only common elements.', example: {
                    codeExample: {code: `ArrayList<String> list1 = new ArrayList<>();\nlist1.add("Apple");\nlist1.add("Banana");\nlist1.add("Orange");\n\nArrayList<String> list2 = new ArrayList<>();\nlist2.add("Banana");\nlist2.add("Orange");\n\nlist1.retainAll(list2);\n\nSystem.out.println(list1);`},
                    outputExample: {outputCode: `[Banana, Orange]`}
                }
            },
        ]
    }
]

export const JavaLinkedlist: Components[] = [
    {
        title: 'What is LinkedList?',
        definitions: [
            `A Java LinkedList is a linear data structure where elements (nodes) are not stored in contiguous memory.`,
            `Instead, each node contains data and references to both the previous and next nodes.`,
            `It is part of the java.util package and implements the List and Deque interfaces.`
        ]
    }, {
        title: 'Constructors', example: {
            codeExamples: [
                {description: 'Default', code: `LinkedList<E> list = new LinkedList<>();`, explanation: 'Creates an empty LinkedList with initial capacity of 10. Capacity grows automatically as elements are added.'},
                {description: 'From Collection', code: `Collection<E> collection = Arrays.asList(1, 2, 3);\nLinkedList<E> list = new LinkedList<>(collection);`, explanation: 'Creates a new LinkedList containing all elements from the given collection, in the order returned by the collection\'s iterator.'},
            ]
        }
    }, {
        title: 'Adding Elements', lists: [
            {
                title: 'add(E e)', definition: 'Adds an element to the end of the list.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }, {
                title: 'add(int index, E element)', definition: 'Inserts an element at a specified index.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Orange");\n\nlist.add(1, "Banana");\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `[Apple, Banana, Orange]`}
                }
            }, {
                title: 'addAll(Collection<E> c)', definition: 'Appends all elements from another collection.', example: {
                    codeExample: {code: `LinkedList<String> list1 = new LinkedList<>();\nlist1.add("Apple");\n\nLinkedList<String> list2 = new LinkedList<>();\nlist2.add("Banana");\nlist2.add("Orange");\n\nlist1.addAll(list2);\n\nSystem.out.println(list1);`},
                    outputExample: {outputCode: `[Apple, Banana, Orange]`}
                }
            }, {
                title: 'addAll(int index, Collection<E> c)', definition: 'Inserts a collection at a specified index.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Orange");\n\nLinkedList<String> newItems = new LinkedList<>();\nnewItems.add("Banana");\nnewItems.add("Mango");\n\nlist.addAll(1, newItems);\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `[Apple, Banana, Mango, Orange]`}
                }
            }, {
                title: 'addFirst(E e)', definition: 'Adds an element at the beginning.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Banana");\nlist.addFirst("Apple");\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }, {
                title: 'addLast(E e)', definition: 'Adds an element at the end.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.addLast("Banana");\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }
        ]
    }, {
        title: 'Accessing Elements', lists: [
            {
                title: 'get(int index)', definition: 'Returns element at a specified index.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\n\nSystem.out.println(list.get(1));`},
                    outputExample: {outputCode: `Banana`}
                }
            }, {
                title: 'getFirst()', definition: 'Returns the first element.', example: {
                    codeExample: {code: `System.out.println(list.getFirst());`},
                    outputExample: {outputCode: `Apple`}
                }
            }, {
                title: 'getLast()', definition: 'Returns the last element.', example: {
                    codeExample: {code: `System.out.println(list.getLast());`},
                    outputExample: {outputCode: `Banana`}
                }
            }, {
                title: 'element()', definition: 'Retrieves but does not remove the first element.', example: {
                    codeExample: {code: `System.out.println(list.element());`},
                    outputExample: {outputCode: `Apple`}
                }
            }
        ]
    }, {
        title: 'Searching Elements', lists: [
            {
                title: 'contains(Object o)', definition: 'Checks whether an element exists.', example: {
                    codeExample: {code: `System.out.println(list.contains("Apple"));`},
                    outputExample: {outputCode: `true`}
                }
            }, {
                title: 'indexOf(Object o)', definition: 'Returns the first occurrence index.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\nlist.add("Apple");\n\nSystem.out.println(list.indexOf("Apple"));`},
                    outputExample: {outputCode: `0`}
                }
            }, {
                title: 'lastIndexOf(Object o)', definition: 'Returns the last occurrence index.', example: {
                    codeExample: {code: `System.out.println(list.lastIndexOf("Apple"));`},
                    outputExample: {outputCode: `2`}
                }
            },
        ]
    }, {
        title: 'Updating Elements', lists: [
            {
                title: 'set(int index, E element)', definition: 'Replaces an element at a specified index.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\n\nlist.set(1, "Mango");\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `[Apple, Mango]`}
                }
            },
        ]
    }, {
        title: 'Removing Elements', lists: [
            {
                title: 'remove()', definition: 'Removes and returns the first element.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\n\nSystem.out.println(list.remove());   // Output: Apple\nSystem.out.println(list);            // Output: [Banana]`},
                    outputExample: {outputCode: `Apple\n[Banana]`}
                }
            }, {
                title: 'remove(int index)', definition: 'Removes an element by index.', example: {
                    codeExample: {code: `list.remove(0);\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: ``}
                }
            }, {
                title: 'remove(Object o)', definition: 'Removes the first occurrence of an element.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\nlist.add("Apple");\n\nlist.remove("Apple");\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `[Banana, Apple]`}
                }
            }, {
                title: 'removeFirst()', definition: 'Removes the first element', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\n\nSystem.out.println(list.removeFirst());`},
                    outputExample: {outputCode: `Apple`}
                }
            }, {
                title: 'removeLast()', definition: 'Removes the last element', example: {
                    codeExample: {code: `System.out.println(list.removeLast());`},
                    outputExample: {outputCode: `Banana`}
                }
            }, {
                title: 'removeFirstOccurrence(Object o)', definition: '', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\nlist.add("Apple");\n\nlist.removeFirstOccurrence("Apple");\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `[Banana, Apple]`}
                }
            }, {
                title: 'removeLastOccurrence(Object o)', definition: '', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\nlist.add("Apple");\n\nlist.removeLastOccurrence("Apple");\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }, {
                title: 'clear()', definition: 'Removes all elements.', example: {
                    codeExample: {code: `list.clear();\n\nSystem.out.println(list);`},
                    outputExample: {outputCode: `[]`}
                }
            }
        ]
    }, {
        title: 'Queue Operations (FIFO)', lists: [
            {
                title: 'offer(E e)', definition: 'Adds an element to the tail.', example: {
                    codeExample: {code: `LinkedList<String> queue = new LinkedList<>();\n\nqueue.offer("A");\nqueue.offer("B");\n\nSystem.out.println(queue);`},
                    outputExample: {outputCode: `[A, B]`}
                }
            }, {
                title: 'offerFirst(E e)', definition: 'Adds an element on the first position', example: {
                    codeExample: {code: `queue.offerFirst("Start");\n\nSystem.out.println(queue);`},
                    outputExample: {outputCode: `[Start, A, B]`}
                }
            }, {
                title: 'offerLast(E e)', definition: 'Adds an element on the last position', example: {
                    codeExample: {code: `queue.offerLast("End");\n\nSystem.out.println(queue);`},
                    outputExample: {outputCode: `[Start, A, B, End]`}
                }
            }, {
                title: 'peek()', definition: 'Returns first element without removing it.', example: {
                    codeExample: {code: `System.out.println(queue.peek());`},
                    outputExample: {outputCode: `Start`}
                }
            }, {
                title: 'peekFirst()', definition: '', example: {
                    codeExample: {code: `System.out.println(queue.peekFirst());`},
                    outputExample: {outputCode: `Start`}
                }
            }, {
                title: 'peekLast()', definition: '', example: {
                    codeExample: {code: `System.out.println(queue.peekLast());`},
                    outputExample: {outputCode: `End`}
                }
            }, {
                title: 'poll()', definition: 'Returns and removes first element.', example: {
                    codeExample: {code: `System.out.println(queue.poll());`},
                    outputExample: {outputCode: `Start`}
                }
            }, {
                title: 'pollFirst()', definition: '', example: {
                    codeExample: {code: `System.out.println(queue.pollFirst());`},
                }
            }, {
                title: 'pollLast()', definition: '', example: {
                    codeExample: {code: `System.out.println(queue.pollLast());`},
                }
            }
        ]
    }, {
        title: 'Stack Operations (LIFO)', lists: [
            {
                title: 'push(E e)', definition: 'Pushes an element onto the stack.', example: {
                    codeExample: {code: `LinkedList<String> stack = new LinkedList<>();\n\nstack.push("Book1");\nstack.push("Book2");\n\nSystem.out.println(stack);`},
                    outputExample: {outputCode: `[Book2, Book1]`}
                }
            }, {
                title: 'pop()', definition: 'Removes and returns the top element.', example: {
                    codeExample: {code: `System.out.println(stack.pop());  // Output: Book2\nSystem.out.println(stack);        // Output: [Book1]`},
                    outputExample: {outputCode: `Book2\n[Book1]`}
                }
            },
        ]
    }, {
        title: 'Iteration', lists: [
            {
                title: 'listIterator(int index)', definition: '', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\nlist.add("Orange");\n\nListIterator<String> itr = list.listIterator(1);\n\nwhile(itr.hasNext()){\n    System.out.println(itr.next());\n}`},
                    outputExample: {outputCode: `Banana\nOrange`}
                }
            }, {
                title: 'descendingIterator()', definition: 'Iterates in reverse order.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\nlist.add("Orange");\nn\Iterator<String> itr = list.descendingIterator();\n\nwhile(itr.hasNext()){\n    System.out.println(itr.next());\n}`},
                    outputExample: {outputCode: `Orange\nBanana\nApple`}
                }
            }, {
                title: 'spliterator()', definition: '', example: {
                    codeExample: {code: `Spliterator<String> sp = list.spliterator();\n\nsp.forEachRemaining(System.out::println);`},
                    outputExample: {outputCode: ``}
                }
            }
        ]
    }, {
        title: 'Utility Methods', lists: [
            {
                title: 'size()', definition: 'Returns the number of elements.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\n\nSystem.out.println(list.size());`},
                    outputExample: {outputCode: `2`}
                }
            }, {
                title: 'clone()', definition: 'Creates a shallow copy.', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\n\nLinkedList<String> copy = (LinkedList<String>) list.clone();\n\nSystem.out.println(copy);`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }, {
                title: 'toArray()', definition: '', example: {
                    codeExample: {code: `Object[] arr = list.toArray();\n\nSystem.out.println(java.util.Arrays.toString(arr));`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }, {
                title: 'toArray(T[] a)', definition: '', example: {
                    codeExample: {code: `String[] arr = list.toArray(new String[0]);\n\nSystem.out.println(java.util.Arrays.toString(arr));`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }, {
                title: 'toString()', definition: '', example: {
                    codeExample: {code: `LinkedList<String> list = new LinkedList<>();\n\nlist.add("Apple");\nlist.add("Banana");\n\nSystem.out.println(list.toString());`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }
        ]
    }, 
]