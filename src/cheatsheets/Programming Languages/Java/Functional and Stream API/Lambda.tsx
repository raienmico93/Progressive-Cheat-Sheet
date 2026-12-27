import { type Components } from "../../../../components/Documentation"

export const JavaLambda: Components[] = [
    {
        title: "Java Lambda Expressions",
        definitions: [
            "A lambda expression is a concise way to represent an anonymous function that can be passed around, consisting of parameters and a body, and it can be treated as an instance of a functional interface.",
            "In Java, a lambda expression is a syntactic construct that implements a functional interface by providing an implementation for its single abstract method, enabling functional-style programming and reducing boilerplate code associated with anonymous inner classes.",
            "Think of a lambda as a short block of code that you can treat like a value: you can store it in a variable, pass it to a method, or return it, just like you would with a number or string."
        ],
        lists: [
            {
                title: "Lambda Expression Syntax and Structure",
                definitions: [
                    "The basic syntax of a lambda expression includes a parameter list, an arrow token (->), and a body.",
                    "A lambda expression has the form (parameters) -> expression or (parameters) -> { statements; }, where the parameter types can be omitted if inferable, and the body can be a single expression or a block.",
                    "It's like a mini method without a name: you write the inputs in parentheses, then an arrow, then what to do with them."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for a lambda expression with expression body and block body.",
                                    code: `// Expression body: returns the value of the expression\n(parameter1, parameter2) -> parameter1 + parameter2;\n\n// Block body: allows multiple statements and explicit return\n(parameter1, parameter2) -> {\n    int sum = parameter1 + parameter2;\n    System.out.println("Sum = " + sum);\n    return sum;\n};`,
                                    explanations: [
                                        "The arrow -> separates the parameter list from the body.",
                                        "An expression body is implicitly returned; no braces or return keyword needed.",
                                        "A block body uses braces and can contain multiple statements; a return statement is required for non-void methods.",
                                        "Parameter types are optional when the compiler can infer them from the target functional interface."
                                    ]
                                },
                                {
                                    description: "Variations of parameter list: zero, one, and multiple parameters.",
                                    code: `// Zero parameters\n() -> System.out.println("No parameters");\n\n// One parameter without type (parentheses optional)\nx -> x * x;\n\n// One parameter with type (parentheses required)\n(int x) -> x * x;\n\n// Multiple parameters\n(int x, int y) -> x + y;`,
                                    explanations: [
                                        "Empty parentheses are required when there are no parameters.",
                                        "If there is exactly one parameter and its type is omitted, parentheses can be omitted.",
                                        "If the type is specified, parentheses must be used even for a single parameter.",
                                        "Multiple parameters always require parentheses and comma separation."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "A simple lambda assigned to Runnable and executed in a thread.",
                                codeExamples: [
                                    {
                                        description: "Complete Java program using a lambda to implement Runnable.",
                                        code: `public class Main {\n    public static void main(String[] args) {\n        // Lambda implements Runnable's run() method\n        Runnable task = () -> System.out.println("Hello from lambda!");\n        Thread thread = new Thread(task);\n        thread.start();\n        try {\n            thread.join(); // Wait for thread to finish\n        } catch (InterruptedException e) {\n            e.printStackTrace();\n        }\n    }\n}`,
                                        explanations: [
                                            "Runnable is a functional interface with single abstract method void run().",
                                            "The lambda () -> System.out.println(...) provides the implementation of run().",
                                            "The lambda has no parameters because run() takes none.",
                                            "The expression body calls System.out.println, which returns void, matching run()'s void return."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Hello from lambda!`,
                                    explanations: [
                                        "The thread executes the lambda body, printing the message to the console.",
                                        "join() ensures the main thread waits for the other thread to finish, so output appears before program exits."
                                    ]
                                },
                                explanations: [
                                    "This example demonstrates the most common use of lambdas: implementing a functional interface in one line.",
                                    "The lambda is assigned to a variable of type Runnable, then passed to a Thread constructor.",
                                    "The output confirms that the lambda body executed when the thread started."
                                ]
                            },
                            {
                                description: "Using a custom functional interface with two parameters and a return value.",
                                codeExamples: [
                                    {
                                        description: "Define a functional interface and use a lambda for arithmetic operation.",
                                        code: `interface MathOperation {\n    int operate(int a, int b);\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        MathOperation addition = (int x, int y) -> x + y;\n        MathOperation subtraction = (x, y) -> x - y; // Types inferred\n        \n        System.out.println("10 + 5 = " + addition.operate(10, 5));\n        System.out.println("10 - 5 = " + subtraction.operate(10, 5));\n    }\n}`,
                                        explanations: [
                                            "MathOperation is a functional interface because it has exactly one abstract method operate.",
                                            "For addition, parameter types are explicitly declared as int; for subtraction, they are inferred from the interface method signature.",
                                            "Both lambdas use an expression body, which returns the result of the arithmetic operation.",
                                            "The operate method is called on each lambda object, producing the expected output."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `10 + 5 = 15\n10 - 5 = 5`,
                                    explanations: [
                                        "The first line is printed by addition.operate(10,5), which returns 15.",
                                        "The second line is from subtraction.operate(10,5), returning 5.",
                                        "The lambda bodies are evaluated with the given arguments and the result is returned to the caller."
                                    ]
                                },
                                explanations: [
                                    "This example shows how to define a custom functional interface and use lambdas to implement it.",
                                    "Type inference allows omitting parameter types in the second lambda.",
                                    "Expression bodies are concise and suitable for simple operations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Event handling in GUI frameworks: button.addActionListener(e -> handleClick());",
                            "Comparator sorting: Collections.sort(list, (a, b) -> a.getName().compareTo(b.getName()));",
                            "Stream operations: list.stream().filter(x -> x > 10).map(x -> x * 2).forEach(System.out::println);",
                            "Thread creation: new Thread(() -> processData()).start();"
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using = instead of -> in lambda syntax.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: using equals sign instead of arrow.",
                                        code: `Runnable r = () = System.out.println("Wrong"); // Compilation error`,
                                        explanations: [
                                            "The arrow token is ->, not =.",
                                            "The compiler expects an arrow to separate parameters and body; = is an assignment operator."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using proper arrow.",
                                        code: `Runnable r = () -> System.out.println("Correct");`,
                                        explanations: [
                                            "Now the syntax is valid.",
                                            "The lambda correctly implements Runnable's run method."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "A common beginner mistake is confusing the arrow with equality or other operators.",
                                    "Always use -> (hyphen followed by greater-than sign)."
                                ]
                            },
                            {
                                description: "Omitting parentheses when there are multiple parameters or explicit types.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: single parameter with explicit type but no parentheses.",
                                        code: `MathOperation op = int x, int y -> x + y; // Compilation error`,
                                        explanations: [
                                            "When parameter types are specified, parentheses are required.",
                                            "Also, multiple parameters must be enclosed in parentheses."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: with parentheses.",
                                        code: `MathOperation op = (int x, int y) -> x + y;`,
                                        explanations: [
                                            "Parentheses make the syntax valid.",
                                            "Alternatively, if types are omitted, parentheses are still required for multiple parameters: (x, y) -> x + y."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Parameter list rules: no parentheses only when exactly one parameter and type omitted.",
                                    "Explicit types always require parentheses."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Lambda Expressions Tutorial - https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html",
                            "Java Language Specification, Section 15.27 Lambda Expressions - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.27"
                        ]
                    }
                ]
            },
            {
                title: "Functional Interfaces and @FunctionalInterface",
                definitions: [
                    "A functional interface is an interface that has exactly one abstract method, and it is the target type for lambda expressions.",
                    "In Java, a functional interface is an interface with a single abstract method (SAM), and it may have multiple default or static methods; the @FunctionalInterface annotation ensures the compiler checks this condition.",
                    "It's a special kind of interface that only requires you to implement one method, and lambdas can be used to create instances of it."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Defining a functional interface with the @FunctionalInterface annotation.",
                                    code: `@FunctionalInterface\ninterface Greeting {\n    void sayHello(String name);\n    \n    // Default method allowed\n    default void sayGoodbye(String name) {\n        System.out.println("Goodbye, " + name);\n    }\n    \n    // Static method allowed\n    static void printInfo() {\n        System.out.println("Greeting interface");\n    }\n}`,
                                    explanations: [
                                        "The annotation is optional but recommended; it triggers a compile-time check.",
                                        "The interface has exactly one abstract method: sayHello.",
                                        "Default and static methods do not count toward the abstract method count.",
                                        "This interface can be used as a target for lambda expressions."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using a custom functional interface with a lambda.",
                                codeExamples: [
                                    {
                                        description: "Complete program defining and using a functional interface.",
                                        code: `@FunctionalInterface\ninterface Calculator {\n    int calculate(int a, int b);\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        // Lambda implements Calculator\n        Calculator adder = (a, b) -> a + b;\n        Calculator multiplier = (a, b) -> a * b;\n        \n        System.out.println("Addition: " + adder.calculate(3, 4));\n        System.out.println("Multiplication: " + multiplier.calculate(3, 4));\n    }\n}`,
                                        explanations: [
                                            "Calculator is annotated with @FunctionalInterface.",
                                            "It has one abstract method calculate(int, int).",
                                            "Two lambdas are assigned to Calculator variables, implementing different operations.",
                                            "The lambdas are concise and do not require a separate class."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Addition: 7\nMultiplication: 12`,
                                    explanations: [
                                        "adder.calculate(3,4) returns 3+4=7.",
                                        "multiplier.calculate(3,4) returns 3*4=12.",
                                        "The output reflects the operations defined by each lambda."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates the direct relationship between a functional interface and a lambda expression.",
                                    "The annotation helps developers and tools identify intended functional interfaces."
                                ]
                            },
                            {
                                description: "Using built-in Runnable as a functional interface.",
                                codeExamples: [
                                    {
                                        description: "Runnable is a standard functional interface; lambda can be used directly.",
                                        code: `public class Main {\n    public static void main(String[] args) {\n        Runnable task = () -> System.out.println("Running...");\n        task.run();\n    }\n}`,
                                        explanations: [
                                            "Runnable has one abstract method run(), making it a functional interface.",
                                            "The lambda provides an implementation without creating an anonymous class.",
                                            "task.run() executes the lambda body."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Running...`,
                                    explanations: [
                                        "The run method is called, executing the lambda which prints the message."
                                    ]
                                },
                                explanations: [
                                    "Runnable is often used with lambdas because of its single abstract method.",
                                    "This shows that many existing interfaces are functional interfaces."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Java's standard library has many functional interfaces: Runnable, Callable, Comparator, ActionListener.",
                            "Custom functional interfaces are used when built-in ones don't match the required signature.",
                            "Annotations help maintain code clarity and prevent accidental addition of abstract methods."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Defining an interface with two abstract methods and trying to use it with a lambda.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: non-functional interface used with lambda.",
                                        code: `interface NotFunctional {\n    void method1();\n    void method2();\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        NotFunctional nf = () -> System.out.println("Compile error"); // Error\n    }\n}`,
                                        explanations: [
                                            "The lambda expression requires a functional interface with exactly one abstract method.",
                                            "NotFunctional has two abstract methods, so the lambda cannot determine which to implement.",
                                            "Compilation fails with error: 'NotFunctional is not a functional interface'."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using a functional interface with one method.",
                                        code: `@FunctionalInterface\ninterface Functional {\n    void method();\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Functional f = () -> System.out.println("Works");\n        f.method();\n    }\n}`,
                                        explanations: [
                                            "Now the interface has exactly one abstract method, so the lambda is valid.",
                                            "The output 'Works' is printed when f.method() is called."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "A lambda must correspond to a functional interface.",
                                    "Always check the number of abstract methods before using lambdas."
                                ]
                            },
                            {
                                description: "Forgetting the @FunctionalInterface annotation and later adding a second abstract method accidentally.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: interface without annotation that later gets a second abstract method.",
                                        code: `interface MyInterface {\n    void doSomething();\n    void doAnother(); // Added later\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        // Existing lambda code\n        MyInterface mi = () -> System.out.println("Doing"); // Now error\n    }\n}`,
                                        explanations: [
                                            "Without the annotation, the compiler does not prevent adding another abstract method.",
                                            "Existing lambda code breaks because the interface is no longer functional.",
                                            "With @FunctionalInterface, the compiler would have flagged the addition as an error at the point of definition."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using @FunctionalInterface to prevent accidental changes.",
                                        code: `@FunctionalInterface\ninterface MyInterface {\n    void doSomething();\n    // void doAnother(); // Compile error if uncommented\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        MyInterface mi = () -> System.out.println("Doing");\n        mi.doSomething();\n    }\n}`,
                                        explanations: [
                                            "The annotation ensures the interface remains functional.",
                                            "Attempting to add a second abstract method would cause a compile-time error at the interface definition.",
                                            "The lambda remains valid."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always annotate functional interfaces to catch accidental changes early.",
                                    "The annotation is also useful for documentation and IDE support."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Functional Interfaces Tutorial - https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html#approach6",
                            "Java Language Specification, Section 9.8 Functional Interfaces - https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html#jls-9.8"
                        ]
                    }
                ]
            },
            {
                title: "Type Inference and Target Typing",
                definitions: [
                    "Target typing is the process by which the compiler determines the type of a lambda expression based on the expected functional interface type.",
                    "The type of a lambda expression is inferred from the context (the target type), which must be a functional interface; the lambda's parameter types and return type are compatible with the single abstract method's signature.",
                    "The compiler looks at where the lambda is used to figure out what types the parameters are, so you don't have to write them."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Demonstrating type inference with different target types.",
                                    code: `// Target type: Consumer<String>\nConsumer<String> printer = s -> System.out.println(s);\n\n// Target type: custom functional interface with same signature\ninterface MyConsumer {\n    void accept(String s);\n}\nMyConsumer myPrinter = s -> System.out.println(s);\n\n// Explicit parameter types also allowed\nConsumer<Integer> intPrinter = (Integer i) -> System.out.println(i);`,
                                    explanations: [
                                        "The lambda s -> System.out.println(s) is compatible with both Consumer<String> and MyConsumer because both have a single method accepting a String and returning void.",
                                        "Type inference allows the lambda to be used with different target types as long as the method signatures match.",
                                        "Explicit parameter types must exactly match the target type's method parameter types."
                                    ]
                                },
                                {
                                    description: "Overload resolution ambiguity example (commented because code wouldn't compile).",
                                    code: `// The following code would cause ambiguity and require a cast:\n// void process(Consumer<String> consumer) {}\n// void process(MyConsumer consumer) {}\n// process(s -> System.out.println(s)); // Ambiguous\n\n// Disambiguation with cast:\n// process((Consumer<String>) s -> System.out.println(s));`,
                                    explanations: [
                                        "When an overloaded method accepts multiple functional interfaces with the same arity and parameter types, the compiler cannot infer the target type.",
                                        "A cast can be used to explicitly specify the target type.",
                                        "This demonstrates why type inference is context-dependent."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using lambda with standard functional interface Consumer.",
                                codeExamples: [
                                    {
                                        description: "Complete Java program with Consumer lambda.",
                                        code: `import java.util.function.Consumer;\n\npublic class Main {\n    public static void main(String[] args) {\n        Consumer<String> printUpperCase = s -> System.out.println(s.toUpperCase());\n        printUpperCase.accept("hello");\n    }\n}`,
                                        explanations: [
                                            "Consumer<String> is the target type; its accept method takes a String and returns void.",
                                            "The lambda parameter s is inferred to be String, so methods like toUpperCase() can be called.",
                                            "The output is HELLO, demonstrating the lambda executed with the given string."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `HELLO`,
                                    explanations: [
                                        "The lambda converts the input string to uppercase and prints it.",
                                        "Type inference allowed calling toUpperCase() without casting."
                                    ]
                                },
                                explanations: [
                                    "This example shows how the compiler infers parameter type from the target interface.",
                                    "The code is concise and type-safe."
                                ]
                            },
                            {
                                description: "Ambiguity in overloaded methods and resolution with cast.",
                                codeExamples: [
                                    {
                                        description: "Full program with overloaded methods; shows compile error if uncommented, and corrected with cast.",
                                        code: `import java.util.function.Consumer;\n\ninterface MyConsumer {\n    void accept(String s);\n}\n\npublic class Main {\n    static void process(Consumer<String> c) {\n        c.accept("From Consumer");\n    }\n    \n    static void process(MyConsumer c) {\n        c.accept("From MyConsumer");\n    }\n    \n    public static void main(String[] args) {\n        // Uncommenting the next line causes compilation error: reference to process is ambiguous\n        // process(s -> System.out.println(s));\n        \n        // Resolved with cast\n        process((Consumer<String>) s -> System.out.println(s));\n        process((MyConsumer) s -> System.out.println(s));\n    }\n}`,
                                        explanations: [
                                            "Two process methods take different functional interfaces but same parameter list (String) and return void.",
                                            "Without a cast, the compiler cannot decide which method to call.",
                                            "Casting the lambda to the specific functional interface removes ambiguity.",
                                            "The outputs show which method was invoked."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `From Consumer\nFrom MyConsumer`,
                                    explanations: [
                                        "The first process call uses Consumer<String>, so the output is 'From Consumer'.",
                                        "The second uses MyConsumer, output 'From MyConsumer'.",
                                        "The casts clearly define the target type for each lambda."
                                    ]
                                },
                                explanations: [
                                    "Type inference can fail in overloaded scenarios.",
                                    "Casting is a practical solution when ambiguity arises.",
                                    "Understanding target typing helps debug such issues."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Passing lambdas to stream operations where target type is known from method parameter.",
                            "Using lambdas in variable assignments where the variable type is a functional interface.",
                            "When using method references (a form of lambda) in contexts with clear target types.",
                            "In GUI frameworks, lambda is often the target type of an event listener interface."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incompatible return type in lambda body.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: lambda returns int but target expects void.",
                                        code: `Consumer<String> consumer = s -> s.length(); // Compilation error`,
                                        explanations: [
                                            "Consumer<String>'s accept method returns void.",
                                            "The lambda body s.length() returns an int, which is not compatible with void.",
                                            "Compilation error: incompatible types: bad return type in lambda expression."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using a Function instead.",
                                        code: `Function<String, Integer> function = s -> s.length();`,
                                        explanations: [
                                            "Function<String, Integer> expects a return type of Integer.",
                                            "The lambda now matches the target type's apply method."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The lambda body's return type must match the abstract method's return type.",
                                    "Choose the correct functional interface for your operation."
                                ]
                            },
                            {
                                description: "Parameter type mismatch when explicit types are used.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: explicit parameter type does not match target.",
                                        code: `Consumer<String> consumer = (Integer i) -> System.out.println(i); // Compilation error`,
                                        explanations: [
                                            "Consumer<String> expects a parameter of type String.",
                                            "The lambda declares Integer, causing a type mismatch.",
                                            "The compiler expects String but found Integer."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using matching type.",
                                        code: `Consumer<String> consumer = (String s) -> System.out.println(s);`,
                                        explanations: [
                                            "Now the explicit type matches the target type's parameter.",
                                            "Alternatively, omit the type and let inference work: s -> System.out.println(s)."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "When explicit types are provided, they must exactly match the target method's parameter types.",
                                    "Type inference can avoid such mistakes."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification, Section 15.27.3 Type of a Lambda Expression - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.27.3",
                            "Oracle Lambda Expressions Tutorial - https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html"
                        ]
                    }
                ]
            },
            {
                title: "Method References",
                definitions: [
                    "Method references are shorthand syntax for lambda expressions that directly call an existing method.",
                    "A method reference uses the :: operator to refer to a method without invoking it, and it can replace a lambda expression when the lambda body is solely a method call.",
                    "Instead of writing x -> System.out.println(x), you can write System.out::println as a shortcut."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Four kinds of method references with examples.",
                                    code: `// 1. Static method reference: ClassName::staticMethod\nFunction<String, Integer> parseInt = Integer::parseInt;\n\n// 2. Instance method reference on a particular object: instance::method\nString prefix = "Hello";\nConsumer<String> printer = prefix::concat; // Actually returns String, but as Consumer? Need care. Use Consumer<String> with method that returns void? Better: prefix::concat returns Function? Let's use a simpler example: \nConsumer<String> printer = System.out::println; // System.out is an object of PrintStream\n\n// 3. Instance method reference on an arbitrary object of a particular type: ClassName::instanceMethod\nFunction<String, String> toUpper = String::toUpperCase;\n\n// 4. Constructor reference: ClassName::new\nSupplier<ArrayList<String>> listSupplier = ArrayList::new;`,
                                    explanations: [
                                        "Static method reference refers to a static method of a class.",
                                        "Instance method reference on a particular object captures that object and calls its method.",
                                        "Instance method reference on a type treats the first parameter as the receiver.",
                                        "Constructor reference creates new instances using the functional interface's method (e.g., get() for Supplier)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using method references with stream operations.",
                                codeExamples: [
                                    {
                                        description: "Complete program using method references in streams.",
                                        code: `import java.util.Arrays;\nimport java.util.List;\nimport java.util.stream.Collectors;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> words = Arrays.asList("apple", "banana", "cherry");\n        \n        // Method reference to static method: String::toUpperCase (instance method on type)\n        List<String> upper = words.stream()\n                                  .map(String::toUpperCase)\n                                  .collect(Collectors.toList());\n        \n        // Method reference to instance method on particular object: System.out::println\n        upper.forEach(System.out::println);\n    }\n}`,
                                        explanations: [
                                            "String::toUpperCase is an instance method reference on arbitrary object of type String; the stream elements are the receivers.",
                                            "System.out::println is a reference to the println method of the System.out PrintStream object.",
                                            "The map operation applies toUpperCase to each element, converting to uppercase.",
                                            "forEach prints each result."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `APPLE\nBANANA\nCHERRY`,
                                    explanations: [
                                        "Each word is converted to uppercase and printed on separate lines.",
                                        "Method references made the code concise and readable."
                                    ]
                                },
                                explanations: [
                                    "Method references are especially useful in stream pipelines.",
                                    "They often replace simple lambdas like s -> s.toUpperCase() and s -> System.out.println(s)."
                                ]
                            },
                            {
                                description: "Using constructor references to create objects.",
                                codeExamples: [
                                    {
                                        description: "Complete program with constructor reference.",
                                        code: `import java.util.function.Supplier;\nimport java.util.function.Function;\n\nclass Person {\n    String name;\n    Person() { this.name = "Unknown"; }\n    Person(String name) { this.name = name; }\n    @Override\n    public String toString() { return name; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        // Constructor reference with no arguments: Supplier<Person>\n        Supplier<Person> personSupplier = Person::new;\n        Person p1 = personSupplier.get();\n        System.out.println(p1);\n        \n        // Constructor reference with one argument: Function<String, Person>\n        Function<String, Person> personFunction = Person::new;\n        Person p2 = personFunction.apply("Alice");\n        System.out.println(p2);\n    }\n}`,
                                        explanations: [
                                            "Person::new refers to the no-arg constructor when used as Supplier.",
                                            "Person::new refers to the one-arg constructor when used as Function<String, Person>.",
                                            "The get() method of Supplier creates a Person with default name.",
                                            "The apply() method of Function creates a Person with the given name."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Unknown\nAlice`,
                                    explanations: [
                                        "The first Person is created with default constructor, name 'Unknown'.",
                                        "The second Person is created with argument 'Alice'.",
                                        "Constructor references are resolved based on the target type's method signature."
                                    ]
                                },
                                explanations: [
                                    "Constructor references are a concise way to create objects in functional contexts.",
                                    "They are often used with factory methods or when a functional interface expects object creation."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Stream pipelines: list.stream().map(Person::getName).collect(toList());",
                            "Event handlers: button.addActionListener(this::handleButtonClick);",
                            "Factory creation: Supplier<List<String>> listSupplier = ArrayList::new;",
                            "Comparator: Comparator.comparing(Person::getAge);"
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Method signature mismatch: method reference expects different parameter count or types.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: method reference to a method with wrong parameter list.",
                                        code: `Consumer<String> consumer = String::length; // Compilation error`,
                                        explanations: [
                                            "String::length is an instance method with no parameters, but Consumer<String>'s accept method expects one parameter (the receiver).",
                                            "Actually, String::length as an instance method on arbitrary object can match Function<String, Integer>, not Consumer<String>.",
                                            "Compilation error: incompatible types."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using appropriate functional interface.",
                                        code: `Function<String, Integer> function = String::length;`,
                                        explanations: [
                                            "Function<String, Integer> has apply(String) which returns Integer.",
                                            "String::length fits because it takes a String receiver and returns int (autoboxed to Integer)."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand the number of parameters the functional interface method expects.",
                                    "Instance method references on a type require the first parameter to be the receiver."
                                ]
                            },
                            {
                                description: "Ambiguity with overloaded methods.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: overloaded method causes ambiguity.",
                                        code: `class Utils {\n    static void print(String s) { System.out.println("String: " + s); }\n    static void print(Integer i) { System.out.println("Integer: " + i); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Consumer<String> c = Utils::print; // Compilation error: ambiguous\n    }\n}`,
                                        explanations: [
                                            "The compiler cannot determine which print method to use because both take one parameter, and the target type Consumer<String> has one parameter but the type String could match either print(String) or print(Integer) (via unboxing/boxing).",
                                            "Ambiguity error."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: use a lambda or cast.",
                                        code: `Consumer<String> c = s -> Utils.print(s); // Lambda resolves ambiguity\n// Or with cast: Consumer<String> c = (Consumer<String>) Utils::print; // May still be ambiguous? Actually cast may not resolve overload; lambda is safer.`,
                                        explanations: [
                                            "A lambda explicitly calls the desired method with the argument.",
                                            "Using a lambda avoids ambiguity by specifying the method call directly.",
                                            "Casting does not always resolve overloaded method references; a lambda is clearer."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Overloaded methods can make method references ambiguous.",
                                    "In such cases, fall back to a lambda expression."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification, Section 15.13 Method Reference Expressions - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.13",
                            "Oracle Method References Tutorial - https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html"
                        ]
                    }
                ]
            },
            {
                title: "Capturing Variables and Effectively Final",
                definitions: [
                    "Lambda expressions can capture variables from the enclosing scope, but those variables must be effectively final (not reassigned after initialization).",
                    "A lambda body may refer to local variables, parameters, and instance/static fields from the enclosing context; local variables and parameters captured by a lambda must be effectively final (i.e., not modified after initialization) to ensure thread-safety and avoid concurrency issues.",
                    "You can use variables from outside the lambda, but you can't change them later, otherwise the compiler will complain."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Accessing effectively final local variable inside lambda.",
                                    code: `int number = 10;\nRunnable r = () -> System.out.println(number);\n// number = 20; // If uncommented, compilation error: local variables referenced from a lambda expression must be final or effectively final`,
                                    explanations: [
                                        "The variable number is assigned once and never changed, so it is effectively final.",
                                        "The lambda captures the value of number at the time the lambda is created.",
                                        "Attempting to reassign number after the lambda would break the effectively final requirement."
                                    ]
                                },
                                {
                                    description: "Using instance fields inside lambda (can be modified).",
                                    code: `class Counter {\n    int count = 0;\n    Runnable increment = () -> count++;\n    // 'count' is an instance field, not a local variable, so it can be modified.\n}`,
                                    explanations: [
                                        "Instance fields are not subject to the effectively final restriction.",
                                        "The lambda modifies the field directly.",
                                        "This can lead to thread-safety issues if multiple threads access the same lambda."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using an effectively final variable in a lambda executed later.",
                                codeExamples: [
                                    {
                                        description: "Complete program showing lambda capturing a variable and executing after the method returns.",
                                        code: `import java.util.function.Supplier;\n\npublic class Main {\n    static Supplier<String> createMessageSupplier(String name) {\n        // 'name' is effectively final because it is a parameter and never modified\n        return () -> "Hello, " + name;\n    }\n    \n    public static void main(String[] args) {\n        Supplier<String> supplier = createMessageSupplier("Alice");\n        System.out.println(supplier.get()); // Lambda executes here, still has access to 'name'\n    }\n}`,
                                        explanations: [
                                            "The parameter name of createMessageSupplier is captured by the lambda.",
                                            "It remains accessible even after the method returns because it is copied into the lambda object.",
                                            "The variable is effectively final because parameters are never reassigned in the method."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Hello, Alice`,
                                    explanations: [
                                        "When supplier.get() is called, the lambda body runs and constructs the string using the captured name.",
                                        "The output demonstrates that the captured variable is still available."
                                    ]
                                },
                                explanations: [
                                    "This example shows how lambdas can capture variables and use them later.",
                                    "It also illustrates why variables must be effectively final: to guarantee that the captured value remains consistent."
                                ]
                            },
                            {
                                description: "Attempting to modify a local variable inside lambda and workaround using an array.",
                                codeExamples: [
                                    {
                                        description: "Workaround for mutable capture using a one-element array.",
                                        code: `import java.util.function.Consumer;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] counter = {0}; // effectively final reference to array\n        Consumer<String> incrementAndPrint = s -> {\n            counter[0]++;\n            System.out.println(s + counter[0]);\n        };\n        \n        incrementAndPrint.accept("Count: ");\n        incrementAndPrint.accept("Count: ");\n    }\n}`,
                                        explanations: [
                                            "The array reference counter is effectively final (it never changes to point to another array).",
                                            "The contents of the array can be modified because the array object itself is not final.",
                                            "The lambda modifies counter[0], which is allowed.",
                                            "This is a common workaround to simulate mutable captured variables."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Count: 1\nCount: 2`,
                                    explanations: [
                                        "Each call increments the array element and prints the updated count.",
                                        "The output shows that the state persists across lambda invocations."
                                    ]
                                },
                                explanations: [
                                    "Direct modification of local variables is not allowed, but using an array or an AtomicInteger can achieve mutable state.",
                                    "This workaround should be used with caution due to potential concurrency issues."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Passing configuration values to a lambda that runs asynchronously.",
                            "Using a counter inside a lambda for statistics in stream operations (though often better with reduce or collect).",
                            "Capturing a method parameter in a lambda that is passed to another method.",
                            "Working with event handlers that need access to outer context."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Modifying a local variable after it is captured by a lambda.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: variable reassigned after lambda.",
                                        code: `int x = 5;\nRunnable r = () -> System.out.println(x);\nx = 10; // Compilation error: x is no longer effectively final\nr.run();`,
                                        explanations: [
                                            "The variable x is assigned a value, then reassigned, making it not effectively final.",
                                            "The lambda captures x, but the compiler rejects it because the value could change between lambda creation and execution.",
                                            "Compilation error: local variables referenced from a lambda expression must be final or effectively final."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: use a new variable or array for mutable value.",
                                        code: `int x = 5;\nRunnable r = () -> System.out.println(x);\n// If you need to change x later, use an array or AtomicInteger\nint[] xHolder = {5};\nRunnable r2 = () -> System.out.println(xHolder[0]);\nxHolder[0] = 10;\nr2.run(); // prints 10`,
                                        explanations: [
                                            "The first lambda is fine because x is never reassigned after initialization.",
                                            "The array workaround allows mutation while the reference remains final.",
                                            "The second lambda prints the updated value."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The compiler enforces effectively final to avoid race conditions.",
                                    "If mutation is necessary, use a container like array or AtomicInteger."
                                ]
                            },
                            {
                                description: "Using 'this' incorrectly inside lambda.",
                                codeExamples: [
                                    {
                                        description: "Incorrect assumption that 'this' refers to the lambda object.",
                                        code: `public class Main {\n    Runnable r = () -> System.out.println(this); // 'this' is the enclosing Main instance\n    public static void main(String[] args) {\n        new Main().r.run();\n    }\n}`,
                                        explanations: [
                                            "Inside a lambda, 'this' refers to the instance of the enclosing class, not the lambda itself.",
                                            "Lambdas do not create a new scope for 'this'.",
                                            "The output will be the toString() of the Main object, not a lambda object."
                                        ]
                                    },
                                    {
                                        description: "Correct understanding: use 'this' to access enclosing instance members.",
                                        code: `public class Main {\n    int value = 42;\n    Runnable r = () -> System.out.println(this.value); // Works, prints 42\n    public static void main(String[] args) {\n        new Main().r.run();\n    }\n}`,
                                        explanations: [
                                            "Here, 'this' refers to the Main instance, so accessing 'value' is valid.",
                                            "This is often useful when you need to call instance methods from within a lambda."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Lambdas do not have their own 'this'; they share the enclosing scope's 'this'.",
                                    "This is different from anonymous inner classes, where 'this' refers to the anonymous class instance."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification, Section 15.27.2 Lambda Body - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.27.2",
                            "Oracle Lambda Expressions Tutorial - https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html"
                        ]
                    }
                ]
            },
            {
                title: "Built-in Functional Interfaces (java.util.function)",
                definitions: [
                    "Java provides a set of standard functional interfaces in the java.util.function package for common use cases like predicates, functions, consumers, and suppliers.",
                    "The package includes interfaces such as Predicate<T> (boolean test), Function<T,R> (apply), Consumer<T> (accept), Supplier<T> (get), along with primitive specializations and binary variants.",
                    "These are ready-made interfaces you can use with lambdas so you don't have to create your own every time."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Core interfaces in java.util.function with their abstract methods.",
                                    code: `// Predicate<T>: boolean test(T t)\nPredicate<String> isEmpty = s -> s.isEmpty();\n\n// Function<T,R>: R apply(T t)\nFunction<String, Integer> length = s -> s.length();\n\n// Consumer<T>: void accept(T t)\nConsumer<String> print = s -> System.out.println(s);\n\n// Supplier<T>: T get()\nSupplier<Double> random = () -> Math.random();\n\n// BinaryOperator<T> extends BiFunction<T,T,T>: T apply(T t1, T t2)\nBinaryOperator<Integer> sum = (a, b) -> a + b;`,
                                    explanations: [
                                        "Each interface has a single abstract method; lambdas implement that method.",
                                        "Predicate is used for boolean conditions.",
                                        "Function transforms one type to another.",
                                        "Consumer performs an action on an input, no return.",
                                        "Supplier provides a value without input.",
                                        "BinaryOperator is a specialization of BiFunction for same-type operands."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using Predicate, Function, Consumer, and Supplier with streams and optionals.",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating common functional interfaces.",
                                        code: `import java.util.Arrays;\nimport java.util.List;\nimport java.util.function.*;\nimport java.util.stream.Collectors;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = Arrays.asList("Alice", "Bob", "Charlie", "David");\n        \n        // Predicate: filter names longer than 3\n        Predicate<String> longerThan3 = s -> s.length() > 3;\n        \n        // Function: convert to uppercase\n        Function<String, String> toUpper = String::toUpperCase;\n        \n        // Consumer: print each element\n        Consumer<String> printer = System.out::println;\n        \n        // Supplier: supply a default value\n        Supplier<String> defaultName = () -> "Unknown";\n        \n        // Use in stream\n        List<String> filteredUpper = names.stream()\n                                          .filter(longerThan3)\n                                          .map(toUpper)\n                                          .collect(Collectors.toList());\n        \n        filteredUpper.forEach(printer);\n        \n        // Supplier with Optional\n        String name = Optional.ofNullable(null).orElseGet(defaultName);\n        System.out.println(name);\n    }\n}`,
                                        explanations: [
                                            "Predicate filters names with length > 3.",
                                            "Function maps to uppercase using method reference.",
                                            "Consumer prints each element.",
                                            "Supplier provides a default string when Optional is empty.",
                                            "The stream processes the list and prints the results, followed by the default name."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `ALICE\nCHARLIE\nDAVID\nUnknown`,
                                    explanations: [
                                        "Names longer than 3 characters are 'Alice', 'Charlie', 'David' (Bob is excluded).",
                                        "They are converted to uppercase and printed.",
                                        "The Optional is empty, so orElseGet uses the supplier, printing 'Unknown'."
                                    ]
                                },
                                explanations: [
                                    "This example combines multiple functional interfaces in a realistic scenario.",
                                    "It shows how they integrate with streams and Optional."
                                ]
                            },
                            {
                                description: "Using primitive specializations to avoid boxing.",
                                codeExamples: [
                                    {
                                        description: "Program using IntPredicate, IntFunction, and IntConsumer.",
                                        code: `import java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // IntPredicate: boolean test(int value)\n        IntPredicate isEven = n -> n % 2 == 0;\n        \n        // IntFunction<R>: R apply(int value)\n        IntFunction<String> intToString = n -> "Number: " + n;\n        \n        // IntConsumer: void accept(int value)\n        IntConsumer printWithPrefix = n -> System.out.println("Value: " + n);\n        \n        int number = 10;\n        if (isEven.test(number)) {\n            System.out.println(intToString.apply(number));\n            printWithPrefix.accept(number);\n        }\n    }\n}`,
                                        explanations: [
                                            "IntPredicate avoids boxing int to Integer for predicate test.",
                                            "IntFunction returns a String but takes primitive int.",
                                            "IntConsumer takes primitive int, avoiding boxing.",
                                            "The condition is true for 10, so both actions are performed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Number: 10\nValue: 10`,
                                    explanations: [
                                        "intToString.apply(10) returns 'Number: 10' and prints it.",
                                        "printWithPrefix.accept(10) prints 'Value: 10'.",
                                        "Primitive specializations improve performance by avoiding autoboxing."
                                    ]
                                },
                                explanations: [
                                    "When dealing with large amounts of data, primitive specializations can significantly reduce overhead.",
                                    "They should be used in performance-critical sections."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Stream filter uses Predicate: list.stream().filter(s -> s.startsWith('A')).",
                            "Map transformations with Function: list.stream().map(User::getName).",
                            "forEach with Consumer: list.forEach(System.out::println).",
                            "Lazy evaluation with Supplier: logging framework that only computes message if level enabled.",
                            "BinaryOperator for reduction: stream.reduce(0, Integer::sum)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using wrong interface for the operation (e.g., Function instead of Consumer).",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: Function used where void return expected.",
                                        code: `Function<String, Void> print = s -> System.out.println(s); // Compilation error`,
                                        explanations: [
                                            "Function's apply method returns a value, but System.out.println returns void.",
                                            "A lambda returning void cannot be used with Function because void is not a valid type argument for return type.",
                                            "Compilation error: incompatible types."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using Consumer.",
                                        code: `Consumer<String> print = s -> System.out.println(s);`,
                                        explanations: [
                                            "Consumer's accept method returns void, matching System.out.println.",
                                            "Now the code compiles and can be used with forEach."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Choose the correct functional interface based on the return type and parameter count.",
                                    "Void-returning operations should use Consumer or BiConsumer."
                                ]
                            },
                            {
                                description: "Confusion between primitive and object versions.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: using IntFunction with boxed Integer return.",
                                        code: `IntFunction<Integer> f = i -> i * 2; // This is actually fine; but common mistake is using Function<Integer, Integer> with int primitive, causing boxing.`,
                                        explanations: [
                                            "Using Function<Integer, Integer> would require boxing int to Integer, which is less efficient.",
                                            "IntFunction<Integer> is okay but still returns boxed Integer; better use IntUnaryOperator for pure int->int.",
                                            "Common mistake: using Function<Integer,Integer> when IntUnaryOperator would avoid boxing."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using IntUnaryOperator.",
                                        code: `IntUnaryOperator doubleIt = i -> i * 2;`,
                                        explanations: [
                                            "IntUnaryOperator takes and returns primitive int, no boxing.",
                                            "This is the most efficient for simple integer transformations."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand the primitive specializations to avoid unnecessary autoboxing.",
                                    "They can improve performance in tight loops or large data processing."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle java.util.function Package Summary - https://docs.oracle.com/javase/8/docs/api/java/util/function/package-summary.html",
                            "Java Language Specification, Section 9.8 Functional Interfaces - https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html#jls-9.8"
                        ]
                    }
                ]
            }
        ]
    }
]