import { type Components } from "../../../../components/Documentation"

export const JavaSets: Components[] = [
    {
        title: 'What is Set?',
        definitions: [
            `A Java Set is a built-in Collections framework interface that models a mathematical set.`,
            `It only stores unique elements (no duplicates allowed) and generally does not guarantee any specific order.`
        ]
    }
]

export const JavaHashSet: Components[] = [
    {
        title: 'What is HashSet?', definitions: [
            `A Java HashSet is an unsorted, unindexed collection that stores unique elements and allows null.`,
            `Built on a hash table, it offers constant-time O(1) performance for basic operations like adding, removing, and checking for existence. It is not thread-safe.`
        ]
    }, {
        title: 'Import'
    }, {
        title: 'Constructors',
        example: {codeExamples: [
            {description: 'Default', code: `HashSet<String> set = new HashSet<>();\n\nset.add("Java");\nset.add("Python");`, explanation: 'Used for general-purpose programming when the number of items you plan to store is unknown or relatively small.'},
            {description: 'Specified Initial Capacity', code: `HashSet<String> set = new HashSet<>(50);`, explanation: 'Optimizes performance and prevents resizing overhead if you know you will be inserting a large, specific number of elements right from the start.'},
            {description: 'Specified initial capacity and load factor', code: `HashSet<String> set = new HashSet<>(100, 0.85f);`, explanation: 'Advanced tuning for memory vs. performance. Setting a higher load factor uses less memory but increases lookup time; setting it lower improves lookup times but uses more memory.'},
            {description: 'Specified Collection', code: `List<String> list = Arrays.asList("Apple", "Banana", "Apple");\n\nHashSet<String> set = new HashSet<>(list);`, explanation: 'Ideal for removing duplicates from an existing List or ArrayList while simultaneously creating a new Set containing only unique values.'},
        ]}
    }, {
        title: 'HashSet Methods', lists: [
            {
                title: 'add(E e)', definition: 'Adds the specified element to the set if it is not already present. Returns true if the element is added, otherwise returns false.', example: {
                    codeExample: {code: `HashSet<String> fruits = new HashSet<>();\n\nSystem.out.println(fruits.add("Apple"));\nSystem.out.println(fruits.add("Banana"));\nSystem.out.println(fruits.add("Apple"));\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `true\ntrue\nfalse\n[Apple, Banana]`}
                }
            }, {
                title: 'contains(Object o)', definition: 'Checks whether a specified element exists in the set.', example: {
                    codeExample: {code: `HashSet<String> fruits = new HashSet<>();\nfruits.add("Apple");\nfruits.add("Banana");\n\nSystem.out.println(fruits.contains("Apple"));\nSystem.out.println(fruits.contains("Orange"));`},
                    outputExample: {outputCode: `true\nfalse`}
                }
            }, {
                title: 'remove(Object o)', definition: 'Removes the specified element from the set if it exists.', example: {
                    codeExample: {code: `HashSet<String> fruits = new HashSet<>();\nfruits.add("Apple");\nfruits.add("Banana");\n\nfruits.remove("Apple");\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Banana]`}
                }
            }, {
                title: 'iterator()', definition: 'Returns an iterator that can be used to traverse the elements in the set.', example: {
                    codeExample: {code: `HashSet<String> fruits = new HashSet<>();\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Orange");\n\nIterator<String> itr = fruits.iterator();\n\nwhile (itr.hasNext()) {\n    System.out.println(itr.next());\n}`},
                    outputExample: {outputCode: `Apple\nOrange\nBanana`},
                    explanation: 'The order may vary because HashSet does not maintain insertion order.'
                }
            }, {
                title: 'isEmpty()', definition: 'Checks whether the set contains any elements.', example: {
                    codeExample: {code: `HashSet<String> fruits = new HashSet<>();\n\nSystem.out.println(fruits.isEmpty());\n\nfruits.add("Apple");\n\nSystem.out.println(fruits.isEmpty());`},
                    outputExample: {outputCode: `true\nfalse`}
                }
            }, {
                title: 'size()', definition: 'Returns the number of elements currently stored in the set.', example: {
                    codeExample: {code: `HashSet<String> fruits = new HashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Apple"); // duplicate\n\nSystem.out.println(fruits.size());`},
                    outputExample: {outputCode: `2`}
                }
            }, {
                title: 'clear()', definition: 'Removes all elements from the set, making it empty.', example: {
                    codeExample: {code: `HashSet<String> fruits = new HashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nfruits.clear();\n\nSystem.out.println(fruits);\nSystem.out.println(fruits.isEmpty());`},
                    outputExample: {outputCode: `[]\ntrue`}
                }
            }, {
                title: 'clone()', definition: 'Creates a shallow copy of the HashSet.', example: {
                    codeExample: {code: `HashSet<String> original = new HashSet<>();\n\noriginal.add("Apple");\noriginal.add("Banana");\n\nHashSet<String> copy = (HashSet<String>) original.clone();\n\nSystem.out.println(copy);`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }
        ]
    }, {
        title: 'Full Example', example: {
            codeExample: {code: `import java.util.HashSet;\n
public class HashSetDemo {
    public static void main(String[] args) {\n
        HashSet<String> fruits = new HashSet<>();\n
        // Add elements\n        fruits.add("Apple");\n        fruits.add("Banana");\n        fruits.add("Orange");\n
        // Search\n        System.out.println(fruits.contains("Apple"));\n
        // Size\n        System.out.println(fruits.size());\n
        // Remove\n        fruits.remove("Banana");\n
        // Display\n        System.out.println(fruits);\n
        // Clone\n        HashSet<String> copy = (HashSet<String>) fruits.clone();\n\n        System.out.println(copy);\n
        // Clear\n        fruits.clear();\n\n        System.out.println(fruits.isEmpty());
    }
}`},
            outputExample: {outputCode: `true\n3\n[Apple, Orange]\n[Orange, Apple]\ntrue`}
        }
    }
]

export const JavaLinkedHashSet: Components[] = [
    {
        title: 'What is LinkedHashSet?', definitions: [
            `A LinkedHashSet in Java is an ordered, duplicate-free collection.`,
            `It combines the fast lookups of a HashSet with the predictable iteration order of a LinkedList.`,
            `It maintains the exact insertion order of elements and is ideal for removing duplicates while preserving sequence.`
        ]
    }, {
        title: 'Constructors',
        example: {codeExamples: [
            {description: 'Default', code: `LinkedHashSet<String> set = new LinkedHashSet<>();`, explanation: 'Used for general-purpose programming when the number of items you plan to store is unknown or relatively small.'},
            {description: 'Specified Initial Capacity', code: `LinkedHashSet<String> set = new LinkedHashSet<>(50);`, explanation: 'Optimizes performance and prevents resizing overhead if you know you will be inserting a large, specific number of elements right from the start.'},
            {description: 'Specified initial capacity and load factor', code: `LinkedHashSet<String> set = new LinkedHashSet<>(100, 0.85f);`, explanation: 'Advanced tuning for memory vs. performance. Setting a higher load factor uses less memory but increases lookup time; setting it lower improves lookup times but uses more memory.'},
            {description: 'Specified Collection', code: `List<String> list = Arrays.asList("Apple", "Banana", "Apple");\n\nLinkedHashSet<String> set = new LinkedHashSet<>(list);`, explanation: 'Ideal for removing duplicates from an existing List or LinkedHashSet while simultaneously creating a new Set containing only unique values.'},
        ]}
    }, {
        title: 'Element Addition Methods', lists: [
            {
                title: 'add(E e)', definition: 'Adds an element if it is not already present.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Apple"); // Duplicate\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }, {
                title: 'addAll(Collection c)', definition: 'Adds all elements from the specified collection.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\nfruits.add("Apple");\n\nLinkedHashSet<String> moreFruits = new LinkedHashSet<>();\nmoreFruits.add("Banana");\nmoreFruits.add("Orange");\n\nfruits.addAll(moreFruits);\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Apple, Banana, Orange]`}
                }
            },
        ]
    }, {
        title: 'Search and Verification Methods', lists: [
            {
                title: 'contains(Object o)', definition: 'Checks whether the specified element exists in the set.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nSystem.out.println(fruits.contains("Apple"));\nSystem.out.println(fruits.contains("Orange"));`},
                    outputExample: {outputCode: `true\nfalse`}
                }
            }, {
                title: 'containsAll(Collection c)', definition: 'Checks whether all elements of a collection exist in the set.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Orange");\n\nLinkedHashSet<String> checkSet = new LinkedHashSet<>();\ncheckSet.add("Apple");\ncheckSet.add("Banana");\n\nSystem.out.println(fruits.containsAll(checkSet));`},
                    outputExample: {outputCode: `true`}
                }
            },
        ]
    }, {
        title: 'Element Removal Methods', lists: [
            {
                title: 'remove(Object o)', definition: 'Removes the specified element from the set.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nfruits.remove("Apple");\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Banana]`}
                }
            }, {
                title: 'removeAll(Collection c)', definition: 'Removes all matching elements from the set.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Orange");\n\nLinkedHashSet<String> removeSet = new LinkedHashSet<>();\nremoveSet.add("Banana");\nremoveSet.add("Orange");\n\nfruits.removeAll(removeSet);\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Apple]`}
                }
            }, {
                title: 'retainAll(Collection c)', definition: 'Keeps only the elements that are present in the specified collection.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Orange");\n\nLinkedHashSet<String> keepSet = new LinkedHashSet<>();\nkeepSet.add("Apple");\n\nfruits.retainAll(keepSet);\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[Apple]`}
                }
            }, {
                title: 'clear()', definition: 'Removes all elements from the set.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nfruits.clear();\n\nSystem.out.println(fruits);`},
                    outputExample: {outputCode: `[]`}
                }
            },
        ]
    }, {
        title: 'Status and Size Methods', lists: [
            {
                title: 'isEmpty()', definition: 'Checks whether the set contains any elements.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nSystem.out.println(fruits.isEmpty());\n\nfruits.add("Apple");\n\nSystem.out.println(fruits.isEmpty());`},
                    outputExample: {outputCode: `true\nfalse`}
                }
            }, {
                title: 'size()', definition: 'Returns the total number of elements in the set.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nSystem.out.println(fruits.size());`},
                    outputExample: {outputCode: `2`}
                }
            },
        ]
    }, {
        title: 'Traversal Methods', lists: [
            {
                title: 'iterator()', definition: 'Returns an iterator for traversing elements in insertion order.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Orange");\n\nIterator<String> itr = fruits.iterator();\n\nwhile(itr.hasNext()) {\n    System.out.println(itr.next());\n}`},
                    outputExample: {outputCode: `Apple\nBanana\nOrange`}
                }
            }, {
                title: 'spliterator()', definition: 'Returns a Spliterator for traversing and processing elements.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Orange");\n\nfruits.spliterator().forEachRemaining(System.out::println);`},
                    outputExample: {outputCode: `Apple\nBanana\nOrange`}
                }
            },
        ]
    }, {
        title: 'Array Conversion Methods', lists: [
            {
                title: 'toArray()', definition: 'Converts the set into an Object array.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nObject[] arr = fruits.toArray();\n\nfor(Object item : arr){\n    System.out.println(item);\n}`},
                    outputExample: {outputCode: `Apple\nBanana`}
                }
            }, {
                title: 'toArray(T[] a)', definition: 'Converts the set into an array of a specified type.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nString[] arr = fruits.toArray(new String[0]);\n\nfor(String item : arr){\n    System.out.println(item);\n}`},
                    outputExample: {outputCode: `Apple\nBanana`}
                }
            },
        ]
    }, {
        title: 'Comparison and Hashing Methods', lists: [
            {
                title: 'hashCode()', definition: 'Returns the hash code value of the set.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nSystem.out.println(fruits.hashCode());`},
                    outputExample: {description: 'Possible Output', outputCode: `128299`}
                }
            }, {
                title: 'equals(Object o)', definition: 'Compares two sets for equality.', example: {
                    codeExample: {code: `LinkedHashSet<String> set1 = new LinkedHashSet<>();\nset1.add("Apple");\nset1.add("Banana");\n\nLinkedHashSet<String> set2 = new LinkedHashSet<>();\nset2.add("Apple");\nset2.add("Banana");\n\nSystem.out.println(set1.equals(set2));`},
                    outputExample: {outputCode: `true`}
                }
            },
        ]
    }, {
        title: 'Copy and Representation Methods', lists: [
            {
                title: 'clone()', definition: 'Creates a shallow copy of the set.', example: {
                    codeExample: {code: `LinkedHashSet<String> original = new LinkedHashSet<>();\n\noriginal.add("Apple");\noriginal.add("Banana");\n\nLinkedHashSet<String> copy = (LinkedHashSet<String>) original.clone();\n\nSystem.out.println(copy);`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            }, {
                title: 'toString()', definition: 'Returns a string representation of the set.', example: {
                    codeExample: {code: `LinkedHashSet<String> fruits = new LinkedHashSet<>();\n\nfruits.add("Apple");\nfruits.add("Banana");\n\nSystem.out.println(fruits.toString());`},
                    outputExample: {outputCode: `[Apple, Banana]`}
                }
            },
        ]
    }, {
        title: 'Full Example', example: {
            codeExample: {code: `import java.util.LinkedHashSet;\n
public class Main {
    public static void main(String[] args) {
        LinkedHashSet<String> fruits = new LinkedHashSet<>();\n
        // Add elements\n        fruits.add("Apple");\n        fruits.add("Banana");\n        fruits.add("Orange");\n        System.out.println(fruits);\n
        // Search\n        System.out.println(fruits.contains("Apple"));\n
        // Size\n        System.out.println(fruits.size());\n
        // Remove\n        fruits.remove("Banana");\n
        // Traverse\n        for(String fruit : fruits){\n            System.out.println(fruit);\n        }\n
        // Clone\n        LinkedHashSet<String> copy = (LinkedHashSet<String>) fruits.clone();\n        System.out.println(copy);\n
        // Clear\n        fruits.clear();\n\n        System.out.println(fruits.isEmpty());
    }
}`},
            outputExample: {outputCode: `[Apple, Banana, Orange]\ntrue\n3\nApple\nOrange\n[Apple, Orange]\ntrue`}
        }
    }
]

export const JavaTreeSet: Components[] = [
    {
        title: 'What is TreeSet?', definitions: [
            `A Java TreeSet is a dynamic, sorted collection that implements the NavigableSet interface.`,
            `It uses a self-balancing Red-Black Tree to store unique elements, ensuring \(O(\log n)\) performance for primary operations.`,
            `It automatically sorts elements naturally or via a custom Comparator.`
        ]
    }, {
        title: 'Constructors',
        example: {codeExamples: [
            {description: 'Default', code: `TreeSet<String> set = new TreeSet<>();`, explanation: 'Used for general-purpose programming when the number of items you plan to store is unknown or relatively small.'},
            {description: 'Comparator', code: `TreeSet<String> set = new TreeSet<>(Comparator.reverseOrder());`, explanation: ''},
            {description: 'Collection', code: `List<String> list = Arrays.asList("Apple", "Banana", "Apple");\n\nTreeSet<String> set = new TreeSet<>(list);`, explanation: 'Ideal for removing duplicates from an existing List or LinkedHashSet while simultaneously creating a new Set containing only unique values.'},
            {description: 'SortedSet', code: `SortedSet<String> baseSet = new TreeSet<>(Comparator.reverseOrder());\nTreeSet<String> copiedSet = new TreeSet<>(baseSet);`, explanation: `copiedSet inherits both the data ("Python", "Java", "C++") and the descending ordering rule from baseSet. 
                Calling .comparator() on copiedSet proves it retains the reverseOrder custom logic instead of resetting to natural ordering.`},
        ]}
    }, {
        title: 'Insertion Methods', lists: [
            {
                title: 'add(E e)', definition: 'Adds an element in sorted order. Duplicate values are ignored.', example: {
                    codeExample: {code: `TreeSet<Integer> set = new TreeSet<>();\nset.add(30);\nset.add(10);\nset.add(20);\nset.add(10); // Duplicate\n\nSystem.out.println(set);`},
                    outputExample: {outputCode: `[10, 20, 30]`}
                }
            }, {
                title: 'addAll(Collection c)', definition: 'Adds all elements from another collection.', example: {
                    codeExample: {code: `TreeSet<Integer> set = new TreeSet<>();\nset.addAll(Arrays.asList(50, 20, 30, 20, 10));\n\nSystem.out.println(set);`},
                    outputExample: {outputCode: `[10, 20, 30, 50]`}
                }
            },
        ]
    }, {
        title: 'Search & Lookup Methods', example: {description: 'Assume', codeExample: {code: `TreeSet<Integer> set = new TreeSet<>();\nset.addAll(Arrays.asList(10, 20, 30, 40, 50));`}}, lists: [
            {
                title: 'contains(Object o)', definition: 'Checks whether an element exists.', 
                example: {codeExample: {code: `System.out.println(set.contains(30));`}, outputExample: {outputCode: `true`}}
            }, {
                title: 'ceiling(E e)', definition: 'Returns the smallest element ≥ given value.', 
                example: {codeExample: {code: `System.out.println(set.ceiling(25));`}, outputExample: {outputCode: `30`}}
            }, {
                title: 'floor(E e)', definition: 'Returns the greatest element ≤ given value.', 
                example: {codeExample: {code: `System.out.println(set.floor(25));`}, outputExample: {outputCode: `20`}}
            }, {
                title: 'higher(E e)', definition: 'Returns the smallest element > given value.', 
                example: {codeExample: {code: `System.out.println(set.higher(30));`}, outputExample: {outputCode: `40`}}
            }, {
                title: 'lower(E e)', definition: 'Returns the greatest element < given value.', 
                example: {codeExample: {code: `System.out.println(set.lower(30));`}, outputExample: {outputCode: `20`}}
            },
        ]
    }, {
        title: 'First and Last Element Methods', lists: [
            {
                title: 'first()', definition: 'Returns the smallest element.', 
                example: {codeExample: {code: `System.out.println(set.first());`}, outputExample: {outputCode: `10`}}
            }, {
                title: 'last()', definition: 'Returns the largest element.', 
                example: {codeExample: {code: `System.out.println(set.last());`}, outputExample: {outputCode: `50`}}
            }
        ]
    }, {
        title: 'Removal Methods', lists: [
            {
                title: 'remove(Object o)', definition: 'Removes a specified element.', 
                example: {codeExample: {code: `set.remove(30);\nSystem.out.println(set);`}, outputExample: {outputCode: `[10, 20, 40, 50]`}}
            }, {
                title: 'pollFirst()', definition: 'Retrieves and removes the first element.', 
                example: {codeExample: {code: `System.out.println(set.pollFirst());\nSystem.out.println(set);`}, outputExample: {outputCode: `10\n[20, 30, 40, 50]`}}
            }, {
                title: 'pollLast()', definition: 'Retrieves and removes the last element.', 
                example: {codeExample: {code: `System.out.println(set.pollLast());\nSystem.out.println(set);`}, outputExample: {outputCode: `50\n[10, 20, 30, 40]`}}
            }, {
                title: 'clear()', definition: 'Removes all elements.', 
                example: {codeExample: {code: `set.clear();\nSystem.out.println(set);`}, outputExample: {outputCode: `[]`}}
            }
        ]
    }, {
        title: 'Size & Status Methods', lists: [
            {
                title: 'size()', definition: 'Returns the number of elements.', 
                example: {codeExample: {code: `System.out.println(set.size());`}, outputExample: {outputCode: `5`}}
            }, {
                title: 'isEmpty()', definition: 'Checks whether the set is empty.', 
                example: {codeExample: {code: `System.out.println(set.isEmpty());`}, outputExample: {outputCode: `false`}}
            },
        ]
    }, {
        title: 'Iteration Methods', lists: [
            {
                title: 'iterator()', definition: 'Traverses elements in ascending order.', example: {
                    codeExample: {code: `Iterator<Integer> it = set.iterator();\n\nwhile(it.hasNext()) {\n    System.out.print(it.next() + " ");\n}`},
                    outputExample: {outputCode: `10 20 30 40 50`}
                }
            }, {
                title: 'descendingIterator()', definition: 'Traverses elements in descending order.', example: {
                    codeExample: {code: `Iterator<Integer> it = set.descendingIterator();\n\nwhile(it.hasNext()) {\n    System.out.print(it.next() + " ");\n}`},
                    outputExample: {outputCode: `50 40 30 20 10`}
                }
            },
        ]
    }, {
        title: 'View Methods (Subsets)', example: {description: 'Assume', codeExample: {code: `TreeSet<Integer> set = new TreeSet<>();\nset.addAll(Arrays.asList(10,20,30,40,50,60));`}}, lists: [
            {
                title: 'headSet(E toElement)', definition: 'Elements less than the specified element.', 
                example: {codeExample: {code: `System.out.println(set.headSet(40));`}, outputExample: {outputCode: `[10, 20, 30]`}}
            }, {
                title: 'tailSet(E fromElement)', definition: 'Elements greater than or equal to the specified element.', 
                example: {codeExample: {code: `System.out.println(set.tailSet(40));`}, outputExample: {outputCode: `[40, 50, 60]`}}
            }, {
                title: 'subSet(E fromElement, E toElement)', definition: 'Elements from fromElement (inclusive) to toElement (exclusive).', 
                example: {codeExample: {code: `System.out.println(set.subSet(20, 50));`}, outputExample: {outputCode: `[20, 30, 40]`}}
            }
        ]
    }, {
        title: 'Reverse Order Methods', lists: [
            {
                title: 'descendingSet()', definition: 'Returns a reverse-order view.', 
                example: {codeExample: {code: `System.out.println(set.descendingSet());`}, outputExample: {outputCode: `[60, 50, 40, 30, 20, 10]`}}
            },
        ]
    }, {
        title: 'Utility Methods', lists: [
            {
                title: 'clone()', definition: 'Creates a shallow copy.', 
                example: {codeExample: {code: `TreeSet<Integer> copy = (TreeSet<Integer>) set.clone();\n\nSystem.out.println(copy);`}, outputExample: {outputCode: `[10, 20, 30, 40, 50, 60]`}}
            }, {
                title: 'comparator()', definition: 'Returns the comparator used for sorting.', 
                example: {codeExample: {code: `System.out.println(set.comparator());`}, outputExample: {outputCode: `null`}, explanation: 'null means natural ordering is being used.'}
            }, {
                title: 'spliterator()', definition: 'Creates a Spliterator for parallel traversal.', 
                example: {codeExample: {code: `Spliterator<Integer> sp = set.spliterator();\n\nsp.forEachRemaining(System.out::println);`}, outputExample: {outputCode: `10\n20\n30\n40\n50\n60`}}
            }
        ]
    }, {
        title: 'Full Example',
        example: {
            codeExample: {code: `import java.util.*;\n
public class TreeSetDemo {
    public static void main(String[] args) {\n
        TreeSet<Integer> set = new TreeSet<>();\n
        set.add(50);\n        set.add(10);\n        set.add(30);\n        set.add(20);\n        set.add(40);\n
        System.out.println("TreeSet: " + set);\n        System.out.println("First: " + set.first());
        System.out.println("Last: " + set.last());\n        System.out.println("Ceiling(25): " + set.ceiling(25));
        System.out.println("Floor(25): " + set.floor(25));\n        System.out.println("Higher(30): " + set.higher(30));
        System.out.println("Lower(30): " + set.lower(30));\n        System.out.println("Descending: " + set.descendingSet());
    }
}`},
            outputExample: {outputCode: `TreeSet: [10, 20, 30, 40, 50]\nFirst: 10\nLast: 50\nCeiling(25): 30\nFloor(25): 20\nHigher(30): 40\nLower(30): 20\nDescending: [50, 40, 30, 20, 10]`}
        }
    }
]
