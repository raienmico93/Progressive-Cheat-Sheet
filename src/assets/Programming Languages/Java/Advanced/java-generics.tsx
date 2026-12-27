import { type Components } from "../../../../components/Documentation"

export const JavaGenerics: Components[] = [
    {
        title: "Java Generics",
        definitions: [
            "Core Definition: Java Generics is a language feature that allows types to be used as parameters when defining classes, interfaces, methods, and constructors.",
            "Technical Definition: Generics provide parameterized types and type variables that enable compile-time type checking, generic algorithms, bounded type relationships, wildcard variance, and reusable APIs while being implemented primarily through type erasure.",
            "Beginner-Friendly Explanation: Generics let you tell Java what kind of objects a class, collection, or method should work with, such as List<String> or List<Integer>, so Java can detect many type mistakes before the program runs."
        ],
    },

    {
        title: "1. Generic Types and Type Parameters",
        definitions: [
            "Core Definition: A generic type is a class, interface, or similar declaration parameterized by one or more type variables.",
            "Technical Definition: A generic declaration introduces type parameters whose scopes and bounds are defined by the Java Language Specification; parameterized types substitute actual type arguments for those type parameters.",
            "Beginner-Friendly Explanation: A generic class is a reusable class where you decide the data type when you use it instead of hard-coding one particular type."
        ],
        lists: [
            {
                title: "1.1 Generic Classes",
                definitions: [
                    "Core Definition: A generic class declares one or more type parameters after its class name.",
                    "Technical Definition: A class is generic when its declaration introduces type variables that may be used in fields, methods, constructors, and other type positions within the permitted scope.",
                    "Beginner-Friendly Explanation: A generic class is like a class template where T represents a type that will be selected when an object is created."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic generic class syntax",
                            code: `class Box<T> {
    private T value;

    public Box(T value) {
        this.value = value;
    }

    public T getValue() {
        return value;
    }
}`,
                            explanations: [
                                "Box<T> declares T as the class type parameter.",
                                "The field stores a value of type T.",
                                "The constructor accepts the same type represented by T.",
                                "getValue() returns T instead of Object."
                            ]
                        },
                        {
                            description: "Parameterized object creation",
                            code: `Box<String> textBox = new Box<>("Hello");
Box<Integer> numberBox = new Box<>(100);`,
                            explanations: [
                                "String is the type argument supplied to Box<T> for textBox.",
                                "Integer is the type argument supplied to Box<T> for numberBox.",
                                "The diamond operator lets the compiler infer the constructor type argument from the target type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Reusable Box class for different types",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class Box<T> {
        private T value;

        Box(T value) {
            this.value = value;
        }

        T getValue() {
            return value;
        }
    }

    public static void main(String[] args) {
        Box<String> name = new Box<>("Alice");
        Box<Integer> age = new Box<>(25);

        System.out.println(name.getValue());
        System.out.println(age.getValue());
    }
}`,
                                explanations: [
                                    "Box<T> is declared once and can represent different reference types.",
                                    "Box<String> restricts getValue() to String.",
                                    "Box<Integer> restricts getValue() to Integer.",
                                    "No explicit cast is required when retrieving either value."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice
25`,
                            explanations: [
                                "The first Box contains the String value Alice.",
                                "The second Box contains the Integer value 25."
                            ]
                        },
                        explanations: [
                            "The compiler associates String with T in Box<String> and Integer with T in Box<Integer>.",
                            "The same generic class implementation is reused for both parameterizations."
                        ]
                    },
                    {
                        description: "Two type parameters",
                        codeExamples: [
                            {
                                description: "Complete executable Pair example",
                                code: `public class Main {
    static class Pair<K, V> {
        private K key;
        private V value;

        Pair(K key, V value) {
            this.key = key;
            this.value = value;
        }

        K getKey() {
            return key;
        }

        V getValue() {
            return value;
        }
    }

    public static void main(String[] args) {
        Pair<String, Integer> student = new Pair<>("Alice", 95);

        System.out.println(student.getKey());
        System.out.println(student.getValue());
    }
}`,
                                explanations: [
                                    "K represents the first type and V represents the second type.",
                                    "Pair<String, Integer> binds K to String and V to Integer.",
                                    "The constructor receives the corresponding types."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice
95`,
                            explanations: [
                                "The key is a String.",
                                "The value is an Integer."
                            ]
                        },
                        explanations: [
                            "Multiple type parameters are useful when a structure represents a relationship between different types.",
                            "The conventional K/V naming is commonly used for key-value structures."
                        ]
                    }
                ],
                commonCases: [
                    "Reusable containers such as Box<T>.",
                    "Key-value structures such as Pair<K, V>.",
                    "Domain models that hold strongly typed payloads.",
                    "Generic data-transfer objects.",
                    "Library components that should not depend on one concrete object type."
                ]
            },

            {
                title: "1.2 Generic Interfaces",
                definitions: [
                    "Core Definition: A generic interface is an interface whose declaration contains one or more type parameters.",
                    "Technical Definition: A generic interface defines contracts parameterized by type variables, allowing implementing classes to preserve or specialize those type relationships.",
                    "Beginner-Friendly Explanation: A generic interface describes behavior that can work with a type chosen by the implementation or by the user of the interface."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic interface declaration",
                            code: `interface Repository<T> {
    void save(T item);
    T find();
}`,
                            explanations: [
                                "Repository<T> declares T as its type parameter.",
                                "save accepts T.",
                                "find returns T.",
                                "An implementation determines how T is specialized."
                            ]
                        },
                        {
                            description: "Implementing a generic interface",
                            code: `class StringRepository implements Repository<String> {
    private String value;

    public void save(String item) {
        value = item;
    }

    public String find() {
        return value;
    }
}`,
                            explanations: [
                                "The implementation binds T to String.",
                                "The inherited save operation therefore receives String.",
                                "The inherited find operation returns String."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic repository contract",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    interface Repository<T> {
        void save(T item);
        T find();
    }

    static class StringRepository implements Repository<String> {
        private String value;

        public void save(String item) {
            value = item;
        }

        public String find() {
            return value;
        }
    }

    public static void main(String[] args) {
        Repository<String> repository = new StringRepository();

        repository.save("Java");
        System.out.println(repository.find());
    }
}`,
                                explanations: [
                                    "Repository<String> exposes a strongly typed repository contract.",
                                    "StringRepository implements Repository<String>.",
                                    "The interface reference prevents incompatible values from being passed to save."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Java`,
                            explanations: [
                                "save stores the String Java.",
                                "find returns the same String."
                            ]
                        },
                        explanations: [
                            "Generic interfaces are particularly useful at API boundaries because callers can depend on an abstract contract while preserving type safety."
                        ]
                    }
                ],
                commonCases: [
                    "Repository abstractions.",
                    "Generic comparators.",
                    "Generic functional interfaces.",
                    "Collection interfaces such as List<E> and Map<K, V>.",
                    "Service interfaces parameterized by request and response types."
                ]
            },

            {
                title: "1.3 Parameterized Types and Type Arguments",
                definitions: [
                    "Core Definition: A parameterized type is a generic type supplied with actual type arguments.",
                    "Technical Definition: A parameterized type has the form C<T1, ..., Tn>, where the type arguments satisfy the corresponding type-parameter bounds.",
                    "Beginner-Friendly Explanation: The generic declaration says what types are allowed to vary; the parameterized type is the actual version you use, such as List<String>."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Parameterized collection",
                            code: `List<String> names = new ArrayList<String>();`,
                            explanations: [
                                "List<E> is the generic declaration.",
                                "String is the type argument.",
                                "List<String> is the parameterized type.",
                                "The list's element operations are therefore statically typed as String."
                            ]
                        },
                        {
                            description: "Nested parameterization",
                            code: `Map<String, List<Integer>> scores = new HashMap<>();`,
                            explanations: [
                                "The map key type is String.",
                                "The map value type is List<Integer>.",
                                "The nested generic structure expresses a precise relationship between keys and collections of integers."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "List with explicit parameterization",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<String>();

        names.add("Alice");
        names.add("Bob");

        String first = names.get(0);

        System.out.println(first);
        System.out.println(names);
    }
}`,
                                explanations: [
                                    "List<String> restricts elements to String values.",
                                    "get(0) returns String without an explicit cast.",
                                    "Attempting to add an Integer would be rejected at compile time."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice
[Alice, Bob]`,
                            explanations: [
                                "The first retrieved element is Alice.",
                                "The complete list contains both inserted strings."
                            ]
                        },
                        explanations: [
                            "Parameterized collection types are one of the most common uses of Java Generics."
                        ]
                    }
                ],
                commonCases: [
                    "List<String> for text values.",
                    "Set<Integer> for integer values.",
                    "Map<String, Double> for keyed numeric values.",
                    "List<List<String>> for nested collections.",
                    "Optional<User> for typed optional values."
                ]
            },

            {
                title: "1.4 Type Parameter Naming and Scope",
                definitions: [
                    "Core Definition: A type parameter is a symbolic type variable whose scope is determined by where it is declared.",
                    "Technical Definition: Type variables introduced by generic declarations have lexical scopes and may be bounded; conventional names communicate their intended role but do not determine semantics.",
                    "Beginner-Friendly Explanation: T, E, K, V, and similar names are placeholders for types. Their meaning comes from how the program declares and uses them."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Common naming conventions",
                            code: `class Container<T> { }

interface Collection<E> { }

interface Map<K, V> { }

class Pair<T, U> { }

class Result<REQUEST, RESPONSE> { }`,
                            explanations: [
                                "T commonly means a general type.",
                                "E commonly means an element type.",
                                "K and V commonly mean key and value.",
                                "Names are identifiers and can technically be chosen differently; conventions improve readability."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Multiple meaningful type parameters",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class Entry<K, V> {
        private final K key;
        private final V value;

        Entry(K key, V value) {
            this.key = key;
            this.value = value;
        }

        K key() {
            return key;
        }

        V value() {
            return value;
        }
    }

    public static void main(String[] args) {
        Entry<String, Integer> entry = new Entry<>("Score", 98);

        System.out.println(entry.key());
        System.out.println(entry.value());
    }
}`,
                                explanations: [
                                    "K and V represent independent type positions.",
                                    "String is assigned to K and Integer to V.",
                                    "The naming makes the key-value relationship explicit."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Score
98`,
                            explanations: [
                                "The first value is the key.",
                                "The second value is the associated value."
                            ]
                        },
                        explanations: [
                            "Clear type-parameter naming is especially valuable in libraries and APIs with several generic parameters."
                        ]
                    }
                ],
                commonCases: [
                    "T for a general type.",
                    "E for collection element types.",
                    "K and V for key-value mappings.",
                    "R for return/result types.",
                    "S, U, V, etc. for additional related types."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using a primitive type as a generic argument",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `List<int> numbers = new ArrayList<>();`,
                                explanations: [
                                    "Java type arguments must be reference types rather than primitive types.",
                                    "int is therefore invalid as the argument for List<E>."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<Integer> numbers = new ArrayList<>();`,
                                explanations: [
                                    "Integer is the wrapper reference type corresponding to int.",
                                    "Autoboxing allows values such as 10 to be added conveniently."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Read the compiler error around the generic type argument and replace a primitive type with its corresponding wrapper type."
                        ]
                    },
                    {
                        description: "Using a generic type without its required type argument",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `List names = new ArrayList();`,
                                explanations: [
                                    "This uses the raw type List rather than a parameterized List<T>.",
                                    "It may compile with warnings but sacrifices generic compile-time checking."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<String> names = new ArrayList<>();`,
                                explanations: [
                                    "The collection explicitly specifies String as its element type.",
                                    "The diamond operator infers String for the constructor."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Treat unchecked and raw-type warnings as design signals and parameterize the affected type."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Chapter 4 - https://docs.oracle.com/javase/specs/jls/se26/html/jls-4.html",
                    "Java Language Specification, Chapter 8 - https://docs.oracle.com/javase/specs/jls/se26/html/jls-8.html",
                    "Dev.java - Introducing Generics - https://dev.java/learn/generics/intro/",
                    "Java Tutorials - Generics - https://docs.oracle.com/javase/tutorial/java/generics/",
                    "Java SE 26 List API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/List.html"
                ]
            }
        ]
    },

    {
        title: "2. Generic Methods and Constructors",
        definitions: [
            "Core Definition: A generic method or constructor declares its own type parameters independently of the enclosing class's type parameters.",
            "Technical Definition: A generic method declaration introduces one or more type variables in a type-parameter section positioned before the method's return type; constructor type parameters appear before the constructor declaration.",
            "Beginner-Friendly Explanation: A generic method can temporarily work with whatever type is appropriate for that particular method call without making the whole class generic."
        ],
        lists: [
            {
                title: "2.1 Generic Methods",
                definitions: [
                    "Core Definition: A generic method is a method that declares one or more type parameters.",
                    "Technical Definition: The method's type variables have a scope limited to the method and participate in compile-time type inference and applicability analysis.",
                    "Beginner-Friendly Explanation: The method chooses its own type placeholder when you call it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic method syntax",
                            code: `public static <T> T identity(T value) {
    return value;
}`,
                            explanations: [
                                "<T> is the method type-parameter section.",
                                "T is the method's type variable.",
                                "T is used as both the parameter and return type.",
                                "The method can therefore return the same logical type supplied by the caller."
                            ]
                        },
                        {
                            description: "Multiple method type parameters",
                            code: `public static <K, V> void printPair(K key, V value) {
    System.out.println(key + " = " + value);
}`,
                            explanations: [
                                "K and V are independent method type variables.",
                                "The method can accept different types for the key and value."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic identity method",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    public static <T> T identity(T value) {
        return value;
    }

    public static void main(String[] args) {
        String text = identity("Java");
        Integer number = identity(42);

        System.out.println(text);
        System.out.println(number);
    }
}`,
                                explanations: [
                                    "The compiler infers T as String for identity(\"Java\").",
                                    "The compiler infers T as Integer for identity(42).",
                                    "The results are assigned without casts."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Java
42`,
                            explanations: [
                                "The method returns each input unchanged.",
                                "The inferred types determine the compile-time result types."
                            ]
                        },
                        explanations: [
                            "Generic methods are ideal for small utilities whose type relationships should apply independently to each invocation."
                        ]
                    },
                    {
                        description: "Generic method with explicit type argument",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    public static <T> T first(T a, T b) {
        return a;
    }

    public static void main(String[] args) {
        String result = Main.<String>first("A", "B");

        System.out.println(result);
    }
}`,
                                explanations: [
                                    "The explicit type argument String is supplied before the method name.",
                                    "The syntax is ClassName.<TypeArguments>method(...).",
                                    "Explicit type arguments can be useful when inference is ambiguous or when documentation benefits from clarity."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A`,
                            explanations: [
                                "The method returns its first argument, A."
                            ]
                        },
                        explanations: [
                            "Most everyday invocations do not require explicit type arguments."
                        ]
                    }
                ],
                commonCases: [
                    "Utility methods such as identity and swap.",
                    "Conversion methods.",
                    "Collection algorithms.",
                    "Factory methods.",
                    "Methods that correlate two or more argument types."
                ]
            },

            {
                title: "2.2 Generic Constructors",
                definitions: [
                    "Core Definition: A generic constructor introduces its own type parameters.",
                    "Technical Definition: Constructor type parameters are declared independently of class type parameters and may be inferred or explicitly specified during object creation.",
                    "Beginner-Friendly Explanation: A constructor can have its own generic type rules even when the class already has a generic type."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic constructor inside a non-generic class",
                            code: `class Printer {
    private final String value;

    <T> Printer(T input) {
        this.value = String.valueOf(input);
    }
}`,
                            explanations: [
                                "<T> before Printer declares a constructor type parameter.",
                                "The constructor accepts any reference type through T.",
                                "The constructor does not make Printer itself generic."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic constructor",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class Printer {
        private final String value;

        <T> Printer(T input) {
            this.value = String.valueOf(input);
        }

        String getValue() {
            return value;
        }
    }

    public static void main(String[] args) {
        Printer a = new Printer(123);
        Printer b = new Printer("Java");

        System.out.println(a.getValue());
        System.out.println(b.getValue());
    }
}`,
                                explanations: [
                                    "Printer itself is not generic.",
                                    "The constructor accepts a generic T.",
                                    "The value is converted to String inside the constructor."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `123
Java`,
                            explanations: [
                                "The first constructor invocation receives an Integer.",
                                "The second receives a String."
                            ]
                        },
                        explanations: [
                            "Generic constructors are less common than generic classes and methods but are useful for constructor-specific relationships."
                        ]
                    }
                ],
                commonCases: [
                    "Generic factory-style object initialization.",
                    "Wrapper or adapter objects accepting multiple input types.",
                    "Constructors that derive one representation from another type."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Placing method type parameters after the return type",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public static T <T> identity(T value) {
    return value;
}`,
                                explanations: [
                                    "The generic type-parameter section must appear before the return type.",
                                    "T is not in scope in the shown return-type position because the syntax is malformed."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public static <T> T identity(T value) {
    return value;
}`,
                                explanations: [
                                    "<T> introduces T before T is used as the return type.",
                                    "The parameter and return type now share the same type variable."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: When a generic method declaration fails, inspect the position of <T> first. It belongs immediately before the return type."
                        ]
                    },
                    {
                        description: "Trying to use a class type parameter in a static method",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Box<T> {
    static T create() {
        return null;
    }
}`,
                                explanations: [
                                    "T belongs to an instance parameterization of Box.",
                                    "A static method is not tied to a particular Box<T> instance."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Box<T> {
    static <U> U create(U value) {
        return value;
    }
}`,
                                explanations: [
                                    "The static method declares its own type variable U.",
                                    "Static generic methods must introduce the type variables they need."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Replace class-level type variables in static members with method-level type variables when the operation is logically independent of the instance parameterization."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Generic Methods - https://docs.oracle.com/javase/specs/jls/se26/html/jls-8.html",
                    "Dev.java - Generic Methods - https://dev.java/learn/generics/intro/",
                    "Java Tutorials - Generic Methods - https://docs.oracle.com/javase/tutorial/java/generics/methods.html"
                ]
            }
        ]
    },

    {
        title: "3. Bounded Type Parameters",
        definitions: [
            "Core Definition: A bounded type parameter restricts the types that may be substituted for a type variable.",
            "Technical Definition: A type parameter may have an upper bound consisting of a class or interface type and, where permitted, additional interface bounds.",
            "Beginner-Friendly Explanation: A bound tells Java that T must belong to a certain family of types, such as T extends Number."
        ],
        lists: [
            {
                title: "3.1 Upper Bounds",
                definitions: [
                    "Core Definition: An upper bound specifies that a type argument must be a subtype of a particular type.",
                    "Technical Definition: The extends bound constrains the type variable to a type that satisfies the declared class or interface bound.",
                    "Beginner-Friendly Explanation: <T extends Number> means T can be Integer, Double, or another suitable Number subtype."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Class upper bound",
                            code: `static <T extends Number> double toDouble(T value) {
    return value.doubleValue();
}`,
                            explanations: [
                                "T must extend Number.",
                                "Because Number declares doubleValue(), the method can safely invoke it on T.",
                                "Integer, Double, Long, and other compatible reference types can satisfy the bound."
                            ]
                        },
                        {
                            description: "Interface upper bound",
                            code: `static <T extends Comparable<T>> T max(T a, T b) {
    return a.compareTo(b) >= 0 ? a : b;
}`,
                            explanations: [
                                "T must implement Comparable<T>.",
                                "The bound guarantees access to compareTo(T).",
                                "The recursive form expresses that T can compare itself with another T."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Numeric upper bound",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static <T extends Number> double sum(T a, T b) {
        return a.doubleValue() + b.doubleValue();
    }

    public static void main(String[] args) {
        System.out.println(sum(10, 5));
        System.out.println(sum(2.5, 3.5));
    }
}`,
                                explanations: [
                                    "T is bounded by Number.",
                                    "Both Integer and Double satisfy the bound.",
                                    "doubleValue() is available because it is defined by Number."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `15.0
6.0`,
                            explanations: [
                                "10 and 5 are boxed as Integer values and converted to double values.",
                                "2.5 and 3.5 are Double values and sum to 6.0."
                            ]
                        },
                        explanations: [
                            "The bound lets the method perform operations that would not be safe for an arbitrary Object."
                        ]
                    }
                ],
                commonCases: [
                    "Numeric algorithms using Number.",
                    "Sorting or comparison with Comparable.",
                    "Algorithms requiring a specific interface.",
                    "Domain logic that operates only on a known superclass family."
                ]
            },

            {
                title: "3.2 Multiple Bounds",
                definitions: [
                    "Core Definition: Multiple bounds constrain a type variable using one class-or-interface bound followed by additional interface bounds.",
                    "Technical Definition: A type parameter may be declared with a bound such as <T extends BaseClass & InterfaceA & InterfaceB>.",
                    "Beginner-Friendly Explanation: Multiple bounds mean T must satisfy several requirements at the same time."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Multiple interface bounds",
                            code: `static <T extends Comparable<T> & java.io.Serializable> void process(T value) {
    System.out.println(value);
}`,
                            explanations: [
                                "T must implement Comparable<T>.",
                                "T must also implement Serializable.",
                                "An arbitrary type satisfying only one requirement cannot be supplied."
                            ]
                        },
                        {
                            description: "Class plus interface bounds",
                            code: `static <T extends Number & Comparable<T>> T choose(T value) {
    return value;
}`,
                            explanations: [
                                "T must be a Number subtype.",
                                "T must additionally implement Comparable<T>.",
                                "The class bound appears before the interface bound."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Number plus Comparable",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static <T extends Number & Comparable<T>> T larger(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }

    public static void main(String[] args) {
        System.out.println(larger(10, 20));
        System.out.println(larger(4.5, 2.5));
    }
}`,
                                explanations: [
                                    "Integer satisfies Number and Comparable<Integer>.",
                                    "Double satisfies Number and Comparable<Double>.",
                                    "compareTo can be used because the bound guarantees Comparable<T>."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `20
4.5`,
                            explanations: [
                                "20 is greater than 10.",
                                "4.5 is greater than 2.5."
                            ]
                        },
                        explanations: [
                            "Multiple bounds are useful when a generic algorithm needs both a common superclass and a behavioral interface."
                        ]
                    }
                ],
                commonCases: [
                    "Comparable plus domain superclass.",
                    "Serializable domain objects.",
                    "Framework APIs requiring multiple contracts.",
                    "Reusable algorithms needing several guaranteed capabilities."
                ]
            },

            {
                title: "3.3 Recursive Type Bounds",
                definitions: [
                    "Core Definition: A recursive type bound places a type variable in its own bound relationship.",
                    "Technical Definition: A common form is <T extends Comparable<T>>, where the type variable T must implement Comparable parametrized by T itself.",
                    "Beginner-Friendly Explanation: T is required to know how to compare itself with another value of the same T type."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Self-comparable type",
                            code: `static <T extends Comparable<T>> T max(T first, T second) {
    return first.compareTo(second) >= 0 ? first : second;
}`,
                            explanations: [
                                "T is constrained to Comparable<T>.",
                                "compareTo accepts exactly T under this declaration.",
                                "The algorithm can compare two values of the same logical type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic maximum operation",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static <T extends Comparable<T>> T max(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }

    public static void main(String[] args) {
        System.out.println(max("Alpha", "Beta"));
        System.out.println(max(7, 12));
    }
}`,
                                explanations: [
                                    "String implements Comparable<String>.",
                                    "Integer implements Comparable<Integer>.",
                                    "The compiler infers T separately for each invocation."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Beta
12`,
                            explanations: [
                                "Beta compares greater than Alpha lexicographically.",
                                "12 is numerically greater than 7."
                            ]
                        },
                        explanations: [
                            "This pattern is a standard design technique for comparison-oriented generic algorithms."
                        ]
                    }
                ],
                commonCases: [
                    "max/min functions.",
                    "Sorting utilities.",
                    "Ordered domain values.",
                    "Generic priority-oriented algorithms."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Calling a method not guaranteed by an unbounded type variable",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `static <T> double convert(T value) {
    return value.doubleValue();
}`,
                                explanations: [
                                    "T has only Object as its implicit upper bound.",
                                    "Object does not declare doubleValue()."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `static <T extends Number> double convert(T value) {
    return value.doubleValue();
}`,
                                explanations: [
                                    "Number guarantees doubleValue().",
                                    "The compiler can therefore type-check the method body."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Identify the operation the method needs, then express that requirement in the type parameter's bound."
                        ]
                    },
                    {
                        description: "Invalid multiple class bounds",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Example<T extends Number & Integer> { }`,
                                explanations: [
                                    "Number and Integer are both classes.",
                                    "A type parameter can have at most one class bound."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Example<T extends Number & Comparable<T>> { }`,
                                explanations: [
                                    "Number is the class bound.",
                                    "Comparable<T> is an additional interface bound."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Separate class inheritance requirements from interface capabilities and ensure only one class appears in the bound."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Type Variables - https://docs.oracle.com/javase/specs/jls/se26/html/jls-4.html",
                    "Java Language Specification, Generic Classes and Type Parameters - https://docs.oracle.com/javase/specs/jls/se26/html/jls-8.html",
                    "Dev.java - Bounded Type Parameters - https://dev.java/learn/generics/"
                ]
            }
        ]
    },

    {
        title: "4. Wildcards, Variance, and Capture",
        definitions: [
            "Core Definition: A wildcard represents an unknown type in a parameterized type.",
            "Technical Definition: The wildcard syntax ? introduces an existentially described type argument whose use may be constrained by upper or lower bounds and governed by wildcard subtyping and capture conversion rules.",
            "Beginner-Friendly Explanation: A wildcard means Java knows that some type is inside the generic structure, but your code is intentionally not naming that exact type."
        ],
        lists: [
            {
                title: "4.1 Unbounded Wildcards",
                definitions: [
                    "Core Definition: An unbounded wildcard is the ? type argument without an explicit bound.",
                    "Technical Definition: <?> denotes a parameterization with an unknown type argument and is useful when the precise type is irrelevant.",
                    "Beginner-Friendly Explanation: List<?> means a list of some unknown type."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Unbounded wildcard parameter",
                            code: `static void printAll(List<?> values) {
    for (Object value : values) {
        System.out.println(value);
    }
}`,
                            explanations: [
                                "List<?> accepts List<String>, List<Integer>, and other parameterized List types.",
                                "The precise element type is unknown.",
                                "Elements can safely be read as Object.",
                                "Arbitrary non-null values cannot safely be added because the compiler does not know the list's actual element type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Print any list",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.List;

public class Main {
    static void printAll(List<?> values) {
        for (Object value : values) {
            System.out.println(value);
        }
    }

    public static void main(String[] args) {
        printAll(List.of("Java", "Generics"));
        printAll(List.of(10, 20));
    }
}`,
                                explanations: [
                                    "The method accepts lists of different parameterizations.",
                                    "The foreach variable is Object because the exact element type is unknown."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Java
Generics
10
20`,
                            explanations: [
                                "The first invocation reads String elements.",
                                "The second invocation reads Integer elements.",
                                "Both are safely processed as Object."
                            ]
                        },
                        explanations: [
                            "Use List<?> when the operation does not need to know the concrete element type."
                        ]
                    }
                ],
                commonCases: [
                    "Read-only inspection of heterogeneous parameterized collections.",
                    "Utility methods that only need Object-level operations.",
                    "API methods accepting any parameterized instance.",
                    "Class reflection or utility code where a precise type argument is irrelevant."
                ]
            },

            {
                title: "4.2 Upper-Bounded Wildcards",
                definitions: [
                    "Core Definition: An upper-bounded wildcard restricts an unknown type to a subtype of a specified upper bound.",
                    "Technical Definition: The form <? extends T> represents an unknown type argument that is a subtype of T.",
                    "Beginner-Friendly Explanation: ? extends Number means the collection contains some particular kind of Number, but you do not know which kind."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Upper-bounded collection",
                            code: `static double total(List<? extends Number> values) {
    double total = 0;

    for (Number value : values) {
        total += value.doubleValue();
    }

    return total;
}`,
                            explanations: [
                                "The unknown element type extends Number.",
                                "Each element can safely be read as Number.",
                                "The method can therefore use Number operations.",
                                "The method should not insert arbitrary Number instances because the actual list may be List<Integer> or another specific subtype."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Process multiple numeric list types",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.List;

public class Main {
    static double total(List<? extends Number> values) {
        double result = 0;

        for (Number value : values) {
            result += value.doubleValue();
        }

        return result;
    }

    public static void main(String[] args) {
        System.out.println(total(List.of(1, 2, 3)));
        System.out.println(total(List.of(1.5, 2.5)));
    }
}`,
                                explanations: [
                                    "List<Integer> is compatible with List<? extends Number>.",
                                    "List<Double> is also compatible with List<? extends Number>.",
                                    "Each element can be consumed as Number."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `6.0
4.0`,
                            explanations: [
                                "The integer values sum to 6.",
                                "The double values sum to 4."
                            ]
                        },
                        explanations: [
                            "Upper-bounded wildcards are appropriate when an API primarily consumes values from a generic source."
                        ]
                    }
                ],
                commonCases: [
                    "Numeric processing.",
                    "Copying from one collection to another.",
                    "Read-oriented collection APIs.",
                    "Algorithms operating on subtype families."
                ]
            },

            {
                title: "4.3 Lower-Bounded Wildcards",
                definitions: [
                    "Core Definition: A lower-bounded wildcard restricts an unknown type argument to a supertype of a specified lower bound.",
                    "Technical Definition: The form <? super T> denotes an unknown type argument for which T is a subtype of that type argument.",
                    "Beginner-Friendly Explanation: List<? super Integer> can be a list of Integer, Number, or Object, so it is safe to put Integer values into it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Lower-bounded consumer",
                            code: `static void addScores(List<? super Integer> values) {
    values.add(10);
    values.add(20);
}`,
                            explanations: [
                                "The destination may be List<Integer>, List<Number>, or List<Object>.",
                                "Every such list can safely accept Integer values.",
                                "Reading a value as Integer is not generally safe because the actual list type could be List<Number> or List<Object>."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Add Integer values to several compatible lists",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    static void addScores(List<? super Integer> values) {
        values.add(10);
        values.add(20);
    }

    public static void main(String[] args) {
        List<Number> numbers = new ArrayList<>();
        List<Object> objects = new ArrayList<>();

        addScores(numbers);
        addScores(objects);

        System.out.println(numbers);
        System.out.println(objects);
    }
}`,
                                explanations: [
                                    "List<Number> can store Integer because Integer is a Number.",
                                    "List<Object> can also store Integer because every reference type is an Object.",
                                    "The lower-bounded wildcard allows the same method to work with both destinations."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[10, 20]
[10, 20]`,
                            explanations: [
                                "Both lists safely receive the two Integer values."
                            ]
                        },
                        explanations: [
                            "Lower-bounded wildcards are particularly useful for destination or consumer parameters."
                        ]
                    }
                ],
                commonCases: [
                    "Copying values into a collection.",
                    "Methods that add elements.",
                    "Consumer-oriented APIs.",
                    "Collection initialization utilities."
                ]
            },

            {
                title: "4.4 PECS: Producer Extends, Consumer Super",
                definitions: [
                    "Core Definition: PECS is a widely used design guideline for choosing between extends and super wildcards.",
                    "Technical Definition: An API that primarily produces values to the caller often uses ? extends T, while an API that primarily consumes T values often uses ? super T.",
                    "Beginner-Friendly Explanation: If you take values out, extends is usually useful; if you put values in, super is usually useful."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Producer with extends",
                            code: `static double sum(List<? extends Number> source) {
    double result = 0;

    for (Number n : source) {
        result += n.doubleValue();
    }

    return result;
}`,
                            explanations: [
                                "The source produces Number-compatible values.",
                                "The exact source element subtype is not required by the algorithm."
                            ]
                        },
                        {
                            description: "Consumer with super",
                            code: `static void fill(List<? super Integer> destination) {
    destination.add(1);
    destination.add(2);
}`,
                            explanations: [
                                "The destination consumes Integer values.",
                                "The actual collection may use Integer, Number, or Object."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Copy values between producer and consumer",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    static <T> void copy(
            List<? super T> destination,
            List<? extends T> source) {

        for (T value : source) {
            destination.add(value);
        }
    }

    public static void main(String[] args) {
        List<Integer> source = List.of(10, 20, 30);
        List<Number> destination = new ArrayList<>();

        copy(destination, source);

        System.out.println(destination);
    }
}`,
                                explanations: [
                                    "The source is a producer of T and therefore uses ? extends T.",
                                    "The destination consumes T and therefore uses ? super T.",
                                    "The shared type variable T maintains the relationship between both parameters."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[10, 20, 30]`,
                            explanations: [
                                "Each Integer produced by source can safely be inserted into the Number destination."
                            ]
                        },
                        explanations: [
                            "This pattern illustrates the central reason wildcard variance is useful in generic collection APIs."
                        ]
                    }
                ],
                commonCases: [
                    "Collection copy operations.",
                    "Stream-like transformations.",
                    "Producer/consumer APIs.",
                    "Generic collection utilities."
                ]
            },

            {
                title: "4.5 Wildcard Capture",
                definitions: [
                    "Core Definition: Wildcard capture is the compile-time process by which Java treats an unknown wildcard argument as a fresh captured type variable.",
                    "Technical Definition: Capture conversion introduces a fresh type variable for certain wildcard parameterizations so helper methods can preserve relationships involving the unknown type.",
                    "Beginner-Friendly Explanation: Java can temporarily give the unknown ? a private name so a helper method can safely work with it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Helper method for wildcard capture",
                            code: `static void reverseFirst(List<?> list) {
    reverseFirstHelper(list);
}

private static <T> void reverseFirstHelper(List<T> list) {
    if (list.size() >= 2) {
        T first = list.get(0);
        list.set(0, list.get(1));
        list.set(1, first);
    }
}`,
                            explanations: [
                                "List<?> does not expose the exact element type.",
                                "The helper method introduces T to capture that particular unknown type.",
                                "Both retrieved values are consistently treated as T.",
                                "The list can therefore be safely modified without assuming whether T is String, Integer, or another type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Swap the first two elements of an unknown list",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    static void swapFirstTwo(List<?> list) {
        swapHelper(list);
    }

    private static <T> void swapHelper(List<T> list) {
        T first = list.get(0);
        list.set(0, list.get(1));
        list.set(1, first);
    }

    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        names.add("Alice");
        names.add("Bob");

        swapFirstTwo(names);

        System.out.println(names);
    }
}`,
                                explanations: [
                                    "The public-facing method accepts any parameterized List.",
                                    "The helper captures the unknown element type as T.",
                                    "The same T is used for both get and set operations."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[Bob, Alice]`,
                            explanations: [
                                "The first two elements are swapped safely without knowing the concrete type outside the helper."
                            ]
                        },
                        explanations: [
                            "Wildcard capture is useful when a wildcard API needs a type-preserving implementation detail."
                        ]
                    }
                ],
                commonCases: [
                    "Generic collection mutation involving unknown element types.",
                    "Helper methods for wildcard APIs.",
                    "Compiler-safe transformations that need to preserve an unknown type."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Adding a concrete value to an upper-bounded wildcard collection",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `static void addNumber(List<? extends Number> list) {
    list.add(10);
}`,
                                explanations: [
                                    "The list might actually be List<Double> or List<Long>.",
                                    "Adding an Integer could violate the actual list element type."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `static void addNumber(List<? super Integer> list) {
    list.add(10);
}`,
                                explanations: [
                                    "A List<? super Integer> is guaranteed to accept Integer.",
                                    "The lower bound makes the insertion type-safe."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Decide whether the collection is acting as a producer or consumer, then reconsider extends versus super."
                        ]
                    },
                    {
                        description: "Assuming generic subtyping is covariant",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `List<Number> numbers = new ArrayList<Integer>();`,
                                explanations: [
                                    "Generic types are invariant by default.",
                                    "Although Integer extends Number, List<Integer> is not a subtype of List<Number>."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<? extends Number> numbers = new ArrayList<Integer>();`,
                                explanations: [
                                    "The upper-bounded wildcard explicitly permits a List<Integer> to be viewed as a producer of Number values."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: When generic assignment fails despite ordinary inheritance being valid, check whether the generic parameterizations require a wildcard."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Parameterized Types - https://docs.oracle.com/javase/specs/jls/se26/html/jls-4.html",
                    "Dev.java - Wildcards - https://dev.java/learn/generics/",
                    "Java Tutorials - Wildcards - https://docs.oracle.com/javase/tutorial/java/generics/wildcards.html",
                    "Java Tutorials - Guidelines for Wildcard Use - https://docs.oracle.com/javase/tutorial/java/generics/wildcardGuidelines.html"
                ]
            }
        ]
    },

    {
        title: "5. Type Inference and the Diamond Operator",
        definitions: [
            "Core Definition: Type inference allows the Java compiler to determine appropriate generic type arguments from contextual constraints.",
            "Technical Definition: Java's inference system derives constraints from expressions, method arguments, target types, bounds, and related typing contexts to determine valid type instantiations.",
            "Beginner-Friendly Explanation: You often do not need to write the generic type twice because Java can figure it out from how the code is being used."
        ],
        lists: [
            {
                title: "5.1 Generic Method Type Inference",
                definitions: [
                    "Core Definition: Generic method type inference determines type arguments for a generic method invocation when they are not explicitly written.",
                    "Technical Definition: The compiler performs applicability and invocation type inference using constraints derived from method arguments and, where relevant, target typing.",
                    "Beginner-Friendly Explanation: Java looks at the arguments and surrounding code and works out what T should be."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Implicit inference",
                            code: `static <T> T choose(T first, T second) {
    return first;
}

String value = choose("A", "B");`,
                            explanations: [
                                "The method declares T.",
                                "Both arguments are String.",
                                "The assignment target is also String.",
                                "The compiler determines an applicable T."
                            ]
                        },
                        {
                            description: "Explicit inference",
                            code: `String value = Main.<String>choose("A", "B");`,
                            explanations: [
                                "String is explicitly supplied as the method type argument.",
                                "Explicit type arguments can be used when required by the context or to make the intended type explicit."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Infer a list-processing type",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static <T> T first(T a, T b) {
        return a;
    }

    public static void main(String[] args) {
        String text = first("Java", "Generics");
        Integer number = first(10, 20);

        System.out.println(text);
        System.out.println(number);
    }
}`,
                                explanations: [
                                    "T is inferred as String for the first invocation.",
                                    "T is inferred as Integer for the second invocation.",
                                    "No explicit <String> or <Integer> is required."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Java
10`,
                            explanations: [
                                "first returns the first argument on each invocation."
                            ]
                        },
                        explanations: [
                            "Type inference reduces syntactic repetition while preserving static type checking."
                        ]
                    }
                ],
                commonCases: [
                    "Generic utility methods.",
                    "Factory methods.",
                    "Comparator and stream APIs.",
                    "Lambda-oriented generic APIs."
                ]
            },

            {
                title: "5.2 Diamond Operator",
                definitions: [
                    "Core Definition: The diamond operator <> lets Java infer constructor type arguments when creating generic objects.",
                    "Technical Definition: The diamond is permitted in generic class instance creation expressions and interacts with target typing and constructor inference.",
                    "Beginner-Friendly Explanation: Instead of writing new ArrayList<String>(), you can normally write new ArrayList<>();."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Explicit type arguments",
                            code: `List<String> names = new ArrayList<String>();`,
                            explanations: [
                                "String is written on both sides.",
                                "The constructor type is explicitly parameterized."
                            ]
                        },
                        {
                            description: "Diamond syntax",
                            code: `List<String> names = new ArrayList<>();`,
                            explanations: [
                                "The target type List<String> supplies the necessary context.",
                                "The compiler infers String for the constructor invocation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "ArrayList with diamond",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();

        names.add("Alice");
        names.add("Bob");

        System.out.println(names);
    }
}`,
                                explanations: [
                                    "The left side establishes List<String>.",
                                    "The diamond lets ArrayList infer String from the target type.",
                                    "The collection remains fully parameterized and type-safe."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[Alice, Bob]`,
                            explanations: [
                                "The ArrayList contains the two String values."
                            ]
                        },
                        explanations: [
                            "The diamond is the standard style for most straightforward generic object construction."
                        ]
                    }
                ],
                commonCases: [
                    "new ArrayList<>();",
                    "new HashMap<>();",
                    "new HashSet<>();",
                    "Generic application-specific classes."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming inference always chooses an expected type",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `var list = new ArrayList<>();`,
                                explanations: [
                                    "Using var removes an explicit target type from the left-hand declaration.",
                                    "The inferred type may not be the domain-specific generic type a developer intended."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<String> list = new ArrayList<>();`,
                                explanations: [
                                    "List<String> provides a clear target type.",
                                    "The diamond can infer String reliably."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: When inference produces an unexpected type, add an explicit target type or explicit type argument and inspect the compiler result."
                        ]
                    },
                    {
                        description: "Forcing an incompatible explicit type argument",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `static <T extends Number> T identity(T value) {
    return value;
}

// String is not permitted by T extends Number.
String value = identity("Java");`,
                                explanations: [
                                    "The method requires T to extend Number.",
                                    "String does not satisfy that bound."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Integer value = identity(100);`,
                                explanations: [
                                    "Integer satisfies the Number bound.",
                                    "The compiler can infer T as Integer."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Read the method's bounds before attempting to determine what types inference can legally select."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Type Inference - https://docs.oracle.com/javase/specs/jls/se26/html/jls-18.html",
                    "Dev.java - Type Inference - https://dev.java/learn/generics/",
                    "Java Tutorials - Type Inference - https://docs.oracle.com/javase/tutorial/java/generics/genTypeInference.html"
                ]
            }
        ]
    },

    {
        title: "6. Generics, Inheritance, and Subtyping",
        definitions: [
            "Core Definition: Generic subtyping describes how parameterized generic types relate to interfaces and superclasses.",
            "Technical Definition: Java preserves subtyping between parameterized types when the generic declaration itself establishes that relationship, but ordinary parameterization is invariant unless wildcard forms provide a compatible view.",
            "Beginner-Friendly Explanation: ArrayList<String> is a List<String>, but List<String> is not automatically a List<Object> just because String is an Object."
        ],
        lists: [
            {
                title: "6.1 Invariant Generic Types",
                definitions: [
                    "Core Definition: Generic invariance means that different parameterizations of the same generic declaration are not subtypes merely because their type arguments are related.",
                    "Technical Definition: If Child <: Parent, Java does not generally infer G<Child> <: G<Parent>.",
                    "Beginner-Friendly Explanation: A list of dogs is not considered a list of animals because someone could put a cat into a list of animals."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Invalid invariant assignment",
                            code: `List<Integer> integers = new ArrayList<>();
List<Number> numbers = integers;`,
                            explanations: [
                                "Integer extends Number.",
                                "However, List<Integer> is not a subtype of List<Number>.",
                                "Allowing the assignment would permit add(3.14) to a list intended for Integer values."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using a wildcard for read-oriented variance",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> integers = new ArrayList<>();
        integers.add(10);
        integers.add(20);

        List<? extends Number> numbers = integers;

        for (Number number : numbers) {
            System.out.println(number);
        }
    }
}`,
                                explanations: [
                                    "List<Integer> can be viewed through List<? extends Number>.",
                                    "The wildcard describes a list of an unknown Number subtype.",
                                    "Values can safely be read as Number."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `10
20`,
                            explanations: [
                                "The Integer values are exposed through their Number supertype."
                            ]
                        },
                        explanations: [
                            "Wildcards provide controlled flexibility without making generic types generally covariant."
                        ]
                    }
                ],
                commonCases: [
                    "Collection APIs.",
                    "Parent-child domain object lists.",
                    "Read-only views.",
                    "Generic method parameters requiring subtype flexibility."
                ]
            },

            {
                title: "6.2 Generic Inheritance",
                definitions: [
                    "Core Definition: Generic inheritance allows generic classes or interfaces to extend or implement other generic declarations.",
                    "Technical Definition: A generic subtype may specialize, preserve, or transform type parameters through extends and implements clauses.",
                    "Beginner-Friendly Explanation: A generic class can inherit from another generic class while deciding what its type parameters mean."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Specialized generic inheritance",
                            code: `class Animal {
    String name;
}

class Dog extends Animal { }

class Shelter<T extends Animal> {
    T animal;
}

class DogShelter extends Shelter<Dog> { }`,
                            explanations: [
                                "Shelter<T> is bounded by Animal.",
                                "Dog satisfies the Animal bound.",
                                "DogShelter specializes Shelter<T> as Shelter<Dog>."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic hierarchy",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class Animal {
        String sound() {
            return "animal";
        }
    }

    static class Dog extends Animal {
        @Override
        String sound() {
            return "bark";
        }
    }

    static class Shelter<T extends Animal> {
        T animal;

        Shelter(T animal) {
            this.animal = animal;
        }

        String describe() {
            return animal.sound();
        }
    }

    static class DogShelter extends Shelter<Dog> {
        DogShelter(Dog dog) {
            super(dog);
        }
    }

    public static void main(String[] args) {
        DogShelter shelter = new DogShelter(new Dog());

        System.out.println(shelter.describe());
    }
}`,
                                explanations: [
                                    "Dog is an Animal.",
                                    "Shelter<T> requires T to extend Animal.",
                                    "DogShelter binds T to Dog.",
                                    "Polymorphism invokes Dog.sound()."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `bark`,
                            explanations: [
                                "The concrete Dog implementation supplies the bark result."
                            ]
                        },
                        explanations: [
                            "Generic inheritance is useful when an abstraction should retain strong typing as it becomes more specialized."
                        ]
                    }
                ],
                commonCases: [
                    "Typed repositories.",
                    "Domain-specific collection abstractions.",
                    "Framework base classes.",
                    "Specialized service layers."
                ]
            },

            {
                title: "6.3 Generic Interfaces and Functional Types",
                definitions: [
                    "Core Definition: Generic interfaces can represent type-dependent behavior and commonly form the basis of reusable functional APIs.",
                    "Technical Definition: Interfaces such as Function<T, R> establish relationships between input and output types and can participate in lambda and method-reference target typing.",
                    "Beginner-Friendly Explanation: A generic functional interface can say, for example, 'take one type and produce another type.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic Function API",
                            code: `Function<String, Integer> length = text -> text.length();`,
                            explanations: [
                                "T is String.",
                                "R is Integer.",
                                "The lambda accepts String and returns Integer.",
                                "The target type provides the necessary generic function signature."
                            ]
                        },
                        {
                            description: "Custom generic functional interface",
                            code: `@FunctionalInterface
interface Converter<T, R> {
    R convert(T value);
}`,
                            explanations: [
                                "T is the input type.",
                                "R is the result type.",
                                "The interface can be implemented with lambdas."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Function<String, Integer>",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.function.Function;

public class Main {
    public static void main(String[] args) {
        Function<String, Integer> length = text -> text.length();

        int result = length.apply("Java");

        System.out.println(result);
    }
}`,
                                explanations: [
                                    "Function<T, R> accepts T and returns R.",
                                    "T is String and R is Integer.",
                                    "The lambda converts a String to its length."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `4`,
                            explanations: [
                                "The string Java contains four characters."
                            ]
                        },
                        explanations: [
                            "The Java API uses generic interfaces extensively to make higher-order operations type-safe. The official Function API defines Function<T,R> with T as input and R as result. :contentReference[oaicite:1]{index=1}"
                        ]
                    }
                ],
                commonCases: [
                    "Function<T,R>.",
                    "Predicate<T>.",
                    "Consumer<T>.",
                    "Supplier<T>.",
                    "Comparator<T>."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming generic invariance permits parent assignment",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `List<Integer> values = new ArrayList<>();
List<Number> numbers = values;`,
                                explanations: [
                                    "List<Integer> is not a subtype of List<Number>.",
                                    "The compiler rejects the assignment to preserve mutation safety."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<Integer> values = new ArrayList<>();
List<? extends Number> numbers = values;`,
                                explanations: [
                                    "The wildcard expresses that numbers is a view of a list producing some Number subtype."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Identify whether the desired relationship is inheritance of the generic declaration or variance of its type argument."
                        ]
                    },
                    {
                        description: "Conflicting generic inheritance",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `interface A<T> { }
interface B<T> extends A<String> { }
interface C<T> extends A<Integer> { }

// A single type cannot inherit both A<String> and A<Integer>.
class D<T> implements B<T>, C<T> { }`,
                                explanations: [
                                    "D would indirectly inherit the same generic interface A with two different parameterizations.",
                                    "Java rejects incompatible generic inheritance."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `interface A<T> { }

interface B<T> extends A<T> { }

class D<T> implements B<T> { }`,
                                explanations: [
                                    "The same type parameter is propagated consistently through the hierarchy."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Trace all generic superinterfaces and verify that each inherited generic declaration has one consistent parameterization."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Subtyping and Parameterized Types - https://docs.oracle.com/javase/specs/jls/se26/html/jls-4.html",
                    "Dev.java - Generics and Subtyping - https://dev.java/learn/generics/",
                    "Java SE 26 Function API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/function/Function.html"
                ]
            }
        ]
    },

    {
        title: "7. Raw Types and Legacy Interoperability",
        definitions: [
            "Core Definition: A raw type is the name of a generic type used without its type arguments.",
            "Technical Definition: Raw types exist primarily for compatibility with pre-generics Java code and weaken compile-time generic checking, often producing unchecked warnings.",
            "Beginner-Friendly Explanation: A raw List is a generic List used without saying what kind of objects it contains."
        ],
        lists: [
            {
                title: "7.1 Raw Generic Types",
                definitions: [
                    "Core Definition: A raw type omits the generic type arguments from a generic declaration.",
                    "Technical Definition: If a generic class or interface is used without its type arguments in specified raw-type contexts, the type is treated as raw and certain generic checks are weakened.",
                    "Beginner-Friendly Explanation: List instead of List<String> tells Java not to enforce the list's element type through generics."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Raw List",
                            code: `List raw = new ArrayList();`,
                            explanations: [
                                "List is used without <String> or another type argument.",
                                "The compiler may issue raw-type or unchecked warnings depending on subsequent operations."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Runtime danger caused by a raw type",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List raw = new ArrayList();

        raw.add("Java");
        raw.add(100);

        String first = (String) raw.get(0);

        System.out.println(first);
        System.out.println(raw.get(1));
    }
}`,
                                explanations: [
                                    "The raw list permits different unrelated values.",
                                    "The first retrieval is explicitly cast to String.",
                                    "The Integer remains in the same collection and can cause a runtime cast failure if incorrectly treated as String."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Java
100`,
                            explanations: [
                                "This particular program succeeds because the second value is retrieved as Object and is printed without an invalid cast.",
                                "A later String cast of the Integer would throw ClassCastException."
                            ]
                        },
                        explanations: [
                            "Raw types move some type errors from compile time toward runtime."
                        ]
                    }
                ],
                commonCases: [
                    "Legacy APIs created before Java Generics.",
                    "Migration projects.",
                    "Interfacing with libraries that expose raw signatures."
                ]
            },

            {
                title: "7.2 Unchecked Warnings and Conversions",
                definitions: [
                    "Core Definition: An unchecked operation is one for which the compiler cannot fully verify generic type safety.",
                    "Technical Definition: Unchecked conversions and invocations arise when raw types or other legacy constructs prevent complete compile-time verification of parameterized types.",
                    "Beginner-Friendly Explanation: Java is warning you that it cannot prove your generic code is safe."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Unchecked assignment",
                            code: `List raw = new ArrayList();
List<String> names = raw;`,
                            explanations: [
                                "The raw list loses the compiler's knowledge of its element type.",
                                "Assigning it to List<String> requires an unchecked conversion.",
                                "The warning signals that the raw list could contain non-String values."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Parameterized migration",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();

        names.add("Alice");
        names.add("Bob");

        for (String name : names) {
            System.out.println(name);
        }
    }
}`,
                                explanations: [
                                    "The collection is parameterized from the beginning.",
                                    "No unchecked conversion is needed.",
                                    "The enhanced for loop retrieves String values directly."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice
Bob`,
                            explanations: [
                                "Both list elements satisfy the declared String element type."
                            ]
                        },
                        explanations: [
                            "The preferred solution to an unchecked warning is usually to redesign or parameterize the affected code rather than suppress the warning."
                        ]
                    }
                ],
                commonCases: [
                    "Legacy collection APIs.",
                    "Reflection-based generic code.",
                    "Legacy libraries without generic signatures.",
                    "Unsafe casts involving parameterized types."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Mixing raw and parameterized collections",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `List raw = new ArrayList();
raw.add(100);

List<String> names = raw;
String name = names.get(0);`,
                                explanations: [
                                    "The raw collection accepts the Integer.",
                                    "The assignment falsely presents it as List<String>.",
                                    "The compiler may emit unchecked warnings, and a runtime cast can fail when get() is used as String."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `List<String> names = new ArrayList<>();
names.add("Alice");

String name = names.get(0);`,
                                explanations: [
                                    "The collection's element type is known from the declaration.",
                                    "The compiler prevents incompatible additions."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Trace the data source backward from the warning and parameterize the earliest raw declaration possible."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Raw Types - https://docs.oracle.com/javase/specs/jls/se26/html/jls-4.html",
                    "Dev.java - Restrictions and Generics - https://dev.java/learn/generics/restrictions/",
                    "Java Tutorials - Raw Types - https://docs.oracle.com/javase/tutorial/java/generics/rawTypes.html"
                ]
            }
        ]
    },

    {
        title: "8. Type Erasure, Reifiable Types, and Generic Restrictions",
        definitions: [
            "Core Definition: Type erasure is the mechanism by which Java removes most generic type-parameter information during compilation while preserving the generic source-level type system.",
            "Technical Definition: The compiler erases type parameters to their bounds or Object when unbounded, inserts casts as needed, and may generate bridge methods to preserve polymorphism; this creates important restrictions around runtime generic type information.",
            "Beginner-Friendly Explanation: Java uses generics mainly to check your program at compile time, but the runtime class usually does not remember the exact generic argument such as String or Integer."
        ],
        lists: [
            {
                title: "8.1 Erasure of Generic Types",
                definitions: [
                    "Core Definition: Type erasure replaces type variables in generic implementations with their bounds or Object.",
                    "Technical Definition: The Java compiler translates generic source code into bytecode whose ordinary method and class representations are compatible with the erased type system while inserting necessary casts.",
                    "Beginner-Friendly Explanation: List<String> and List<Integer> share the same runtime generic class representation."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Conceptual erasure",
                            code: `class Box<T> {
    T get() {
        return null;
    }
}

// Conceptually, an unbounded T is erased toward Object.
class ErasedBox {
    Object get() {
        return null;
    }
}`,
                            explanations: [
                                "The source-level generic API exposes T.",
                                "An unbounded T is erased toward Object.",
                                "Compiler-generated casts may restore the source-level type where required."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Same runtime class for different parameterizations",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> strings = new ArrayList<>();
        List<Integer> integers = new ArrayList<>();

        System.out.println(strings.getClass() == integers.getClass());
    }
}`,
                                explanations: [
                                    "strings and integers have different compile-time parameterizations.",
                                    "At runtime both are instances of ArrayList.",
                                    "The generic type argument does not create a separate runtime ArrayList class."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `true`,
                            explanations: [
                                "Both variables reference the same runtime class, ArrayList."
                            ]
                        },
                        explanations: [
                            "This reflects the fundamental erasure-based runtime model of Java generics."
                        ]
                    }
                ],
                commonCases: [
                    "Runtime reflection of generic classes.",
                    "Bridge-method behavior.",
                    "Generic array restrictions.",
                    "Reflection APIs exposing generic signatures separately from erased runtime classes."
                ]
            },

            {
                title: "8.2 Reifiable and Non-Reifiable Types",
                definitions: [
                    "Core Definition: A reifiable type is a type whose runtime representation contains enough information for certain runtime type operations.",
                    "Technical Definition: Parameterized types with specific type arguments are generally non-reifiable, while raw types, non-generic classes, primitive types, arrays with reifiable component types, and certain wildcard forms fall into reifiable categories defined by the JLS.",
                    "Beginner-Friendly Explanation: A reifiable type retains enough runtime information for Java to know what kind of type it is during certain runtime checks."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Valid runtime check with an unbounded wildcard",
                            code: `if (value instanceof List<?>) {
    System.out.println("It is a List.");
}`,
                            explanations: [
                                "List<?> is reifiable for the relevant runtime check.",
                                "The code checks whether value is some List without requiring a specific erased type argument."
                            ]
                        },
                        {
                            description: "Invalid runtime check with a concrete parameterization",
                            code: `// Not permitted:
// if (value instanceof List<String>) { }`,
                            explanations: [
                                "The JVM does not retain String as the ordinary runtime type argument of List.",
                                "The source-level parameterization is therefore not available for this instanceof operation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Safe generic runtime check",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        Object value = new ArrayList<String>();

        if (value instanceof List<?>) {
            System.out.println("The object is a List.");
        }
    }
}`,
                                explanations: [
                                    "The variable value has type Object.",
                                    "The runtime object is an ArrayList<String>.",
                                    "instanceof List<?> checks the reifiable generic form without pretending the runtime knows String."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `The object is a List.`,
                            explanations: [
                                "The runtime object implements List."
                            ]
                        },
                        explanations: [
                            "Use <?> when the runtime check only needs to establish that an object is a List regardless of its element type."
                        ]
                    }
                ],
                commonCases: [
                    "instanceof checks.",
                    "Generic array restrictions.",
                    "Reflection and generic metadata.",
                    "Runtime validation of generic containers."
                ]
            },

            {
                title: "8.3 Restrictions on Generic Types",
                definitions: [
                    "Core Definition: Java places specific restrictions on generic declarations because type parameters are erased and because generic types are designed around reference types.",
                    "Technical Definition: Restrictions include prohibition of primitive type arguments, direct instantiation of type variables, certain static uses of class type parameters, generic array creation, and some runtime type operations.",
                    "Beginner-Friendly Explanation: Generics are powerful, but Java does not allow every operation you might intuitively try with T."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Primitive wrapper workaround",
                            code: `List<Integer> values = new ArrayList<>();
values.add(10);`,
                            explanations: [
                                "Integer is used instead of int.",
                                "Autoboxing converts the primitive literal 10 into an Integer object."
                            ]
                        },
                        {
                            description: "Class token workaround for constructing T",
                            code: `static <T> T create(Class<T> type)
        throws ReflectiveOperationException {
    return type.getDeclaredConstructor().newInstance();
}`,
                            explanations: [
                                "The Class<T> token supplies runtime type information explicitly.",
                                "Reflection can then request a constructor for the actual class represented by the token.",
                                "A plain new T() is prohibited because T is erased and is not a concrete constructor target."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using Class<T> as an explicit runtime type token",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    public static <T> T create(Class<T> type)
            throws ReflectiveOperationException {

        return type.getDeclaredConstructor().newInstance();
    }

    public static void main(String[] args)
            throws ReflectiveOperationException {

        String value = create(String.class);

        System.out.println(value.isEmpty());
    }
}`,
                                explanations: [
                                    "String.class supplies runtime type information.",
                                    "The generic method relates Class<T> to the returned T.",
                                    "Reflection invokes the no-argument constructor."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `true`,
                            explanations: [
                                "A newly constructed String is empty, so isEmpty() returns true."
                            ]
                        },
                        explanations: [
                            "This demonstrates an explicit mechanism for providing runtime type information when erasure prevents new T()."
                        ]
                    },
                    {
                        description: "Use a collection instead of a generic array",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static <T> List<T> createList() {
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        List<String> names = createList();

        names.add("Java");

        System.out.println(names);
    }
}`,
                                explanations: [
                                    "The method avoids the restricted new T[] pattern.",
                                    "ArrayList<T> works naturally with erased generic types.",
                                    "The return type preserves String through inference."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[Java]`,
                            explanations: [
                                "The newly created typed list receives the String Java."
                            ]
                        },
                        explanations: [
                            "Collection types are often a safer and simpler alternative to generic arrays."
                        ]
                    }
                ],
                commonCases: [
                    "Class<T> runtime type tokens.",
                    "Supplier<T> or factory methods.",
                    "Collections instead of generic arrays.",
                    "Wrapper types for primitive values."
                ]
            },

            {
                title: "8.4 Heap Pollution and @SafeVarargs",
                definitions: [
                    "Core Definition: Heap pollution occurs when a variable of a parameterized type refers to an object that is not of that parameterized type.",
                    "Technical Definition: Heap pollution is commonly caused by unsafe operations involving raw types, unchecked conversions, or non-reifiable varargs and can lead to delayed ClassCastException.",
                    "Beginner-Friendly Explanation: Heap pollution means the compiler thinks a variable contains one generic type, but the object can actually contain something else."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic varargs warning context",
                            code: `@SafeVarargs
static <T> void printAll(T... values) {
    for (T value : values) {
        System.out.println(value);
    }
}`,
                            explanations: [
                                "@SafeVarargs suppresses eligible unchecked-varargs warnings when the implementation genuinely does not perform unsafe operations on the varargs array.",
                                "The annotation is a promise by the method implementation that the operation is safe with respect to heap pollution."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Safe varargs processing",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    @SafeVarargs
    static <T> void printAll(T... values) {
        for (T value : values) {
            System.out.println(value);
        }
    }

    public static void main(String[] args) {
        printAll("A", "B", "C");
    }
}`,
                                explanations: [
                                    "The method only reads from the varargs sequence.",
                                    "It does not expose or replace the backing array with incompatible values.",
                                    "The annotation documents that the implementation has been checked for the relevant generic-varargs safety concern."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A
B
C`,
                            explanations: [
                                "Each supplied String is printed."
                            ]
                        },
                        explanations: [
                            "Use @SafeVarargs only when the method's implementation actually satisfies the safety conditions of the annotation."
                        ]
                    }
                ],
                commonCases: [
                    "Generic utility methods with varargs.",
                    "Legacy unchecked code.",
                    "Library APIs that need variable numbers of generic arguments.",
                    "Warnings involving non-reifiable varargs."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Trying to create an instance of a type variable",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `static <T> T create() {
    return new T();
}`,
                                explanations: [
                                    "T is a type variable, not a concrete class name.",
                                    "Due to erasure, Java cannot directly select the appropriate constructor for T."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `static <T> T create(
        Class<T> type)
        throws ReflectiveOperationException {

    return type.getDeclaredConstructor().newInstance();
}`,
                                explanations: [
                                    "Class<T> explicitly supplies the runtime class.",
                                    "Reflection can use that class to construct the object."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: When a generic operation needs runtime type information, determine whether a Class<T>, Supplier<T>, factory, or constructor reference can provide it."
                        ]
                    },
                    {
                        description: "Creating a generic array",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `static <T> T[] create(int size) {
    return new T[size];
}`,
                                explanations: [
                                    "The runtime component type of T is not directly available.",
                                    "Generic array creation is therefore prohibited."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `static <T> List<T> create(int size) {
    return new java.util.ArrayList<>(size);
}`,
                                explanations: [
                                    "A generic collection does not require reified array component information.",
                                    "The compiler can preserve the source-level generic type relationship."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Prefer collections or accept a runtime Class/array factory when an actual array is required."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Type Erasure and Related Type Rules - https://docs.oracle.com/javase/specs/jls/se26/html/jls-4.html",
                    "Dev.java - Type Erasure - https://dev.java/learn/generics/type-erasure/",
                    "Dev.java - Restrictions on Generics - https://dev.java/learn/generics/restrictions/",
                    "Java Tutorials - Type Erasure - https://docs.oracle.com/javase/tutorial/java/generics/erasure.html",
                    "Java SE 26 Class API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Class.html"
                ]
            }
        ]
    }
]/*[
    {
        title: "What is Generics?", definitions: [
            `Java Generics allow you to write classes, interfaces, and methods that work with various data types while ensuring compile-time type safety.`,
            `By passing data types as parameters, you eliminate the need for casting and avoid runtime ClassCastException errors.`,
            `Without generics, you can add any type, leading to runtime errors.`,
            `With generics (<dataType>), only data type (e.g. Integers, String, Double) are allowed.`
        ]
    }, {
        title: 'Naming Conventions', definition: 'By convention, Java uses single, uppercase letters to differentiate type parameters from regular class names:',
        table: {
            equalWidth: true,
            td: [
                ['T', 'Type (General placeholder)'],
                ['K', 'Key (Used in Maps)'],
                ['V', 'Value (Used in Maps)'],
                ['E', 'Element (Used by the Collections Framework)'],
                ['S, U, V', '2nd, 3rd, and 4th types when T is already in use'],
            ]
        }
    }, {
        title: 'Generic Classes', definitions: [
            `A class that can operate on objects of different data types.`,
            `It uses a type parameter (e.g., <T>) defined after the class name to act as a placeholder for the actual data type used during instantiation.`
        ],
        example: {
            codeExample: {
                code: `class Box<T> {\n    private T value;\n\n    public void set(T value) { this.value = value; }\n    public T get() { return value; }\n}\n
public class Main {\n    public static void main(String[] args) {
        Box<Integer> intBox = new Box<>();\n        intBox.set(100);\n        System.out.println(intBox.get()); // 100\n
        Box<String> strBox = new Box<>();\n        strBox.set("Hello");\n        System.out.println(strBox.get()); // Hello\n    }\n}`
            }, outputExample: {outputCode: `100\nHello`},
            explanations: [
                `<T> is a type parameter (can be any name, usually T, E, K, V).`,
                `When you create an object, you specify the actual type (Integer, String, etc.).`,
                `The same class works with different data types safely.`
            ]
        }
    }, {
        title: 'Generic Method', definitions: [
            `A method that introduces its own type parameters, allowing flexible data handling.`,
            `The type parameter is placed <T> before the return type, allowing the method to accept arguments of different types and letting the compiler infer the exact type automatically.`
        ], example: {
            codeExample: {
                code: `class Display {\n    public <T> void show(T item) {\n        System.out.println(item);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {
        Display d = new Display();\n        d.<String>show("Java Generics");\n        d.show(101);    // Type inferred automatically\n    }\n}`
            }, outputExample: {outputCode: `Java Generics`},
            explanations: [
                `<T> before the return type declares a generic type for that method.`,
                `You can pass any type, and Java automatically detects it.`
            ]
        }
    }, {
        title: 'Multiple Type Parameters', definitions: [
            `It allow classes, interfaces, and methods to work with more than one unknown data type simultaneously.`,
            `By declaring comma-separated placeholders (like <K, V>), you enforce strict compile-time type safety across different objects without needing to rewrite code.`
        ], lists: [
            {
                title: 'Generic Class with Multiple Type Parameters', 
                definition: 'A template for a class that can handle multiple placeholder types simultaneously. When you instantiate the class, you declare the specific types it will manage.',
                example: {
                    codeExample: {
                        code: `class Pair<T, U> {\n    private T first;\n    private U second;\n
    public Pair(T first, U second) {\n        this.first = first;\n        this.second = second;\n    }\n
    public T getFirst() { return first; }\n    public U getSecond() { return second; }\n}\n
public class Main {
    public static void main(String[] args) {\n        Pair<String, Integer> personAge = new Pair<>("Alice", 30); \n\n        System.out.println(personAge.getFirst());\n        System.out.println(personAge.getSecond());\n    }\n}`
                    }, outputExample: {outputCode: `Alice\n30`},
                    explanations: [
                        `The Pair class allows you to bind two unrelated objects into a single container.`,
                        `By defining <T, U>, you guarantee that getFirst() will only return the T type, and getSecond() will only return the U type. `,
                        `It prevents runtime ClassCastException errors.`
                    ]
                }
            }, {
                title: 'Generic Method with Multiple Type Parameters', 
                definitions: [
                    `A method that declares its own type parameters independent of the class it belongs to.`,
                    `The type parameters are written inside angle brackets immediately before the method's return type.`
                ],
                example: {
                    codeExample: {
                        code: `public class Util {
    // Generic Method Declaration\n    public static <K, V> void printPairDetails(K key, V value) {\n        System.out.println("Key Type: " \n            + key.getClass().getSimpleName()\n            + " | Value: " + value);\n    }\n
    // Calling the Generic Method\n    public static void main(String[] args) {\n        // Automatically infers types <String, Integer>\n        printPairDetails("Score", 95); \n    }\n}`
                    }, outputExample: {outputCode: `Key Type: String | Value: 95`},
                    explanations: [
                        `The method printPairDetails is completely separate from any generic class constraints`,
                        ` The <K, V> signature instructs the compiler to deduce the types of arguments passed in at runtime, allowing you to reuse this method with any combination of objects.`
                    ]
                }
            },
        ]
    }, {
        title: 'Bounded Type Parameters', definitions: [
            `Java bounded type parameters are used to restrict the types that can be used as arguments in generic classes, interfaces, and methods`,
            ` By defining a bound, you ensure the placeholder type (like <T>) only accepts a specific class (or its subclasses) or interfaces, allowing safe access to specific methods.`
        ],
        lists: [
            {
                title: 'Upper Bound (extends)', definitions: [
                    `Restricts a generic type to a specific class/interface or any of its subclasses.`,
                    `Used to ensure a generic type has access to the methods and fields of that upper bound.`,
                    <><strong>Keyword</strong>: extends (works for both classes and interfaces)</>,
                    <><strong>Syntax</strong>: {`<T extends SuperClass> or <T extends Interface1 & Interface2> (for multiple bounds)`}</>
                ], example: {
                    codeExample: {
                        code: `// Upper bound: T must be 'Number' or a subclass (e.g., Integer, Double)
class Calculator<T extends Number> {\n    public void printDoubleValue(T number) {\n        // Safe to call doubleValue() because all 'Numbers' have it\n        System.out.println(number.doubleValue());\n    }\n}

public class Main {
    public static void main(String[] args) {\n        Calculator<Integer> intCalc = new Calculator<>();      // Valid\n        // Calculator<String> stringCalc = new Calculator<>(); // COMPILE-TIME ERROR!\n
        intCalc.printDoubleValue(1);\n    }\n}`
                    }, outputExample: {outputCode: `1.0`},
                    explanations: [
                        `The compiler restricts T to Number and its subclasses. `,
                        `You can safely call doubleValue() on the generic object because the compiler knows that any type passed to T will have this method.`
                    ]
                }
            }, {
                title: 'Lower Bounds (super)', definitions: [
                    `Restricts a generic type to a specific class/interface or any of its superclasses. `,
                    `This is primarily used with wildcards (?) to specify that a method can accept a type or any of its parent types.`,
                    <><strong>Keyword</strong>: super</>,
                    <><strong>Syntax</strong>: {`<? super SubClass>`}</>
                ], example: {
                    codeExample: {
                        code: `import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {
    // Wildcard lower bound: List must be of 'Integer' or a superclass (e.g., Number, Object)
    public static void addNumbers(List<? super Integer> list) {\n        list.add(10);\n        list.add(20);\n    }\n
    public static void main(String[] args) {\n        // Create a List of Number (which is a superclass of Integer)\n        List<Number> numberList = new ArrayList<>();\n
        // Pass the list to the method\n        addNumbers(numberList);\n
        // Print the output\n        System.out.println("List contents: " + numberList);\n    }\n}`
                    }, outputExample: {outputCode: `List contents: [10, 20]`},
                    explanations: [` Because ? super Integer guarantees the list can hold at least Integer objects (or any higher-level class like Number), it is perfectly safe to write Integer instances into the collection.`]
                }
            }
        ]
    }, {
        title: 'Wildcards (?)'
    }
]



1. Unbounded Wildcard (<?>)Definition: Represents an unknown type. It is useful when you want to write a method that operates on generic collections in a type-independent way using only methods available in the Object class.Example:javapublic void printList(List<?> list) {
    for (Object obj : list) {
        System.out.println(obj);
    }
}
Use code with caution.Explanation: List<?> can accept List<String>, List<Integer>, List<Double>, etc.. You can read elements from it as type Object, but it is read-only—you cannot add elements to it (except null) because the compiler cannot guarantee type safety.2. Upper-Bounded Wildcard (<? extends T>)Definition: Restricts the unknown type to a specific class/interface (T) or any of its subclasses (subtypes). Use this when you are reading data from a data structure (known as the "Producer").Example:javapublic double sumOfList(List<? extends Number> list) {
    double sum = 0.0;
    for (Number n : list) {
        sum += n.doubleValue();
    }
    return sum;
}
Use code with caution.Explanation: This method accepts List<Integer>, List<Float>, List<Double>, or List<Number>. Inside the loop, you are guaranteed that all items are subclasses of Number, allowing you to safely call .doubleValue(). Like the unbounded wildcard, you cannot add new items here, as the exact specific subtype in the list is unknown.3. Lower-Bounded Wildcard (<? super T>)Definition: Restricts the unknown type to a specific class/interface (T) or any of its superclasses (supertypes). Use this when you are writing/adding data to a data structure (known as the "Consumer").Example:javapublic void addIntegers(List<? super Integer> list) {
    list.add(10);
    list.add(20);
}
Use code with caution.Explanation: Because this list is defined as <? super Integer>, you can pass a List<Integer>, List<Number>, or List<Object>. You can safely write Integer objects to the list because any of its supertypes can accept an integer. However, reading from it is unsafe because you can only guarantee the objects are instances of Object.
*/