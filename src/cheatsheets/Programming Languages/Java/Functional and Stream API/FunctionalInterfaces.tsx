import { type Components } from "../../../../components/Documentation"

export const JavaFunctionalInterfaces: Components[] = [
    {
        title: "Java Functional Interfaces",
        definitions: [
            "Core Definition: A functional interface in Java is an interface that contains exactly one abstract method, serving as the target type for lambda expressions and method references.",
            "Technical Definition: Per the Java Language Specification, a functional interface is an interface with exactly one abstract method (excluding methods of Object), and may declare multiple default or static methods. The @FunctionalInterface annotation is optional but signals design intent and enables compiler enforcement [citation:1][citation:12].",
            "Beginner-Friendly Explanation: Think of a functional interface as a 'contract' that says: 'I do exactly one thing.' You can describe that one thing using a short, inline expression (a lambda) instead of writing a whole class. It's like ordering at a coffee shop—you just say 'one latte' and the barista knows exactly what to make."
        ]
    },
    {
        title: "Predicate<T> and Its Variants",
        definitions: [
            "Core Definition: Predicate<T> is a functional interface that represents a boolean-valued function of one argument, testing whether the input satisfies some condition.",
            "Technical Definition: Predicate<T> declares the abstract method boolean test(T t). It also provides default methods and(), or(), and negate() for logical composition, and static methods isEqual() and not() (Java 11+) [citation:2][citation:10].",
            "Beginner-Friendly Explanation: A Predicate is like a bouncer at a club. You give it a person (the input), and it tells you 'yes, you can come in' (true) or 'no, stay out' (false). You can combine multiple bouncers: 'this AND that' or 'either this OR that'."
        ],
        lists: [
            {
                title: "Predicate<T> — Single-Argument Boolean Test",
                definitions: [
                    "Core Definition: A functional interface that accepts one argument of type T and returns a boolean result.",
                    "Technical Definition: @FunctionalInterface public interface Predicate<T> { boolean test(T t); default Predicate<T> and(Predicate<? super T> other); default Predicate<T> or(Predicate<? super T> other); default Predicate<T> negate(); static <T> Predicate<T> isEqual(Object targetRef); static <T> Predicate<T> not(Predicate<? super T> target); } [citation:2].",
                    "Beginner-Friendly Explanation: This is the basic yes/no question. 'Is this number positive?' 'Does this string start with A?' You write the rule, and the Predicate gives you true or false."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Complete Predicate syntax with component breakdown",
                            code: `// Generic form
Predicate<Type> variableName = (Type param) -> booleanExpression;

// Example
Predicate<Integer> isPositive = (Integer n) -> n > 0;

// Lambda short form (type inference)
Predicate<Integer> isPositive = n -> n > 0;

// Method reference form
Predicate<String> isEmpty = String::isEmpty;`,
                            explanations: [
                                "Predicate<Type>: The interface type parameter specifies the input type.",
                                "variableName: The identifier holding the Predicate instance.",
                                "(Type param) -> booleanExpression: The lambda implementing test(T).",
                                "n -> n > 0: Compiler infers n as Integer from Predicate<Integer>.",
                                "String::isEmpty: Method reference equivalent to s -> s.isEmpty()."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Basic Predicate usage with test(), and(), or(), negate()",
                        codeExamples: [
                            {
                                description: "PredicateComposition.java — Demonstrating all core methods",
                                code: `import java.util.function.Predicate;

public class PredicateComposition {
    public static void main(String[] args) {
        // Define a predicate: is the number even?
        Predicate<Integer> isEven = n -> n % 2 == 0;
        
        // Define a predicate: is the number greater than 10?
        Predicate<Integer> isGreaterThanTen = n -> n > 10;
        
        // Test individual predicates
        System.out.println("isEven.test(4): " + isEven.test(4));       // true
        System.out.println("isEven.test(7): " + isEven.test(7));       // false
        
        // Compose with AND: even AND > 10
        Predicate<Integer> isEvenAndGreaterThanTen = isEven.and(isGreaterThanTen);
        System.out.println("isEvenAndGreaterThanTen.test(12): " 
            + isEvenAndGreaterThanTen.test(12));  // true
        System.out.println("isEvenAndGreaterThanTen.test(8): " 
            + isEvenAndGreaterThanTen.test(8));   // false
        
        // Compose with OR: even OR > 10
        Predicate<Integer> isEvenOrGreaterThanTen = isEven.or(isGreaterThanTen);
        System.out.println("isEvenOrGreaterThanTen.test(7): " 
            + isEvenOrGreaterThanTen.test(7));    // false (7 is odd and not > 10)
        System.out.println("isEvenOrGreaterThanTen.test(12): " 
            + isEvenOrGreaterThanTen.test(12));   // true
        
        // Negate: NOT even (i.e., odd)
        Predicate<Integer> isOdd = isEven.negate();
        System.out.println("isOdd.test(7): " + isOdd.test(7));         // true
        System.out.println("isOdd.test(4): " + isOdd.test(4));         // false
    }
}`,
                                explanations: [
                                    "Line 6: isEven is defined as a lambda that returns n % 2 == 0.",
                                    "Line 9: isGreaterThanTen returns n > 10.",
                                    "Lines 12-13: Direct test() calls return true and false respectively.",
                                    "Line 16: and() creates a new Predicate; evaluation short-circuits on the left.",
                                    "Line 17: 12 is even AND > 10, so true.",
                                    "Line 18: 8 is even but NOT > 10, so false.",
                                    "Line 21: or() creates a new Predicate.",
                                    "Line 22: 7 is odd AND not > 10, so false.",
                                    "Line 23: 12 is even OR > 10, so true.",
                                    "Line 26: negate() inverts the boolean result.",
                                    "Line 27: 7 is odd, so negated isEven returns true.",
                                    "Line 28: 4 is even, so negated returns false."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `isEven.test(4): true
isEven.test(7): false
isEvenAndGreaterThanTen.test(12): true
isEvenAndGreaterThanTen.test(8): false
isEvenOrGreaterThanTen.test(7): false
isEvenOrGreaterThanTen.test(12): true
isOdd.test(7): true
isOdd.test(4): false`,
                            explanations: [
                                "Each line corresponds to a System.out.println call in sequence.",
                                "The short-circuit nature of and() and or() ensures no unnecessary evaluations."
                            ]
                        },
                        explanations: [
                            "The program defines two base predicates and composes them using default methods.",
                            "Execution flow: main() → define predicates → call test() on each → print results.",
                            "All composition methods return new Predicate instances, leaving originals unchanged."
                        ]
                    }
                ],
                commonCases: [
                    "Filtering collections: list.stream().filter(predicate).collect(Collectors.toList()).",
                    "Validating input: validating user registration data with combined predicates.",
                    "Searching: checking if any element in a stream matches a condition (anyMatch).",
                    "Conditional logic: replacing verbose if-else chains with composed predicates.",
                    "Removing elements: list.removeIf(predicate) to delete elements matching a condition."
                ]
            },
            {
                title: "BiPredicate<T, U> — Two-Argument Boolean Test",
                definitions: [
                    "Core Definition: A functional interface that accepts two arguments of types T and U, and returns a boolean result.",
                    "Technical Definition: @FunctionalInterface public interface BiPredicate<T, U> { boolean test(T t, U u); default BiPredicate<T, U> and(BiPredicate<? super T, ? super U> other); default BiPredicate<T, U> or(BiPredicate<? super T, ? super U> other); default BiPredicate<T, U> negate(); } [citation:2].",
                    "Beginner-Friendly Explanation: Like having two bouncers who check different things about you and your friend, then combine their answers with AND/OR."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "BiPredicate syntax",
                            code: `BiPredicate<Type1, Type2> variableName = 
    (Type1 param1, Type2 param2) -> booleanExpression;

// Example: check if sum of two integers is positive
BiPredicate<Integer, Integer> isSumPositive = 
    (a, b) -> (a + b) > 0;`,
                            explanations: [
                                "Two type parameters <Type1, Type2> specify the input types.",
                                "The lambda takes two parameters and returns boolean.",
                                "BiPredicate has no primitive specializations."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "BiPredicate for coordinate validation",
                        codeExamples: [
                            {
                                description: "BiPredicateExample.java — Validating coordinates",
                                code: `import java.util.function.BiPredicate;

public class BiPredicateExample {
    public static void main(String[] args) {
        // Check if point is in first quadrant (x > 0 AND y > 0)
        BiPredicate<Integer, Integer> inFirstQuadrant = (x, y) -> x > 0 && y > 0;
        
        // Check if point is on origin
        BiPredicate<Integer, Integer> isOrigin = (x, y) -> x == 0 && y == 0;
        
        // Combine: in first quadrant OR on origin
        BiPredicate<Integer, Integer> isValidPoint = inFirstQuadrant.or(isOrigin);
        
        System.out.println("(3, 4) valid: " + isValidPoint.test(3, 4));    // true
        System.out.println("(0, 0) valid: " + isValidPoint.test(0, 0));    // true
        System.out.println("(-1, 2) valid: " + isValidPoint.test(-1, 2));  // false
    }
}`,
                                explanations: [
                                    "Line 6-7: inFirstQuadrant checks both coordinates > 0.",
                                    "Line 10-11: isOrigin checks both coordinates == 0.",
                                    "Line 14: or() combines the two conditions.",
                                    "Line 17: (3,4) satisfies first condition → true.",
                                    "Line 18: (0,0) satisfies second condition → true.",
                                    "Line 19: (-1,2) satisfies neither → false."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(3, 4) valid: true\n(0, 0) valid: true\n(-1, 2) valid: false`,
                            explanations: [
                                "Each output line corresponds to a test() call.",
                                "The short-circuit OR evaluates the second condition only if the first is false."
                            ]
                        },
                        explanations: [
                            "BiPredicate combines two inputs into a single boolean decision.",
                            "Useful for validating pairs, comparing objects, or multi-condition checks."
                        ]
                    }
                ],
                commonCases: [
                    "Validating coordinate pairs or ranges.",
                    "Comparing two objects for a complex condition.",
                    "Filtering pairs of values in custom data structures."
                ]
            },
            {
                title: "Primitive Predicate Specializations (IntPredicate, LongPredicate, DoublePredicate)",
                definitions: [
                    "Core Definition: Specialized versions of Predicate that accept primitive int, long, or double arguments, avoiding boxing overhead.",
                    "Technical Definition: @FunctionalInterface public interface IntPredicate { boolean test(int value); default IntPredicate and(IntPredicate other); default IntPredicate or(IntPredicate other); default IntPredicate negate(); } [citation:13].",
                    "Beginner-Friendly Explanation: These are 'Predicate for primitive numbers only.' They skip the overhead of wrapping a primitive in an object, making them faster for large data processing."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "IntPredicate syntax",
                            code: `IntPredicate isEven = n -> n % 2 == 0;
boolean result = isEven.test(4); // true

// Composition
IntPredicate isPositive = n -> n > 0;
IntPredicate isPositiveEven = isEven.and(isPositive);`,
                            explanations: [
                                "The lambda parameter is implicitly int, not Integer.",
                                "No boxing occurs; the int value is passed directly.",
                                "and(), or(), negate() return IntPredicate (not generic Predicate)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "IntPredicate with IntStream filtering",
                        codeExamples: [
                            {
                                description: "PrimitivePredicateExample.java — Performance-oriented filtering",
                                code: `import java.util.function.IntPredicate;
import java.util.stream.IntStream;

public class PrimitivePredicateExample {
    public static void main(String[] args) {
        // IntPredicate avoids boxing when used with IntStream
        IntPredicate isEven = n -> n % 2 == 0;
        IntPredicate isGreaterThanFive = n -> n > 5;\n
        IntPredicate isEvenAndGreaterThanFive = isEven.and(isGreaterThanFive);
        
        // IntStream.filter() accepts IntPredicate directly
        int sum = IntStream.rangeClosed(1, 10)
            .filter(isEvenAndGreaterThanFive)
            .sum();
        
        System.out.println("Sum of even numbers > 5 (1-10): " + sum);
        
        // Individual tests
        System.out.println("isEven.test(4): " + isEven.test(4));  // true
        System.out.println("isEven.test(5): " + isEven.test(5));  // false
    }
}`,
                                explanations: [
                                    "Line 8: IntPredicate lambda receives int n directly—no Integer boxing.",
                                    "Line 9: isGreaterThanFive also uses int.",
                                    "Line 10-11: and() returns IntPredicate, preserving primitive optimization.",
                                    "Line 14-16: IntStream.filter() accepts IntPredicate, not Predicate<Integer>.",
                                    "Numbers satisfying both conditions (even AND > 5) in 1-10: 6, 8, 10.",
                                    "Sum: 6 + 8 + 10 = 24.",
                                    "Line 21: 4 is even → true.",
                                    "Line 22: 5 is odd → false."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Sum of even numbers > 5 (1-10): 24\nisEven.test(4): true\nisEven.test(5): false`,
                            explanations: [
                                "The IntStream pipeline avoids boxing for each element.",
                                "The sum is computed correctly: 6 + 8 + 10 = 24."
                            ]
                        },
                        explanations: [
                            "Primitive specializations are crucial for performance in numeric computations.",
                            "IntStream, LongStream, and DoubleStream use their respective primitive functional interfaces."
                        ]
                    }
                ],
                commonCases: [
                    "Filtering IntStream/LongStream/DoubleStream elements.",
                    "Numeric validation without boxing overhead.",
                    "High-performance data processing pipelines."
                ]
            }
        ]
    },
    {
        title: "Function<T, R> and Its Variants",
        definitions: [
            "Core Definition: Function<T, R> is a functional interface that represents a transformation from an input of type T to an output of type R.",
            "Technical Definition: Function<T, R> declares the abstract method R apply(T t). It provides default methods compose() and andThen(), and static method identity(). Primitive specializations include IntFunction, ToIntFunction, IntToDoubleFunction, BiFunction, and many more [citation:1][citation:13].",
            "Beginner-Friendly Explanation: A Function is like a machine: you feed something in, and it transforms it into something else. You put in a raw ingredient (T) and get out a finished product (R)."
        ],
        lists: [
            {
                title: "Function<T, R> — Single-Input Transformation",
                definitions: [
                    "Core Definition: A functional interface that accepts one argument of type T and produces a result of type R.",
                    "Technical Definition: @FunctionalInterface public interface Function<T, R> { R apply(T t); default <V> Function<V, R> compose(Function<? super V, ? extends T> before); default <V> Function<T, V> andThen(Function<? super R, ? extends V> after); static <T> Function<T, T> identity(); } [citation:1].",
                    "Beginner-Friendly Explanation: This is a converter. String → Integer (length), Person → String (name), File → byte[] (read bytes). You specify what goes in and what comes out."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Function syntax and composition",
                            code: `// Basic form
Function<InputType, OutputType> func = input -> outputExpression;

// Example: String to its length
Function<String, Integer> length = s -> s.length();

// Method reference
Function<String, Integer> lengthRef = String::length;

// Composition: apply length first, then add 10
Function<String, Integer> lengthPlusTen = length.andThen(n -> n + 10);

// Composition: apply length first, then toString
Function<String, String> lengthString = length.andThen(Object::toString);`,
                            explanations: [
                                "Function<T, R> has two type parameters: T (input) and R (output).",
                                "The lambda implements apply(T t).",
                                "andThen(after): applies this function first, then after.",
                                "compose(before): applies before first, then this function."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Function transformation and composition pipeline",
                        codeExamples: [
                            {
                                description: "FunctionPipeline.java — Chaining transformations",
                                code: `import java.util.function.Function;

public class FunctionPipeline {
    public static void main(String[] args) {
        // Step 1: Convert String to its length (Integer)
        Function<String, Integer> toLength = String::length;
        
        // Step 2: Convert Integer to its String representation
        Function<Integer, String> toString = Object::toString;
        
        // Step 3: Add "Length: " prefix
        Function<String, String> addPrefix = s -> "Length: " + s;
        
        // Compose: length → string → prefix
        Function<String, String> pipeline = toLength
            .andThen(toString)
            .andThen(addPrefix);
        
        String result = pipeline.apply("Hello World");
        System.out.println(result);
        
        // Demonstrate compose (reverse order)
        Function<String, String> reversePipeline = addPrefix
            .compose(toString)
            .compose(toLength);
        
        String result2 = reversePipeline.apply("Java");
        System.out.println(result2);
    }
}`,
                                explanations: [
                                    "Line 6: toLength converts String → Integer (length).",
                                    "Line 9: toString converts Integer → String.",
                                    "Line 12: addPrefix prepends 'Length: '.",
                                    "Line 15-17: andThen() chains left-to-right: toLength first, then toString, then addPrefix.",
                                    "Line 20: 'Hello World' has length 11 → '11' → 'Length: 11'.",
                                    "Line 23-26: compose() chains right-to-left: toLength executes first, then toString, then addPrefix.",
                                    "Line 29: 'Java' has length 4 → '4' → 'Length: 4'."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Length: 11
Length: 4`,
                            explanations: [
                                "First output: 'Hello World' → length 11 → 'Length: 11'.",
                                "Second output: 'Java' → length 4 → 'Length: 4'.",
                                "Both pipelines produce identical results regardless of composition direction."
                            ]
                        },
                        explanations: [
                            "Function composition enables building complex transformations from simple, reusable parts.",
                            "andThen() reads naturally left-to-right; compose() reads right-to-left."
                        ]
                    }
                ],
                commonCases: [
                    "Mapping stream elements: stream.map(function).",
                    "Converting between types: DTO to Entity, String to Date, etc.",
                    "Building transformation pipelines with andThen().",
                    "Using as a parameter for higher-order functions."
                ]
            },
            {
                title: "BiFunction<T, U, R> — Two-Input Transformation",
                definitions: [
                    "Core Definition: A functional interface that accepts two arguments of types T and U, and produces a result of type R.",
                    "Technical Definition: @FunctionalInterface public interface BiFunction<T, U, R> { R apply(T t, U u); default <V> BiFunction<T, U, V> andThen(Function<? super R, ? extends V> after); } [citation:1].",
                    "Beginner-Friendly Explanation: A two-input machine. Feed it two things, and it produces one output. Like a calculator: you give it two numbers and an operation, and it gives you the result."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "BiFunction syntax",
                            code: `BiFunction<Type1, Type2, ResultType> func = 
    (Type1 a, Type2 b) -> expression;

// Example: concatenate two strings with a separator
BiFunction<String, String, String> join = 
    (a, b) -> a + " " + b;

// andThen: convert result to length
Function<String, Integer> length = String::length;
BiFunction<String, String, Integer> joinAndLength = 
    join.andThen(length);`,
                            explanations: [
                                "Three type parameters: <T, U, R>.",
                                "The lambda implements apply(T, U).",
                                "andThen() returns a BiFunction that combines two inputs and then applies a Function."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "BiFunction for combining values",
                        codeExamples: [
                            {
                                description: "BiFunctionExample.java — Join and transform",
                                code: `import java.util.function.BiFunction;
import java.util.function.Function;

public class BiFunctionExample {
    public static void main(String[] args) {
        // Join two strings with a space
        BiFunction<String, String, String> joinWithSpace = 
            (a, b) -> a + " " + b;
        
        // After joining, get the length
        Function<String, Integer> length = String::length;
        
        // Combine: join then get length
        BiFunction<String, String, Integer> joinedLength = 
            joinWithSpace.andThen(length);
        
        System.out.println(joinedLength.apply("Hello", "World"));
        System.out.println(joinedLength.apply("Java", "Functional"));
    }
}`,
                                explanations: [
                                    "Line 6-7: joinWithSpace concatenates two strings with a space.",
                                    "Line 10: length is a Function<String, Integer>.",
                                    "Line 13-14: andThen() creates a BiFunction that joins then measures.",
                                    "Line 16: 'Hello World' has length 11.",
                                    "Line 17: 'Java Functional' has length 15."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `11\n15`,
                            explanations: [
                                "'Hello World' → 11 characters.",
                                "'Java Functional' → 15 characters (Java=4 + space=1 + Functional=10)."
                            ]
                        },
                        explanations: [
                            "BiFunction.andThen() allows post-processing the result of a two-argument transformation.",
                            "This is useful for combining values and then deriving metadata."
                        ]
                    }
                ],
                commonCases: [
                    "Combining two values: string concatenation, arithmetic operations.",
                    "Reducing with a binary operation in streams (though BinaryOperator is preferred).",
                    "Creating composite keys or identifiers from multiple fields."
                ]
            },
            {
                title: "Primitive Function Specializations",
                definitions: [
                    "Core Definition: Specialized versions of Function that use primitive types for input and/or output, reducing boxing overhead.",
                    "Technical Definition: The java.util.function package provides: IntFunction<R>, LongFunction<R>, DoubleFunction<R> (primitive input, generic output); ToIntFunction<T>, ToLongFunction<T>, ToDoubleFunction<T> (generic input, primitive output); IntToDoubleFunction, IntToLongFunction, LongToIntFunction, LongToDoubleFunction, DoubleToIntFunction, DoubleToLongFunction (primitive input and output); ToIntBiFunction<T, U>, ToLongBiFunction<T, U>, ToDoubleBiFunction<T, U> (two inputs, primitive output) [citation:1][citation:13].",
                    "Beginner-Friendly Explanation: These are Function variants that skip the wrapping object. Instead of 'take an Integer object and return an int object,' they say 'take an int and return an int.' Faster for math-heavy code."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Primitive function syntax examples",
                            code: `// int input, generic output
IntFunction<String> intToString = n -> "Number: " + n;

// generic input, int output
ToIntFunction<String> stringLength = String::length;

// int input, double output
IntToDoubleFunction intToDouble = n -> n * 1.5;

// Two inputs, int output
ToIntBiFunction<String, String> combinedLength = 
    (a, b) -> a.length() + b.length();`,
                            explanations: [
                                "IntFunction<R> uses apply(int) returning R.",
                                "ToIntFunction<T> uses applyAsInt(T) returning int.",
                                "IntToDoubleFunction uses applyAsDouble(int) returning double.",
                                "ToIntBiFunction<T, U> uses applyAsInt(T, U) returning int."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using ToIntFunction with Stream.mapToInt",
                        codeExamples: [
                            {
                                description: "PrimitiveFunctionExample.java — String length mapping",
                                code: `import java.util.function.ToIntFunction;
import java.util.stream.Stream;

public class PrimitiveFunctionExample {
    public static void main(String[] args) {
        // ToIntFunction: String -> int (length)
        ToIntFunction<String> length = String::length;
        
        // Use with Stream.mapToInt() to produce IntStream
        int totalLength = Stream.of("apple", "banana", "cherry")
            .mapToInt(length)
            .sum();
        
        System.out.println("Total length: " + totalLength);
        
        // Direct use
        System.out.println("Length of 'hello': " + length.applyAsInt("hello"));
    }
}`,
                                explanations: [
                                    "Line 6: ToIntFunction<String> accepts String and returns int.",
                                    "Line 9: mapToInt() converts Stream<String> to IntStream using the ToIntFunction.",
                                    "Line 10: sum() is a terminal operation on IntStream returning int.",
                                    "apple=5, banana=6, cherry=6 → total=17.",
                                    "Line 14: applyAsInt('hello') returns 5."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Total length: 17
Length of 'hello': 5`,
                            explanations: [
                                "The mapToInt pipeline avoids boxing each string's length.",
                                "17 = 5 + 6 + 6."
                            ]
                        },
                        explanations: [
                            "Primitive function specializations are essential when chaining primitive streams.",
                            "They prevent the Stream API from falling back to boxed operations."
                        ]
                    }
                ],
                commonCases: [
                    "Stream.mapToInt(), mapToLong(), mapToDouble() operations.",
                    "Numeric transformations in performance-sensitive code.",
                    "Converting between primitive types without boxing."
                ]
            }
        ]
    },
    {
        title: "Consumer<T> and Its Variants",
        definitions: [
            "Core Definition: Consumer<T> is a functional interface that represents an operation that accepts a single input argument and returns no result.",
            "Technical Definition: Consumer<T> declares the abstract method void accept(T t). It provides a default method andThen(Consumer<? super T> after) for sequential execution [citation:1][citation:13].",
            "Beginner-Friendly Explanation: A Consumer is an action-taker. You give it something, and it does something with it, but it doesn't give anything back. Like a shredder: you feed it paper, and it consumes it (no output)."
        ],
        lists: [
            {
                title: "Consumer<T> — Single-Input Action",
                definitions: [
                    "Core Definition: A functional interface that accepts one argument and returns no result (void).",
                    "Technical Definition: @FunctionalInterface public interface Consumer<T> { void accept(T t); default Consumer<T> andThen(Consumer<? super T> after); } [citation:1].",
                    "Beginner-Friendly Explanation: A 'do something' operation. You pass in a value, and the Consumer acts on it without returning anything. Printing, saving, sending—all actions."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Consumer syntax",
                            code: `Consumer<Type> action = param -> {
    // do something with param, no return
};

// Example: print a string
Consumer<String> printer = s -> System.out.println(s);

// Method reference
Consumer<String> printerRef = System.out::println;

// andThen: do this, then that
Consumer<String> printTwice = printer.andThen(printer);`,
                            explanations: [
                                "The lambda body returns void.",
                                "accept(T) is the functional method.",
                                "andThen() creates a combined Consumer that runs this first, then after."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Consumer with forEach and andThen",
                        codeExamples: [
                            {
                                description: "ConsumerExample.java — Actions on collections",
                                code: `import java.util.Arrays;
import java.util.List;
import java.util.function.Consumer;

public class ConsumerExample {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
        
        // Simple Consumer: print each name
        Consumer<String> printer = name -> System.out.println("Name: " + name);
        
        // Use with forEach
        names.forEach(printer);
        
        // andThen: print, then print length
        Consumer<String> printLength = name -> 
            System.out.println("  Length: " + name.length());
        
        Consumer<String> printAndLength = printer.andThen(printLength);
        
        System.out.println("--- With andThen ---");
        names.forEach(printAndLength);
    }
}`,
                                explanations: [
                                    "Line 8: printer is a Consumer that prints the name.",
                                    "Line 11: forEach applies printer to each element.",
                                    "Line 14-15: printLength prints the string length.",
                                    "Line 17: andThen() chains printer then printLength.",
                                    "Line 20: forEach applies the combined consumer."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Name: Alice
Name: Bob
Name: Charlie
--- With andThen ---
Name: Alice
  Length: 5
Name: Bob
  Length: 3
Name: Charlie
  Length: 7`,
                            explanations: [
                                "First block: printer alone prints each name.",
                                "Second block: printAndLength prints name then length.",
                                "Alice=5, Bob=3, Charlie=7 characters."
                            ]
                        },
                        explanations: [
                            "Consumer is designed for side effects—the result is what happens, not what is returned.",
                            "andThen() enables building complex actions from simple ones."
                        ]
                    }
                ],
                commonCases: [
                    "Iterating collections: list.forEach(consumer).",
                    "Performing side effects in streams: stream.forEach(consumer).",
                    "Configuring objects: builder methods that accept Consumer<Builder>.",
                    "Event handling: registering callbacks that take an event object."
                ]
            },
            {
                title: "BiConsumer<T, U> — Two-Input Action",
                definitions: [
                    "Core Definition: A functional interface that accepts two arguments and returns no result.",
                    "Technical Definition: @FunctionalInterface public interface BiConsumer<T, U> { void accept(T t, U u); default BiConsumer<T, U> andThen(BiConsumer<? super T, ? super U> after); } [citation:1][citation:13].",
                    "Beginner-Friendly Explanation: An action that takes two things. Like a two-hand shredder: you feed it two papers, and it consumes both."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "BiConsumer syntax",
                            code: `BiConsumer<KeyType, ValueType> action = 
    (key, value) -> { /* do something */ };

// Example: print key and value from a Map
BiConsumer<String, Integer> printEntry = 
    (k, v) -> System.out.println(k + " -> " + v);`,
                            explanations: [
                                "Two type parameters for the two inputs.",
                                "The lambda implements accept(T, U).",
                                "Map.forEach() accepts BiConsumer<? super K, ? super V>."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "BiConsumer with Map.forEach",
                        codeExamples: [
                            {
                                description: "BiConsumerMapExample.java — Iterating map entries",
                                code: `import java.util.HashMap;
import java.util.Map;
import java.util.function.BiConsumer;

public class BiConsumerMapExample {
    public static void main(String[] args) {
        Map<String, Integer> scores = new HashMap<>();
        scores.put("Alice", 95);
        scores.put("Bob", 87);
        scores.put("Charlie", 92);
        
        // BiConsumer to print formatted entry
        BiConsumer<String, Integer> printEntry = 
            (name, score) -> System.out.println(name + ": " + score);
        
        // Use with Map.forEach
        scores.forEach(printEntry);
    }
}`,
                                explanations: [
                                    "Line 9-11: populate a HashMap with name-score pairs.",
                                    "Line 14-15: printEntry is a BiConsumer<String, Integer>.",
                                    "Line 18: Map.forEach() applies the BiConsumer to each entry.",
                                    "Iteration order depends on HashMap internals (not insertion order)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice: 95
Bob: 87
Charlie: 92`,
                            explanations: [
                                "Output order may vary due to HashMap's internal hashing.",
                                "Each entry is printed as 'name: score'."
                            ]
                        },
                        explanations: [
                            "BiConsumer is the natural choice for Map iteration because each entry has a key and a value.",
                            "Map.forEach() is a concise replacement for entrySet() iteration."
                        ]
                    }
                ],
                commonCases: [
                    "Iterating map entries: map.forEach(biconsumer).",
                    "Performing paired side effects.",
                    "Event handling with two parameters (e.g., source and event)."
                ]
            },
            {
                title: "Primitive Consumer Specializations (IntConsumer, LongConsumer, DoubleConsumer, and Obj*Consumer)",
                definitions: [
                    "Core Definition: Specialized Consumer interfaces that accept primitive arguments and/or a combination of object and primitive arguments, avoiding boxing overhead.",
                    "Technical Definition: IntConsumer, LongConsumer, DoubleConsumer accept a single primitive argument. ObjIntConsumer<T>, ObjLongConsumer<T>, ObjDoubleConsumer<T> accept an object and a primitive argument [citation:1][citation:13].",
                    "Beginner-Friendly Explanation: Faster consumers for primitive numbers, and hybrid consumers that take an object plus a number."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Primitive consumer syntax",
                            code: `// IntConsumer
IntConsumer printInt = n -> System.out.println("Int: " + n);

// ObjIntConsumer: object + int
ObjIntConsumer<String> repeatPrint = 
    (s, times) -> {
        for (int i = 0; i < times; i++) System.out.print(s);
    };`,
                            explanations: [
                                "IntConsumer.accept(int) receives a primitive int.",
                                "ObjIntConsumer<T>.accept(T, int) receives an object and an int.",
                                "No boxing occurs in either case."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "IntConsumer with IntStream.forEach",
                        codeExamples: [
                            {
                                description: "IntConsumerExample.java — Primitive consumption",
                                code: `import java.util.function.IntConsumer;
import java.util.stream.IntStream;

public class IntConsumerExample {
    public static void main(String[] args) {
        // IntConsumer that prints squares
        IntConsumer printSquare = n -> 
            System.out.print((n * n) + " ");
        
        // Use with IntStream
        System.out.print("Squares 1-5: ");
        IntStream.rangeClosed(1, 5).forEach(printSquare);
        System.out.println();
        
        // Direct use
        System.out.print("Direct: ");
        printSquare.accept(6);
        System.out.println();
    }
}`,
                                explanations: [
                                    "Line 6-7: printSquare is an IntConsumer that prints n².",
                                    "Line 11: IntStream.forEach() accepts IntConsumer directly.",
                                    "Numbers 1-5 → squares 1, 4, 9, 16, 25.",
                                    "Line 16: accept(6) prints 36."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Squares 1-5: 1 4 9 16 25 
Direct: 36`,
                            explanations: [
                                "Each number is squared and printed with a trailing space.",
                                "36 = 6²."
                            ]
                        },
                        explanations: [
                            "IntConsumer is the primitive counterpart for consuming int values without boxing.",
                            "IntStream.forEach() requires IntConsumer, not Consumer<Integer>."
                        ]
                    }
                ],
                commonCases: [
                    "Primitive stream forEach operations.",
                    "Numeric event handling.",
                    "Updating objects with primitive values (ObjIntConsumer)."
                ]
            }
        ]
    },
    {
        title: "Supplier<T> and Its Variants",
        definitions: [
            "Core Definition: Supplier<T> is a functional interface that represents a supplier of results, accepting no arguments and returning a value of type T.",
            "Technical Definition: Supplier<T> declares the abstract method T get(). Primitive specializations include BooleanSupplier, IntSupplier, LongSupplier, and DoubleSupplier [citation:1][citation:13].",
            "Beginner-Friendly Explanation: A Supplier is like a vending machine: you press the button (call get()), and it gives you something. No input needed—it just supplies."
        ],
        lists: [
            {
                title: "Supplier<T> — Value Provider",
                definitions: [
                    "Core Definition: A functional interface that takes no arguments and returns a value of type T.",
                    "Technical Definition: @FunctionalInterface public interface Supplier<T> { T get(); } [citation:1].",
                    "Beginner-Friendly Explanation: A factory or generator. You call get(), and it produces a value. It could generate a new object, return a constant, or compute something fresh each time."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Supplier syntax",
                            code: `Supplier<Type> supplier = () -> expression;

// Example: supply a constant
Supplier<String> hello = () -> "Hello, World!";

// Example: supply a new object each time
Supplier<Random> randomFactory = Random::new;

// Method reference
Supplier<Double> randomValue = Math::random;`,
                            explanations: [
                                "The lambda has no parameters: ().",
                                "The body returns a value of type T.",
                                "get() is the functional method."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Supplier for lazy initialization and Optional.orElseGet",
                        codeExamples: [
                            {
                                description: "SupplierExample.java — Deferred value generation",
                                code: `import java.util.Optional;
import java.util.function.Supplier;

public class SupplierExample {
    public static void main(String[] args) {
        // Supplier that generates a default name
        Supplier<String> defaultName = () -> "Guest";
        
        // Supplier that computes something expensive (simulated)
        Supplier<String> expensiveDefault = () -> {
            System.out.println("Computing expensive default...");
            return "ExpensiveResult";
        };
        
        // Scenario 1: Value present - expensiveDefault NOT called
        Optional<String> present = Optional.of("ActualValue");
        String result1 = present.orElseGet(expensiveDefault);
        System.out.println("Result 1: " + result1);
        
        // Scenario 2: Value absent - expensiveDefault IS called
        Optional<String> empty = Optional.empty();
        String result2 = empty.orElseGet(expensiveDefault);
        System.out.println("Result 2: " + result2);
    }
}`,
                                explanations: [
                                    "Line 6: defaultName is a simple Supplier returning 'Guest'.",
                                    "Line 9-12: expensiveDefault simulates an expensive computation with a print statement.",
                                    "Line 16: orElseGet() accepts a Supplier; since value present, supplier not called.",
                                    "Line 20: value absent, so supplier.get() is called, executing the print and returning result."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Result 1: ActualValue
Computing expensive default...
Result 2: ExpensiveResult`,
                            explanations: [
                                "First orElseGet: value present → supplier NOT invoked, no 'Computing...' message.",
                                "Second orElseGet: value absent → supplier invoked → message printed → result returned.",
                                "This demonstrates the lazy nature of Supplier."
                            ]
                        },
                        explanations: [
                            "Supplier enables lazy evaluation: the value is only produced when requested.",
                            "orElseGet() is preferred over orElse() when the default computation is expensive."
                        ]
                    }
                ],
                commonCases: [
                    "Lazy initialization: delaying object creation until needed.",
                    "Default values: Optional.orElseGet(supplier).",
                    "Factory patterns: supplying new instances on demand.",
                    "Random value generation: Math::random, Random::nextInt."
                ]
            },
            {
                title: "Primitive Supplier Specializations (BooleanSupplier, IntSupplier, LongSupplier, DoubleSupplier)",
                definitions: [
                    "Core Definition: Specialized Supplier interfaces that return primitive values without boxing.",
                    "Technical Definition: BooleanSupplier declares boolean getAsBoolean(); IntSupplier declares int getAsInt(); LongSupplier declares long getAsLong(); DoubleSupplier declares double getAsDouble() [citation:1][citation:13].",
                    "Beginner-Friendly Explanation: Vending machines that give out raw numbers instead of wrapped objects. Faster for numeric code."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Primitive supplier syntax",
                            code: `// IntSupplier
IntSupplier counter = () -> 42;

// DoubleSupplier
DoubleSupplier random = Math::random;

// BooleanSupplier
BooleanSupplier alwaysTrue = () -> true;`,
                            explanations: [
                                "IntSupplier.getAsInt() returns int.",
                                "DoubleSupplier.getAsDouble() returns double.",
                                "BooleanSupplier.getAsBoolean() returns boolean."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "IntSupplier with streams and OptionalInt",
                        codeExamples: [
                            {
                                description: "IntSupplierExample.java — Primitive supply",
                                code: `import java.util.OptionalInt;
import java.util.function.IntSupplier;

public class IntSupplierExample {
    public static void main(String[] args) {
        // IntSupplier that provides a fixed value
        IntSupplier answer = () -> 42;
        
        // IntSupplier for random numbers
        IntSupplier randomInt = () -> (int)(Math.random() * 100);
        
        // Use with OptionalInt.orElseGet
        OptionalInt empty = OptionalInt.empty();
        int value = empty.orElseGet(answer);
        System.out.println("Value: " + value);
        
        // Use with streams: generate 5 random ints
        System.out.print("Random: ");
        java.util.stream.IntStream.generate(randomInt)
            .limit(5)
            .forEach(n -> System.out.print(n + " "));
    }
}`,
                                explanations: [
                                    "Line 6: answer is an IntSupplier returning 42.",
                                    "Line 9: randomInt generates 0-99 randomly.",
                                    "Line 12-13: OptionalInt.orElseGet() accepts IntSupplier.",
                                    "Line 17-19: IntStream.generate() uses IntSupplier to produce an infinite stream, limited to 5.",
                                    "Output random numbers vary between runs."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Value: 42
Random: 73 12 45 88 3`,
                            explanations: [
                                "Value: 42 is deterministic (from answer).",
                                "Random output varies each execution.",
                                "Limit(5) terminates the infinite generated stream."
                            ]
                        },
                        explanations: [
                            "IntSupplier integrates with IntStream.generate() for infinite primitive streams.",
                            "OptionalInt.orElseGet() requires IntSupplier, not Supplier<Integer>."
                        ]
                    }
                ],
                commonCases: [
                    "Generating primitive streams: IntStream.generate(intSupplier).",
                    "Boolean flags: BooleanSupplier for conditional logic.",
                    "Numeric defaults: OptionalInt.orElseGet(intSupplier).",
                    "Random number generation without boxing."
                ]
            }
        ]
    },
    {
        title: "UnaryOperator<T> and BinaryOperator<T>",
        definitions: [
            "Core Definition: UnaryOperator<T> is a specialization of Function<T, T> where input and output types are the same. BinaryOperator<T> is a specialization of BiFunction<T, T, T> where both inputs and the output are the same type.",
            "Technical Definition: UnaryOperator<T> extends Function<T, T> and declares T apply(T t). BinaryOperator<T> extends BiFunction<T, T, T> and declares T apply(T t1, T t2). Both provide static minBy() and maxBy() methods (BinaryOperator) and identity() (UnaryOperator) [citation:1][citation:13].",
            "Beginner-Friendly Explanation: UnaryOperator is a 'modifier'—it takes one thing and changes it, but keeps it the same type. 'Uppercase this string' or 'double this number.' BinaryOperator is a 'combiner'—it takes two things of the same type and produces one thing of that type. 'Add two numbers' or 'concatenate two strings.'"
        ],
        lists: [
            {
                title: "UnaryOperator<T> — Same-Type Transformation",
                definitions: [
                    "Core Definition: A functional interface extending Function<T, T>, representing an operation on a single operand that produces a result of the same type.",
                    "Technical Definition: @FunctionalInterface public interface UnaryOperator<T> extends Function<T, T> { static <T> UnaryOperator<T> identity() { return t -> t; } } [citation:1].",
                    "Beginner-Friendly Explanation: A one-in, one-out operation where the type stays the same. String in, String out. You modify but don't change the type."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "UnaryOperator syntax",
                            code: `UnaryOperator<Type> op = param -> modifiedParam;

// Example: uppercase a string
UnaryOperator<String> upper = s -> s.toUpperCase();

// Example: double an integer
UnaryOperator<Integer> doubleIt = n -> n * 2;

// Method reference
UnaryOperator<String> trim = String::trim;`,
                            explanations: [
                                "Only one type parameter since input and output are the same.",
                                "The lambda returns the same type as its parameter.",
                                "identity() returns a UnaryOperator that returns its input unchanged."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "UnaryOperator with List.replaceAll",
                        codeExamples: [
                            {
                                description: "UnaryOperatorExample.java — Modifying list elements",
                                code: `import java.util.Arrays;
import java.util.List;
import java.util.function.UnaryOperator;

public class UnaryOperatorExample {
    public static void main(String[] args) {
        List<String> words = Arrays.asList("hello", "world", "java");
        
        // UnaryOperator to capitalize each word
        UnaryOperator<String> capitalize = 
            s -> s.substring(0, 1).toUpperCase() + s.substring(1);
        
        // Modify all elements in-place
        words.replaceAll(capitalize);
        System.out.println("Capitalized: " + words);
        
        // Chain: capitalize then add exclamation
        UnaryOperator<String> excited = capitalize
            .andThen(s -> s + "!");
        
        words.replaceAll(excited);
        System.out.println("Excited: " + words);
    }
}`,
                                explanations: [
                                    "Line 8: words is a fixed-size list (Arrays.asList).",
                                    "Line 11-12: capitalize uppercases the first letter.",
                                    "Line 15: replaceAll() applies the operator to each element.",
                                    "Line 19-20: andThen() chains capitalize then adds '!'.",
                                    "Line 22: replaceAll() applies the chained operator."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Capitalized: [Hello, World, Java]
Excited: [Hello!, World!, Java!]`,
                            explanations: [
                                "First replaceAll: each word capitalized.",
                                "Second replaceAll: capitalized then exclamation appended.",
                                "replaceAll modifies the list in-place."
                            ]
                        },
                        explanations: [
                            "UnaryOperator is ideal for in-place list transformations.",
                            "andThen() allows composing transformations naturally."
                        ]
                    }
                ],
                commonCases: [
                    "List.replaceAll(unaryOperator) for in-place modification.",
                    "Stream.map(unaryOperator) when type is preserved.",
                    "String manipulation: trim, uppercase, lowercase.",
                    "Numeric adjustment: increment, double, negate."
                ]
            },
            {
                title: "BinaryOperator<T> — Same-Type Combination",
                definitions: [
                    "Core Definition: A functional interface extending BiFunction<T, T, T>, representing an operation on two operands of the same type, producing a result of that type.",
                    "Technical Definition: @FunctionalInterface public interface BinaryOperator<T> extends BiFunction<T, T, T> { static <T> BinaryOperator<T> minBy(Comparator<? super T> comparator); static <T> BinaryOperator<T> maxBy(Comparator<? super T> comparator); } [citation:1].",
                    "Beginner-Friendly Explanation: A combiner: two of the same thing go in, one of the same thing comes out. Add two numbers, concatenate two strings, pick the larger of two values."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "BinaryOperator syntax",
                            code: `BinaryOperator<Type> op = (a, b) -> combined;

// Example: add two integers
BinaryOperator<Integer> add = (a, b) -> a + b;

// Example: concatenate two strings
BinaryOperator<String> concat = (a, b) -> a + b;

// Example: max by natural order
BinaryOperator<Integer> max = BinaryOperator.maxBy(Integer::compareTo);`,
                            explanations: [
                                "Two parameters of type T, return type T.",
                                "The lambda implements apply(T, T).",
                                "minBy() and maxBy() create BinaryOperators from a Comparator."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "BinaryOperator with Stream.reduce",
                        codeExamples: [
                            {
                                description: "BinaryOperatorReduceExample.java — Reduction operations",
                                code: `import java.util.Optional;
import java.util.function.BinaryOperator;
import java.util.stream.Stream;

public class BinaryOperatorReduceExample {
    public static void main(String[] args) {
        // BinaryOperator for addition
        BinaryOperator<Integer> add = (a, b) -> a + b;
        
        // Sum of stream elements
        Optional<Integer> sum = Stream.of(1, 2, 3, 4, 5)
            .reduce(add);
        System.out.println("Sum: " + sum.get());
        
        // Max by natural order
        BinaryOperator<Integer> max = BinaryOperator.maxBy(Integer::compareTo);
        Optional<Integer> maximum = Stream.of(3, 7, 2, 9, 4)
            .reduce(max);
        System.out.println("Max: " + maximum.get());
        
        // String concatenation reduction
        BinaryOperator<String> concat = (a, b) -> a + b;
        Optional<String> combined = Stream.of("Java", " ", "Functional", " ", "Interfaces")
            .reduce(concat);
        System.out.println("Combined: " + combined.get());
    }
}`,
                                explanations: [
                                    "Line 6: add combines two Integers.",
                                    "Line 9-10: reduce() applies add cumulatively: ((1+2)+3)+4)+5 = 15.",
                                    "Line 14: maxBy creates a BinaryOperator selecting the maximum.",
                                    "Line 15-16: reduce() finds the maximum element: 9.",
                                    "Line 20: concat combines strings.",
                                    "Line 21-22: reduce() concatenates all strings in order."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Sum: 15
Max: 9
Combined: Java Functional Interfaces`,
                            explanations: [
                                "Sum: 1+2+3+4+5 = 15.",
                                "Max: the largest value is 9.",
                                "Combined: all strings concatenated sequentially."
                            ]
                        },
                        explanations: [
                            "BinaryOperator is the standard functional interface for reduction operations.",
                            "Stream.reduce(BinaryOperator) performs a fold left operation."
                        ]
                    }
                ],
                commonCases: [
                    "Stream reduction: stream.reduce(binaryOperator).",
                    "Finding min/max: BinaryOperator.minBy()/maxBy().",
                    "Combining values: addition, concatenation, multiplication.",
                    "Custom aggregation: any associative operation."
                ]
            }
        ]
    },
    {
        title: "Custom Functional Interfaces",
        definitions: [
            "Core Definition: User-defined functional interfaces that declare a single abstract method with a signature not covered by the standard java.util.function interfaces.",
            "Technical Definition: Any interface annotated with @FunctionalInterface (optional) that has exactly one abstract method qualifies as a functional interface and can be used with lambda expressions, regardless of whether it resides in java.util.function [citation:4][citation:5].",
            "Beginner-Friendly Explanation: Sometimes the built-in interfaces don't fit your exact need—maybe you need three parameters, or a specific checked exception, or a unique return type. You can create your own functional interface by writing an interface with one method."
        ],
        lists: [
            {
                title: "Custom Functional Interface for Three Parameters",
                definitions: [
                    "Core Definition: A user-defined functional interface with a single abstract method accepting three arguments.",
                    "Technical Definition: An interface annotated with @FunctionalInterface that declares exactly one abstract method (e.g., R apply(T1, T2, T3)). The java.util.function package does not provide a standard TriFunction, so custom interfaces are required for three-argument functional operations [citation:7].",
                    "Beginner-Friendly Explanation: The standard Function handles one input, BiFunction handles two. If you need three, you write your own."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Custom TriFunction syntax",
                            code: `@FunctionalInterface
public interface TriFunction<A, B, C, R> {
    R apply(A a, B b, C c);
}

// Usage
TriFunction<Integer, Integer, Integer, Integer> sum3 = 
    (a, b, c) -> a + b + c;
int result = sum3.apply(1, 2, 3);  // 6`,
                            explanations: [
                                "@FunctionalInterface annotation enforces the SAM contract.",
                                "Four type parameters: three inputs and one output.",
                                "The single abstract method apply takes three arguments.",
                                "The lambda syntax naturally matches the three parameters."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Custom functional interface for file writing that throws IOException",
                        codeExamples: [
                            {
                                description: "ThrowingConsumer3Example.java — Three-argument consumer with checked exception",
                                code: `import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.nio.file.StandardOpenOption;

// Custom functional interface allowing checked exceptions
@FunctionalInterface
interface ThrowingConsumer3<A, B, C> {
    void accept(A a, B b, C c) throws IOException;
}

public class ThrowingConsumer3Example {
    public static void main(String[] args) {
        // Lambda that writes content to a file, possibly appending
        ThrowingConsumer3<String, String, Boolean> fileWriter = 
            (path, content, append) -> {
                if (append) {
                    Files.write(Paths.get(path), 
                        content.getBytes(), 
                        StandardOpenOption.APPEND);
                } else {
                    Files.write(Paths.get(path), 
                        content.getBytes());
                }
            };
        
        try {
            // Use the custom functional interface
            fileWriter.accept("/tmp/test.txt", "Hello ", false);
            fileWriter.accept("/tmp/test.txt", "World!", true);
            System.out.println("File written successfully.");
        } catch (IOException e) {
            System.err.println("IO Error: " + e.getMessage());
        }
    }
}`,
                                explanations: [
                                    "Line 8-11: ThrowingConsumer3 is a custom @FunctionalInterface with accept(A, B, C) that throws IOException.",
                                    "Line 15-24: fileWriter lambda implements the interface, performing file write operations.",
                                    "Line 27-28: accept() called twice: first creates file, second appends.",
                                    "Line 29: success message printed.",
                                    "Line 31-33: IOException is caught (the interface's throws clause propagates it)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `File written successfully.`,
                            explanations: [
                                "The file /tmp/test.txt contains 'Hello World!'.",
                                "The custom functional interface enabled checked exception propagation.",
                                "This would not be possible with standard Consumer<String>."
                            ]
                        },
                        explanations: [
                            "Custom functional interfaces are essential when the standard library's signatures don't match your needs.",
                            "The @FunctionalInterface annotation allows lambdas to implement the single abstract method."
                        ]
                    }
                ],
                commonCases: [
                    "Three-or-more-argument functions (TriFunction, QuadFunction).",
                    "Functions that throw specific checked exceptions.",
                    "Domain-specific operations (e.g., SQL query executors, validation rules).",
                    "Interfaces with unique return types or parameter combinations."
                ]
            }
        ]
    }
]