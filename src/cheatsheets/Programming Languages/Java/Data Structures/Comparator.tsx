import { type Components } from "../../../../components/Documentation"

export const JavaComparator: Components[] = [
    {
        title: "Java Comparator Interface",
        definitions: [
            "The Comparator interface is used to define an external, custom ordering for objects, separate from their natural ordering (if any), allowing multiple different sort orders.",
            "In Java, Comparator<T> is a functional interface with a single abstract method int compare(T o1, T o2) that returns a negative integer, zero, or a positive integer as the first argument is less than, equal to, or greater than the second. It also provides many default and static methods for composing and reversing comparators.",
            "Comparator is like an external rule you can pass to sorting methods to tell them exactly how to order objects, even if the objects themselves don't have a built-in order or you want a different order."
        ],
        lists: [
            {
                title: "The Comparator Interface and compare Method",
                definitions: [
                    "The Comparator interface defines a single abstract method compare(T o1, T o2) that determines the order of two objects.",
                    "Comparator<T> is a generic functional interface; compare returns an int whose sign indicates ordering: negative means o1 < o2, zero means equal, positive means o1 > o2. It is independent of the objects' own compareTo method.",
                    "Comparator is like a separate instruction sheet that tells how to compare two things. You write one method that takes two objects and returns a number to say which one is smaller."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General structure of a custom Comparator implementation.",
                                    code: `public class MyComparator implements Comparator<MyClass> {\n    @Override\n    public int compare(MyClass o1, MyClass o2) {\n        // comparison logic\n        // return negative, zero, or positive\n    }\n}`,
                                    explanations: [
                                        "The class implements Comparator<MyClass>.",
                                        "The compare method takes two arguments of type MyClass.",
                                        "The method returns an int indicating the relative order of o1 and o2.",
                                        "This is a standalone comparator that can be passed to sorting methods."
                                    ]
                                },
                                {
                                    description: "Example: comparing strings by length (not natural lexicographical order).",
                                    code: `Comparator<String> lengthComparator = new Comparator<String>() {\n    @Override\n    public int compare(String s1, String s2) {\n        return Integer.compare(s1.length(), s2.length());\n    }\n};`,
                                    explanations: [
                                        "This comparator sorts strings by length, not alphabetically.",
                                        "Integer.compare safely compares the lengths.",
                                        "It can be used with Collections.sort() or streams."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sorting a list of strings by length using a custom Comparator.",
                                codeExamples: [
                                    {
                                        description: "Complete program with anonymous Comparator and lambda.",
                                        code: `import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> words = new ArrayList<>();\n        words.add("apple");\n        words.add("banana");\n        words.add("kiwi");\n        words.add("pear");\n        \n        // Using anonymous inner class\n        Comparator<String> byLength = new Comparator<String>() {\n            @Override\n            public int compare(String s1, String s2) {\n                return Integer.compare(s1.length(), s2.length());\n            }\n        };\n        \n        System.out.println("Original: " + words);\n        Collections.sort(words, byLength);\n        System.out.println("Sorted by length: " + words);\n        \n        // Using lambda expression (more concise)\n        Collections.sort(words, (s1, s2) -> Integer.compare(s1.length(), s2.length()));\n        System.out.println("Sorted by length (lambda): " + words);\n    }\n}`,
                                        explanations: [
                                            "An anonymous Comparator is created to compare strings by length.",
                                            "Integer.compare is used to avoid overflow and return proper sign.",
                                            "The list is sorted using Collections.sort with the comparator.",
                                            "A lambda expression provides the same logic more concisely.",
                                            "Both sort operations produce the same order."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Original: [apple, banana, kiwi, pear]\nSorted by length: [kiwi, pear, apple, banana]\nSorted by length (lambda): [kiwi, pear, apple, banana]`,
                                    explanations: [
                                        "The original list is in insertion order.",
                                        "After sorting by length: 'kiwi' (4), 'pear' (4), 'apple' (5), 'banana' (6). For equal lengths, order is stable (kiwi before pear because it was added earlier).",
                                        "The lambda version yields identical result.",
                                        "Length ordering is ascending."
                                    ]
                                },
                                explanations: [
                                    "This example demonstrates implementing Comparator using both anonymous class and lambda.",
                                    "It shows how to sort by an attribute different from natural ordering.",
                                    "Stability of sort is not guaranteed but Collections.sort is stable in practice for equal elements."
                                ]
                            },
                            {
                                description: "Sorting custom objects by a non-natural field using Comparator.",
                                codeExamples: [
                                    {
                                        description: "Employee class with name and salary; comparator sorts by salary descending.",
                                        code: `import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.Comparator;\nimport java.util.List;\n\nclass Employee {\n    private String name;\n    private double salary;\n    \n    public Employee(String name, double salary) {\n        this.name = name;\n        this.salary = salary;\n    }\n    \n    public String getName() { return name; }\n    public double getSalary() { return salary; }\n    \n    @Override\n    public String toString() {\n        return name + " ($" + salary + ")";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Employee> employees = new ArrayList<>();\n        employees.add(new Employee("Alice", 55000));\n        employees.add(new Employee("Bob", 48000));\n        employees.add(new Employee("Charlie", 60000));\n        \n        Comparator<Employee> salaryDesc = (e1, e2) -> Double.compare(e2.getSalary(), e1.getSalary());\n        \n        System.out.println("Before sorting:");\n        employees.forEach(System.out::println);\n        \n        Collections.sort(employees, salaryDesc);\n        \n        System.out.println("\\nAfter sorting by salary descending:");\n        employees.forEach(System.out::println);\n    }\n}`,
                                        explanations: [
                                            "Employee does not implement Comparable; we use an external Comparator.",
                                            "The lambda compares salaries in reverse order by swapping e1 and e2 in Double.compare.",
                                            "This results in descending salary order.",
                                            "Collections.sort uses the provided comparator."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Before sorting:\nAlice ($55000.0)\nBob ($48000.0)\nCharlie ($60000.0)\n\nAfter sorting by salary descending:\nCharlie ($60000.0)\nAlice ($55000.0)\nBob ($48000.0)`,
                                    explanations: [
                                        "Charlie has highest salary, comes first.",
                                        "Alice second, Bob last.",
                                        "The comparator reversed the natural numeric order by swapping arguments."
                                    ]
                                },
                                explanations: [
                                    "This example shows sorting objects that lack natural ordering using a Comparator.",
                                    "The comparator is concise with lambda.",
                                    "It demonstrates descending order by careful argument order."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Sorting products by price or rating in an e-commerce catalog.",
                            "Ordering search results by relevance score.",
                            "Sorting files by last modified date when File does not implement Comparable.",
                            "Maintaining a leaderboard with custom scoring rules."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to handle null values, causing NullPointerException.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: comparator assumes non-null.",
                                        code: `Comparator<String> byLength = (s1, s2) -> Integer.compare(s1.length(), s2.length());\nList<String> list = Arrays.asList("a", null, "bb");\nCollections.sort(list, byLength); // NullPointerException`,
                                        explanations: [
                                            "The lambda calls s1.length() on null, causing NullPointerException.",
                                            "The comparator does not handle nulls.",
                                            "Sorting fails during comparison."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using Comparator.nullsFirst or nullsLast.",
                                        code: `Comparator<String> byLengthNullSafe = Comparator.nullsFirst(\n    Comparator.comparingInt(String::length)\n);\nList<String> list = Arrays.asList("a", null, "bb");\nCollections.sort(list, byLengthNullSafe); // works, nulls first`,
                                        explanations: [
                                            "Comparator.nullsFirst wraps a comparator and places nulls at the beginning.",
                                            "Now sorting succeeds; nulls are treated as less than any non-null.",
                                            "Alternatively, use nullsLast to put nulls at end."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always consider null values when sorting collections that may contain them.",
                                    "Use null handling wrappers provided by Comparator."
                                ]
                            },
                            {
                                description: "Inconsistent comparator leading to IllegalArgumentException in sorting (contract violation).",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: comparator violates transitivity.",
                                        code: `Comparator<Integer> bad = (a, b) -> {\n    if (a % 2 == 0 && b % 2 != 0) return -1;\n    if (a % 2 != 0 && b % 2 == 0) return 1;\n    return 0; // all evens equal, all odds equal\n};\nList<Integer> nums = Arrays.asList(2, 4, 1, 3);\nCollections.sort(nums, bad); // may work but violates contract`,
                                        explanations: [
                                            "The comparator considers all even numbers equal and all odd numbers equal, but cross comparisons are inconsistent.",
                                            "It is not transitive: 2=4, 4=1? Actually 2 even, 4 even -> 0; 4 even, 1 odd -> -1; but 2 even, 1 odd -> -1; so transitivity holds? But if we include odd numbers, 1=3 (both odd) -> 0; 3 odd, 2 even -> 1; but 1 odd, 2 even -> 1; so still maybe okay, but not a total order because evens and odds not further ordered. May cause issues in TimSort with larger arrays.",
                                            "Better to define a total order."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: comparator that defines a full ordering.",
                                        code: `Comparator<Integer> good = (a, b) -> {\n    boolean aEven = a % 2 == 0;\n    boolean bEven = b % 2 == 0;\n    if (aEven && !bEven) return -1;\n    if (!aEven && bEven) return 1;\n    return Integer.compare(a, b); // within same parity, compare numerically\n};`,
                                        explanations: [
                                            "Now the comparator is transitive and defines a total order (evens before odds, each group sorted numerically).",
                                            "This prevents sorting errors."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "A comparator must be consistent: symmetric, transitive, and total.",
                                    "Violations may not always cause immediate errors but can lead to incorrect sorting or exceptions in some algorithms."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Comparator Interface - https://docs.oracle.com/javase/8/docs/api/java/util/Comparator.html",
                            "Java Tutorials: Object Ordering - https://docs.oracle.com/javase/tutorial/collections/interfaces/order.html"
                        ]
                    }
                ]
            },
            {
                title: "Creating Comparators with Lambda Expressions and Method References",
                definitions: [
                    "Comparator is a functional interface, so it can be implemented using lambda expressions or method references, making comparator creation concise and readable.",
                    "Because Comparator has a single abstract method, a lambda expression (o1, o2) -> result or a method reference to a suitable method can be used wherever a Comparator is expected.",
                    "You can create a Comparator in one line without writing a whole class, just by providing the comparison logic as a lambda or referring to an existing method like String::compareTo."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using lambda expression to create a Comparator.",
                                    code: `Comparator<String> byLength = (s1, s2) -> Integer.compare(s1.length(), s2.length());`,
                                    explanations: [
                                        "The lambda takes two String parameters and returns an int.",
                                        "This matches the compare method signature.",
                                        "It is assigned to a Comparator<String> variable."
                                    ]
                                },
                                {
                                    description: "Using method reference to create a Comparator.",
                                    code: `Comparator<String> natural = String::compareTo; // same as (s1,s2) -> s1.compareTo(s2)`,
                                    explanations: [
                                        "String::compareTo is a method reference to an instance method of an arbitrary object of type String.",
                                        "It effectively becomes (s1, s2) -> s1.compareTo(s2).",
                                        "The compiler infers the target type as Comparator<String>."
                                    ]
                                },
                                {
                                    description: "Using Comparator.comparing with a key extractor method reference.",
                                    code: `Comparator<Person> byName = Comparator.comparing(Person::getName);`,
                                    explanations: [
                                        "Comparator.comparing takes a Function that extracts a Comparable key from the object.",
                                        "Person::getName is a method reference returning String, which is Comparable.",
                                        "This creates a comparator that sorts by name."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sorting a list using a lambda comparator and a method reference comparator.",
                                codeExamples: [
                                    {
                                        description: "Complete program showing both lambda and method reference for sorting strings.",
                                        code: `import java.util.Arrays;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = Arrays.asList("Alice", "bob", "Charlie", "david");\n        \n        // Lambda: case-insensitive sorting\n        Comparator<String> caseInsensitive = (s1, s2) -> s1.compareToIgnoreCase(s2);\n        names.sort(caseInsensitive);\n        System.out.println("Case-insensitive: " + names);\n        \n        // Method reference to static method: String.CASE_INSENSITIVE_ORDER\n        Comparator<String> methodRef = String.CASE_INSENSITIVE_ORDER;\n        names.sort(methodRef);\n        System.out.println("Method reference: " + names);\n    }\n}`,
                                        explanations: [
                                            "The lambda uses compareToIgnoreCase to sort regardless of case.",
                                            "String.CASE_INSENSITIVE_ORDER is a static Comparator field in String class, equivalent to a method reference.",
                                            "names.sort() is a List default method that sorts in-place using the comparator.",
                                            "Both produce the same order: Alice, bob, Charlie, david (case-insensitive alphabetical)."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Case-insensitive: [Alice, bob, Charlie, david]\nMethod reference: [Alice, bob, Charlie, david]`,
                                    explanations: [
                                        "The names are sorted alphabetically ignoring case differences.",
                                        "The order is stable and matches expected case-insensitive ordering."
                                    ]
                                },
                                explanations: [
                                    "This example shows the conciseness of lambda and method references.",
                                    "It also demonstrates using a predefined comparator constant."
                                ]
                            },
                            {
                                description: "Using Comparator.comparing with a method reference to sort custom objects.",
                                codeExamples: [
                                    {
                                        description: "Sorting a list of Employee by name using Comparator.comparing.",
                                        code: `import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;\n\nclass Employee {\n    private String name;\n    private int age;\n    \n    public Employee(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n    \n    public String getName() { return name; }\n    public int getAge() { return age; }\n    \n    @Override\n    public String toString() {\n        return name + " (" + age + ")";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Employee> employees = new ArrayList<>();\n        employees.add(new Employee("Bob", 30));\n        employees.add(new Employee("Alice", 25));\n        employees.add(new Employee("Charlie", 35));\n        \n        Comparator<Employee> byName = Comparator.comparing(Employee::getName);\n        employees.sort(byName);\n        \n        System.out.println("Sorted by name:");\n        employees.forEach(System.out::println);\n    }\n}`,
                                        explanations: [
                                            "Comparator.comparing extracts the name (String) as the sort key.",
                                            "Employee::getName is a method reference that provides the key extractor function.",
                                            "The resulting comparator sorts employees by name alphabetically.",
                                            "employees.sort() uses this comparator."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Sorted by name:\nAlice (25)\nBob (30)\nCharlie (35)`,
                                    explanations: [
                                        "The employees are sorted by name in ascending alphabetical order.",
                                        "No explicit compare method was written."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates the power of Comparator.comparing with method references.",
                                    "It greatly simplifies comparator creation."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Sorting a list of users by their last name using Comparator.comparing(User::getLastName).",
                            "Inlining a comparator in a stream sorted operation: .sorted(Comparator.comparing(Product::getPrice))",
                            "Using method reference String::compareTo for natural string ordering in a custom comparator.",
                            "Leveraging pre-existing static comparators like Comparator.reverseOrder() or String.CASE_INSENSITIVE_ORDER."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Lambda parameter types do not match Comparator generic type.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: lambda with wrong parameter type.",
                                        code: `Comparator<String> c = (Integer a, Integer b) -> Integer.compare(a, b); // Compilation error`,
                                        explanations: [
                                            "The lambda parameters are Integer, but the target type is Comparator<String>.",
                                            "The compiler expects String parameters.",
                                            "Error: incompatible parameter types."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: matching parameter types.",
                                        code: `Comparator<String> c = (String a, String b) -> a.compareTo(b);`,
                                        explanations: [
                                            "Now the lambda matches the expected functional interface.",
                                            "Parameters are String, return int from compareTo."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure lambda parameter types match the generic type of the Comparator.",
                                    "Type inference can often determine them, but explicit types must be correct if used."
                                ]
                            },
                            {
                                description: "Using method reference where method signature is incompatible.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: method reference returns void.",
                                        code: `Comparator<String> c = System.out::println; // Compilation error`,
                                        explanations: [
                                            "System.out.println returns void, but compare must return int.",
                                            "The method reference is not compatible with Comparator.",
                                            "Error: incompatible types."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using a method that returns int or using comparing.",
                                        code: `Comparator<String> c = Comparator.comparing(String::length);`,
                                        explanations: [
                                            "Comparator.comparing expects a key extractor returning Comparable, and it internally calls compareTo on the keys.",
                                            "String::length returns int (autoboxed to Integer), which is Comparable.",
                                            "This is a valid comparator."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Method references must match the expected functional interface signature.",
                                    "When in doubt, use Comparator.comparing with an appropriate key extractor."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Lambda Expressions Tutorial - https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html",
                            "Java Language Specification, Section 15.13 Method Reference Expressions - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.13",
                            "Oracle Comparator API - https://docs.oracle.com/javase/8/docs/api/java/util/Comparator.html"
                        ]
                    }
                ]
            },
            {
                title: "Comparator Chaining and Default Methods",
                definitions: [
                    "Comparator provides default methods such as thenComparing(), reversed(), and thenComparingInt() etc., which allow combining multiple comparison criteria into a single comparator.",
                    "These default methods return new Comparator instances that apply the original comparator first, and then use the additional comparator to break ties, or reverse the order.",
                    "You can chain comparators together like building blocks: first sort by one thing, then by another if the first is equal, and maybe reverse the whole thing."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Chaining with thenComparing.",
                                    code: `Comparator<Person> byLastNameThenFirstName = \n    Comparator.comparing(Person::getLastName)\n              .thenComparing(Person::getFirstName);`,
                                    explanations: [
                                        "Comparator.comparing(Person::getLastName) creates a comparator by last name.",
                                        ".thenComparing(Person::getFirstName) adds a secondary sort key when last names are equal.",
                                        "The resulting comparator sorts by last name, then first name."
                                    ]
                                },
                                {
                                    description: "Reversing a comparator.",
                                    code: `Comparator<Person> byNameDescending = \n    Comparator.comparing(Person::getName).reversed();`,
                                    explanations: [
                                        ".reversed() returns a comparator that imposes the reverse of the current ordering.",
                                        "The original comparator sorts ascending by name; reversed sorts descending."
                                    ]
                                },
                                {
                                    description: "Chaining with different key types using thenComparingInt, thenComparingDouble, etc.",
                                    code: `Comparator<Employee> bySalaryThenName = \n    Comparator.comparingDouble(Employee::getSalary)\n              .thenComparing(Employee::getName);`,
                                    explanations: [
                                        "comparingDouble extracts a double key, avoiding boxing.",
                                        "thenComparing uses the natural ordering of the name if no comparator given.",
                                        "Sorts by salary ascending, then name for equal salaries."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sorting employees by department then salary descending.",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating chaining with reversed.",
                                        code: `import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;\n\nclass Employee {\n    private String name;\n    private String department;\n    private double salary;\n    \n    public Employee(String name, String department, double salary) {\n        this.name = name;\n        this.department = department;\n        this.salary = salary;\n    }\n    \n    public String getName() { return name; }\n    public String getDepartment() { return department; }\n    public double getSalary() { return salary; }\n    \n    @Override\n    public String toString() {\n        return name + " | " + department + " | $" + salary;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Employee> employees = new ArrayList<>();\n        employees.add(new Employee("Alice", "HR", 50000));\n        employees.add(new Employee("Bob", "IT", 60000));\n        employees.add(new Employee("Charlie", "IT", 55000));\n        employees.add(new Employee("David", "HR", 55000));\n        \n        Comparator<Employee> byDeptThenSalaryDesc = \n            Comparator.comparing(Employee::getDepartment)\n                      .thenComparing(Comparator.comparingDouble(Employee::getSalary).reversed());\n        \n        employees.sort(byDeptThenSalaryDesc);\n        employees.forEach(System.out::println);\n    }\n}`,
                                        explanations: [
                                            "First, sort by department alphabetically.",
                                            "Then, for same department, sort by salary descending (reversed).",
                                            "Comparator.comparingDouble creates a salary comparator; .reversed() makes it descending.",
                                            "thenComparing applies the secondary comparator when department equal.",
                                            "Output shows HR: David (55000) before Alice (50000); IT: Bob (60000) before Charlie (55000)."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `David | HR | $55000.0\nAlice | HR | $50000.0\nBob | IT | $60000.0\nCharlie | IT | $55000.0`,
                                    explanations: [
                                        "Departments: HR, IT sorted alphabetically.",
                                        "Within HR, David's salary 55000 > Alice's 50000, so David first.",
                                        "Within IT, Bob's 60000 > Charlie's 55000.",
                                        "The output reflects the chained comparator logic."
                                    ]
                                },
                                explanations: [
                                    "This example shows multi-level sorting with mixed order (ascending department, descending salary).",
                                    "Chaining makes the logic explicit and maintainable."
                                ]
                            },
                            {
                                description: "Using thenComparing with custom comparator for case-insensitive tie-breaking.",
                                codeExamples: [
                                    {
                                        description: "Sorting strings by length then case-insensitive alphabetical.",
                                        code: `import java.util.Arrays;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> words = Arrays.asList("apple", "Banana", "kiwi", "Pear", "fig");\n        \n        Comparator<String> byLengthThenAlpha = \n            Comparator.comparingInt(String::length)\n                      .thenComparing(String.CASE_INSENSITIVE_ORDER);\n        \n        words.sort(byLengthThenAlpha);\n        System.out.println(words);\n    }\n}`,
                                        explanations: [
                                            "Primary sort: by length using comparingInt(String::length).",
                                            "Secondary sort: for equal lengths, use case-insensitive alphabetical order via String.CASE_INSENSITIVE_ORDER.",
                                            "The output shows words sorted by length; within same length, case-insensitive alphabetical."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[fig, kiwi, pear, apple, Banana]`,
                                    explanations: [
                                        "Lengths: fig(3), kiwi(4), pear(4), apple(5), Banana(6). Actually 'pear' and 'kiwi' both 4; sorted case-insensitive: kiwi before pear.",
                                        "'apple' (5) and 'Banana' (6) are placed after.",
                                        "Case-insensitive ordering ignores case: 'apple' before 'Banana' if same length? But different lengths, so not compared.",
                                        "Output shows correct chaining."
                                    ]
                                },
                                explanations: [
                                    "This example demonstrates using a predefined comparator as a secondary sort.",
                                    "Chaining can mix different key types and comparators."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Sorting a table by multiple columns (e.g., last name, then first name).",
                            "Ordering search results by relevance, then by date.",
                            "Sorting products by category, then by price descending within each category.",
                            "Creating a comparator for user-defined sorting in a GUI with dynamic column selection."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Misunderstanding the order of chaining: applying reversed to the whole chain instead of a single part.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: reversing entire chain when only secondary should be reversed.",
                                        code: `Comparator<Employee> wrong = \n    Comparator.comparing(Employee::getDepartment)\n              .thenComparing(Employee::getSalary)\n              .reversed(); // reverses everything, including department`,
                                        explanations: [
                                            "This reverses both department and salary order, which may not be intended.",
                                            "Department becomes descending, salary descending.",
                                            "If you wanted ascending department but descending salary, you must reverse only the salary comparator."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: reversing only the salary comparator.",
                                        code: `Comparator<Employee> correct = \n    Comparator.comparing(Employee::getDepartment)\n              .thenComparing(Comparator.comparingDouble(Employee::getSalary).reversed());`,
                                        explanations: [
                                            "Only the salary comparator is reversed; department remains ascending.",
                                            "The chaining order is preserved."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be careful with the scope of reversed(). It applies to the entire comparator it is called on.",
                                    "If you need different directions for different parts, build and reverse each sub-comparator individually."
                                ]
                            },
                            {
                                description: "Type mismatch when chaining comparators with different key types.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: thenComparing with wrong key type.",
                                        code: `Comparator<Person> c = Comparator.comparing(Person::getName)\n    .thenComparing(Person::getAge); // Age is int, not comparable via thenComparing(KeyExtractor)`,
                                        explanations: [
                                            "thenComparing expects a key extractor that returns a Comparable, but getAge returns int (primitive).",
                                            "This causes a compilation error because int is not a Comparable.",
                                            "Need to use thenComparingInt."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using thenComparingInt for primitive int.",
                                        code: `Comparator<Person> c = Comparator.comparing(Person::getName)\n    .thenComparingInt(Person::getAge);`,
                                        explanations: [
                                            "thenComparingInt is designed for int keys, avoiding boxing.",
                                            "Now the comparator is correctly typed."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "For primitive keys, use the appropriate primitive-specific methods: thenComparingInt, thenComparingLong, thenComparingDouble.",
                                    "This prevents autoboxing and compile errors."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Comparator API - https://docs.oracle.com/javase/8/docs/api/java/util/Comparator.html",
                            "Java Tutorials: Object Ordering - https://docs.oracle.com/javase/tutorial/collections/interfaces/order.html"
                        ]
                    }
                ]
            },
            {
                title: "Comparator.comparing and Static Factory Methods",
                definitions: [
                    "Comparator.comparing is a static method that builds a Comparator from a key extractor function; Comparator also provides other static factory methods like naturalOrder(), reverseOrder(), nullsFirst(), nullsLast().",
                    "Comparator.comparing(Function<? super T, ? extends U> keyExtractor) returns a comparator that compares objects by the natural ordering of a key extracted from each object. There are overloads for custom comparators and primitive keys (comparingInt, comparingLong, comparingDouble). Static methods like naturalOrder() return a comparator for types that implement Comparable.",
                    "These factory methods are shortcuts to create common comparators without writing the compare logic yourself. For example, Comparator.comparing(Person::getName) gives you a comparator that sorts by name."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic Comparator.comparing with a method reference.",
                                    code: `Comparator<Person> byAge = Comparator.comparing(Person::getAge);`,
                                    explanations: [
                                        "Person::getAge extracts an Integer (or int) key; the resulting comparator sorts by that key's natural ordering.",
                                        "If getAge returns int, it is autoboxed to Integer, which is Comparable.",
                                        "There is also comparingInt(Person::getAge) to avoid boxing for primitive int."
                                    ]
                                },
                                {
                                    description: "Comparator.comparing with a custom comparator for the key.",
                                    code: `Comparator<Person> byNameIgnoreCase = \n    Comparator.comparing(Person::getName, String.CASE_INSENSITIVE_ORDER);`,
                                    explanations: [
                                        "The second argument is a Comparator for the key type (String).",
                                        "This applies that comparator to the extracted keys.",
                                        "Here, it sorts by name ignoring case."
                                    ]
                                },
                                {
                                    description: "Using naturalOrder() and reverseOrder().",
                                    code: `Comparator<String> natural = Comparator.naturalOrder();\nComparator<String> reverse = Comparator.reverseOrder();`,
                                    explanations: [
                                        "naturalOrder() returns a comparator that uses the natural ordering of the elements (e.g., String's compareTo).",
                                        "reverseOrder() returns a comparator that reverses the natural ordering.",
                                        "These are useful when you need a comparator object but want default ordering."
                                    ]
                                },
                                {
                                    description: "Handling nulls with nullsFirst and nullsLast.",
                                    code: `Comparator<String> nullSafe = Comparator.nullsFirst(Comparator.naturalOrder());`,
                                    explanations: [
                                        "nullsFirst wraps an existing comparator and places null elements before non-null elements.",
                                        "nullsLast places nulls after non-nulls.",
                                        "The inner comparator defines ordering among non-null elements."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using Comparator.comparing and thenComparing to sort by multiple fields.",
                                codeExamples: [
                                    {
                                        description: "Complete program sorting a list of Books by author then title.",
                                        code: `import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;\n\nclass Book {\n    private String title;\n    private String author;\n    private int year;\n    \n    public Book(String title, String author, int year) {\n        this.title = title;\n        this.author = author;\n        this.year = year;\n    }\n    \n    public String getTitle() { return title; }\n    public String getAuthor() { return author; }\n    public int getYear() { return year; }\n    \n    @Override\n    public String toString() {\n        return author + " - " + title + " (" + year + ")";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Book> books = new ArrayList<>();\n        books.add(new Book("Java Basics", "Smith", 2020));\n        books.add(new Book("Advanced Java", "Smith", 2018));\n        books.add(new Book("Python Intro", "Doe", 2019));\n        books.add(new Book("C++ Primer", "Doe", 2021));\n        \n        Comparator<Book> byAuthorThenTitle = \n            Comparator.comparing(Book::getAuthor)\n                      .thenComparing(Book::getTitle);\n        \n        books.sort(byAuthorThenTitle);\n        books.forEach(System.out::println);\n    }\n}`,
                                        explanations: [
                                            "Comparator.comparing(Book::getAuthor) sorts by author alphabetically.",
                                            "thenComparing(Book::getTitle) sorts by title when authors equal.",
                                            "The result is a list sorted by author then title.",
                                            "Output: Doe - C++ Primer, Doe - Python Intro, Smith - Advanced Java, Smith - Java Basics."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Doe - C++ Primer (2021)\nDoe - Python Intro (2019)\nSmith - Advanced Java (2018)\nSmith - Java Basics (2020)`,
                                    explanations: [
                                        "Authors sorted: Doe before Smith.",
                                        "For Doe: 'C++ Primer' before 'Python Intro' alphabetically.",
                                        "For Smith: 'Advanced Java' before 'Java Basics' alphabetically.",
                                        "The chaining works as expected."
                                    ]
                                },
                                explanations: [
                                    "This example shows the typical pattern of using Comparator.comparing with thenComparing.",
                                    "It is concise and avoids writing a custom compare method."
                                ]
                            },
                            {
                                description: "Using naturalOrder, reverseOrder, and null handling.",
                                codeExamples: [
                                    {
                                        description: "Sorting a list with nulls using nullsLast and reverseOrder.",
                                        code: `import java.util.Arrays;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> items = Arrays.asList("apple", null, "banana", null, "cherry");\n        \n        // Sort non-null items in natural order, place nulls at end\n        Comparator<String> nullsLastNatural = Comparator.nullsLast(Comparator.naturalOrder());\n        items.sort(nullsLastNatural);\n        System.out.println("Nulls last natural: " + items);\n        \n        // Sort non-null items in reverse order, nulls first\n        Comparator<String> nullsFirstReverse = Comparator.nullsFirst(Comparator.reverseOrder());\n        items.sort(nullsFirstReverse);\n        System.out.println("Nulls first reverse: " + items);\n    }\n}`,
                                        explanations: [
                                            "nullsLast(Comparator.naturalOrder()) sorts non-null elements using natural order and puts nulls at the end.",
                                            "nullsFirst(Comparator.reverseOrder()) sorts non-null elements in reverse order and puts nulls at the beginning.",
                                            "The list is modified in-place with sort().",
                                            "First output: apple, banana, cherry, null, null.",
                                            "Second output: null, null, cherry, banana, apple."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Nulls last natural: [apple, banana, cherry, null, null]\nNulls first reverse: [null, null, cherry, banana, apple]`,
                                    explanations: [
                                        "After first sort: nulls are at end, non-null sorted alphabetically.",
                                        "After second sort: nulls at start, non-null sorted reverse alphabetical.",
                                        "Null handling works as configured."
                                    ]
                                },
                                explanations: [
                                    "This example demonstrates the utility of static factory methods for common scenarios.",
                                    "It also shows how to combine null handling with ordering."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Sorting a list of products by a field like price using Comparator.comparing(Product::getPrice).",
                            "Implementing a table sorter that can sort by different columns dynamically.",
                            "Handling null values in database query results before sorting.",
                            "Using Comparator.reverseOrder() to sort numbers descending in a stream."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using Comparator.comparing with a key that is not Comparable.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: key type does not implement Comparable.",
                                        code: `class NonComparable {\n    int id;\n}\nComparator<NonComparable> c = Comparator.comparing(n -> n); // Error`,
                                        explanations: [
                                            "The lambda returns a NonComparable object, which does not implement Comparable.",
                                            "Comparator.comparing requires the key type to be Comparable unless a custom comparator is provided.",
                                            "Compilation error: no suitable method found."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: provide a custom comparator for the key.",
                                        code: `Comparator<NonComparable> c = Comparator.comparing(\n    n -> n.id,\n    Integer::compare\n);`,
                                        explanations: [
                                            "The second argument provides a comparator for the Integer key.",
                                            "Now the key type is Integer (Comparable) and the comparator is valid.",
                                            "Alternatively, make NonComparable implement Comparable."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure the extracted key is Comparable or supply a comparator.",
                                    "This is a common mistake when sorting by a custom object field."
                                ]
                            },
                            {
                                description: "Forgetting to handle nulls when using Comparator.comparing with nullable fields.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: null key causes NullPointerException.",
                                        code: `class Person {\n    String name;\n    Person(String n) { name = n; }\n    String getName() { return name; }\n}\nPerson p1 = new Person("Alice");\nPerson p2 = new Person(null);\nComparator<Person> c = Comparator.comparing(Person::getName);\np1.compareTo? Actually sorting list with null key will throw NPE.`,
                                        explanations: [
                                            "If the key extractor returns null, the internal comparison will call compareTo on null, causing NullPointerException.",
                                            "This occurs during sorting when comparing p1 and p2.",
                                            "Need to use nullsFirst/nullsLast or handle nulls in key extractor."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using nullsLast.",
                                        code: `Comparator<Person> c = Comparator.comparing(\n    Person::getName,\n    Comparator.nullsLast(Comparator.naturalOrder())\n);`,
                                        explanations: [
                                            "Here, the key extractor may return null, but the comparator for the key handles nulls.",
                                            "Comparator.nullsLast ensures null names are placed after non-null names.",
                                            "This prevents NullPointerException."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always consider null keys when using Comparator.comparing.",
                                    "Wrap the key comparator with null handling if needed."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Comparator API - https://docs.oracle.com/javase/8/docs/api/java/util/Comparator.html",
                            "Java Tutorials: Object Ordering - https://docs.oracle.com/javase/tutorial/collections/interfaces/order.html"
                        ]
                    }
                ]
            },
            {
                title: "Handling Nulls and Special Cases",
                definitions: [
                    "Comparators can be made null-safe using Comparator.nullsFirst(Comparator) and Comparator.nullsLast(Comparator), which wrap an existing comparator to define where nulls should appear in the order.",
                    "These static methods return a comparator that considers null to be less than (nullsFirst) or greater than (nullsLast) any non-null value, while non-null values are compared by the provided comparator.",
                    "If your data might contain nulls, you can use these helper methods to avoid NullPointerException and explicitly decide whether nulls go first or last."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Wrapping a comparator with null handling.",
                                    code: `Comparator<String> nullSafeAscending = Comparator.nullsFirst(Comparator.naturalOrder());\nComparator<String> nullSafeDescending = Comparator.nullsLast(Comparator.reverseOrder());`,
                                    explanations: [
                                        "nullsFirst places null elements before all non-null elements; non-null elements are compared by the wrapped comparator (natural order).",
                                        "nullsLast places null elements after non-null elements.",
                                        "The wrapped comparator can be any comparator, including chained ones."
                                    ]
                                },
                                {
                                    description: "Using null handling with Comparator.comparing.",
                                    code: `Comparator<Person> byNameNullsLast = Comparator.comparing(\n    Person::getName,\n    Comparator.nullsLast(Comparator.naturalOrder())\n);`,
                                    explanations: [
                                        "This comparator extracts the name (which may be null) and uses a null-safe comparator for the key.",
                                        "The outer comparing does not need to know about nulls; the key comparator handles them.",
                                        "Result: persons with null names are sorted after those with non-null names, and non-null names are in natural order."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sorting a list with nulls using nullsFirst and nullsLast.",
                                codeExamples: [
                                    {
                                        description: "Complete program showing null placement in sorting.",
                                        code: `import java.util.Arrays;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = Arrays.asList("Bob", null, "Alice", null, "Charlie");\n        \n        // Nulls first, then natural ascending\n        Comparator<String> nullsFirstAsc = Comparator.nullsFirst(Comparator.naturalOrder());\n        names.sort(nullsFirstAsc);\n        System.out.println("Nulls first ascending: " + names);\n        \n        // Nulls last, then natural descending\n        Comparator<String> nullsLastDesc = Comparator.nullsLast(Comparator.reverseOrder());\n        names.sort(nullsLastDesc);\n        System.out.println("Nulls last descending: " + names);\n    }\n}`,
                                        explanations: [
                                            "The first sort places nulls at the beginning, then non-null strings in ascending natural order: null, null, Alice, Bob, Charlie.",
                                            "The second sort places nulls at the end, and non-null strings in descending order: Charlie, Bob, Alice, null, null.",
                                            "The list is mutated in place by sort()."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Nulls first ascending: [null, null, Alice, Bob, Charlie]\nNulls last descending: [Charlie, Bob, Alice, null, null]`,
                                    explanations: [
                                        "After first sort: nulls are before any non-null values; non-null sorted A-Z.",
                                        "After second sort: nulls at end; non-null sorted Z-A.",
                                        "No NullPointerException occurs."
                                    ]
                                },
                                explanations: [
                                    "This example demonstrates both nullsFirst and nullsLast with different orderings.",
                                    "It is useful for handling optional or missing data."
                                ]
                            },
                            {
                                description: "Using null handling with Comparator.comparing for object fields.",
                                codeExamples: [
                                    {
                                        description: "Sorting employees by possibly-null department with nulls last.",
                                        code: `import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;\n\nclass Employee {\n    private String name;\n    private String department; // may be null\n    \n    public Employee(String name, String department) {\n        this.name = name;\n        this.department = department;\n    }\n    \n    public String getName() { return name; }\n    public String getDepartment() { return department; }\n    \n    @Override\n    public String toString() {\n        return name + " (" + (department == null ? "No Dept" : department) + ")";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Employee> employees = new ArrayList<>();\n        employees.add(new Employee("Alice", "HR"));\n        employees.add(new Employee("Bob", null));\n        employees.add(new Employee("Charlie", "IT"));\n        employees.add(new Employee("David", null));\n        \n        Comparator<Employee> byDeptNullsLast = Comparator.comparing(\n            Employee::getDepartment,\n            Comparator.nullsLast(Comparator.naturalOrder())\n        );\n        \n        employees.sort(byDeptNullsLast);\n        employees.forEach(System.out::println);\n    }\n}`,
                                        explanations: [
                                            "The comparator extracts the department string, which may be null.",
                                            "The key comparator (nullsLast(naturalOrder())) places null departments after non-null ones, and sorts non-null departments alphabetically.",
                                            "Result: HR, IT, Bob(null), David(null)."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Alice (HR)\nCharlie (IT)\nBob (No Dept)\nDavid (No Dept)`,
                                    explanations: [
                                        "Employees with non-null departments appear first, sorted by department name.",
                                        "Those with null department appear last, in their original order relative to each other (stable).",
                                        "No NullPointerException."
                                    ]
                                },
                                explanations: [
                                    "This example shows null handling in field-based sorting.",
                                    "It is a common requirement in business applications where some fields are optional."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Sorting database query results where some columns may be NULL.",
                            "Ordering a list of users by their email, where some users may not have an email.",
                            "Displaying products sorted by discount, with products without discount at the end.",
                            "Handling optional fields in configuration objects before sorting."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to handle nulls and causing NullPointerException during sorting.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: comparator without null handling.",
                                        code: `List<String> list = Arrays.asList("a", null, "b");\nlist.sort(Comparator.naturalOrder()); // NPE`,
                                        explanations: [
                                            "Comparator.naturalOrder() calls compareTo on elements, but null doesn't have compareTo.",
                                            "Sorting throws NullPointerException when it encounters null.",
                                            "Need to wrap with nullsFirst or nullsLast."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using null handling.",
                                        code: `list.sort(Comparator.nullsLast(Comparator.naturalOrder()));`,
                                        explanations: [
                                            "Now nulls are placed at the end, avoiding NPE.",
                                            "The sort succeeds."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always consider nulls when sorting collections that might contain them.",
                                    "Use the null-safe wrappers provided by Comparator."
                                ]
                            },
                            {
                                description: "Applying null handling at the wrong level (on element vs key) in Comparator.comparing.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: wrapping entire comparator with nullsFirst instead of key comparator.",
                                        code: `Comparator<Employee> wrong = Comparator.nullsFirst(\n    Comparator.comparing(Employee::getDepartment)\n); // This handles null employees, not null departments`,
                                        explanations: [
                                            "This wraps the employee comparator, so it handles null Employee objects, not null department strings.",
                                            "If an Employee object is not null but its department is null, the inner comparator will still throw NPE when comparing departments.",
                                            "The intention was to handle null departments, but the placement is wrong."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: place null handling on the key comparator.",
                                        code: `Comparator<Employee> correct = Comparator.comparing(\n    Employee::getDepartment,\n    Comparator.nullsLast(Comparator.naturalOrder())\n);`,
                                        explanations: [
                                            "Now the null handling applies to the department key, as intended.",
                                            "This prevents NPE for null departments."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand what nullsFirst/nullLast wrap: they handle null elements of the comparator's type.",
                                    "For null fields, use them inside Comparator.comparing as the key comparator."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Comparator API - https://docs.oracle.com/javase/8/docs/api/java/util/Comparator.html",
                            "Java Tutorials: Object Ordering - https://docs.oracle.com/javase/tutorial/collections/interfaces/order.html"
                        ]
                    }
                ]
            }
        ]
    }
]