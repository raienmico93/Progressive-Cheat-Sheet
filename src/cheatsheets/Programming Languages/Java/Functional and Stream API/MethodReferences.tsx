import { type Components } from "../../../../components/Documentation"

export const JavaMethodReferences: Components[] = [
    {
        title: "Java Method References",
        definitions: [
            "A shorthand syntax for lambda expressions that directly reference an existing method or constructor by name.",
            "A method reference (JLS §15.13) is an expression of the form `ReferenceType::methodName` that denotes a method or constructor invocation; it is compatible with functional interfaces and provides a more concise alternative to a lambda expression that simply calls the referenced method .",
            "A shortcut for writing a lambda when all the lambda does is call an existing method. Instead of writing `x -> System.out.println(x)`, you write `System.out::println`."
        ],
        lists: [
            {
                title: "Static Method References",
                definitions: [
                    "A method reference that points to a static method of a class, written as `ClassName::staticMethodName`.",
                    "A static method reference (JLS §15.13.1) is a method reference whose target is a static method; all arguments required by the functional interface are passed to the static method .",
                    "A shortcut that says \"call this static method\" — for example, `Integer::parseInt` means \"call Integer.parseInt\"."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of a static method reference",
                                    code: `ClassName::staticMethodName`,
                                    explanations: [
                                        "`ClassName` is the name of the class containing the static method.",
                                        "`::` is the method reference operator.",
                                        "`staticMethodName` is the name of the static method.",
                                        "The referenced method must be compatible with the target functional interface's abstract method signature."
                                    ]
                                },
                                {
                                    description: "Static method reference versus equivalent lambda",
                                    code: `// Lambda form
Function<String, Integer> lambda = s -> Integer.parseInt(s);

// Method reference form
Function<String, Integer> methodRef = Integer::parseInt;`,
                                    explanations: [
                                        "Both assign to a `Function<String, Integer>`.",
                                        "The lambda explicitly names the parameter and calls the static method.",
                                        "The method reference omits the parameter because the functional interface provides it.",
                                        "The method reference is more concise and equally clear."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using static method references with streams",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating static method references",
                                        code: `import java.util.Arrays;
import java.util.List;
import java.util.function.Function;

public class StaticMethodRefDemo {
    public static void main(String[] args) {
        List<String> numbers = Arrays.asList("1", "2", "3", "4", "5");
        
        // Static method reference: Integer::parseInt
        // Equivalent lambda: s -> Integer.parseInt(s)
        List<Integer> parsed = numbers.stream()
            .map(Integer::parseInt)
            .toList();
        
        System.out.println("Parsed: " + parsed);
        
        // Static method reference in a Function variable
        Function<String, Integer> parser = Integer::parseInt;
        System.out.println("Parsed 42: " + parser.apply("42"));
        
        // Static method reference to Math.abs
        List<Integer> absolutes = Arrays.asList(-5, 3, -8, 1)
            .stream()
            .map(Math::abs)
            .toList();
        
        System.out.println("Absolutes: " + absolutes);
    }
}`,
                                        explanations: [
                                            "Line 6: A list of numeric strings is created.",
                                            "Lines 10-12: `Integer::parseInt` is a static method reference used with `map`.",
                                            "The stream passes each String to `Integer.parseInt`, producing Integers.",
                                            "Line 17: A `Function<String, Integer>` is assigned the static method reference.",
                                            "Line 18: The function is applied to \"42\".",
                                            "Lines 21-24: `Math::abs` references the static `abs` method for absolute values.",
                                            "Line 26: The results are printed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Parsed: [1, 2, 3, 4, 5]\nParsed 42: 42\nAbsolutes: [5, 3, 8, 1]`,
                                    explanations: [
                                        "Integer::parseInt converts each string to its integer value.",
                                        "parser.apply(\"42\") returns 42.",
                                        "Math::abs converts negative numbers to positive.",
                                        "Output confirms static method references work correctly."
                                    ]
                                },
                                explanations: [
                                    "Static method references eliminate the need for explicit lambda parameters.",
                                    "The functional interface determines how many arguments are passed.",
                                    "Method references are especially concise in stream pipelines."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Parsing strings to numbers in data transformation pipelines (Integer::parseInt, Double::parseDouble).",
                            "Applying mathematical operations in streams (Math::abs, Math::sqrt, Math::max).",
                            "Using utility methods for validation or normalization (Objects::requireNonNull, String::valueOf).",
                            "Filtering with static predicates (Character::isDigit, Character::isLetter).",
                            "Collecting with static factory methods (List::of, Set::copyOf)."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §15.13: Method Reference Expressions - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.13",
                            "Oracle Java Tutorials: Method References - https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html"
                        ]
                    }
                ]
            },
            {
                title: "Instance Method References (Bound and Unbound)",
                definitions: [
                    "Method references that point to instance methods of a specific object (bound) or of an arbitrary object of a given type (unbound).",
                    "An instance method reference (JLS §15.13.2, §15.13.3) either refers to an instance method of a specific object (bound form, `obj::method`) or to an instance method of any object of a specified type (unbound form, `ClassName::instanceMethod`) .",
                    "A bound reference says \"call this method on this specific object\" (e.g., `System.out::println`). An unbound reference says \"call this method on whatever object comes in\" (e.g., `String::length`)."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Bound instance method reference",
                                    code: `objectReference::instanceMethodName`,
                                    explanations: [
                                        "`objectReference` is an expression that evaluates to an object.",
                                        "The method is invoked on that specific object.",
                                        "Example: `System.out::println` binds to the System.out object."
                                    ]
                                },
                                {
                                    description: "Unbound instance method reference",
                                    code: `ClassName::instanceMethodName`,
                                    explanations: [
                                        "The receiver object becomes the first argument to the functional interface.",
                                        "Example: `String::length` is equivalent to `s -> s.length()`.",
                                        "The method is invoked on whatever object is passed as the first argument."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Bound and unbound instance method references",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating both forms",
                                        code: `import java.util.Arrays;
import java.util.List;
import java.util.function.Function;
import java.util.function.Supplier;

public class InstanceMethodRefDemo {
    public static void main(String[] args) {
        // BOUND: specific object (System.out) and specific method (println)
        List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
        names.forEach(System.out::println);  // bound to System.out
        
        System.out.println("---");
        
        // BOUND: specific String object
        String prefix = "Hello, ";
        Supplier<String> greeter = prefix::toUpperCase;
        System.out.println(greeter.get());
        
        System.out.println("---");
        
        // UNBOUND: receiver comes from the functional interface argument
        List<String> words = Arrays.asList("apple", "banana", "cherry");
        // String::length is equivalent to s -> s.length()
        List<Integer> lengths = words.stream()
            .map(String::length)
            .toList();
        System.out.println("Lengths: " + lengths);
        
        // UNBOUND: String::toUpperCase
        List<String> uppercased = words.stream()
            .map(String::toUpperCase)
            .toList();
        System.out.println("Uppercased: " + uppercased);
    }
}`,
                                        explanations: [
                                            "Line 11: `System.out::println` is a bound reference to the System.out object.",
                                            "The forEach passes each string to `System.out.println`.",
                                            "Line 17: `prefix::toUpperCase` is bound to the specific string \"Hello, \".",
                                            "Line 18: The Supplier's get() returns the uppercased prefix.",
                                            "Line 25: `String::length` is unbound: the receiver is each String from the stream.",
                                            "Line 30: `String::toUpperCase` is unbound: each String is the receiver.",
                                            "Lines 27, 32: Results are printed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Alice\nBob\nCharlie\n---\nHELLO, \n---\nLengths: [5, 6, 6]\nUppercased: [APPLE, BANANA, CHERRY]`,
                                    explanations: [
                                        "The bound System.out::println prints each name.",
                                        "The bound prefix::toUpperCase returns \"HELLO, \".",
                                        "String::length unbound extracts length of each word.",
                                        "String::toUpperCase unbound converts each word to uppercase.",
                                        "Output confirms both bound and unbound references work."
                                    ]
                                },
                                explanations: [
                                    "Bound references fix the receiver; unbound references accept it as a parameter.",
                                    "System.out::println is the classic bound instance method reference.",
                                    "String::length and String::toUpperCase are classic unbound instance method references."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Printing collections with System.out::println.",
                            "Extracting properties from objects in streams (Person::getName, Order::getTotal).",
                            "Calling methods on each element (String::trim, String::toLowerCase).",
                            "Using instance methods as comparators (String::compareToIgnoreCase).",
                            "Binding to service objects for callbacks (eventBus::publish)."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §15.13.2: Instance Method References - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.13.2",
                            "Oracle Java Tutorials: Method References - https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html"
                        ]
                    }
                ]
            },
            {
                title: "Constructor References",
                definitions: [
                    "A method reference that points to a constructor, written as `ClassName::new`.",
                    "A constructor reference (JLS §15.13.1) is a method reference of the form `ClassName::new` that denotes a constructor invocation; it is compatible with functional interfaces whose abstract method returns an instance of the specified class .",
                    "A shortcut for creating new objects. Instead of writing `() -> new ArrayList<>()`, you write `ArrayList::new`."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of a constructor reference",
                                    code: `ClassName::new`,
                                    explanations: [
                                        "`ClassName` is the class whose constructor is referenced.",
                                        "`::new` is the constructor reference operator.",
                                        "The functional interface determines which constructor is invoked based on the number of arguments.",
                                        "Example: `ArrayList::new` for a Supplier, `String::new` for a Function."
                                    ]
                                },
                                {
                                    description: "Constructor reference versus equivalent lambda",
                                    code: `// Lambda form
Supplier<List<String>> lambda = () -> new ArrayList<>();

// Constructor reference form
Supplier<List<String>> methodRef = ArrayList::new;

// Lambda with argument
Function<String, StringBuilder> lambda2 = s -> new StringBuilder(s);

// Constructor reference with argument
Function<String, StringBuilder> methodRef2 = StringBuilder::new;`,
                                    explanations: [
                                        "The first lambda takes no arguments and creates an empty ArrayList.",
                                        "The constructor reference `ArrayList::new` is equivalent.",
                                        "The second lambda takes a String and creates a StringBuilder.",
                                        "The constructor reference `StringBuilder::new` is equivalent."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Constructor references for collection creation and streams",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating constructor references",
                                        code: `import java.util.ArrayList;
import java.util.List;
import java.util.function.Function;
import java.util.function.Supplier;
import java.util.stream.Collectors;

public class ConstructorRefDemo {
    static class Person {
        String name;
        Person() { this.name = "Unknown"; }
        Person(String name) { this.name = name; }
        @Override public String toString() { return "Person[" + name + "]"; }
    }
    
    public static void main(String[] args) {
        // Supplier: no-arg constructor
        Supplier<Person> defaultPerson = Person::new;
        System.out.println("Default: " + defaultPerson.get());
        
        // Function: one-arg constructor
        Function<String, Person> namedPerson = Person::new;
        System.out.println("Named: " + namedPerson.apply("Alice"));
        
        // Constructor reference for collection factory
        Supplier<List<String>> listFactory = ArrayList::new;
        List<String> list = listFactory.get();
        list.add("Hello");
        System.out.println("List: " + list);
        
        // Constructor reference in stream: collect names to list
        List<String> names = List.of("Alice", "Bob", "Charlie");
        List<String> upperNames = names.stream()
            .map(String::toUpperCase)
            .collect(Collectors.toCollection(ArrayList::new));
        System.out.println("Upper names: " + upperNames);
    }
}`,
                                        explanations: [
                                            "Lines 10-15: Person class with two constructors.",
                                            "Line 19: `Person::new` bound to a Supplier calls the no-arg constructor.",
                                            "Line 22: `Person::new` bound to a Function<String, Person> calls the one-arg constructor.",
                                            "Line 23: The Function applies \"Alice\" to create a named Person.",
                                            "Line 26: `ArrayList::new` creates a new ArrayList via Supplier.",
                                            "Lines 31-34: `ArrayList::new` used with Collectors.toCollection.",
                                            "Lines 24, 27, 35: Results are printed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Default: Person[Unknown]
Named: Person[Alice]
List: [Hello]
Upper names: [ALICE, BOB, CHARLIE]`,
                                    explanations: [
                                        "The no-arg constructor creates a Person with name \"Unknown\".",
                                        "The one-arg constructor creates a Person named \"Alice\".",
                                        "ArrayList::new creates an empty list, then \"Hello\" is added.",
                                        "Constructor reference in collect creates the target list.",
                                        "Output confirms constructor references work with different arities."
                                    ]
                                },
                                explanations: [
                                    "Constructor references adapt to the functional interface's signature.",
                                    "The same `Person::new` works for both Supplier and Function due to overloading.",
                                    "Constructor references are common in stream collection operations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating collections in stream collectors (ArrayList::new, HashSet::new, TreeMap::new).",
                            "Factory patterns where objects are created via functional interfaces.",
                            "Mapping input to new objects (StringBuilder::new, BigDecimal::new).",
                            "Creating arrays in stream operations (String[]::new).",
                            "Dependency injection frameworks that use constructor references for instantiation."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §15.13.1: Constructor References - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.13.1",
                            "Oracle Java Tutorials: Method References - https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html"
                        ]
                    }
                ]
            },
            {
                title: "Syntax and Readability",
                definitions: [
                    "The rules, forms, and stylistic considerations for using method references effectively and readably in Java code.",
                    "The method reference syntax (JLS §15.13) encompasses four forms — static, bound instance, unbound instance, and constructor — all using the `::` operator, with readability determined by whether the reference is clearer than the equivalent lambda .",
                    "How to write and when to use method references so your code is clean and easy to understand."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "All four forms of method references",
                                    code: `// 1. Static method reference
ClassName::staticMethod

// 2. Bound instance method reference
objectReference::instanceMethod

// 3. Unbound instance method reference
ClassName::instanceMethod

// 4. Constructor reference
ClassName::new`,
                                    explanations: [
                                        "All forms use the `::` operator.",
                                        "The target functional interface determines the method signature.",
                                        "Static and unbound forms use a class name on the left.",
                                        "Bound form uses an object reference on the left.",
                                        "Constructor references use `new` on the right."
                                    ]
                                },
                                {
                                    description: "Choosing between lambda and method reference",
                                    code: `// Lambda: explicit but verbose
list.forEach(item -> System.out.println(item));

// Method reference: concise and clear
list.forEach(System.out::println);

// Lambda: transformation with additional logic
list.stream().map(s -> s.trim().toUpperCase()).toList();

// Method reference: not applicable because of chaining
// (no single method does both trim and toUpperCase)

// Lambda: constructor with argument
Supplier<List<String>> s1 = () -> new ArrayList<>();

// Method reference: concise
Supplier<List<String>> s2 = ArrayList::new;`,
                                    explanations: [
                                        "Method references are preferred when the lambda body is a single method call.",
                                        "Lambdas are necessary when the body contains additional logic or chaining.",
                                        "Constructor references replace no-arg or simple constructor lambdas.",
                                        "Readability is the deciding factor."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Readability comparison: lambda versus method reference",
                                codeExamples: [
                                    {
                                        description: "Side-by-side comparison of lambda and method reference forms",
                                        code: `import java.util.Arrays;
import java.util.List;
import java.util.function.BiFunction;
import java.util.function.Function;
import java.util.function.Predicate;

public class ReadabilityDemo {
    public static void main(String[] args) {
        List<String> words = Arrays.asList("apple", "", "banana", "", "cherry");
        
        // LAMBDA: filtering empty strings
        long lambdaCount = words.stream()
            .filter(s -> !s.isEmpty())
            .count();
        
        // METHOD REFERENCE: same operation
        long methodRefCount = words.stream()
            .filter(Predicate.not(String::isEmpty))
            .count();
        
        System.out.println("Lambda count: " + lambdaCount);
        System.out.println("Method ref count: " + methodRefCount);
        
        // LAMBDA: comparing by length
        words.sort((a, b) -> Integer.compare(a.length(), b.length()));
        System.out.println("Sorted by lambda: " + words);
        
        // METHOD REFERENCE: comparing by length using a helper
        words.sort(java.util.Comparator.comparingInt(String::length));
        System.out.println("Sorted by method ref: " + words);
        
        // CLEAR METHOD REFERENCE: static method
        Function<String, Integer> parse = Integer::parseInt;
        System.out.println("Parsed: " + parse.apply("123"));
        
        // UNCLEAR METHOD REFERENCE (avoid): too terse without context
        // BiFunction<String, String, Boolean> f = String::equalsIgnoreCase;
        // Better as lambda for clarity:
        BiFunction<String, String, Boolean> clear = (a, b) -> a.equalsIgnoreCase(b);
        System.out.println("Equals ignore case: " + clear.apply("Hello", "HELLO"));
    }
}`,
                                        explanations: [
                                            "Lines 10-12: Lambda filter excludes empty strings.",
                                            "Lines 15-17: Method reference using Predicate.not(String::isEmpty).",
                                            "Line 22: Lambda comparator for sorting by length.",
                                            "Line 26: Method reference comparator via Comparator.comparingInt.",
                                            "Line 30: Clear static method reference Integer::parseInt.",
                                            "Line 35: Lambda preferred for clarity when method reference would be too terse.",
                                            "Lines 19, 20, 23, 27, 31, 36: Results printed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Lambda count: 3
Method ref count: 3
Sorted by lambda: [apple, banana, cherry]
Sorted by method ref: [apple, banana, cherry]
Parsed: 123
Equals ignore case: true`,
                                    explanations: [
                                        "Both lambda and method reference filter out empty strings, leaving 3.",
                                        "Both sorting approaches order by length.",
                                        "Integer::parseInt parses \"123\" to 123.",
                                        "The lambda for equalsIgnoreCase is clearer than the method reference form.",
                                        "Output confirms both forms produce identical results."
                                    ]
                                },
                                explanations: [
                                    "Method references are preferred when the lambda is a single method call.",
                                    "Lambdas are preferred when the logic is complex or the method reference is unclear.",
                                    "Readability should always guide the choice between lambda and method reference."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Stream pipelines where each stage is a single method call.",
                            "Event handlers where the handler delegates to a method (button::handleClick).",
                            "Comparator chains using Comparator.comparing(Person::getName).",
                            "Factory registration using constructor references.",
                            "Callback registration where the callback is an existing method."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §15.13: Method Reference Expressions - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.13",
                            "Oracle Java Tutorials: Method References - https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html",
                            "Baeldung: Method References in Java - https://www.baeldung.com/java-method-references"
                        ]
                    }
                ]
            }
        ]
    }
]