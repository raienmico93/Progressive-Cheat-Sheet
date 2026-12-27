import { type Components } from "../../../../components/Documentation"

export const JavaComparable: Components[] = [
    {
        title: "Java Comparable Interface",
        definitions: [
            "The Comparable interface is used to define a natural ordering for objects of a class, allowing them to be sorted automatically by methods like Collections.sort() or Arrays.sort().",
            "In Java, the Comparable<T> interface is a generic interface with a single method int compareTo(T o) that compares this object with the specified object for order. It returns a negative integer, zero, or a positive integer if this object is less than, equal to, or greater than the specified object.",
            "Comparable is a way to tell Java how to sort objects of your own class. You implement one method that compares two objects and says which one comes first."
        ],
        lists: [
            {
                title: "The Comparable Interface and compareTo Method",
                definitions: [
                    "The Comparable interface contains a single abstract method compareTo(T o) that returns an integer indicating the relative order of two objects.",
                    "The interface is declared as Comparable<T>, where T is the type of objects that may be compared to this object. The compareTo method must return a negative integer, zero, or a positive integer as this object is less than, equal to, or greater than the specified object.",
                    "Comparable is like a built-in rule that says how to compare two things of the same type. You write one method that compares this object with another and returns a number: negative if this is smaller, zero if equal, positive if this is larger."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General structure of a class implementing Comparable with generic type.",
                                    code: `public class MyClass implements Comparable<MyClass> {\n    // fields, constructors, methods\n    \n    @Override\n    public int compareTo(MyClass other) {\n        // comparison logic\n        // return negative, zero, or positive\n    }\n}`,
                                    explanations: [
                                        "The class declares that it implements Comparable<MyClass>.",
                                        "The compareTo method must be public and take one parameter of type MyClass.",
                                        "The method returns an int that indicates order: negative if this < other, zero if equal, positive if this > other.",
                                        "The @Override annotation is recommended to catch mistakes."
                                    ]
                                },
                                {
                                    description: "Example: comparing integers.",
                                    code: `public class Person implements Comparable<Person> {\n    private int age;\n    \n    public Person(int age) {\n        this.age = age;\n    }\n    \n    @Override\n    public int compareTo(Person other) {\n        return this.age - other.age; // ascending by age\n    }\n}`,
                                    explanations: [
                                        "This implementation compares persons based on their age.",
                                        "Subtracting the other age from this age yields negative if this age is smaller, zero if equal, positive if larger.",
                                        "Be cautious with integer overflow: better use Integer.compare(this.age, other.age)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "A complete example of a Person class implementing Comparable and sorting a list.",
                                codeExamples: [
                                    {
                                        description: "Person class with compareTo based on age, and a Main class that sorts and prints.",
                                        code: `import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;\n\nclass Person implements Comparable<Person> {\n    private String name;\n    private int age;\n    \n    public Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n    \n    public String getName() {\n        return name;\n    }\n    \n    public int getAge() {\n        return age;\n    }\n    \n    @Override\n    public int compareTo(Person other) {\n        // Compare by age ascending; if ages equal, compare by name\n        int ageCompare = Integer.compare(this.age, other.age);\n        if (ageCompare != 0) {\n            return ageCompare;\n        }\n        return this.name.compareTo(other.name);\n    }\n    \n    @Override\n    public String toString() {\n        return name + " (" + age + ")";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Person> people = new ArrayList<>();\n        people.add(new Person("Alice", 30));\n        people.add(new Person("Bob", 25));\n        people.add(new Person("Charlie", 30));\n        people.add(new Person("David", 22));\n        \n        System.out.println("Before sorting:");\n        people.forEach(System.out::println);\n        \n        Collections.sort(people);\n        \n        System.out.println("\\nAfter sorting:");\n        people.forEach(System.out::println);\n    }\n}`,
                                        explanations: [
                                            "Person implements Comparable<Person> and overrides compareTo.",
                                            "The compareTo first compares by age using Integer.compare (avoids overflow), then by name if ages are equal.",
                                            "Collections.sort() uses the natural ordering defined by compareTo.",
                                            "The list is sorted ascending by age, and for equal ages, alphabetically by name.",
                                            "The output shows the list before and after sorting."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Before sorting:\nAlice (30)\nBob (25)\nCharlie (30)\nDavid (22)\n\nAfter sorting:\nDavid (22)\nBob (25)\nAlice (30)\nCharlie (30)`,
                                    explanations: [
                                        "The before list is in insertion order.",
                                        "After sorting, David (22) comes first, then Bob (25), then Alice and Charlie both age 30. Since they have same age, they are ordered by name: Alice before Charlie.",
                                        "The output confirms that the natural ordering works as expected."
                                    ]
                                },
                                explanations: [
                                    "This example demonstrates a typical implementation with multi-field comparison.",
                                    "Using Integer.compare is safe and readable.",
                                    "The toString method provides a readable output."
                                ]
                            },
                            {
                                description: "Using Comparable with TreeSet to maintain sorted order automatically.",
                                codeExamples: [
                                    {
                                        description: "Person class with natural ordering, inserted into a TreeSet.",
                                        code: `import java.util.Set;\nimport java.util.TreeSet;\n\nclass Student implements Comparable<Student> {\n    private String id;\n    private String name;\n    \n    public Student(String id, String name) {\n        this.id = id;\n        this.name = name;\n    }\n    \n    @Override\n    public int compareTo(Student other) {\n        return this.id.compareTo(other.id); // sort by student ID\n    }\n    \n    @Override\n    public String toString() {\n        return id + ": " + name;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<Student> students = new TreeSet<>();\n        students.add(new Student("S102", "Alice"));\n        students.add(new Student("S101", "Bob"));\n        students.add(new Student("S103", "Charlie"));\n        \n        System.out.println("Students in TreeSet (sorted by ID):");\n        students.forEach(System.out::println);\n    }\n}`,
                                        explanations: [
                                            "TreeSet uses the natural ordering of elements (via compareTo) to maintain sorted order.",
                                            "Student implements Comparable and compares by id.",
                                            "Elements are added in non-sorted order, but the TreeSet will store them sorted.",
                                            "The forEach prints them in sorted order: S101, S102, S103.",
                                            "No explicit sorting call is needed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Students in TreeSet (sorted by ID):\nS101: Bob\nS102: Alice\nS103: Charlie`,
                                    explanations: [
                                        "The TreeSet automatically orders elements based on compareTo.",
                                        "The output shows the students sorted by their ID in ascending order.",
                                        "This demonstrates use of Comparable with sorted collections."
                                    ]
                                },
                                explanations: [
                                    "TreeSet is a classic example of a collection that relies on natural ordering.",
                                    "When adding elements, they are placed in the correct position based on compareTo.",
                                    "This avoids the need for a separate Comparator."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Sorting a list of employees by their employee ID or name in reports.",
                            "Maintaining a sorted collection of products by price for an e-commerce catalog.",
                            "Ordering events by timestamp in a logging or scheduling system.",
                            "Using TreeMap with keys that implement Comparable for automatic key ordering."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using subtraction for integer comparison, leading to overflow.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: subtraction can overflow.",
                                        code: `class Number implements Comparable<Number> {\n    int value;\n    Number(int value) { this.value = value; }\n    @Override\n    public int compareTo(Number other) {\n        return this.value - other.value; // overflow risk\n    }\n}`,
                                        explanations: [
                                            "If this.value is large positive and other.value is large negative, subtraction may overflow and produce wrong sign.",
                                            "Example: this.value = Integer.MAX_VALUE, other.value = Integer.MIN_VALUE gives overflow.",
                                            "This breaks the compareTo contract, causing unpredictable sorting."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using Integer.compare.",
                                        code: `class Number implements Comparable<Number> {\n    int value;\n    Number(int value) { this.value = value; }\n    @Override\n    public int compareTo(Number other) {\n        return Integer.compare(this.value, other.value);\n    }\n}`,
                                        explanations: [
                                            "Integer.compare(int x, int y) returns -1, 0, or 1 without overflow.",
                                            "It is safe for all integer values.",
                                            "Similarly, use Long.compare, Double.compare, etc."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use wrapper compare methods for numeric types to avoid overflow.",
                                    "This is a common pitfall for beginners."
                                ]
                            },
                            {
                                description: "Inconsistent compareTo with equals, leading to unexpected behavior in sorted sets.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: compareTo not consistent with equals.",
                                        code: `class Product implements Comparable<Product> {\n    String name;\n    double price;\n    Product(String name, double price) { this.name = name; this.price = price; }\n    @Override\n    public boolean equals(Object o) {\n        if (this == o) return true;\n        if (!(o instanceof Product)) return false;\n        Product p = (Product) o;\n        return name.equals(p.name) && Double.compare(p.price, price) == 0;\n    }\n    @Override\n    public int compareTo(Product other) {\n        // Compare only by price, ignoring name\n        return Double.compare(this.price, other.price);\n    }\n}`,
                                        explanations: [
                                            "equals considers both name and price, but compareTo only uses price.",
                                            "Two products with same price but different names will be considered equal by compareTo (returns 0) but not by equals.",
                                            "In a TreeSet, adding two such products will result in only one being stored because TreeSet uses compareTo for uniqueness."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: make compareTo consistent with equals.",
                                        code: `class Product implements Comparable<Product> {\n    String name;\n    double price;\n    Product(String name, double price) { this.name = name; this.price = price; }\n    @Override\n    public boolean equals(Object o) {\n        if (this == o) return true;\n        if (!(o instanceof Product)) return false;\n        Product p = (Product) o;\n        return name.equals(p.name) && Double.compare(p.price, price) == 0;\n    }\n    @Override\n    public int compareTo(Product other) {\n        int priceCompare = Double.compare(this.price, other.price);\n        if (priceCompare != 0) {\n            return priceCompare;\n        }\n        return this.name.compareTo(other.name); // include name to be consistent\n    }\n}`,
                                        explanations: [
                                            "Now compareTo compares both price and name, matching equals.",
                                            "If two products are equal by equals, compareTo returns 0.",
                                            "This ensures TreeSet and other sorted collections behave consistently."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Consistency with equals is not strictly required but highly recommended.",
                                    "If inconsistent, sorted collections may contain duplicate elements considered equal by equals but not by compareTo, or miss elements.",
                                    "Always design compareTo to include all fields used in equals if possible."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Comparable Interface - https://docs.oracle.com/javase/8/docs/api/java/lang/Comparable.html",
                            "Java Tutorials: Object Ordering - https://docs.oracle.com/javase/tutorial/collections/interfaces/order.html"
                        ]
                    }
                ]
            },
            {
                title: "Natural Ordering and Sorting with Comparable",
                definitions: [
                    "Natural ordering is the default ordering defined by a class's compareTo method, which is used automatically by sorting methods when no explicit Comparator is provided.",
                    "In Java, natural ordering is a total order imposed by a class's implementation of Comparable, and it is used by methods like Collections.sort(), Arrays.sort(), and sorted collections like TreeSet and TreeMap when no Comparator is supplied.",
                    "Natural ordering is the 'default' way objects of a class are sorted. For example, strings sort alphabetically, numbers sort numerically. You define it by implementing Comparable."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using Collections.sort() with a list of Comparable objects.",
                                    code: `List<String> names = new ArrayList<>();\nnames.add("banana");\nnames.add("apple");\nnames.add("cherry");\nCollections.sort(names); // natural ordering for String\nSystem.out.println(names); // [apple, banana, cherry]`,
                                    explanations: [
                                        "String implements Comparable<String>, defining lexicographical order.",
                                        "Collections.sort() uses the compareTo method of each element.",
                                        "The list is sorted in ascending natural order.",
                                        "No Comparator is needed."
                                    ]
                                },
                                {
                                    description: "Using Arrays.sort() with an array of custom Comparable objects.",
                                    code: `Person[] people = { new Person("Alice", 30), new Person("Bob", 25) };\nArrays.sort(people); // Person must implement Comparable`,
                                    explanations: [
                                        "Arrays.sort() works similarly to Collections.sort() but for arrays.",
                                        "The array is sorted in place based on compareTo.",
                                        "The Person class must implement Comparable<Person>."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sorting a list of custom objects by natural order and by reverse order.",
                                codeExamples: [
                                    {
                                        description: "Using both natural and reverse order sorting.",
                                        code: `import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;\n\nclass Employee implements Comparable<Employee> {\n    private String name;\n    private double salary;\n    \n    public Employee(String name, double salary) {\n        this.name = name;\n        this.salary = salary;\n    }\n    \n    @Override\n    public int compareTo(Employee other) {\n        return Double.compare(this.salary, other.salary); // natural by salary\n    }\n    \n    @Override\n    public String toString() {\n        return name + " ($" + salary + ")";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Employee> employees = new ArrayList<>();\n        employees.add(new Employee("Alice", 55000));\n        employees.add(new Employee("Bob", 48000));\n        employees.add(new Employee("Charlie", 60000));\n        \n        System.out.println("Original order:");\n        employees.forEach(System.out::println);\n        \n        Collections.sort(employees); // natural ascending by salary\n        System.out.println("\\nSorted by salary (natural):");\n        employees.forEach(System.out::println);\n        \n        Collections.sort(employees, Collections.reverseOrder()); // descending\n        System.out.println("\\nSorted by salary (reverse):");\n        employees.forEach(System.out::println);\n    }\n}`,
                                        explanations: [
                                            "Employee implements Comparable with natural ordering by salary.",
                                            "Collections.sort(employees) sorts ascending by salary.",
                                            "Collections.sort(employees, Collections.reverseOrder()) sorts descending using the reverse of natural ordering.",
                                            "Outputs show the effect of both sort orders."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Original order:\nAlice ($55000.0)\nBob ($48000.0)\nCharlie ($60000.0)\n\nSorted by salary (natural):\nBob ($48000.0)\nAlice ($55000.0)\nCharlie ($60000.0)\n\nSorted by salary (reverse):\nCharlie ($60000.0)\nAlice ($55000.0)\nBob ($48000.0)`,
                                    explanations: [
                                        "Original order is insertion order.",
                                        "Natural sort arranges from lowest to highest salary.",
                                        "Reverse sort arranges from highest to lowest.",
                                        "This demonstrates using natural ordering and reversing it."
                                    ]
                                },
                                explanations: [
                                    "This example shows the flexibility of using natural ordering with built-in sorting methods.",
                                    "Reverse ordering is obtained by using Collections.reverseOrder() without needing a separate Comparator."
                                ]
                            },
                            {
                                description: "Using a TreeMap with Comparable keys to maintain sorted key order.",
                                codeExamples: [
                                    {
                                        description: "TreeMap with String keys (String implements Comparable) sorted automatically.",
                                        code: `import java.util.Map;\nimport java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> wordCounts = new TreeMap<>();\n        wordCounts.put("banana", 2);\n        wordCounts.put("apple", 5);\n        wordCounts.put("cherry", 1);\n        \n        System.out.println("TreeMap entries (sorted by key):");\n        for (Map.Entry<String, Integer> entry : wordCounts.entrySet()) {\n            System.out.println(entry.getKey() + " => " + entry.getValue());\n        }\n    }\n}`,
                                        explanations: [
                                            "TreeMap uses the natural ordering of keys (String's lexicographical order) to keep entries sorted.",
                                            "Entries are printed in sorted key order: apple, banana, cherry.",
                                            "No explicit sorting is needed; the TreeMap maintains order during insertion."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `TreeMap entries (sorted by key):\napple => 5\nbanana => 2\ncherry => 1`,
                                    explanations: [
                                        "The keys are sorted alphabetically.",
                                        "The corresponding values are shown alongside.",
                                        "This is useful for sorted dictionaries or indexes."
                                    ]
                                },
                                explanations: [
                                    "TreeMap is another common use of natural ordering.",
                                    "It internally uses compareTo (or a Comparator) to organize keys."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Sorting a list of files by name, size, or last modified date (if those classes implement Comparable).",
                            "Maintaining a leaderboard in a game where players are sorted by score.",
                            "Using a TreeMap to store word frequencies in alphabetical order for a concordance.",
                            "Ordering tasks in a priority queue based on natural priority defined by Comparable."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "ClassCastException when sorting a list containing objects that do not implement Comparable.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: trying to sort a list of objects that are not Comparable.",
                                        code: `class NonComparable {\n    int x;\n}\nList<NonComparable> list = new ArrayList<>();\nlist.add(new NonComparable());\nCollections.sort(list); // Compilation error or runtime? Actually compile error because sort expects Comparable, but list is not parameterized? Better to show runtime with raw type.`,
                                        explanations: [
                                            "If NonComparable does not implement Comparable, the compiler will reject Collections.sort(list) when generics are used.",
                                            "If using raw types, the error appears at runtime as ClassCastException.",
                                            "The sort method tries to cast each element to Comparable."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: implement Comparable or provide Comparator.",
                                        code: `class NonComparable implements Comparable<NonComparable> {\n    int x;\n    @Override\n    public int compareTo(NonComparable other) {\n        return Integer.compare(this.x, other.x);\n    }\n}\nList<NonComparable> list = new ArrayList<>();\nlist.add(new NonComparable(5));\nlist.add(new NonComparable(3));\nCollections.sort(list); // works now`,
                                        explanations: [
                                            "Implementing Comparable fixes the issue.",
                                            "Alternatively, pass a Comparator to sort().",
                                            "The corrected code compiles and runs without errors."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Sorting requires that elements are comparable.",
                                    "Always ensure the class implements Comparable or provide a Comparator."
                                ]
                            },
                            {
                                description: "Modifying objects after they are placed in a sorted collection, breaking the ordering.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: changing a field used in compareTo after insertion into TreeSet.",
                                        code: `class Item implements Comparable<Item> {\n    int id;\n    Item(int id) { this.id = id; }\n    @Override\n    public int compareTo(Item other) { return Integer.compare(this.id, other.id); }\n}\nTreeSet<Item> set = new TreeSet<>();\nItem a = new Item(1);\nset.add(a);\na.id = 10; // Mutating key breaks order`,
                                        explanations: [
                                            "The TreeSet's internal structure is based on the original id values.",
                                            "Changing id after insertion invalidates the ordering, causing unpredictable behavior (e.g., contains() may fail).",
                                            "Sorted collections assume keys are immutable with respect to their ordering."
                                        ]
                                    },
                                    {
                                        description: "Corrected approach: make fields final or do not mutate after insertion.",
                                        code: `class Item implements Comparable<Item> {\n    final int id;\n    Item(int id) { this.id = id; }\n    @Override\n    public int compareTo(Item other) { return Integer.compare(this.id, other.id); }\n}`,
                                        explanations: [
                                            "Making the id field final prevents mutation after construction.",
                                            "This ensures the ordering remains valid.",
                                            "Alternatively, remove the object, modify, and reinsert."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Sorted collections rely on stable comparison values.",
                                    "Mutating keys can corrupt the data structure.",
                                    "Use immutable fields for ordering attributes."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Tutorials: Object Ordering - https://docs.oracle.com/javase/tutorial/collections/interfaces/order.html",
                            "Oracle Comparable Interface - https://docs.oracle.com/javase/8/docs/api/java/lang/Comparable.html"
                        ]
                    }
                ]
            },
            {
                title: "Implementing Comparable Correctly: Contract and Consistency",
                definitions: [
                    "The compareTo method must obey a contract similar to equals: it should be transitive, symmetric, and consistent, and should return zero only for objects that are equal (though this is not strictly required).",
                    "The contract for compareTo states that the implementor must ensure that sgn(x.compareTo(y)) == -sgn(y.compareTo(x)) for all x and y, that the relation is transitive, and that if x.compareTo(y)==0 then sgn(x.compareTo(z)) == sgn(y.compareTo(z)). Additionally, it is strongly recommended but not required that (x.compareTo(y)==0) == (x.equals(y)).",
                    "The compareTo method should follow the same rules as equals: if two objects are equal according to compareTo, they should be equal according to equals (and vice versa) for consistent behavior in sorted collections."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Illustrating the compareTo contract with a correct implementation.",
                                    code: `public class Point implements Comparable<Point> {\n    private final int x;\n    private final int y;\n    \n    public Point(int x, int y) { this.x = x; this.y = y; }\n    \n    @Override\n    public int compareTo(Point other) {\n        int xCompare = Integer.compare(this.x, other.x);\n        if (xCompare != 0) return xCompare;\n        return Integer.compare(this.y, other.y);\n    }\n    \n    @Override\n    public boolean equals(Object obj) {\n        if (this == obj) return true;\n        if (!(obj instanceof Point)) return false;\n        Point p = (Point) obj;\n        return x == p.x && y == p.y;\n    }\n    \n    @Override\n    public int hashCode() {\n        return 31 * x + y;\n    }\n}`,
                                    explanations: [
                                        "This implementation compares x first, then y, providing a total order.",
                                        "equals and hashCode are also overridden consistently.",
                                        "The contract is satisfied: symmetric, transitive, and consistent with equals.",
                                        "The fields are final, ensuring immutability."
                                    ]
                                },
                                {
                                    description: "Demonstrating transitivity violation (bad practice).",
                                    code: `// Bad implementation that violates transitivity\nclass BadNumber implements Comparable<BadNumber> {\n    int value;\n    BadNumber(int value) { this.value = value; }\n    @Override\n    public int compareTo(BadNumber other) {\n        // Incorrect: returns 1 if difference > 5, -1 if difference < -5, else 0\n        int diff = this.value - other.value;\n        if (diff > 5) return 1;\n        if (diff < -5) return -1;\n        return 0; // violates transitivity\n    }\n}`,
                                    explanations: [
                                        "This compareTo considers two numbers 'equal' if they are within 5 of each other.",
                                        "It is not transitive: a=0, b=5, c=10: a.compareTo(b)=0, b.compareTo(c)=0, but a.compareTo(c) = -1 (since diff=-10).",
                                        "This breaks sorting algorithms and sorted collections."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "A complete example showing consistent compareTo and equals with a complex class.",
                                codeExamples: [
                                    {
                                        description: "Student class with multiple fields and consistent implementation.",
                                        code: `import java.util.Objects;\n\nclass Student implements Comparable<Student> {\n    private final String id;\n    private final String name;\n    private final int grade;\n    \n    public Student(String id, String name, int grade) {\n        this.id = id;\n        this.name = name;\n        this.grade = grade;\n    }\n    \n    @Override\n    public int compareTo(Student other) {\n        int idCompare = this.id.compareTo(other.id);\n        if (idCompare != 0) return idCompare;\n        int nameCompare = this.name.compareTo(other.name);\n        if (nameCompare != 0) return nameCompare;\n        return Integer.compare(this.grade, other.grade);\n    }\n    \n    @Override\n    public boolean equals(Object o) {\n        if (this == o) return true;\n        if (!(o instanceof Student)) return false;\n        Student student = (Student) o;\n        return grade == student.grade &&\n               id.equals(student.id) &&\n               name.equals(student.name);\n    }\n    \n    @Override\n    public int hashCode() {\n        return Objects.hash(id, name, grade);\n    }\n}`,
                                        explanations: [
                                            "compareTo compares all fields in a consistent order, matching equals.",
                                            "equals also checks all three fields.",
                                            "hashCode is consistent with equals.",
                                            "This class is safe to use in sorted collections and hash-based collections."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `No output as this is just the class definition.`,
                                    explanations: [
                                        "The code is only the class definition; it can be used in a main method to demonstrate sorting.",
                                        "The absence of output is expected."
                                    ]
                                },
                                explanations: [
                                    "This example illustrates the proper way to implement Comparable with multiple fields.",
                                    "Using Objects.hash simplifies hashCode.",
                                    "The class is immutable (final fields) which is recommended for keys in sorted collections."
                                ]
                            },
                            {
                                description: "Demonstrating the effect of inconsistent compareTo with equals in a TreeSet.",
                                codeExamples: [
                                    {
                                        description: "A class with compareTo inconsistent with equals, and the TreeSet behavior.",
                                        code: `import java.util.Set;\nimport java.util.TreeSet;\n\nclass Person implements Comparable<Person> {\n    private String name;\n    private int age;\n    \n    public Person(String name, int age) { this.name = name; this.age = age; }\n    \n    @Override\n    public boolean equals(Object o) {\n        if (this == o) return true;\n        if (!(o instanceof Person)) return false;\n        Person p = (Person) o;\n        return age == p.age && name.equals(p.name);\n    }\n    \n    @Override\n    public int compareTo(Person other) {\n        // Compare only by age (inconsistent)\n        return Integer.compare(this.age, other.age);\n    }\n    \n    @Override\n    public String toString() {\n        return name + " (" + age + ")";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<Person> treeSet = new TreeSet<>();\n        Person p1 = new Person("Alice", 30);\n        Person p2 = new Person("Bob", 30); // same age, different name\n        \n        System.out.println("p1.equals(p2)? " + p1.equals(p2)); // false\n        System.out.println("p1.compareTo(p2)? " + p1.compareTo(p2)); // 0\n        \n        treeSet.add(p1);\n        treeSet.add(p2);\n        System.out.println("TreeSet size: " + treeSet.size()); // 1 (p2 not added)\n    }\n}`,
                                        explanations: [
                                            "compareTo returns 0 for p1 and p2 because they have the same age.",
                                            "equals returns false because names differ.",
                                            "TreeSet uses compareTo (not equals) to determine uniqueness, so p2 is considered equal to p1 and not added.",
                                            "The size is 1, even though equals would consider them different objects."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `p1.equals(p2)? false\np1.compareTo(p2)? 0\nTreeSet size: 1`,
                                    explanations: [
                                        "The output shows the inconsistency: equals says false, compareTo says 0.",
                                        "TreeSet size is 1 because one object was discarded.",
                                        "This demonstrates the danger of inconsistent compareTo and equals."
                                    ]
                                },
                                explanations: [
                                    "This example highlights why consistency is important.",
                                    "When using sorted collections, compareTo determines equality for the purposes of the collection.",
                                    "Inconsistent equals can lead to data loss or surprising behavior."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Ensuring that entities stored in a TreeSet behave correctly when equals is overridden.",
                            "Implementing natural ordering for domain objects that will be used in sorted reports.",
                            "Avoiding bugs in caching or indexing systems that rely on compareTo for key comparison.",
                            "Guaranteeing stable sorting in parallel streams where transitivity is essential."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Violating symmetry by comparing fields in different orders in different objects.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: compareTo not symmetric.",
                                        code: `class BadCompare implements Comparable<BadCompare> {\n    int a, b;\n    @Override\n    public int compareTo(BadCompare o) {\n        if (a > o.a) return 1;\n        if (a < o.a) return -1;\n        return b - o.b; // not symmetric if b subtraction overflows\n    }\n}`,
                                        explanations: [
                                            "The subtraction could overflow, causing asymmetry.",
                                            "More subtly, if fields are compared in different ways, symmetry can break.",
                                            "Always ensure that compareTo returns consistent results when swapping objects."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using wrapper compare methods.",
                                        code: `class GoodCompare implements Comparable<GoodCompare> {\n    int a, b;\n    @Override\n    public int compareTo(GoodCompare o) {\n        int aCompare = Integer.compare(a, o.a);\n        if (aCompare != 0) return aCompare;\n        return Integer.compare(b, o.b);\n    }\n}`,
                                        explanations: [
                                            "Using Integer.compare ensures symmetry and no overflow.",
                                            "The method now correctly implements a total order."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Symmetry is a fundamental part of the contract.",
                                    "Using standard comparison methods reduces the risk of mistakes."
                                ]
                            },
                            {
                                description: "Forgetting to override equals and hashCode when overriding compareTo, leading to inconsistent behavior in mixed collections.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: only compareTo is overridden, equals not.",
                                        code: `class Person implements Comparable<Person> {\n    String name;\n    int age;\n    @Override\n    public int compareTo(Person other) {\n        return name.compareTo(other.name);\n    }\n    // equals and hashCode not overridden\n}`,
                                        explanations: [
                                            "If equals is not overridden, it uses Object's identity equality.",
                                            "Two Person objects with same name will compareTo 0 but be unequal by equals.",
                                            "Using such objects in a HashSet and TreeSet will produce inconsistent results.",
                                            "Always override equals and hashCode when natural ordering is based on field values."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: overriding all three methods consistently.",
                                        code: `class Person implements Comparable<Person> {\n    String name;\n    int age;\n    @Override\n    public int compareTo(Person other) {\n        return name.compareTo(other.name);\n    }\n    @Override\n    public boolean equals(Object o) {\n        if (this == o) return true;\n        if (!(o instanceof Person)) return false;\n        Person p = (Person) o;\n        return name.equals(p.name);\n    }\n    @Override\n    public int hashCode() {\n        return name.hashCode();\n    }\n}`,
                                        explanations: [
                                            "Now equals and hashCode are consistent with compareTo (based on name).",
                                            "This class can be safely used in both hash-based and tree-based collections."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The contract between equals, hashCode, and compareTo is important for overall consistency.",
                                    "Always override all three when you override any one of them."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Effective Java, Item 14: Consider implementing Comparable - https://www.oreilly.com/library/view/effective-java/9780134686097/ (book reference)",
                            "Oracle Comparable Interface - https://docs.oracle.com/javase/8/docs/api/java/lang/Comparable.html",
                            "Java Language Specification, Section 15.20.1 Numerical Comparison Operators - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.20.1 (for context on comparison)"
                        ]
                    }
                ]
            }
        ]
    }
]