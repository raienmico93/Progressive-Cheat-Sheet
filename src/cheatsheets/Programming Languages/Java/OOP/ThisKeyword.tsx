import { type Components } from "../../../../components/Documentation"

export const JavaThisKeyword: Components[] = [
    {
        title: "Java this Keyword",
        definitions: [
            "The 'this' keyword is a reference variable that refers to the current object within an instance method or constructor.",
            "In Java, 'this' is a final reference available in non-static contexts. It points to the object on which the current method was invoked or the object being constructed in a constructor. It cannot be used in static methods or static initializer blocks.",
            "Think of 'this' as the word 'me' inside an object. When an object's method runs, 'this' refers to that particular object, allowing you to access its own fields, methods, or pass itself to others."
        ]
    },
    {
        title: "Using this to Access Instance Fields",
        definitions: [
            "'this' is used to refer to the current object's instance fields, especially when a local variable or parameter shadows a field name.",
            "In Java, within an instance method or constructor, the unqualified name of a field can be shadowed by a parameter or local variable. The expression 'this.fieldName' explicitly accesses the instance field of the current object. This is a compile-time reference resolved to the field declared in the class.",
            "When you have a method parameter with the same name as a field, using 'this.name' tells Java you mean the object's field, not the parameter. It's like saying 'my name' versus just 'name' to avoid confusion."
        ],
        lists: [
            {
                title: "Field Shadowing and this.field",
                definitions: [
                    "Field shadowing occurs when a local variable or parameter has the same name as an instance field, causing the field to be hidden within that scope.",
                    "Java scoping rules give priority to the most local declaration. To access the hidden instance field, you must use 'this.fieldName'. In constructors and setters, this is a common pattern to assign parameter values to fields.",
                    "If a method has a parameter 'age' and the class also has a field 'age', inside the method, 'age' refers to the parameter. To refer to the field, you write 'this.age'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax for accessing field with this",
                            code: `this.fieldName = value;   // assignment
Type var = this.fieldName;  // reading`,
                            explanations: [
                                "this refers to the current object.",
                                "fieldName is the instance field declared in the class.",
                                "The dot operator accesses the field.",
                                "Works in any non-static method or constructor."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using this to assign parameter to field in constructor",
                        codeExamples: [
                            {
                                description: "Class with shadowed fields",
                                code: `public class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;   // this.name is field, name is parameter
        this.age = age;     // this.age is field, age is parameter
    }

    public void display() {
        System.out.println("Name: " + this.name + ", Age: " + this.age);
    }
}

public class Main {
    public static void main(String[] args) {
        Person p = new Person("Alice", 30);
        p.display();
    }
}`,
                                explanations: [
                                    "Constructor parameters name and age shadow the instance fields.",
                                    "Without this, 'name = name' would assign parameter to itself, leaving field unchanged.",
                                    "Using this.name and this.age explicitly assigns to fields.",
                                    "In display(), this is optional but clarifies field access.",
                                    "The output shows the initialized values."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Name: Alice, Age: 30`,
                            explanations: [
                                "Constructor correctly assigned fields using this.",
                                "display method prints those field values."
                            ]
                        },
                        explanations: [
                            "Demonstrates the most common use of this for field disambiguation.",
                            "Without this, the constructor would not set the fields, leading to null/0 defaults."
                        ]
                    },
                    {
                        description: "Using this in setters",
                        codeExamples: [
                            {
                                description: "Setter methods with this",
                                code: `public class Account {
    private double balance;

    public void setBalance(double balance) {
        this.balance = balance; // this.balance = field, balance = parameter
    }

    public double getBalance() {
        return balance; // this optional, no shadowing
    }
}

public class Main {
    public static void main(String[] args) {
        Account acc = new Account();
        acc.setBalance(100.50);
        System.out.println(acc.getBalance());
    }
}`,
                                explanations: [
                                    "setBalance parameter balance shadows field balance.",
                                    "this.balance = balance assigns parameter to field.",
                                    "In getBalance, no shadowing, so balance alone refers to field.",
                                    "Output is the set balance."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `100.5`,
                            explanations: [
                                "setBalance sets the private balance field.",
                                "getBalance returns that value."
                            ]
                        },
                        explanations: [
                            "Shows the pattern for setters with parameter/field name matching.",
                            "Using this makes the assignment clear and correct."
                        ]
                    }
                ],
                commonCases: [
                    "Constructors assigning parameters to fields.",
                    "Setter methods for JavaBeans properties.",
                    "Any instance method where a parameter or local variable shadows a field."
                ]
            },
            {
                title: "Using this in Instance Methods",
                definitions: [
                    "Inside an instance method, 'this' refers to the object on which the method was invoked, and can be used to access any instance member.",
                    "Every non-static method has an implicit 'this' parameter. The expression 'this.member' accesses the member of the current instance. You can also call other instance methods using this.methodName(), though it's typically omitted.",
                    "When you call an object's method, that method can use 'this' to refer to that object. It's a way to say 'this object's data' or 'this object's other method'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using this to call another instance method",
                            code: `public class Calculator {
    private int result;

    public void add(int value) {
        this.result += value;   // access field
        this.printResult();     // call another method
    }

    public void printResult() {
        System.out.println("Result: " + result);
    }
}`,
                            explanations: [
                                "this.result accesses the field.",
                                "this.printResult() invokes the printResult method on the same object.",
                                "Both are valid uses of this in instance methods.",
                                "Usually this. is optional, but can be used for clarity."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using this to call another method",
                        codeExamples: [
                            {
                                description: "Calling a helper method via this",
                                code: `public class Printer {
    private String prefix = ">> ";

    public void print(String message) {
        this.log(message); // call helper
    }

    private void log(String msg) {
        System.out.println(prefix + msg);
    }
}

public class Main {
    public static void main(String[] args) {
        Printer p = new Printer();
        p.print("Hello");
    }
}`,
                                explanations: [
                                    "print() calls this.log(message).",
                                    "The private log method uses the prefix field.",
                                    "this.log is optional; log(message) would work the same.",
                                    "Output shows prefixed message."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `>> Hello`,
                            explanations: [
                                "log method prints prefix + message.",
                                "prefix is '>> ', message is 'Hello'."
                            ]
                        },
                        explanations: [
                            "Demonstrates using this to call another instance method.",
                            "In this case, this is optional but shows explicit reference."
                        ]
                    }
                ],
                commonCases: [
                    "Calling helper methods from within a method.",
                    "Accessing fields when there is no shadowing but clarity is desired.",
                    "Passing this to other methods (covered separately)."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Forgetting this in setter leading to self-assignment",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class Person {
    private String name;
    public void setName(String name) {
        name = name; // assigns parameter to itself, field unchanged
    }
}`,
                                explanations: [
                                    "Parameter name shadows field name.",
                                    "Assignment name = name assigns the parameter to itself.",
                                    "The instance field remains null.",
                                    "No compile error, but logic is wrong."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Person {
    private String name;
    public void setName(String name) {
        this.name = name; // assigns parameter to field
    }
}`,
                                explanations: [
                                    "Use this.name to refer to the field.",
                                    "Now the field is updated correctly."
                                ]
                            }
                        ],
                        explanations: [
                            "Always use this when parameter name matches field name to avoid self-assignment bug.",
                            "A common beginner mistake that is hard to spot without careful reading."
                        ]
                    },
                    {
                        description: "Using this in a static method",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class Test {
    int x;
    public static void main(String[] args) {
        System.out.println(this.x); // error: non-static variable this cannot be referenced from a static context
    }
}`,
                                explanations: [
                                    "main is static, so no 'this' exists.",
                                    "Compiler error."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Test {
    int x;
    public static void main(String[] args) {
        Test t = new Test();
        System.out.println(t.x);
    }
}`,
                                explanations: [
                                    "Create an instance and use the reference t to access field.",
                                    "Static context can use object reference."
                                ]
                            }
                        ],
                        explanations: [
                            "Remember: this is only available in non-static contexts."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Using the this Keyword - https://docs.oracle.com/javase/tutorial/java/javaOO/thiskey.html",
                    "Java Language Specification SE 17 - Chapter 15.8.3: this - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.8.3",
                    "Java Language Specification SE 17 - Chapter 6.5.2: Reclassification of Contextually Ambiguous Names - https://docs.oracle.com/javase/specs/jls/se17/html/jls-6.html#jls-6.5.2",
                    "Effective Java (3rd Edition) - Item 2: Consider a builder when faced with many constructor parameters - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Using this() for Constructor Chaining",
        definitions: [
            "Constructor chaining with this() allows one constructor of a class to call another constructor of the same class, reducing code duplication.",
            "In Java, a constructor can invoke another constructor of the same class by using the syntax 'this(argument list)' as the first statement. This delegates initialization to the called constructor, which may further chain. Only one this() call is allowed per constructor, and it must precede any other statements.",
            "If you have multiple constructors, one can call another to share common setup code. It's like saying, 'Do the standard setup first, then I'll add my specific part.'"
        ],
        lists: [
            {
                title: "Calling Another Constructor with this()",
                definitions: [
                    "this() is a special call used inside a constructor to invoke another constructor of the same class.",
                    "The expression 'this(...)' is an explicit constructor invocation. It must be the first statement in a constructor body. It calls the matching constructor based on the argument types. This is used to avoid repeating initialization code across constructors.",
                    "When you write this(...) in a constructor, you are telling Java to run another constructor first, then continue with the current constructor's remaining code."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax for constructor chaining",
                            code: `public ClassName() {
    this(defaultValue);  // calls another constructor with argument
    // additional code (optional)
}

public ClassName(Type param) {
    // actual initialization
}`,
                            explanations: [
                                "The no-arg constructor calls the parameterized constructor.",
                                "The this(...) call must be the first statement.",
                                "After the called constructor returns, the calling constructor continues with any subsequent statements.",
                                "The argument list must match one of the class's other constructors."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Chaining constructors with default values",
                        codeExamples: [
                            {
                                description: "Class with multiple constructors using this()",
                                code: `public class Car {
    private String model;
    private int year;
    private String color;

    // Primary constructor
    public Car(String model, int year, String color) {
        this.model = model;
        this.year = year;
        this.color = color;
    }

    // Two-arg constructor delegates to primary
    public Car(String model, int year) {
        this(model, year, "Black"); // default color
    }

    // One-arg constructor delegates further
    public Car(String model) {
        this(model, 2022); // default year and color
    }

    public void display() {
        System.out.println(model + " " + year + " " + color);
    }
}

public class Main {
    public static void main(String[] args) {
        Car c1 = new Car("Toyota", 2020, "Red");
        Car c2 = new Car("Honda", 2021);
        Car c3 = new Car("Ford");
        c1.display();
        c2.display();
        c3.display();
    }
}`,
                                explanations: [
                                    "The primary constructor does the actual assignment.",
                                    "Two-arg constructor calls the primary with color='Black'.",
                                    "One-arg constructor calls the two-arg constructor with year=2022, which then delegates to primary.",
                                    "All paths eventually reach the primary constructor.",
                                    "Output shows the defaults applied."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Toyota 2020 Red
Honda 2021 Black
Ford 2022 Black`,
                            explanations: [
                                "c1 uses primary with all values.",
                                "c2 uses two-arg, color becomes 'Black'.",
                                "c3 uses one-arg, year becomes 2022, color becomes 'Black'.",
                                "Chaining works correctly."
                            ]
                        },
                        explanations: [
                            "Demonstrates constructor chaining to provide defaults.",
                            "Reduces duplication and ensures consistent initialization."
                        ]
                    },
                    {
                        description: "Chaining with validation in primary constructor",
                        codeExamples: [
                            {
                                description: "Validation centralized in primary constructor",
                                code: `public class BankAccount {
    private double balance;
    private String accountType;

    public BankAccount(double balance, String accountType) {
        if (balance < 0) {
            throw new IllegalArgumentException("Balance cannot be negative");
        }
        this.balance = balance;
        this.accountType = accountType;
    }

    public BankAccount(double balance) {
        this(balance, "Checking"); // default type
    }

    public BankAccount() {
        this(0.0, "Checking"); // defaults
    }
}`,
                                explanations: [
                                    "Primary constructor validates balance and sets fields.",
                                    "One-arg constructor delegates with default type 'Checking'.",
                                    "No-arg constructor delegates with defaults balance=0.0, type='Checking'.",
                                    "Validation only in primary, so all constructors enforce the invariant.",
                                    "If balance is negative, any constructor will throw."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No output; illustrates constructor chaining with validation`,
                            explanations: [
                                "The class is used via constructors; no main method here.",
                                "If instantiated with valid arguments, objects are created; invalid arguments throw exception."
                            ]
                        },
                        explanations: [
                            "Shows centralization of validation in the primary constructor.",
                            "All chained constructors benefit from the validation."
                        ]
                    }
                ],
                commonCases: [
                    "Providing multiple convenience constructors with different levels of detail.",
                    "Enforcing invariants in a single primary constructor.",
                    "Creating immutable classes where all constructors delegate to a canonical constructor.",
                    "Implementing builders or fluent APIs internally using chaining."
                ]
            },
            {
                title: "Rules and Limitations of this()",
                definitions: [
                    "There are strict rules governing the placement and usage of this() in constructors, including the first-statement requirement and the prohibition on mixing with super().",
                    "According to JLS, an explicit constructor invocation (this or super) must be the first statement in a constructor body. A constructor cannot have both this() and super(). If no explicit invocation is present, the compiler inserts super(). Recursive chains are illegal.",
                    "You must call another constructor as the very first thing in your constructor. You can't do any other work before it, and you can't call both your own class constructor and your parent class constructor explicitly."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Correct and incorrect placements of this()",
                            code: `// Correct
public MyClass() {
    this(10); // first statement
    // other code allowed after
}

// Incorrect
public MyClass() {
    System.out.println("Initializing"); // error: call to this must be first statement
    this(10);
}

// Incorrect: both this() and super()
public MyClass() {
    super();
    this(10); // error: call to this must be first statement
}`,
                            explanations: [
                                "The first example shows this() as the first statement, which is valid.",
                                "The second shows a statement before this(), causing a compile error.",
                                "The third mixes super() and this(), also illegal.",
                                "The compiler enforces these rules."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Indirect recursion causing error (usually not detected at compile time)",
                        codeExamples: [
                            {
                                description: "Recursive constructor chain",
                                code: `public class Bad {
    Bad() {
        this(1);
    }
    Bad(int x) {
        this();
    }
}`,
                                explanations: [
                                    "Default constructor calls Bad(1).",
                                    "Bad(int) calls default constructor.",
                                    "This is indirect recursion.",
                                    "At runtime, creating a Bad object causes StackOverflowError.",
                                    "The compiler may or may not warn; often it does not detect."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// StackOverflowError at runtime if instantiated`,
                            explanations: [
                                "The constructors call each other infinitely.",
                                "No object is successfully created."
                            ]
                        },
                        explanations: [
                            "Illustrates a dangerous pattern; avoid recursive constructor chaining.",
                            "Always ensure the chain terminates."
                        ]
                    }
                ],
                commonCases: [
                    "Ensuring constructor calls are not recursive.",
                    "Following the first-statement rule.",
                    "Understanding that this() and super() are mutually exclusive."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Placing this() not as first statement",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class Example {
    int x;
    public Example() {
        System.out.println("Before");
        this(5); // error: call to this must be first statement
    }
    public Example(int x) {
        this.x = x;
    }
}`,
                                explanations: [
                                    "Print statement before this() causes compile error."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Example {
    int x;
    public Example() {
        this(5); // first
        System.out.println("After");
    }
    public Example(int x) {
        this.x = x;
    }
}`,
                                explanations: [
                                    "this() is first, then other statements allowed."
                                ]
                            }
                        ],
                        explanations: [
                            "Always place this() as the very first statement in constructor."
                        ]
                    },
                    {
                        description: "Using both this() and super() in same constructor",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {}
class Child extends Parent {
    Child() {
        super();
        this(); // error: call to this must be first statement
    }
    Child(int x) {}
}`,
                                explanations: [
                                    "Cannot have both super() and this() in same constructor.",
                                    "The this() call would be second statement."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {}
class Child extends Parent {
    Child() {
        this(10); // calls Child(int), which will implicitly call super()
    }
    Child(int x) {
        // implicit super() inserted here
    }
}`,
                                explanations: [
                                    "Only one explicit invocation per constructor.",
                                    "The chain eventually calls super()."
                                ]
                            }
                        ],
                        explanations: [
                            "A constructor must start with either this() or super(), but not both."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Using the this Keyword - https://docs.oracle.com/javase/tutorial/java/javaOO/thiskey.html",
                    "Java Language Specification SE 17 - Chapter 8.8.7.1: Explicit Constructor Invocations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8.7.1",
                    "Java Language Specification SE 17 - Chapter 8.8.8: Constructor Overloading - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8.8",
                    "Effective Java (3rd Edition) - Item 2: Consider a builder when faced with many constructor parameters - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Returning this for Method Chaining",
        definitions: [
            "Returning 'this' from a method allows subsequent method calls to be chained on the same object, enabling fluent interfaces and builder patterns.",
            "In Java, a method can return the current instance by using 'return this;'. The return type is the class type (or a supertype). This pattern is common in builder classes, configuration objects, and fluent APIs where multiple setter-like methods are called in sequence.",
            "If a method returns 'this', you can keep calling methods on the same object in one line, like car.setColor('red').setSpeed(100). This makes code more readable and concise."
        ],
        lists: [
            {
                title: "Fluent Interfaces and Builders",
                definitions: [
                    "A fluent interface is a style of API design where methods return the object itself (this) to allow chaining. The Builder pattern uses this to construct complex objects step by step.",
                    "In Java, fluent APIs are implemented by having methods return 'this'. Builders often have a static builder() method and a build() method to produce the final object. The intermediate methods return the builder instance for chaining.",
                    "A fluent interface is like a sentence where you can keep adding actions: new Car().setColor('red').setSpeed(100).build(). Each method returns the same object so you can continue."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Method returning this for chaining",
                            code: `public ClassName methodName() {
    // modify fields
    return this;
}`,
                            explanations: [
                                "The method returns the current instance.",
                                "The return type is the class name.",
                                "Allows chaining: obj.method1().method2().method3();",
                                "Each method modifies the same object."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Simple fluent setter on a class",
                        codeExamples: [
                            {
                                description: "Class with chainable setters",
                                code: `public class Pizza {
    private String size;
    private boolean cheese;
    private boolean pepperoni;

    public Pizza setSize(String size) {
        this.size = size;
        return this;
    }

    public Pizza addCheese() {
        this.cheese = true;
        return this;
    }

    public Pizza addPepperoni() {
        this.pepperoni = true;
        return this;
    }

    public void describe() {
        System.out.println("Pizza: " + size + " cheese=" + cheese + " pepperoni=" + pepperoni);
    }
}

public class Main {
    public static void main(String[] args) {
        Pizza pizza = new Pizza()
            .setSize("Large")
            .addCheese()
            .addPepperoni();
        pizza.describe();
    }
}`,
                                explanations: [
                                    "Each setter method returns 'this' to allow chaining.",
                                    "In main, a Pizza object is created and immediately chained with three method calls.",
                                    "All calls modify the same Pizza instance.",
                                    "The final describe() prints the accumulated state.",
                                    "This is a simple fluent interface without a separate builder class."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Pizza: Large cheese=true pepperoni=true`,
                            explanations: [
                                "setSize sets size='Large'.",
                                "addCheese sets cheese=true.",
                                "addPepperoni sets pepperoni=true.",
                                "describe prints all values."
                            ]
                        },
                        explanations: [
                            "Demonstrates basic method chaining with this return.",
                            "Common for configuration objects."
                        ]
                    },
                    {
                        description: "Builder pattern with separate Builder class",
                        codeExamples: [
                            {
                                description: "Builder for an immutable object",
                                code: `public class Computer {
    private final String cpu;
    private final int ram;
    private final int storage;

    private Computer(Builder builder) {
        this.cpu = builder.cpu;
        this.ram = builder.ram;
        this.storage = builder.storage;
    }

    public static class Builder {
        private String cpu;
        private int ram;
        private int storage;

        public Builder cpu(String cpu) {
            this.cpu = cpu;
            return this;
        }

        public Builder ram(int ram) {
            this.ram = ram;
            return this;
        }

        public Builder storage(int storage) {
            this.storage = storage;
            return this;
        }

        public Computer build() {
            return new Computer(this);
        }
    }

    public String toString() {
        return cpu + " " + ram + "GB " + storage + "GB";
    }
}

public class Main {
    public static void main(String[] args) {
        Computer pc = new Computer.Builder()
            .cpu("Intel i7")
            .ram(16)
            .storage(512)
            .build();
        System.out.println(pc);
    }
}`,
                                explanations: [
                                    "Builder is a static nested class with chainable methods returning Builder.",
                                    "build() creates the Computer object using the builder's state.",
                                    "Computer constructor is private, so only Builder can create it.",
                                    "In main, the builder chain sets cpu, ram, storage, then build() produces the Computer.",
                                    "toString prints the configuration."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Intel i7 16GB 512GB`,
                            explanations: [
                                "Builder methods set fields.",
                                "build() invokes Computer constructor with the Builder instance.",
                                "Computer fields are final, ensuring immutability."
                            ]
                        },
                        explanations: [
                            "Shows the classic Builder pattern using returning this.",
                            "Useful for objects with many parameters, especially optional ones."
                        ]
                    }
                ],
                commonCases: [
                    "Creating fluent configuration APIs (e.g., HTTP clients, SQL builders).",
                    "Implementing the Builder pattern for complex objects.",
                    "Fluent test assertions (e.g., AssertJ).",
                    "Creating domain-specific languages (DSLs) in Java."
                ]
            },
            {
                title: "Returning this from Setters",
                definitions: [
                    "Setters can return 'this' instead of void to allow method chaining, creating a fluent setter pattern.",
                    "Instead of a traditional setter with void return type, a fluent setter returns the class type. This enables calls like obj.setA(1).setB(2).setC(3) in a single statement.",
                    "If your setters return the object itself, you can chain multiple setter calls in one line. It's like a form where you can fill in multiple fields at once without breaking the chain."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Fluent setter syntax",
                            code: `public ClassName setFieldName(Type value) {
    this.fieldName = value;
    return this;
}`,
                            explanations: [
                                "The setter returns the current instance.",
                                "Allows chaining after setting a field.",
                                "Typically used in classes where many properties need to be set."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Fluent setters on a configuration class",
                        codeExamples: [
                            {
                                description: "Class with fluent setters",
                                code: `public class DatabaseConfig {
    private String url;
    private String user;
    private String password;

    public DatabaseConfig setUrl(String url) {
        this.url = url;
        return this;
    }

    public DatabaseConfig setUser(String user) {
        this.user = user;
        return this;
    }

    public DatabaseConfig setPassword(String password) {
        this.password = password;
        return this;
    }

    public void connect() {
        System.out.println("Connecting to " + url + " as " + user);
    }
}

public class Main {
    public static void main(String[] args) {
        new DatabaseConfig()
            .setUrl("jdbc:mysql://localhost/mydb")
            .setUser("admin")
            .setPassword("secret")
            .connect();
    }
}`,
                                explanations: [
                                    "Each setter returns this.",
                                    "In main, a new DatabaseConfig is created and configured via chaining, then connect() is called.",
                                    "The chain flows naturally.",
                                    "Output shows the connection attempt."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Connecting to jdbc:mysql://localhost/mydb as admin`,
                            explanations: [
                                "url, user, password set via chaining.",
                                "connect() prints the URL and user."
                            ]
                        },
                        explanations: [
                            "Demonstrates fluent setters for configuration.",
                            "More concise than separate assignment statements."
                        ]
                    }
                ],
                commonCases: [
                    "Configuring objects with multiple optional parameters.",
                    "Creating test fixtures or mock setups.",
                    "Fluent builders for domain objects.",
                    "Configuration classes in frameworks."
                ]
            },
            {
                title: "Returning this from Non-Setter Methods",
                definitions: [
                    "Any instance method can return 'this' to allow chaining, not just setters. This can be used for methods that perform an action and return the object for further actions.",
                    "A method with return type of the class can return this after performing some operation. This is common in fluent APIs where actions are chained, such as collection builders, query builders, or state transitions.",
                    "Not only setters; methods like add(), remove(), update() can return this so you can keep working with the same object."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Action method returning this",
                            code: `public ClassName performAction() {
    // perform some operation
    return this;
}`,
                            explanations: [
                                "The method does some work and returns the current object.",
                                "Allows chaining: obj.action1().action2().action3();",
                                "Useful for stateful objects."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Collection builder with action methods returning this",
                        codeExamples: [
                            {
                                description: "Custom list builder",
                                code: `import java.util.ArrayList;
import java.util.List;

public class ListBuilder<T> {
    private List<T> list = new ArrayList<>();

    public ListBuilder<T> add(T item) {
        list.add(item);
        return this;
    }

    public ListBuilder<T> remove(T item) {
        list.remove(item);
        return this;
    }

    public List<T> build() {
        return list;
    }
}

public class Main {
    public static void main(String[] args) {
        List<String> result = new ListBuilder<String>()
            .add("apple")
            .add("banana")
            .add("cherry")
            .remove("banana")
            .build();
        System.out.println(result);
    }
}`,
                                explanations: [
                                    "add() and remove() return this for chaining.",
                                    "In main, items are added, one removed, then build() returns the list.",
                                    "The chain is concise and readable.",
                                    "Output shows final list."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `[apple, cherry]`,
                            explanations: [
                                "Added apple, banana, cherry.",
                                "Removed banana.",
                                "Result list contains apple and cherry."
                            ]
                        },
                        explanations: [
                            "Shows action methods returning this for building collections.",
                            "Fluent style without a separate builder class."
                        ]
                    }
                ],
                commonCases: [
                    "Building collections or data structures.",
                    "State machine transitions where each step returns this.",
                    "Query builders (e.g., SQL, search criteria).",
                    "Graph traversal or path building."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Returning wrong type from method intended for chaining",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class Config {
    public void setValue(int v) { // void return
        // ...
    }
}
// Cannot chain: new Config().setValue(1).setValue(2); // error`,
                                explanations: [
                                    "Void return type prevents chaining.",
                                    "Compiler error because void cannot be dereferenced."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Config {
    public Config setValue(int v) {
        // ...
        return this;
    }
}
// Now chaining works`,
                                explanations: [
                                    "Return type changed to Config, return this added."
                                ]
                            }
                        ],
                        explanations: [
                            "For chaining, methods must return the class type, not void."
                        ]
                    },
                    {
                        description: "Method returns this but also needs to return a computed value",
                        codeExamples: [
                            {
                                description: "Incorrect design",
                                code: `public class Calculator {
    public int add(int a, int b) {
        return a + b; // cannot return this and result simultaneously
    }
}`,
                                explanations: [
                                    "The method needs to return the sum, not this.",
                                    "Chaining is not appropriate here.",
                                    "Do not force return this if a different return value is required."
                                ]
                            },
                            {
                                description: "Correct design",
                                code: `public class Calculator {
    private int result;
    public Calculator add(int a, int b) {
        this.result = a + b;
        return this;
    }
    public int getResult() { return result; }
}`,
                                explanations: [
                                    "If chaining is desired, store result and return this.",
                                    "Alternatively, keep add returning int and don't chain."
                                ]
                            }
                        ],
                        explanations: [
                            "Choose either returning a result or returning this, but not both unless using a wrapper."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Using the this Keyword - https://docs.oracle.com/javase/tutorial/java/javaOO/thiskey.html",
                    "Effective Java (3rd Edition) - Item 2: Consider a builder when faced with many constructor parameters - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Martin Fowler - FluentInterface - https://martinfowler.com/bliki/FluentInterface.html",
                    "Java Language Specification SE 17 - Chapter 15.8.3: this - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.8.3"
                ]
            }
        ]
    },
    {
        title: "Passing this as an Argument",
        definitions: [
            "Passing 'this' as an argument allows the current object to be given to another method or constructor, enabling callbacks, event registration, and collaborative behavior.",
            "In Java, 'this' can be passed as an argument to a method or constructor. Since 'this' is a reference to the current object, the receiving method can call methods on it, store it, or use it as a callback. This is common in event-driven programming and observer patterns.",
            "When you pass 'this' to another object, you are giving that object a reference to yourself, so it can call back to your methods later. It's like handing someone your phone number so they can call you."
        ],
        lists: [
            {
                title: "Passing this to Methods and Constructors",
                definitions: [
                    "Passing 'this' to a method or constructor provides the callee with a reference to the current object for further interaction.",
                    "The expression 'someMethod(this)' passes the current instance as an argument. The parameter type must be compatible (the class type or a supertype/interface). This is used for registration, delegation, or when a helper method needs to operate on the current object.",
                    "If a method expects an object of your class, you can pass 'this' to give it the current instance. For example, a helper method might need to know which object called it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Passing this to a method",
                            code: `otherObject.someMethod(this);`,
                            explanations: [
                                "The current object (this) is passed as an argument.",
                                "The method's parameter must accept the type of this.",
                                "Inside someMethod, the reference can be used to call methods on the passed object."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Passing this to a helper method",
                        codeExamples: [
                            {
                                description: "Helper method processes current object",
                                code: `public class Circle {
    private double radius;

    public Circle(double radius) {
        this.radius = radius;
    }

    public void printArea() {
        AreaCalculator.printArea(this); // pass this to static helper
    }

    public double getRadius() {
        return radius;
    }
}

class AreaCalculator {
    public static void printArea(Circle c) {
        double area = Math.PI * c.getRadius() * c.getRadius();
        System.out.println("Area: " + area);
    }
}

public class Main {
    public static void main(String[] args) {
        Circle c = new Circle(5.0);
        c.printArea();
    }
}`,
                                explanations: [
                                    "Circle's printArea method calls AreaCalculator.printArea(this), passing the current Circle instance.",
                                    "The static method uses the passed Circle's getRadius to compute area.",
                                    "Output shows the area.",
                                    "The collaboration works without the helper being part of the class."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Area: 78.53981633974483`,
                            explanations: [
                                "Radius is 5.0, area = pi * 25 = 78.5398...",
                                "The helper accesses the object's data via getter."
                            ]
                        },
                        explanations: [
                            "Shows passing this to a static method for processing.",
                            "Useful for utility methods that operate on objects."
                        ]
                    },
                    {
                        description: "Passing this to a constructor of another class",
                        codeExamples: [
                            {
                                description: "Creating a wrapper that holds reference",
                                code: `public class Person {
    private String name;
    public Person(String name) {
        this.name = name;
    }
    public String getName() { return name; }
}

public class PersonPrinter {
    private Person person;
    public PersonPrinter(Person person) {
        this.person = person; // store reference
    }
    public void print() {
        System.out.println("Person: " + person.getName());
    }
}

public class Main {
    public static void main(String[] args) {
        Person p = new Person("Alice");
        PersonPrinter printer = new PersonPrinter(p);
        printer.print();
    }
}`,
                                explanations: [
                                    "In this example, we don't pass this directly, but you could from within Person: new PersonPrinter(this).",
                                    "The pattern is similar: the receiving class stores the reference.",
                                    "If Person had a method to create a printer, it would pass this."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Person: Alice`,
                            explanations: [
                                "Printer uses the stored Person reference to print name."
                            ]
                        },
                        explanations: [
                            "Illustrates storing a passed reference for later use.",
                            "Common in dependency injection or composition."
                        ]
                    }
                ],
                commonCases: [
                    "Event listener registration: button.addActionListener(this).",
                    "Observer pattern: subject.addObserver(this).",
                    "Passing the current object to a helper class for processing.",
                    "Creating dependent objects that hold a reference back to the parent."
                ]
            },
            {
                title: "Event Listener Registration with this",
                definitions: [
                    "In event-driven programming, an object can register itself as a listener for events by passing 'this' to an event source's registration method.",
                    "Java uses interfaces for listeners (e.g., ActionListener, MouseListener). A class implements the listener interface and calls source.addListener(this) to register. The source stores the reference and invokes callback methods on it when events occur.",
                    "If you want your object to respond to button clicks, you implement the listener interface and pass 'this' to the button's addActionListener method. The button will call your actionPerformed method when clicked."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Registering this as listener",
                            code: `public class MyClass implements ActionListener {
    private Button button;
    public MyClass() {
        button = new Button();
        button.addActionListener(this); // pass this
    }
    @Override
    public void actionPerformed(ActionEvent e) {
        // handle event
    }
}`,
                            explanations: [
                                "MyClass implements ActionListener.",
                                "In constructor, after creating button, it registers itself using this.",
                                "The button stores the listener and will call actionPerformed when clicked.",
                                "this is passed as an ActionListener reference."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Simple event listener with this",
                        codeExamples: [
                            {
                                description: "Button click handling",
                                code: `import javax.swing.JButton;
import java.awt.event.ActionListener;
import java.awt.event.ActionEvent;

public class ClickHandler implements ActionListener {
    private JButton button;

    public ClickHandler() {
        button = new JButton("Click me");
        button.addActionListener(this); // register this as listener
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        System.out.println("Button clicked");
    }

    public JButton getButton() {
        return button;
    }

    public static void main(String[] args) {
        ClickHandler handler = new ClickHandler();
        // simulate click by calling actionPerformed directly
        handler.actionPerformed(null);
    }
}`,
                                explanations: [
                                    "ClickHandler implements ActionListener.",
                                    "In constructor, button.addActionListener(this) registers the current instance.",
                                    "The actionPerformed method prints a message.",
                                    "In main, we directly call actionPerformed to simulate a click (since we don't run a GUI).",
                                    "This demonstrates the passing of this."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Button clicked`,
                            explanations: [
                                "actionPerformed prints the message.",
                                "In a real GUI, the button would call this method when clicked."
                            ]
                        },
                        explanations: [
                            "Shows the standard pattern for event listener registration.",
                            "The current object (this) is passed to the button."
                        ]
                    }
                ],
                commonCases: [
                    "Swing and AWT event handling.",
                    "Custom event systems in applications.",
                    "Observer pattern implementations.",
                    "Callback registration in frameworks."
                ]
            },
            {
                title: "Passing this from Constructors (Caution)",
                definitions: [
                    "Passing this from a constructor to external code is possible but discouraged because the object is not fully initialized yet, leading to potential bugs.",
                    "In Java, 'this' is available in constructors after the superclass constructor has been called. However, the object's own fields may not be fully initialized, and overridable methods called on this may dispatch to subclass overrides that rely on uninitialized state.",
                    "If you give out your 'this' from a constructor before you're fully set up, someone might try to use you and get incomplete or default values. It's safer to wait until construction is finished."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Potentially unsafe code",
                            code: `public class Unsafe {
    private int value;
    public Unsafe() {
        SomeRegistry.register(this); // passing this before value is set
        value = 10;
    }
}`,
                            explanations: [
                                "The constructor passes this to SomeRegistry before value is assigned.",
                                "If SomeRegistry immediately calls a method on the registered object, it may see value=0 (default) instead of 10.",
                                "This can lead to inconsistent state."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Illustrating the problem with overridable method call",
                        codeExamples: [
                            {
                                description: "Unsafe constructor calling overridable method",
                                code: `public class Parent {
    public Parent() {
        initialize(); // overridable method called from constructor
    }
    public void initialize() {
        System.out.println("Parent init");
    }
}

public class Child extends Parent {
    private String name;
    public Child() {
        name = "Child";
    }
    @Override
    public void initialize() {
        System.out.println("Child init, name=" + name);
    }
}

public class Main {
    public static void main(String[] args) {
        Child c = new Child();
    }
}`,
                                explanations: [
                                    "Parent constructor calls initialize(), which is overridden in Child.",
                                    "At that time, Child's constructor has not yet set name.",
                                    "The overridden method prints name=null (default).",
                                    "This is a classic pitfall of calling overridable methods from constructors."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Child init, name=null`,
                            explanations: [
                                "Parent constructor runs, calls Child's initialize.",
                                "Child's name field is still null because Child constructor body hasn't executed.",
                                "The output shows null."
                            ]
                        },
                        explanations: [
                            "Although not directly passing this, it illustrates why exposing this (via method calls) during construction is dangerous.",
                            "Passing this to another object has similar risks."
                        ]
                    },
                    {
                        description: "Safer approach: static factory method",
                        codeExamples: [
                            {
                                description: "Factory method registers after construction",
                                code: `public class Safe {
    private int value;
    private Safe(int value) {
        this.value = value;
    }
    public static Safe createAndRegister(int value) {
        Safe s = new Safe(value);
        SomeRegistry.register(s); // register after fully constructed
        return s;
    }
}

class SomeRegistry {
    public static void register(Safe s) {
        // safe to use s here
    }
}`,
                                explanations: [
                                    "Private constructor prevents direct instantiation.",
                                    "Factory method creates the object, fully initializes it, then registers it.",
                                    "No risk of premature escape.",
                                    "Recommended pattern."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No output; illustrates safe registration pattern`,
                            explanations: [
                                "The object is fully constructed before being passed to registry.",
                                "Avoids the problems of passing this from constructor."
                            ]
                        },
                        explanations: [
                            "Shows a safer alternative to passing this from constructors.",
                            "Factory methods are often preferred when post-construction steps are needed."
                        ]
                    }
                ],
                commonCases: [
                    "Understanding why some frameworks use factory methods instead of public constructors.",
                    "Avoiding bugs related to premature object publication.",
                    "Implementing safe initialization patterns."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Passing this from constructor to a method that calls overridden method",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class Base {
    public Base() {
        register(this); // passing this before initialization
    }
    public void register(Base b) {
        b.init(); // calls overridable method
    }
    public void init() {
        System.out.println("Base init");
    }
}
public class Derived extends Base {
    private int x = 5;
    @Override
    public void init() {
        System.out.println("Derived init x=" + x);
    }
}`,
                                explanations: [
                                    "Base constructor passes this to register, which calls init() on it.",
                                    "Since init is overridden in Derived, it runs before Derived fields are initialized.",
                                    "x will be 0, not 5.",
                                    "Unexpected behavior."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Base {
    public Base() {
        // do not pass this or call overridable methods
    }
    public void initialize() {
        // call after construction
    }
}
public class Derived extends Base {
    private int x = 5;
    public Derived() {
        // after super(), fields initialized
    }
}`,
                                explanations: [
                                    "Avoid passing this from constructor.",
                                    "Provide a separate initialization method to be called after construction."
                                ]
                            }
                        ],
                        explanations: [
                            "Never pass this from a constructor if the receiving code may call overridable methods on it."
                        ]
                    },
                    {
                        description: "Memory leak by not unregistering listener",
                        codeExamples: [
                            {
                                description: "Incorrect (potential leak)",
                                code: `public class Listener implements ActionListener {
    private JButton button;
    public Listener() {
        button = new JButton();
        button.addActionListener(this); // listener registered
    }
    // no unregister method; button holds reference, preventing GC
}`,
                                explanations: [
                                    "The button holds a reference to this listener, so it cannot be garbage collected even when no longer needed.",
                                    "This can cause memory leaks in long-running applications."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Listener implements ActionListener {
    private JButton button;
    public Listener() {
        button = new JButton();
        button.addActionListener(this);
    }
    public void unregister() {
        button.removeActionListener(this);
    }
}`,
                                explanations: [
                                    "Provide an unregister method to remove listener when done.",
                                    "Allows garbage collection."
                                ]
                            }
                        ],
                        explanations: [
                            "Always provide a way to unregister listeners to prevent memory leaks."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Using the this Keyword - https://docs.oracle.com/javase/tutorial/java/javaOO/thiskey.html",
                    "Java Language Specification SE 17 - Chapter 15.8.3: this - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.8.3",
                    "Effective Java (3rd Edition) - Item 17: Minimize mutability - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Java Concurrency in Practice - Chapter 3: Sharing Objects - https://jcip.net/"
                ]
            }
        ]
    },
    {
        title: "this in Inner Classes and Lambda Expressions",
        definitions: [
            "'this' in inner classes refers to the inner class instance, but can be qualified with an outer class name (Outer.this) to access the outer instance. In lambda expressions, 'this' refers to the enclosing instance from the surrounding scope.",
            "In a non-static inner class, 'this' refers to the inner class object. To refer to the outer class instance, use OuterClassName.this. In anonymous inner classes, 'this' refers to the anonymous class instance. In lambda expressions, 'this' is lexically scoped and refers to the enclosing instance where the lambda appears, not the lambda itself.",
            "Inside an inner class, 'this' means the inner object. If you need the outer object, you say Outer.this. In lambdas, 'this' keeps its meaning from the surrounding code, so it refers to the object that contains the lambda."
        ],
        lists: [
            {
                title: "Qualified this (Outer.this)",
                definitions: [
                    "Qualified this syntax (OuterClass.this) is used within an inner class to refer to the enclosing instance of the outer class.",
                    "In Java, an inner class has an implicit reference to its enclosing instance. To access that outer instance explicitly, use the syntax OuterClassName.this. This is necessary when both inner and outer classes have fields or methods with the same name and you need to disambiguate.",
                    "If an inner class has a field with the same name as an outer class field, you can use Outer.this.field to get the outer one, and this.field for the inner one."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Qualified this syntax",
                            code: `OuterClassName.this.memberName`,
                            explanations: [
                                "OuterClassName is the name of the enclosing class.",
                                "this refers to the outer instance.",
                                "memberName is a field or method of the outer class.",
                                "Used inside the inner class body."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using Outer.this to access shadowed field",
                        codeExamples: [
                            {
                                description: "Inner class with same field name as outer",
                                code: `public class Outer {
    private int value = 10;

    class Inner {
        private int value = 20;

        public void printValues() {
            System.out.println("Inner value: " + this.value);   // inner field
            System.out.println("Outer value: " + Outer.this.value); // outer field
        }
    }

    public static void main(String[] args) {
        Outer outer = new Outer();
        Inner inner = outer.new Inner();
        inner.printValues();
    }
}`,
                                explanations: [
                                    "Outer has field value=10.",
                                    "Inner has field value=20.",
                                    "Inside Inner, 'this.value' refers to Inner's field.",
                                    "Outer.this.value refers to Outer's field.",
                                    "The printValues method shows both.",
                                    "In main, an Inner instance is created from an Outer instance."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Inner value: 20
Outer value: 10`,
                            explanations: [
                                "this.value = 20 (Inner).",
                                "Outer.this.value = 10 (Outer).",
                                "Qualified this disambiguates."
                            ]
                        },
                        explanations: [
                            "Demonstrates use of Outer.this to access outer field.",
                            "Essential when fields are shadowed."
                        ]
                    },
                    {
                        description: "Passing outer instance using Outer.this",
                        codeExamples: [
                            {
                                description: "Inner class passing outer to method",
                                code: `public class Outer {
    public void display() {
        System.out.println("Outer display");
    }

    class Inner {
        public void callOuterDisplay() {
            someMethod(Outer.this); // pass outer instance
        }
    }

    public void someMethod(Outer o) {
        o.display();
    }
}`,
                                explanations: [
                                    "Inner's callOuterDisplay passes Outer.this to someMethod.",
                                    "someMethod calls display() on the outer instance.",
                                    "This shows how to pass the enclosing instance."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If executed: Outer display`,
                            explanations: [
                                "The flow leads to Outer.display being called."
                            ]
                        },
                        explanations: [
                            "Illustrates passing outer instance using qualified this."
                        ]
                    }
                ],
                commonCases: [
                    "Accessing outer class members from inner class when shadowed.",
                    "Passing the outer instance to event handlers or callbacks.",
                    "Implementing Iterator in inner class that needs to access outer collection."
                ]
            },
            {
                title: "this in Anonymous Inner Classes",
                definitions: [
                    "In an anonymous inner class, 'this' refers to the anonymous class instance. To access the enclosing instance, use EnclosingClass.this.",
                    "Anonymous inner classes are inner classes without a name. Within them, 'this' refers to the anonymous object. Because they have no name, you cannot use the class name to qualify; you must use the enclosing class name (EnclosingClass.this) to refer to the outer instance.",
                    "When you create an anonymous class, 'this' inside it means the anonymous object. To get the surrounding object, use Outer.this."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "this in anonymous class",
                            code: `new SomeInterface() {
    // this refers to this anonymous instance
    public void method() {
        EnclosingClass.this.someMethod(); // access outer
        this.otherMethod(); // call anonymous method
    }
};`,
                            explanations: [
                                "Inside the anonymous class body, 'this' is the anonymous object.",
                                "Use EnclosingClass.this for outer instance.",
                                "Regular method calls can be made on this."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Anonymous class implementing interface",
                        codeExamples: [
                            {
                                description: "this in anonymous class vs outer",
                                code: `public class Main {
    private String message = "Outer message";

    public void createAnonymous() {
        Runnable r = new Runnable() {
            private String message = "Anonymous message";
            @Override
            public void run() {
                System.out.println("Inner this.message: " + this.message);
                System.out.println("Outer message: " + Main.this.message);
            }
        };
        r.run();
    }

    public static void main(String[] args) {
        Main m = new Main();
        m.createAnonymous();
    }
}`,
                                explanations: [
                                    "Inside anonymous Runnable, field message shadows outer message.",
                                    "this.message refers to the anonymous class's field.",
                                    "Main.this.message refers to the outer Main instance's field.",
                                    "run() prints both.",
                                    "The output shows the distinction."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Inner this.message: Anonymous message
Outer message: Outer message`,
                            explanations: [
                                "this.message = 'Anonymous message'.",
                                "Main.this.message = 'Outer message'."
                            ]
                        },
                        explanations: [
                            "Demonstrates this in anonymous class and qualified this for outer."
                        ]
                    }
                ],
                commonCases: [
                    "Event listeners implemented as anonymous classes.",
                    "Comparators or Runnable defined anonymously.",
                    "Anonymous classes that need to refer to both their own state and the enclosing object's state."
                ]
            },
            {
                title: "this in Lambda Expressions",
                definitions: [
                    "In lambda expressions, 'this' refers to the enclosing instance from the surrounding scope, not to the lambda object itself. This is called lexical scoping.",
                    "Unlike anonymous inner classes, lambdas do not introduce a new scope for 'this'. The 'this' inside a lambda refers to the instance of the enclosing class where the lambda appears. To refer to the lambda itself is not possible; there is no 'this' for the lambda.",
                    "If you write a lambda inside a method of a class, using 'this' inside the lambda is the same as using 'this' directly in that method. It refers to the object that called the method, not the lambda."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "this in lambda",
                            code: `public class Example {
    private int value = 42;
    public void doSomething() {
        Runnable r = () -> System.out.println(this.value); // this refers to Example instance
        r.run();
    }
}`,
                            explanations: [
                                "The lambda is defined inside doSomething, an instance method.",
                                "Inside the lambda, 'this' refers to the Example object on which doSomething was called.",
                                "No need to qualify; it's lexically scoped.",
                                "The output prints 42."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Lambda accessing instance field via this",
                        codeExamples: [
                            {
                                description: "Lambda uses this from enclosing method",
                                code: `public class Counter {
    private int count = 0;

    public void start() {
        Runnable r = () -> {
            // 'this' refers to the Counter instance
            this.count++;
            System.out.println("Count: " + this.count);
        };
        r.run();
        r.run();
    }

    public static void main(String[] args) {
        Counter c = new Counter();
        c.start();
    }
}`,
                                explanations: [
                                    "Inside lambda, this.count refers to Counter's count field.",
                                    "Each run increments and prints.",
                                    "No qualification needed.",
                                    "Works because lambda is in instance method start()."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Count: 1
Count: 2`,
                            explanations: [
                                "First run increments count to 1, prints.",
                                "Second run increments to 2, prints.",
                                "The lambda captures the Counter instance via this."
                            ]
                        },
                        explanations: [
                            "Shows that this in lambda is the enclosing instance."
                        ]
                    },
                    {
                        description: "Lambda in static method (cannot use this)",
                        codeExamples: [
                            {
                                description: "Incorrect: using this in lambda in static context",
                                code: `public class Test {
    public static void main(String[] args) {
        Runnable r = () -> System.out.println(this); // error: non-static variable this cannot be referenced from a static context
    }
}`,
                                explanations: [
                                    "The lambda is in a static method, so no enclosing instance.",
                                    "Using this inside the lambda causes compile error.",
                                    "This is because lambdas do not have their own this, so they try to use the surrounding this, which doesn't exist."
                                ]
                            },
                            {
                                description: "Correct: avoid this in static lambda",
                                code: `public class Test {
    public static void main(String[] args) {
        int local = 10;
        Runnable r = () -> System.out.println(local); // use local variable
        r.run();
    }
}`,
                                explanations: [
                                    "Use local variables or other references in static context.",
                                    "No this needed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `10`,
                            explanations: [
                                "The lambda prints the local variable."
                            ]
                        },
                        explanations: [
                            "Illustrates that this cannot be used in lambdas in static methods."
                        ]
                    }
                ],
                commonCases: [
                    "Using instance fields and methods inside lambdas without qualification.",
                    "Understanding why lambdas cannot reference their own instance.",
                    "When needing a self-reference, use an anonymous class instead."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Trying to use this to refer to lambda itself",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Runnable r = () -> System.out.println(this); // this refers to enclosing, not lambda`,
                                explanations: [
                                    "The lambda has no this; it refers to enclosing instance.",
                                    "If you expected the lambda's own object, you are mistaken.",
                                    "Cannot obtain lambda's own reference."
                                ]
                            },
                            {
                                description: "Correct (if self-reference needed)",
                                code: `Runnable r = new Runnable() {
    @Override
    public void run() {
        System.out.println(this); // anonymous class instance
    }
};`,
                                explanations: [
                                    "Use anonymous class to get its own this."
                                ]
                            }
                        ],
                        explanations: [
                            "Remember: lambdas do not have their own this."
                        ]
                    },
                    {
                        description: "Confusing this in anonymous class vs lambda",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `public class Outer {
    int x = 10;
    public void test() {
        Runnable a = new Runnable() {
            int x = 20;
            public void run() {
                System.out.println(this.x); // 20 (anonymous class field)
            }
        };
        Runnable l = () -> System.out.println(this.x); // 10 (Outer field)
    }
}`,
                                explanations: [
                                    "In anonymous class, this.x is the anonymous class's x (20).",
                                    "In lambda, this.x is the Outer's x (10).",
                                    "They behave differently."
                                ]
                            },
                            {
                                description: "Correct understanding",
                                code: `// The above is correct; just need to know the difference.`,
                                explanations: [
                                    "No fix needed, just awareness."
                                ]
                            }
                        ],
                        explanations: [
                            "Be aware of the different semantics of this in anonymous classes vs lambdas."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Using the this Keyword - https://docs.oracle.com/javase/tutorial/java/javaOO/thiskey.html",
                    "Oracle Java Tutorials - Lambda Expressions - https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html",
                    "Java Language Specification SE 17 - Chapter 15.27.2: Lambda Body - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.27.2",
                    "Java Language Specification SE 17 - Chapter 15.8.3: this - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.8.3"
                ]
            }
        ]
    }
]/*[
    {
        title: 'What is a this keyword in Java?',
        definitions: [
            `this is a reference to the current object (the instance whose method or constructor is being called).`,
            `It is only used inside instance methods, constructors, or blocks (not static contexts).`
        ]
    }, {
        title: 'Access Instance Variables',
        definition: `When a parameter or local variable has the same name as an instance variable`,
        example: {
            codeExamples: [
                {
                    description: 'User.java',
                    code: `class User {
    String name;

    User(String name) {
        this.name = name; // distinguishes instance variable from parameter
    }
}`
                }, {
                    description: 'Usage',
                    code: `class Main {
    public static void main(String[] args) {
        User admin = new User("admin");
        System.out.println(admin.name);
    }
}`
                }
            ],
            explanation: `Without this, name = name would assign the parameter to itself.`
        }
    }, {
        title: 'Call Instance Methods',
        definition: `this can be used to call another method from the same class.`,
        example: {
            codeExamples: [
                {
                    description: 'Calculator.java',
                    code: `class Calculator {
    void add(int a, int b) {
        System.out.println("Sum: " + (a + b));
    }
    
    // Calls current class method
    void perform() {
        this.add(5, 10); 
    }
}
`
                }, {
                    description: 'Usage',
                    code: `class Main {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        c.perform();
    }
}`
                }, 
            ],
            explanation: `this.add() is equivalent to perform().`,
            outputExample: {outputCode: `15`},
            explanations: [
                `this.add(5, 10) explicitly calls another method from the same object.`,
                `The this keyword is optional here (compiler adds it automatically).`
            ]
        }
    }, {
        title: 'Call Another Constructor (Constructor Chaining)',
        definitions: [
            `this() calls another constructor in the same class (constructor chaining). `,
            `It must be appear as the first statement inside a constructor. `,
            `Useful for code reuse and avoiding duplication.`
        ],
        example: {
            codeExamples: [
                {
                    description: 'Person.java',
                    code: `class Person {
    String name;
    int age;

    Person() {
        this("Unknown", 0); // calls parameterized constructor
    }

    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
        
    void display() {
        System.out.println(name + " - " + age);
    }
}`
                }, {
                    description: 'Main.java',
                    code: `class Main {
    public static void main(String[] args) {
        Person p1 = new Person();
        p1.display();    // Unknown - 0
    }
}`
                }
            ], outputExample: {outputCode: 'Unknown - 0'},
            explanations: [
                `Must be first statement in constructor`,
                `Cannot call multiple constructors at once`
            ]
        }
    }, {
        title: 'Pass Current Object as Argument',
        definitions: [
            `You can pass this as an argument to a method or constructor, allowing another object or method to refer to the current object. `,
            `this passes the current Student object to another method (print).`,
            `Commonly used for callbacks or event handling.`
        ],
        example: {
            codeExamples: [
                {
                    description: 'Test.java',
                    code: `class Test {
    private String name;
    
    Test(String name) {
        this.name = name;
    }
    
    void print(Test obj) {
        System.out.println("Object passed: " + obj.name);
    }

    void display() {
        print(this);
    }
}`
                }, {
                    description: 'Usage',
                    code: `class Main {
    public static void main(String[] args) {
        Test t = new Test("Test");
        t.display();
    }
}`
                }
            ], outputExample: {outputCode: 'Object passed: Test'},
            explanation: `Useful for callbacks, event handling, etc.`
        }
    }, {
        title: 'Return Current Object',
        definition: `A method can return the current instance using this. Useful for method chaining (fluent APIs).`,
        example: {
            codeExamples: [
                {
                    description: 'Builder.java',
                    code: `class Builder {
    int value;

    Builder setValue(int value) {
        this.value = value;
        return this; // Returns current object
    }

    void show() {
        System.out.println("Value: " + value);
    }
}`
                }, {
                    description: 'Main.java',
                    code: `public class Main {
    public static void main(String[] args) {
        new Builder().setValue(50).show(); // Chained call
    }
}`
                }
            ], outputExample: {outputCode: `50`},
            explanations: [
                `Returning this allows chained method calls (like object.method1().method2()).`,
                `Commonly used in builder patterns and fluent interfaces.`
            ]
        }
    }, {
        title: 'Cannot Be Used In Static Context',
        example: {
            codeExample: {
                code: `class Test {
    static void display() {
        // this is NOT allowed here ❌
    }
}`
            },
            explanation: `Reason: this refers to an object, but static methods belong to the class.`
        }
    }, {
        title: 'Using Method Chaining',
        example: {
            codeExamples: [
                {
                    description: 'Calculator.java',
                    code: `class Calculator {
   int value = 0;

   Calculator add(int x) {
       value += x;
       return this;
   }

   Calculator multiply(int x) {
       value *= x;
       return this;
   }
}`
                }, {
                    description: 'Main.java',
                    code: `class Main {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        c.add(5).multiply(2);

        System.out.println(c.value);
    }
}`
                }
            ], outputExample: {outputCode: '10'}
        }
    }
]
*/