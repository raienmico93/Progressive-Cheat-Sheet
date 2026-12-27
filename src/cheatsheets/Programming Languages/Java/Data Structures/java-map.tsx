import { type Components } from "../../../../components/Documentation"

export const JavaMaps: Components[] = [
    {
        title: 'What is Map?', definitions: [
            `A Java Map is a fundamental data structure in the Java Collections Framework that stores data in key-value pairs, where each key is unique.`,
            `It is widely used for fast data lookups, caching, and mapping unique identifiers to objects.`
        ]
    },
]

export const JavaHashMap: Components[] = [
    {
        title: 'What is HashMap?', definitions: [
            `A Java HashMap is a data structure within the java.util package that implements the Map interface, storing data in unordered key-value pairs where every key must be unique.`,
            `It utilizes a technique called hashing to map keys to specific index buckets, allowing basic operations like retrieval and insertion to run in O(1) constant average time complexity.`
        ]
    }, {
        title: 'Constructors', lists: [
            {
                title: 'Default Constructor', definition: 'Creates an empty HashMap with a default initial capacity of 16 and a default load factor of 0.75 (75%).',
                example: {
                    syntax: {codeSyntax: `HashMap<K, V> map = new HashMap<>();`},
                    codeExample: {code: `HashMap<String, Integer> map = new HashMap<>();\n\nmap.put("Alice", 30);\nmap.put("Bob", 25);`},
                    explanations: [`The diamond operator <> infers the type (String and Integer) from the declaration.`, `It creates an array of 16 buckets. If you add more than 16 × 0.75 = 12 items, it will automatically resize and rehash.`]
                }
            }, {
                title: 'Initial Capacity Constructor', definition: 'Creates an empty HashMap with your specified initial capacity and the default load factor of 0.75.',
                example: {
                    syntax: {codeSyntax: `HashMap<K, V> map = new HashMap<>(int initialCapacity);`},
                    codeExample: {code: `HashMap<Integer, String> employeeMap = new HashMap<>(100);`},
                    explanations: [`Pre-allocating space for 100 entries`, `The map is initialized to hold up to 100 elements right from the start.`, `Java will internally round your requested capacity to the nearest power of 2 (in this case, 128).`]
                }
            }, {
                title: 'Custom Capacity & Load Factor Constructor', definition: 'Creates an empty HashMap with your specified initial capacity and a custom load factor.',
                example: {
                    syntax: {codeSyntax: `HashMap<K, V> map = new HashMap<>(int initialCapacity, float loadFactor);`},
                    codeExample: {code: `HashMap<String, String> cacheMap = new HashMap<>(64, 0.80f);`},
                    explanations: [`Capacity of 64, rehashing when 80% full`, `The map begins with 64 buckets. The loadFactor of 0.80 means the HashMap will resize itself when it is 80% full (after 51 entries are added).`,]
                }
            }, {
                title: 'Map Copy Constructor', definition: 'Creates a new HashMap containing all the mappings from the specified Map, using a default load factor of 0.75.',
                example: {
                    syntax: {codeSyntax: `HashMap<K, V> map = new HashMap<>();\nHashMap<K, V> hm = new HashMap<>(map);`},
                    codeExample: {code: `// Creating a populated source map\nMap<String, String> sourceMap = new HashMap<>();\nsourceMap.put("US", "Washington");\n\n// Copying the map\nHashMap<String, String> copiedMap = new HashMap<>(sourceMap);`},
                    explanations: [`The new copiedMap acts as an independent, shallow copy of sourceMap. Modifying copiedMap will not affect sourceMap.`,]
                }
            }
        ]
    }, {
        title: 'Insertion & Update Methods', lists: [
            {
                title: 'put(K key, V value)', definition: 'Adds a new key-value pair or updates an existing key.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\n\nmap.put(1, "John");\nmap.put(2, "Jane");\n\nSystem.out.println(map);`},
                    outputExample: {outputCode: `{1=John, 2=Jane}`}
                }
            }, {
                title: 'putAll(Map<? extends K, ? extends V> m)', definition: 'Copies all entries from another map.', example: {
                    codeExample: {code: `HashMap<Integer, String> map1 = new HashMap<>();\nmap1.put(1, "John");\n\nHashMap<Integer, String> map2 = new HashMap<>();\nmap2.put(2, "Jane");\n\nmap1.putAll(map2);\n\nSystem.out.println(map1);`},
                    outputExample: {outputCode: `{1=John, 2=Jane}`}
                }
            }, {
                title: 'compute(K key, BiFunction)', definition: 'Computes a new value based on the current value.', example: {
                    codeExample: {code: `HashMap<String, Integer> map = new HashMap<>();\nmap.put("Apple", 10);\n\nmap.compute("Apple", (k, v) -> v + 5);\n\nSystem.out.println(map);`},
                    outputExample: {outputCode: `{Apple=15}`}
                }
            }, {
                title: 'computeIfAbsent(K key, Function)', definition: 'Adds a value only if the key doesn\'t exist.', example: {
                    codeExample: {code: `HashMap<String, Integer> map = new HashMap<>();\n\nmap.computeIfAbsent("Banana", k -> 20);\nSystem.out.println(map);`},
                    outputExample: {outputCode: `{Banana=20}`}
                }
            }, {
                title: 'computeIfPresent(K key, BiFunction)', definition: 'Updates a value only if the key exists.', example: {
                    codeExample: {code: `HashMap<String, Integer> map = new HashMap<>();\nmap.put("Apple", 10);\n\nmap.computeIfPresent("Apple", (k, v) -> v * 2);\n\nSystem.out.println(map);`},
                    outputExample: {outputCode: `{Apple=20}`}
                }
            }, {
                title: 'merge(K key, V value, BiFunction)', definition: 'Adds a value if absent; otherwise merges it with the existing value.', example: {
                    codeExample: {code: `HashMap<String, Integer> map = new HashMap<>();\n\nmap.merge("Apple", 1, Integer::sum);\nmap.merge("Apple", 1, Integer::sum);\n\nSystem.out.println(map);`},
                    outputExample: {outputCode: `{Apple=2}`}, explanation: 'Useful for counting occurrences'
                }
            }
        ]
    }, {
        title: 'Retrieval Methods', lists: [
            {
                title: 'get(Object key)', definition: 'Gets the value associated with a key.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\nmap.put(1, "John");\n\nSystem.out.println(map.get(1));`},
                    outputExample: {outputCode: `John`}
                }
            }, {
                title: 'containsKey(Object key)', definition: 'Checks if a key exists.', 
                example: {codeExample: {code: `System.out.println(map.containsKey(1));`}, outputExample: {outputCode: `true`}}
            }, {
                title: 'containsValue(Object value)', definition: 'Checks if a value exists.', 
                example: {codeExample: {code: `System.out.println(map.containsValue("John"));`}, outputExample: {outputCode: `true`}}
            }
        ]
    }, {
        title: 'Removal Methods', lists: [
            {
                title: 'remove(Object key)', definition: 'Removes an entry by key.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\nmap.put(1, "John");\n\nmap.remove(1);\n\nSystem.out.println(map);`},
                    outputExample: {outputCode: `{}`}
                }
            }, {
                title: 'clear()', definition: 'Removes all entries.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\nmap.put(1, "John");\nmap.put(2, "Jane");\n\nmap.clear();\n\nSystem.out.println(map);`},
                    outputExample: {outputCode: `{}`}
                }
            },
        ]
    }, {
        title: 'Size & State Methods', lists: [
            {
                title: 'size()', definition: 'Returns the number of entries.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\nmap.put(1, "John");\nmap.put(2, "Jane");\n\nSystem.out.println(map.size());`},
                    outputExample: {outputCode: `2`}
                }
            }, {
                title: 'isEmpty()', definition: 'Checks whether the map is empty.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\n\nSystem.out.println(map.isEmpty());`},
                    outputExample: {outputCode: `true`}
                }
            }
        ]
    }, {
        title: 'Collection View Methods', lists: [
            {
                title: 'keySet()', definition: 'Returns all keys.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\nmap.put(1, "John");\nmap.put(2, "Jane");\n\nSystem.out.println(map.keySet());`},
                    outputExample: {outputCode: `[1, 2]`}
                }
            }, {
                title: 'values()', definition: 'Returns all values.', 
                example: {codeExample: {code: `System.out.println(map.values());`}, outputExample: {outputCode: `[John, Jane]`}}
            }, {
                title: 'entrySet()', definition: 'Returns all key-value pairs.', example: {
                    codeExample: {code: `for (Map.Entry<Integer, String> entry : map.entrySet()) {\n    System.out.println(entry.getKey() + " -> " + entry.getValue());\n}`},
                    outputExample: {outputCode: `1 -> John\n2 -> Jane`}
                }
            },
        ]
    }, {
        title: 'Object Utility Methods', lists: [
            {
                title: 'clone()', definition: 'Creates a shallow copy of the HashMap.', example: {
                    codeExample: {code: `HashMap<Integer, String> original = new HashMap<>();\noriginal.put(1, "John");\n\nHashMap<Integer, String> copy = (HashMap<Integer, String>) original.clone();\n\nSystem.out.println(copy);`},
                    outputExample: {outputCode: `{1=John}`}
                }
            },
        ]
    }, {
        title: 'Object Utility Methods (Inherited from java.util.AbstractMap)', 
        definition: 'These methods are inherited by HashMap from the AbstractMap class and are commonly used for comparing maps, generating hash codes, and displaying map contents.', lists: [
            {
                title: 'equals(Object o)', definition: 'Compares two maps for equality. Two maps are considered equal if they contain the same key-value pairs. The order of entries does not matter.', 
                examples: [
                    {
                        codeExample: {code: `HashMap<Integer, String> map1 = new HashMap<>();\nmap1.put(1, "John");\nmap1.put(2, "Jane");\n
HashMap<Integer, String> map2 = new HashMap<>();\nmap2.put(2, "Jane");\nmap2.put(1, "John");\n\nSystem.out.println(map1.equals(map2));`},
                        outputExample: {outputCode: `true`}
                    }, {
                        codeExample: {code: `map2.put(3, "Mike");\n\nSystem.out.println(map1.equals(map2));`},
                        outputExample: {outputCode: `false`} 
                    }
                ]
            }, {
                title: 'hashCode()', definition: 'Returns a hash code value for the map. Maps that are equal according to equals() must produce the same hash code.', example: {
                    codeExample: {code: `HashMap<Integer, String> map1 = new HashMap<>();\nmap1.put(1, "John");\nmap1.put(2, "Jane");\n
HashMap<Integer, String> map2 = new HashMap<>();\nmap2.put(2, "Jane");\nmap2.put(1, "John");\n\nSystem.out.println(map1.hashCode());\nSystem.out.println(map2.hashCode());`},
                    outputExample: {outputCode: `7175071\n7175071`},
                    explanation: 'Since the maps are equal, their hash codes are also equal.'
                }
            }, {
                title: 'toString()', definition: 'Returns a string representation of the map.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\nmap.put(1, "John");\nmap.put(2, "Jane");\n\nSystem.out.println(map.toString());`},
                    outputExample: {outputCode: `{1=John, 2=Jane}`}
                }
            }
        ]
    }, {
        title: 'Methods Inherited from the Map Interface', 
        definition: 'These methods are available in HashMap because it implements the Map interface. They provide convenient ways to iterate, retrieve default values, conditionally insert, remove, and update entries.', lists: [
            {
                title: 'equals(Object o)', definition: 'Checks whether two maps contain the same key-value pairs.', example: {
                    codeExample: {code: `HashMap<Integer, String> map1 = new HashMap<>();\nmap1.put(1, "John");\nmap1.put(2, "Jane");\n
HashMap<Integer, String> map2 = new HashMap<>();\nmap2.put(1, "John");\nmap2.put(2, "Jane");\n\nSystem.out.println(map1.equals(map2));`},
                    outputExample: {outputCode: `true`}
                }
            }, {
                title: 'hashCode()', definition: 'Returns a hash code value for the map.', 
                example: {codeExample: {code: `System.out.println(map1.hashCode());\nSystem.out.println(map2.hashCode());`}, outputExample: {outputCode: `7175071\n7175071`}}
            }, {
                title: 'forEach(BiConsumer<? super K, ? super V> action)', definition: 'Performs the specified action for every key-value pair.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\n\nmap.put(1, "John");\nmap.put(2, "Jane");\nmap.put(3, "Mike");\n\nmap.forEach((key, value) ->\n    System.out.println(key + " -> " + value));`},
                    outputExample: {outputCode: `1 -> John\n2 -> Jane\n3 -> Mike`}
                }
            }, {
                title: 'getOrDefault(Object key, V defaultValue)', definition: 'Returns the value for the specified key, or a default value if the key doesn\'t exist.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\n\nmap.put(1, "John");\n\nSystem.out.println(map.getOrDefault(1, "Unknown"));\nSystem.out.println(map.getOrDefault(2, "Unknown"));`},
                    outputExample: {outputCode: `John\nUnknown`}
                }
            }, {
                title: 'putIfAbsent(K key, V value)', definition: 'Adds a key-value pair only if the key is not already present.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\n\nmap.put(1, "John");\n\nmap.putIfAbsent(1, "Jane");\nmap.putIfAbsent(2, "Mike");\n\nSystem.out.println(map);`},
                    outputExample: {outputCode: `{1=John, 2=Mike}`},
                    explanations: ['Key 1 already exists → not replaced.', 'Key 2 doesn\'t exist → inserted.']
                }
            }, {
                title: 'remove(Object key, Object value)', definition: 'Removes an entry only if both the key and value match.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\n\nmap.put(1, "John");\n\nSystem.out.println(map.remove(1, "Jane"));\nSystem.out.println(map.remove(1, "John"));\n\nSystem.out.println(map);`},
                    outputExample: {outputCode: `false\ntrue\n{}`}
                }
            }, {
                title: 'replace(K key, V value)', definition: 'Replaces the value only if the key exists.', example: {
                    codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\n\nmap.put(1, "John");\n\nmap.replace(1, "Jane");\n\nSystem.out.println(map);`},
                    outputExample: {outputCode: `{1=Jane}`}
                }
            }, {
                title: 'replace(K key, V oldValue, V newValue)', definition: 'Replaces the value only if the current value matches the expected value.', 
                examples: [
                    {
                        codeExample: {code: `HashMap<Integer, String> map = new HashMap<>();\n\nmap.put(1, "John");\n\nboolean updated = map.replace(1, "John", "Jane");\n\nSystem.out.println(updated);\nSystem.out.println(map);`},
                        outputExample: {outputCode: `true\n{1=Jane}`}
                    }, {
                        description: 'Failed Replacement Example', codeExample: {code: `boolean updated = map.replace(1, "Mike", "David");\n\nSystem.out.println(updated);`}, outputExample: {outputCode: `false`},
                        explanation: 'Because the current value is not "Mike".'
                    }
                ]
            }, {
                title: 'replaceAll(BiFunction<? super K, ? super V, ? extends V> function)', definition: 'Replaces every value in the map using a function.', example: {
                    codeExample: {code: `HashMap<String, Integer> scores = new HashMap<>();\n\nscores.put("John", 80);\nscores.put("Jane", 90);\nscores.put("Mike", 70);\n\nscores.replaceAll((name, score) -> score + 5);\n\nSystem.out.println(scores);`},
                    outputExample: {outputCode: `{John=85, Jane=95, Mike=75}`}
                }
            }
        ]
    }
]

export const JavaLinkedHashMap: Components[] = [
    {
        title: 'What is LinkedHashMap?', definitions: [
            `A Java LinkedHashMap is a hash table and doubly-linked list implementation of the Map interface.`,
            `It stores unique key-value pairs while maintaining the exact order in which the elements were inserted, guaranteeing predictable iteration.`
        ]
    }, {
        title: 'Constructors', lists: [
            {
                title: 'Default No-Argument Constructor', definition: 'Creates an empty LinkedHashMap instance with a default initial capacity (16) and a default load factor (0.75). It maintains insertion order.', example: {
                    syntax: {codeSyntax: `LinkedHashMap<K, V> map = new LinkedHashMap<>();`},
                    codeExample: {code: `LinkedHashMap<Integer, String> map = new LinkedHashMap<>();\n\nmap.put(1, "Apple");\nmap.put(2, "Banana");`},
                    explanations: [`Use this for standard maps where data volume is small or unknown.`, `Memory is allocated automatically as elements are added.`, `Order of output will strictly match the order of put operations.`]
                }
            }, {
                title: 'Constructor with Initial Capacity', definition: 'Creates an empty LinkedHashMap with a specified initial capacity and the default load factor (0.75). It maintains insertion order.', example: {
                    syntax: {codeSyntax: `LinkedHashMap<K, V> map = new LinkedHashMap<>(int expectedSize);`},
                    codeExample: {code: `LinkedHashMap<Integer, String> map = new LinkedHashMap<>(30);\n\nmap.put(10, "Red");\nmap.put(20, "Blue");`},
                    explanations: [`Capacity is the number of buckets in the hash table.`,`Use this when you know roughly how many items the map will hold.`,`It prevents expensive internal resizing operations when the map grows.`]
                }
            }, {
                title: 'Constructor with Capacity and Load Factor', definition: 'Creates an empty LinkedHashMap with a specified initial capacity and a custom load factor. It maintains insertion order.', example: {
                    syntax: {codeSyntax: `LinkedHashMap<K, V> map = new LinkedHashMap<>(int capacity, float loadFactor);`},
                    codeExample: {code: `LinkedHashMap<String, Integer> map = new LinkedHashMap<>(50, 0.6f);\n\nmap.put("Java", 17);`},
                    explanations: [
                        `Load factor determines when the map doubles its capacity (e.g., 0.60 means resize at 60% full).`,
                        `Lower load factor reduces hash collisions but consumes more memory.`,
                        `Higher load factor saves memory but increases lookup time.`
                    ]
                }
            }, {
                title: 'Constructor with Capacity, Load Factor, and Access Order', definition: 'Creates an empty LinkedHashMap with a specified capacity, load factor, and ordering mode.', example: {
                    syntax: {codeSyntax: `LinkedHashMap<K, V> map = new LinkedHashMap<>(int capacity, float loadFactor, boolean accessOrder);`},
                    codeExample: {code: `LinkedHashMap<String, String> map = new LinkedHashMap<>(16, 0.75f, true);\n\nmap.put("A", "Alpha");\nmap.put("B", "Beta");\n\n// Accessing "A" moves it to the end of the map\nmap.get("A"); `},
                    explanations: [
                        `The final boolean argument sets the ordering mode.false maintains insertion-order.`,
                        `true maintains access-order (from least-recently accessed to most-recently accessed).`,
                        `This constructor is essential for building LRU (Least Recently Used) Caches.`
                    ]
                }
            }, {
                title: 'Constructor Initialized with an Existing Map', definition: 'Creates a LinkedHashMap initialized with the elements of the specified map. It maintains the insertion order of the original map\'s elements.', example: {
                    syntax: {codeSyntax: `LinkedHashMap<K, V> map = new LinkedHashMap<>(Map<? extends K, ? extends V> t));`},
                    codeExample: {code: `Map<Integer, String> regularMap = Map.of(1, "One", 2, "Two");\n\nLinkedHashMap<Integer, String> linkedMap = new LinkedHashMap<>(regularMap);`},
                    explanations: [
                        `Automatically sets a capacity sufficient to hold the existing map's elements.`,
                        `Uses the default load factor of 0.75.Useful for converting unordered maps (like HashMap) into an ordered structure.`,
                    ]
                }
            },
        ]
    }, {
        title: 'Adding and Updating Elements', lists: [
            {
                title: 'put(K key, V value)', definition: 'Adds a new key-value pair or updates the value if the key already exists.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\n\nstudents.put(1, "John");\nstudents.put(2, "Mary");\nstudents.put(1, "James"); // Updates key 1\n\nSystem.out.println(students);`},
                    outputExample: {outputCode: `{1=James, 2=Mary}`}
                }
            }
        ]
    }, {
        title: 'Retrieving Elements', lists: [
            {
                title: 'get(Object key)', definition: 'Returns the value associated with the specified key. Returns null if the key does not exist.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\n\nstudents.put(1, "John");\nstudents.put(2, "Mary");\n\nSystem.out.println(students.get(2));`},
                    outputExample: {outputCode: `Mary`}
                }
            }, {
                title: 'getOrDefault(Object key, V defaultValue)', definition: 'Returns the value associated with the key. If the key is not found, returns the specified default value.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\nstudents.put(1, "John");\n\nSystem.out.println(students.getOrDefault(2, "Not Found"));`},
                    outputExample: {outputCode: `Not Found`}
                }
            },
        ]
    }, {
        title: 'Removing Elements', lists: [
            {
                title: 'remove(Object key)', definition: 'Removes the key-value pair associated with the specified key.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\nstudents.put(1, "John");\nstudents.put(2, "Mary");\n\nstudents.remove(1);\n\nSystem.out.println(students);`},
                    outputExample: {outputCode: `{2=Mary}`}
                }
            }, {
                title: 'clear()', definition: 'Removes all key-value pairs from the map.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\nstudents.put(1, "John");\nstudents.put(2, "Mary");\n\nstudents.clear();\n\nSystem.out.println(students);`},
                    outputExample: {outputCode: `{}`}
                }
            },
        ]
    }, {
        title: 'Checking Contents', lists: [
            {
                title: 'containsKey(Object key)', definition: 'Checks whether the specified key exists in the map.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\nstudents.put(1, "John");\n\nSystem.out.println(students.containsKey(1));`},
                    outputExample: {outputCode: `true`}
                }
            }, {
                title: 'containsValue(Object value)', definition: 'Checks whether the specified value exists in the map.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\nstudents.put(1, "John");\nstudents.put(2, "Mary");\n\nSystem.out.println(students.containsValue("Mary"));`},
                    outputExample: {outputCode: `true`}
                }
            }, {
                title: 'isEmpty()', definition: 'Checks whether the map contains any elements.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\n\nSystem.out.println(students.isEmpty());`},
                    outputExample: {outputCode: `true`}
                }
            },
        ]
    }, {
        title: 'Getting Collection Information', lists: [
            {
                title: 'size()', definition: 'Returns the number of key-value pairs in the map.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\nstudents.put(1, "John");\nstudents.put(2, "Mary");\n\nSystem.out.println(students.size());`},
                    outputExample: {outputCode: `2`}
                }
            },
        ]
    }, {
        title: 'Retrieving Keys, Values, and Entries', lists: [
            {
                title: 'keySet()', definition: 'Returns all keys as a Set.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\nstudents.put(1, "John");\nstudents.put(2, "Mary");\n\nSystem.out.println(students.keySet());`},
                    outputExample: {outputCode: `[1, 2]`}
                }
            }, {
                title: 'values()', definition: 'Returns all values as a Collection.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\nstudents.put(1, "John");\nstudents.put(2, "Mary");\n\nSystem.out.println(students.values());`},
                    outputExample: {outputCode: `[John, Mary]`}
                }
            }, {
                title: 'entrySet()', definition: 'Returns all key-value pairs as a set of entries.', example: {
                    codeExample: {code: `LinkedHashMap<Integer, String> students = new LinkedHashMap<>();\n\nstudents.put(1, "John");\nstudents.put(2, "Mary");\n
for (Map.Entry<Integer, String> entry : students.entrySet()) {\n    System.out.println(entry.getKey() + " = " + entry.getValue());\n}`},
                    outputExample: {outputCode: `1 = John\n2 = Mary`}
                }
            },
        ]
    }
]

export const JavaTreeMap: Components[] = [
    {
        title: 'What is TreeMap?', definitions: [
            `A Java TreeMap is a map implementation that stores key-value pairs in a sorted, tree-based structure.`,
            `Keys are automatically sorted in ascending order (or via a custom comparator) using a Red-Black Tree.`,
            `It provides \(O(log n)\) time cost for containsKey, get, put, and remove operations.`
        ]
    }, {
        title: 'Constructors', lists: [
            {
                title: 'Default', definition: 'Creates an empty TreeMap that sorts its keys in their natural ascending order. Keys must implement the Comparable interface.', example: {
                    syntax: {codeSyntax: `TreeMap<K, V> treeMap = new TreeMap<>();`},
                    codeExample: {code: `TreeMap<Integer, String> naturalMap = new TreeMap<>();\n\nnaturalMap.put(3, "Three");\nnaturalMap.put(1, "One");\nnaturalMap.put(2, "Two");`},
                    explanation: `The map automatically rearranges the entries by comparing the integer keys numerically.`
                }
            }, {
                title: 'Comparator', definition: 'Creates an empty TreeMap that sorts its keys based on a custom, user-defined rule provided by a Comparator.', example: {
                    syntax: {codeSyntax: `TreeMap<K, V> treeMap = new TreeMap<>(Comparator<? super K> comparator);`},
                    codeExample: {code: `TreeMap<Integer, String> customMap = new TreeMap<>(Comparator.reverseOrder());\n\ncustomMap.put(1, "One");\ncustomMap.put(3, "Three");\ncustomMap.put(2, "Two");`},
                    explanations: [`Instead of using natural ascending order, the map relies on the provided Comparator.`, `reverseOrder() to sort keys in descending order.`]
                }
            }, {
                title: 'Map Copy', definition: 'Creates a new TreeMap containing the elements of a standard map (like a HashMap), sorting the entries by their natural ascending order.', example: {
                    syntax: {codeSyntax: `TreeMap<K, V> treeMap = new TreeMap<>(Map<? extends K, ? extends V> m);`},
                    codeExample: {code: `HashMap<String, Integer> hashMap = new HashMap<>();\n\nhashMap.put("B", 2);\nhashMap.put("A", 1);\n\nTreeMap<String, Integer> copiedMap = new TreeMap<>(hashMap);`},
                    explanation: `The unsorted key-value pairs from the HashMap are transferred into the TreeMap, which immediately sorts the string keys alphabetically.`, 
                }
            }, {
                title: 'SortedMap Copy', definition: 'Creates a new TreeMap containing the elements of an existing SortedMap. It retains the same mappings and ordering as the source map.', example: {
                    syntax: {codeSyntax: `TreeMap<K, V> treeMap = new TreeMap<>(SortedMap<K, ? extends V> sm);`},
                    codeExample: {code: `SortedMap<String, String> originalMap = new TreeMap<>(Comparator.reverseOrder());\n\noriginalMap.put("X", "Xray");\noriginalMap.put("Y", "Yankee");\n\nTreeMap<String, String> copiedSortedMap = new TreeMap<>(originalMap);`},
                    explanation: `Because the source map was defined with a reverse-order Comparator, the new TreeMap automatically inherits both the items and the descending sorting rule.`
                }
            }
        ]
    }, {
        title: 'Basic Operations', lists: [
            {
                title: 'put(Object key, Object value)', definition: 'Inserts a key-value pair into the TreeMap.', example: {
                    codeExample: {code: `import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        TreeMap<Integer, String> students = new TreeMap<>();\n\n        students.put(103, "John");\n        students.put(101, "Mary");\n        students.put(102, "Peter");\n\n        System.out.println(students);
    }
}`},
                    outputExample: {outputCode: `{101=Mary, 102=Peter, 103=John}`}
                }
            }, {
                title: 'get(Object key)', definition: 'Returns the value associated with the specified key.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\n\nSystem.out.println(students.get(102));`},
                    outputExample: {outputCode: `Peter`}
                }
            }, {
                title: 'remove(Object key)', definition: 'Removes the specified key and its value.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\n\nstudents.remove(101);\n\nSystem.out.println(students);`},
                    outputExample: {outputCode: `{102=Peter}`}
                }
            }, {
                title: 'clear()', definition: 'Removes all mappings from the TreeMap.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\n\nstudents.clear();\n\nSystem.out.println(students);`},
                    outputExample: {outputCode: `{}`}
                }
            }
        ]
    }, {
        title: 'Searching and Validation Methods', lists: [
            {
                title: 'containsKey(Object key)', definition: 'Checks whether a specific key exists.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\n\nSystem.out.println(students.containsKey(101));`},
                    outputExample: {outputCode: `true`}
                }
            }, {
                title: 'containsValue(Object value)', definition: 'Checks whether a specific value exists.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\n\nSystem.out.println(students.containsValue("Peter"));`},
                    outputExample: {outputCode: `true`}
                }
            }
        ]
    }, {
        title: 'Size and Copy Operations', lists: [
            {
                title: 'size()', definition: 'Returns the number of key-value pairs.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\nstudents.put(103, "John");\n\nSystem.out.println(students.size());`},
                    outputExample: {outputCode: `3`}
                }
            }, {
                title: 'clone()', definition: 'Creates a shallow copy of the TreeMap.', example: {
                    codeExample: {code: `TreeMap<Integer, String> original = new TreeMap<>();\n\noriginal.put(101, "Mary");\noriginal.put(102, "Peter");\n\nTreeMap<Integer, String> copy = (TreeMap<Integer, String>) original.clone();\n\nSystem.out.println(copy);`},
                    outputExample: {outputCode: `{101=Mary, 102=Peter}`}
                }
            }, {
                title: 'putAll(Map map)', definition: 'Copies all mappings from another map.', example: {
                    codeExample: {code: `TreeMap<Integer, String> map1 = new TreeMap<>();\nmap1.put(101, "Mary");\nmap1.put(102, "Peter");\n\nTreeMap<Integer, String> map2 = new TreeMap<>();\nmap2.putAll(map1);\n\nSystem.out.println(map2);`},
                    outputExample: {outputCode: `{101=Mary, 102=Peter}`}
                }
            },
        ]
    }, {
        title: 'Accessing Keys and Values', lists: [
            {
                title: 'keySet()', definition: 'Returns all keys as a Set.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\n\nSystem.out.println(students.keySet());`},
                    outputExample: {outputCode: `[101, 102]`}
                }
            }, {
                title: 'values()', definition: 'Returns all values as a Collection.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\n\nSystem.out.println(students.values());`},
                    outputExample: {outputCode: `[Mary, Peter]`}
                }
            }, {
                title: 'entrySet()', definition: 'Returns all key-value mappings.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\n\nfor(var entry : students.entrySet()) {\n    System.out.println(entry.getKey() + " = " + entry.getValue());\n}`},
                    outputExample: {outputCode: `101 = Mary\n102 = Peter`}
                }
            },
        ]
    }, {
        title: 'Sorted Map Methods', lists: [
            {
                title: 'firstKey()', definition: 'Returns the lowest key in the map.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(103, "John");\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\n\nSystem.out.println(students.firstKey());`},
                    outputExample: {outputCode: `101`}
                }
            }, {
                title: 'lastKey()', definition: 'Returns the highest key in the map.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(103, "John");\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\n\nSystem.out.println(students.lastKey());`},
                    outputExample: {outputCode: `103`}
                }
            },
        ]
    }, {
        title: 'Range View Methods', lists: [
            {
                title: 'headMap(Object key_value)', definition: 'Returns keys that are strictly less than the specified key.', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\nstudents.put(103, "John");\nstudents.put(104, "David");\n\nSystem.out.println(students.headMap(103));`},
                    outputExample: {outputCode: `{101=Mary, 102=Peter}`}
                }
            }, {
                title: 'subMap(K startKey, K endKey)', definition: 'Returns a portion of the map from startKey (inclusive) to endKey (exclusive).', example: {
                    codeExample: {code: `TreeMap<Integer, String> students = new TreeMap<>();\n\nstudents.put(101, "Mary");\nstudents.put(102, "Peter");\nstudents.put(103, "John");\nstudents.put(104, "David");\n\nSystem.out.println(students.subMap(102, 104));`},
                    outputExample: {outputCode: `{102=Peter, 103=John}`}
                }
            },
        ]
    }, {
        title: 'Complete Example', example: {
            codeExample: {
                code: `import java.util.TreeMap;\n
public class TreeMapDemo {
    public static void main(String[] args) {\n
        TreeMap<Integer, String> students = new TreeMap<>();\n
        students.put(103, "John");\n        students.put(101, "Mary");\n        students.put(102, "Peter");\n        students.put(104, "David");\n
        System.out.println("TreeMap: " + students);\n        System.out.println("First Key: " + students.firstKey());
        System.out.println("Last Key: " + students.lastKey());\n        System.out.println("Get 102: " + students.get(102));
        System.out.println("Contains Key 103: " + students.containsKey(103));\n        System.out.println("Size: " + students.size());\n
        System.out.println("HeadMap(103): " + students.headMap(103));\n
        System.out.println("SubMap(102,104): " + students.subMap(102,104));\n
        System.out.println("Keys: " + students.keySet());\n        System.out.println("Values: " + students.values());\n
        students.remove(104);\n\n        System.out.println("After Removal: " + students);
    }
}`
            }
        }
    }
]

export const JavaHashTable: Components[] = [
    {
        title: 'What is HashTable?', definitions: [
            `A Java Hashtable is a legacy data structure that stores data as key-value pairs.`,
            `It computes an index using a key's hash code to securely store and retrieve items.`,
            `It is strictly synchronized (thread-safe) and does not allow null keys or values.`
        ]
    },  {
        title: 'Constructors', lists: [
            {
                title: 'Default No-Argument Constructor', definition: 'Creates an empty HashTable instance with a default initial capacity (16) and a default load factor (0.75). It maintains insertion order.', example: {
                    syntax: {codeSyntax: `HashTable<K, V> map = new HashTable<>();`},
                    codeExample: {code: `HashTable<Integer, String> map = new HashTable<>();\n\nmap.put(1, "Apple");\nmap.put(2, "Banana");`},
                    explanations: [`Use this for standard maps where data volume is small or unknown.`, `Memory is allocated automatically as elements are added.`, `Order of output will strictly match the order of put operations.`]
                }
            }, {
                title: 'Constructor with Initial Capacity', definition: 'Creates an empty HashTable with a specified initial capacity and the default load factor (0.75). It maintains insertion order.', example: {
                    syntax: {codeSyntax: `HashTable<K, V> map = new HashTable<>(int expectedSize);`},
                    codeExample: {code: `HashTable<Integer, String> map = new HashTable<>(30);\n\nmap.put(10, "Red");\nmap.put(20, "Blue");`},
                    explanations: [`Capacity is the number of buckets in the hash table.`,`Use this when you know roughly how many items the map will hold.`,`It prevents expensive internal resizing operations when the map grows.`]
                }
            }, {
                title: 'Constructor with Capacity and Load Factor', definition: 'Creates an empty HashTable with a specified initial capacity and a custom load factor. It maintains insertion order.', example: {
                    syntax: {codeSyntax: `HashTable<K, V> map = new HashTable<>(int capacity, float loadFactor);`},
                    codeExample: {code: `HashTable<String, Integer> map = new HashTable<>(50, 0.6f);\n\nmap.put("Java", 17);`},
                    explanations: [
                        `Load factor determines when the map doubles its capacity (e.g., 0.60 means resize at 60% full).`,
                        `Lower load factor reduces hash collisions but consumes more memory.`,
                        `Higher load factor saves memory but increases lookup time.`
                    ]
                }
            }, {
                title: 'Constructor Initialized with an Existing Map', definition: 'Creates a HashTable initialized with the elements of the specified map. It maintains the insertion order of the original map\'s elements.', example: {
                    syntax: {codeSyntax: `HashTable<K, V> map = new HashTable<>(Map<? extends K, ? extends V> t));`},
                    codeExample: {code: `Map<Integer, String> regularMap = Map.of(1, "One", 2, "Two");\n\nHashTable<Integer, String> hashTable = new HashTable<>(regularMap);`},
                    explanations: [
                        `Automatically sets a capacity sufficient to hold the existing map's elements.`,
                        `Uses the default load factor of 0.75.Useful for converting unordered maps (like HashMap) into an ordered structure.`,
                    ]
                }
            },
        ]
    }, {
        title: 'Basic CRUD Operations', lists: [
            {
                title: 'put(K key, V value)', definition: 'Adds a key-value pair to the Hashtable.', example: {
                    codeExample: {code: `import java.util.Hashtable;\n
public class Main {
    public static void main(String[] args) {
        Hashtable<Integer, String> students = new Hashtable<>();\n\n        students.put(101, "John");\n        students.put(102, "Mary");\n\n        System.out.println(students);
    }
}`},
                    outputExample: {outputCode: `{102=Mary, 101=John}`}
                }
            }, {
                title: 'get(Object key)', definition: 'Retrieves the value associated with the specified key.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nSystem.out.println(students.get(101));`},
                    outputExample: {outputCode: `John`}
                }
            }, {
                title: 'remove(Object key)', definition: 'Removes a key-value mapping.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nstudents.remove(101);\n\nSystem.out.println(students);`},
                    outputExample: {outputCode: `{102=Mary}`}
                }
            }, {
                title: 'clear()', definition: 'Removes all entries from the Hashtable.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nstudents.clear();\n\nSystem.out.println(students);`},
                    outputExample: {outputCode: `{}`}
                }
            }
        ]
    }, {
        title: 'Searching and Validation Methods', lists: [
            {
                title: 'containsKey(Object key)', definition: 'Checks whether a key exists.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(101, "John");\n\nSystem.out.println(students.containsKey(101));`},
                    outputExample: {outputCode: `true`}
                }
            }, {
                title: 'containsValue(Object value)', definition: 'Checks whether a value exists.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nSystem.out.println(students.containsValue("Mary"));`},
                    outputExample: {outputCode: `true`}
                }
            }, {
                title: 'contains(Object value)', definition: 'Legacy method that checks whether a value exists.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(101, "John");\n\nSystem.out.println(students.contains("John"));`},
                    outputExample: {outputCode: `true`}
                }
            }, {
                title: 'isEmpty()', definition: 'Checks whether the Hashtable contains any entries.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nSystem.out.println(students.isEmpty());`},
                    outputExample: {outputCode: `true`}
                }
            }
        ]
    }, {
        title: 'Size and Copy Operations', lists: [
            {
                title: 'size()', definition: 'Returns the number of entries.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nSystem.out.println(students.size());`},
                    outputExample: {outputCode: `2`}
                }
            }, {
                title: 'clone()', definition: 'Creates a shallow copy of the Hashtable.', example: {
                    codeExample: {code: `Hashtable<Integer, String> original = new Hashtable<>();\noriginal.put(101, "John");\noriginal.put(102, "Mary");\n\nHashtable<Integer, String> copy = (Hashtable<Integer, String>) original.clone();\n\nSystem.out.println(copy);`},
                    outputExample: {outputCode: `{102=Mary, 101=John}`}
                }
            }, {
                title: 'putAll(Map<? extends K, ? extends V> t)', definition: 'Copies all mappings from another map.', example: {
                    codeExample: {code: `Hashtable<Integer, String> source = new Hashtable<>();\nsource.put(101, "John");\nsource.put(102, "Mary");\n\nHashtable<Integer, String> destination = new Hashtable<>();\n\ndestination.putAll(source);\n\nSystem.out.println(destination);`},
                    outputExample: {outputCode: `{102=Mary, 101=John}`}
                }
            },
        ]
    }, {
        title: 'Collection View Methods', lists: [
            {
                title: 'keySet()', definition: 'Returns all keys as a Set.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nSystem.out.println(students.keySet());`},
                    outputExample: {outputCode: `[102, 101]`}
                }
            }, {
                title: 'values()', definition: 'Returns all values as a Collection.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nSystem.out.println(students.values());`},
                    outputExample: {outputCode: `[Mary, John]`}
                }
            }, {
                title: 'entrySet()', definition: 'Returns all key-value mappings.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nfor(var entry : students.entrySet()) {\n    System.out.println(entry.getKey() + " = " + entry.getValue());\n}`},
                    outputExample: {outputCode: `102 = Mary\n101 = John`}
                }
            },
        ]
    }, {
        title: 'Enumeration Methods', lists: [
            {
                title: 'keys()', definition: 'Returns an Enumeration of keys.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nEnumeration<Integer> keys = students.keys();\n\nwhile(keys.hasMoreElements()) {\n    System.out.println(keys.nextElement());\n}`},
                    outputExample: {outputCode: `102\n101`}
                }
            }, {
                title: 'elements()', definition: 'Returns an Enumeration of values.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nEnumeration<String> values = students.elements();\n\nwhile(values.hasMoreElements()) {\n    System.out.println(values.nextElement());\n}`},
                    outputExample: {outputCode: `Mary\nJohn`}
                }
            }
        ]
    }, {
        title: 'Compute Methods (Java 8+)', lists: [
            {
                title: 'compute(K key, BiFunction remappingFunction)', definition: 'Calculates a new value for a key.', example: {
                    codeExample: {code: `Hashtable<String, Integer> marks = new Hashtable<>();\n\nmarks.put("Math", 80);\n\nmarks.compute("Math", (k, v) -> v + 10);\n\nSystem.out.println(marks);`},
                    outputExample: {outputCode: `{Math=90}`}
                }
            }, {
                title: 'computeIfAbsent(K key, Function mappingFunction)', definition: 'Computes a value only if the key is absent.', example: {
                    codeExample: {code: `Hashtable<String, Integer> marks = new Hashtable<>();\n\nmarks.computeIfAbsent("Science", k -> 75);\n\nSystem.out.println(marks);`},
                    outputExample: {outputCode: `{Science=75}`}
                }
            }, {
                title: 'computeIfPresent(K key, BiFunction remappingFunction)', definition: 'Computes a value only if the key exists.', example: {
                    codeExample: {code: `Hashtable<String, Integer> marks = new Hashtable<>();\n\nmarks.put("Math", 80);\n\nmarks.computeIfPresent("Math", (k, v) -> v + 5);\n\nSystem.out.println(marks);`},
                    outputExample: {outputCode: `{Math=85}`}
                }
            }, {
                title: 'merge(K key, V value, BiFunction remappingFunction)', definition: 'Combines existing and new values.', example: {
                    codeExample: {code: `Hashtable<String, Integer> sales = new Hashtable<>();\n\nsales.put("Laptop", 5);\n\nsales.merge("Laptop", 3, (oldVal, newVal) -> oldVal + newVal);\n\nSystem.out.println(sales);`},
                    outputExample: {outputCode: `{Laptop=8}`}
                }
            }
        ]
    }, {
        title: 'Utility Methods', lists: [
            {
                title: 'equals(Object o)', definition: 'Checks whether two Hashtables contain the same mappings.', example: {
                    codeExample: {code: `Hashtable<Integer, String> map1 = new Hashtable<>();\nHashtable<Integer, String> map2 = new Hashtable<>();\n\nmap1.put(1, "A");\nmap2.put(1, "A");\n\nSystem.out.println(map1.equals(map2));`},
                    outputExample: {outputCode: `true`}
                }
            }, {
                title: 'hashCode()', definition: 'Returns the hash code value of the Hashtable.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(1, "John");\n\nSystem.out.println(students.hashCode());`},
                    outputExample: {description: 'Possible Output', outputCode: `2314576`}
                }
            }, {
                title: 'toString()', definition: 'Returns a string representation of the Hashtable.', example: {
                    codeExample: {code: `Hashtable<Integer, String> students = new Hashtable<>();\n\nstudents.put(101, "John");\nstudents.put(102, "Mary");\n\nSystem.out.println(students.toString());`},
                    outputExample: {outputCode: `{102=Mary, 101=John}`}
                }
            }, {
                title: 'rehash()', definition: 'Increases the internal capacity and reorganizes entries for better performance.', example: {
                    codeExample: {code: `import java.util.*;\n\nclass MyHashtable<K, V> extends Hashtable<K, V> {\n    public void triggerRehash() {\n        rehash();\n    }\n}\n
public class Main {\n    public static void main(String[] args) {\n        MyHashtable<Integer, String> table = new MyHashtable<>();\n\n        table.put(1, "A");\n        table.put(2, "B");\n\n        table.triggerRehash();\n\n        System.out.println(table);\n    }\n}`},
                    outputExample: {outputCode: `{2=B, 1=A}`},
                    explanation: 'rehash() is a protected method and is normally invoked automatically by Hashtable when needed.'
                }
            }
        ]
    }, {
        title: 'Java Map Interface Methods (with Examples)', lists: [
            {
                title: 'forEach(BiConsumer<? super K, ? super V> action)', definition: 'Performs the given action for every key-value pair in the map.', example: {
                    codeExample: {code: `Map<Integer, String> students = new HashMap<>();\nstudents.put(1, "Alice");\nstudents.put(2, "Bob");\n\nstudents.forEach((id, name) ->\n    System.out.println(id + " : " + name)\n);`},
                    outputExample: {outputCode: `1 : Alice\n2 : Bob`}
                }
            }, {
                title: 'getOrDefault(Object key, V defaultValue)', definition: 'Returns the value associated with the specified key. If the key does not exist, returns the provided default value.', example: {
                    codeExample: {code: `Map<String, Integer> scores = new HashMap<>();\nscores.put("John", 90);\n\nint score1 = scores.getOrDefault("John", 0);\nint score2 = scores.getOrDefault("Mike", 0);\n\nSystem.out.println(score1);\nSystem.out.println(score2);`},
                    outputExample: {outputCode: `90\n0`}, explanation: 'Avoids checking if a key exists before retrieving a value.'
                }
            }, {
                title: 'putIfAbsent(K key, V value)', definition: 'Adds a key-value pair only if the key is not already present (or mapped to null).', example: {
                    codeExample: {code: `Map<String, String> users = new HashMap<>();\nusers.put("admin", "1234");\nusers.putIfAbsent("admin", "5678");\nusers.putIfAbsent("guest", "0000");\n\nSystem.out.println(users);`},
                    outputExample: {outputCode: `{admin=1234, guest=0000}`}
                }
            }, {
                title: 'remove(Object key, Object value)', definition: 'Removes an entry only if both the key and value match.', example: {
                    codeExample: {code: `Map<String, Integer> inventory = new HashMap<>();\n\ninventory.put("Laptop", 10);\n\nboolean removed1 = inventory.remove("Laptop", 10);\nboolean removed2 = inventory.remove("Laptop", 5);\n\nSystem.out.println(removed1);\nSystem.out.println(removed2);`},
                    outputExample: {outputCode: `true\nfalse`}
                }
            }, {
                title: 'replace(K key, V value)', definition: 'Replaces the value of a key only if the key already exists.', example: {
                    codeExample: {code: `Map<String, Integer> prices = new HashMap<>();\n\nprices.put("Book", 100);\n\nprices.replace("Book", 120);\nprices.replace("Pen", 20);\n\nSystem.out.println(prices);`},
                    outputExample: {outputCode: `{Book=120}`}
                }
            }, {
                title: 'replace(K key, V oldValue, V newValue)', definition: 'Replaces a value only if the current value matches the specified old value.', example: {
                    codeExample: {code: `Map<String, Integer> stock = new HashMap<>();\n\nstock.put("Phone", 50);\n\nboolean result1 = stock.replace("Phone", 50, 75);\nboolean result2 = stock.replace("Phone", 50, 100);\n\nSystem.out.println(result1);\nSystem.out.println(result2);\nSystem.out.println(stock);`},
                    outputExample: {outputCode: `true\nfalse\n{Phone=75}`}
                }
            }, {
                title: 'replaceAll(BiFunction<? super K, ? super V, ? extends V> function)', definition: 'Updates every value in the map using a specified function.', example: {
                    codeExample: {code: `Map<String, Integer> salaries = new HashMap<>();\n\nsalaries.put("Alice", 5000);\nsalaries.put("Bob", 6000);\n\nsalaries.replaceAll((name, salary) -> salary + 1000);\n\nSystem.out.println(salaries);`},
                    outputExample: {outputCode: `{Alice=6000, Bob=7000}`}
                }
            }
        ]
    }, {
        title: 'Complete Example', example: {
            codeExample: {
                code: `import java.util.Hashtable;\n\npublic class HashtableDemo {\n    public static void main(String[] args) {\n
        Hashtable<Integer, String> students = new Hashtable<>();\n        students.put(101, "John");\n        students.put(102, "Mary");\n        students.put(103, "Peter");\n
        System.out.println("Hashtable: " + students);
        System.out.println("Get 102: " + students.get(102));
        System.out.println("Contains Key 101: " + students.containsKey(101));
        System.out.println("Contains Value Mary: " + students.containsValue("Mary"));
        System.out.println("Size: " + students.size());\n
        System.out.println("Keys: " + students.keySet());\n        System.out.println("Values: " + students.values());\n
        students.remove(103);\n\n        System.out.println("After Removal: " + students);\n    }\n}`
            }
        }
    }, 
]
