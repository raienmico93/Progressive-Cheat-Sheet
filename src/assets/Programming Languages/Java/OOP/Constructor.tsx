import { type Components } from "../../../../components/Documentation"

export const JavaConstructor: Components[] = [
    {
        title: "Java Constructors",
        definitions: [
            "A constructor is a special block of code in a class that initializes newly created objects. It has the same name as the class and no return type.",
            "In the Java programming language, a constructor is a method-like member declared with the class name and no return type. It is invoked automatically when an object is instantiated using the new operator. Constructors can be overloaded, can call other constructors via this() or super(), and are responsible for establishing object invariants.",
            "A constructor is like the setup instructions for an object. When you create a new object, the constructor runs automatically to set initial values for the object's fields, just like a factory machine that prepares a product before it leaves the assembly line."
        ]
    },
    {
        title: "Constructor Basics and Default Constructor",
        definitions: [
            "A constructor is a special member of a class used to initialize objects. If no constructor is explicitly declared, Java provides a default no-argument constructor.",
            "In Java, a constructor declaration is syntactically similar to a method but has no return type and its name is the class name. The default constructor is a no-arg constructor automatically inserted by the compiler if the class contains no constructor declarations. It calls the superclass's no-arg constructor and initializes fields to their default values.",
            "When you create a new object, the constructor is the first thing that runs. If you don't write one, Java secretly adds an empty constructor that takes no arguments and just sets up the object with default values."
        ],
        lists: [
            {
                title: "Constructor Declaration Syntax",
                definitions: [
                    "A constructor declaration consists of access modifiers, the class name, a parameter list, and a body that initializes fields.",
                    "Constructor declaration grammar: [access_modifier] ClassName([parameters]) [throws exceptions] { body }. The constructor name must exactly match the class name, and no return type is allowed. The body may contain assignments, method calls, and constructor invocations (this or super) as the first statement.",
                    "Declaring a constructor is like writing a special method with the same name as the class but no return type. You can specify who can call it (public, private, etc.) and what parameters it needs."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General constructor declaration",
                            code: `[public | protected | private] ClassName([parameter_list]) [throws exception_list] {
    // constructor body: assignments, validation, etc.
}`,
                            explanations: [
                                "Access modifiers: public, protected, private, or package-private (no modifier).",
                                "ClassName must exactly match the class name (case-sensitive).",
                                "Parameter list is optional; may be empty or include typed parameters.",
                                "Throws clause declares checked exceptions the constructor may throw.",
                                "The body may include any Java statements, but this() or super() must be first if present."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Simple class with explicit no-argument constructor",
                        codeExamples: [
                            {
                                description: "Class with explicit constructor",
                                code: `public class Person {
    private String name;
    private int age;

    // Explicit no-arg constructor
    public Person() {
        name = "Unknown";
        age = 0;
        System.out.println("Person created");
    }
}

public class Main {
    public static void main(String[] args) {
        Person p = new Person();  // invokes the constructor
        System.out.println(p.getName()); // assume getter exists
    }
}`,
                                explanations: [
                                    "The Person class has an explicit no-arg constructor.",
                                    "When new Person() is executed, the constructor body runs: name set to 'Unknown', age to 0, and prints a message.",
                                    "The constructor has public access, so it can be called from anywhere.",
                                    "No return type is declared.",
                                    "Fields are initialized before the constructor body (defaults then explicit assignments)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Person created
Unknown`,
                            explanations: [
                                "First the constructor prints 'Person created'.",
                                "Then the main method prints the name 'Unknown' after retrieving via getter.",
                                "The output order reflects the constructor execution before the rest of main."
                            ]
                        },
                        explanations: [
                            "Shows a basic constructor with no parameters.",
                            "Demonstrates that the constructor runs during new, before the reference is returned.",
                            "The print statement inside the constructor is for demonstration; real constructors typically avoid output."
                        ]
                    },
                    {
                        description: "Default constructor provided by compiler",
                        codeExamples: [
                            {
                                description: "Class with no constructor",
                                code: `public class Book {
    private String title;
    private int pages;
    // No constructor defined
}

public class Main {
    public static void main(String[] args) {
        Book b = new Book(); // default constructor called
        System.out.println(b.getTitle()); // null
        System.out.println(b.getPages()); // 0
    }
}`,
                                explanations: [
                                    "Book declares no constructors, so the compiler generates a default no-arg constructor.",
                                    "The default constructor sets fields to default values: title=null, pages=0.",
                                    "The main method creates a Book object and prints the default field values.",
                                    "The default constructor is as if the class contained: public Book() { super(); }"
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `null
0`,
                            explanations: [
                                "title is null because String is an object reference.",
                                "pages is 0 because int is a primitive.",
                                "These are the default initial values automatically assigned."
                            ]
                        },
                        explanations: [
                            "Illustrates the implicit default constructor when none is declared.",
                            "Shows the default initialization of instance fields."
                        ]
                    }
                ],
                commonCases: [
                    "Creating simple data classes that do not require custom initialization.",
                    "Providing a no-arg constructor for frameworks that rely on reflection (e.g., Hibernate, JPA).",
                    "Explicitly defining a no-arg constructor to set default values instead of relying on defaults."
                ]
            },
            {
                title: "Default Constructor and Implicit super()",
                definitions: [
                    "The default constructor is a no-argument constructor automatically provided when no constructors are declared. It implicitly calls the superclass's no-arg constructor via super().",
                    "If a class contains no constructor declarations, the compiler generates a default constructor with no parameters. This default constructor has the same access as the class, and its body consists solely of a call to super(). If the superclass does not have an accessible no-arg constructor, a compile-time error occurs.",
                    "If you don't write any constructor, Java gives you one that does nothing but call the parent class's no-argument constructor. This ensures the parent part of the object is initialized before the child part."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Implicit default constructor behavior",
                            code: `// What the compiler generates for a class with no constructors:
public ClassName() {
    super();
}`,
                            explanations: [
                                "The generated constructor has the same access modifier as the class.",
                                "It calls super() to invoke the superclass's no-arg constructor.",
                                "If the superclass lacks a no-arg constructor, this causes a compile error.",
                                "The body is empty; no additional initialization is performed beyond default field values."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Superclass without no-arg constructor causing error",
                        codeExamples: [
                            {
                                description: "Incorrect: superclass has only parameterized constructor",
                                code: `class Parent {
    int x;
    Parent(int x) {
        this.x = x;
    }
}

class Child extends Parent {
    // No constructor defined, but compiler tries to insert default constructor with super()
    // This causes error: constructor Parent in class Parent cannot be applied to given types
}

public class Main {
    public static void main(String[] args) {
        // Child c = new Child(); // would fail
    }
}`,
                                explanations: [
                                    "Parent has only a parameterized constructor, so it has no no-arg constructor.",
                                    "Child does not declare any constructor, so the compiler tries to generate a default constructor that calls super().",
                                    "But super() requires a no-arg constructor in Parent, which doesn't exist, causing a compile error.",
                                    "To fix, Child must explicitly declare a constructor and call super(int)."
                                ]
                            },
                            {
                                description: "Correct: explicit constructor in Child",
                                code: `class Parent {
    int x;
    Parent(int x) {
        this.x = x;
    }
}

class Child extends Parent {
    Child(int x) {
        super(x); // explicit call to Parent(int)
    }
}

public class Main {
    public static void main(String[] args) {
        Child c = new Child(10);
    }
}`,
                                explanations: [
                                    "Child now declares a constructor that takes an int.",
                                    "It calls super(x) to invoke Parent's constructor with the argument.",
                                    "This satisfies the superclass initialization requirement.",
                                    "No default constructor is generated because a constructor is explicitly declared."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No output, but compilation succeeds`,
                            explanations: [
                                "The corrected code compiles and runs without error.",
                                "The object c is created with Parent.x = 10."
                            ]
                        },
                        explanations: [
                            "Demonstrates the necessity of calling super with appropriate arguments when the superclass lacks a no-arg constructor.",
                            "Shows that explicit constructors are required in subclasses when superclass constructors need parameters."
                        ]
                    }
                ],
                commonCases: [
                    "Classes that extend a superclass with a required parameter constructor.",
                    "Understanding why a subclass must explicitly call super(...) if the superclass has no no-arg constructor.",
                    "Recognizing that adding any constructor to a class removes the default constructor."
                ]
            },
            {
                title: "Access Modifiers on Constructors",
                definitions: [
                    "Constructors can have public, protected, private, or package-private access, controlling who can create instances of the class.",
                    "A constructor's access modifier determines the scope from which the class can be instantiated. public allows any code; private restricts to the same class (useful for singletons or factory methods); protected allows subclasses and same package; default (no modifier) allows same package only.",
                    "Access modifiers on constructors are like locks on the factory door. Public means anyone can order a new object; private means only the class itself can create instances; protected and package-private are in-between."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Private constructor for singleton",
                            code: `public class Singleton {
    private static Singleton instance;
    private Singleton() {
        // private: cannot be called from outside
    }
    public static Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
}`,
                            explanations: [
                                "The constructor is private, so no external code can do 'new Singleton()'.",
                                "The static method getInstance() creates the single instance internally.",
                                "This ensures only one instance exists.",
                                "The private constructor is accessible only within the Singleton class."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Singleton pattern with private constructor",
                        codeExamples: [
                            {
                                description: "Complete singleton implementation",
                                code: `public class DatabaseConnection {
    private static DatabaseConnection instance;
    private String connectionString;

    private DatabaseConnection() {
        connectionString = "jdbc:mysql://localhost:3306/mydb";
        System.out.println("Connecting to database...");
    }

    public static DatabaseConnection getInstance() {
        if (instance == null) {
            instance = new DatabaseConnection();
        }
        return instance;
    }

    public void query(String sql) {
        System.out.println("Executing: " + sql);
    }
}

public class Main {
    public static void main(String[] args) {
        DatabaseConnection conn1 = DatabaseConnection.getInstance();
        DatabaseConnection conn2 = DatabaseConnection.getInstance();
        // DatabaseConnection conn3 = new DatabaseConnection(); // error: private access
        conn1.query("SELECT * FROM users");
        System.out.println(conn1 == conn2); // true, same instance
    }
}`,
                                explanations: [
                                    "Private constructor prevents external instantiation.",
                                    "getInstance() lazily creates the single instance.",
                                    "The second call to getInstance() returns the existing instance.",
                                    "conn1 and conn2 refer to the same object, so 'conn1 == conn2' prints true.",
                                    "The commented line would cause a compile error."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Connecting to database...
Executing: SELECT * FROM users
true`,
                            explanations: [
                                "First call to getInstance() triggers the private constructor, printing 'Connecting to database...'.",
                                "Second call does not re-enter the constructor.",
                                "query prints the SQL.",
                                "conn1 == conn2 confirms same instance."
                            ]
                        },
                        explanations: [
                            "Demonstrates private constructor and lazy initialization.",
                            "Shows how to enforce singleton behavior."
                        ]
                    },
                    {
                        description: "Package-private constructor for internal classes",
                        codeExamples: [
                            {
                                description: "Class with package-private constructor",
                                code: `// File: Helper.java
package internal;
class Helper {
    Helper() { // package-private constructor
        System.out.println("Helper created");
    }
    void help() {
        System.out.println("Helping");
    }
}

// In another file in same package:
package internal;
public class Main {
    public static void main(String[] args) {
        Helper h = new Helper(); // OK, same package
        h.help();
    }
}

// In a different package:
package external;
import internal.Helper; // cannot import because Helper is package-private anyway
public class External {
    public static void main(String[] args) {
        // Helper h = new Helper(); // error: Helper is package-private, not accessible
    }
}`,
                                explanations: [
                                    "Helper has package-private class and constructor, so it is only accessible within the 'internal' package.",
                                    "In Main (same package), creating Helper is allowed.",
                                    "In External (different package), even importing Helper is not allowed because the class itself is package-private.",
                                    "The output shows the constructor and method called."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Helper created
Helping`,
                            explanations: [
                                "The constructor prints 'Helper created'.",
                                "help() prints 'Helping'.",
                                "External code cannot access Helper at all."
                            ]
                        },
                        explanations: [
                            "Shows how package-private constructors restrict instantiation to the same package.",
                            "Useful for internal utility classes."
                        ]
                    }
                ],
                commonCases: [
                    "Singleton classes with private constructors.",
                    "Factory classes that use private constructors and static factory methods.",
                    "Internal implementation classes that should not be exposed outside the package.",
                    "Abstract classes with protected constructors for subclasses only."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Trying to instantiate a class with private constructor from outside",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class Singleton {
    private Singleton() {}
}

public class Main {
    public static void main(String[] args) {
        Singleton s = new Singleton(); // error: Singleton() has private access
    }
}`,
                                explanations: [
                                    "The constructor is private, so it cannot be called from Main.",
                                    "Compile error: Singleton() has private access in Singleton."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Singleton {
    private Singleton() {}
    public static Singleton create() { return new Singleton(); }
}

public class Main {
    public static void main(String[] args) {
        Singleton s = Singleton.create();
    }
}`,
                                explanations: [
                                    "Provide a public static factory method that internally calls the private constructor.",
                                    "Now Main can obtain an instance without directly using new."
                                ]
                            }
                        ],
                        explanations: [
                            "Private constructors are used to restrict instantiation; always provide an alternative access point if needed."
                        ]
                    },
                    {
                        description: "Class with any constructor but trying to use default constructor",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class Person {
    private String name;
    public Person(String name) {
        this.name = name;
    }
}

public class Main {
    public static void main(String[] args) {
        Person p = new Person(); // error: constructor Person in class Person cannot be applied to given types
    }
}`,
                                explanations: [
                                    "A parameterized constructor is defined, so no default constructor is generated.",
                                    "Calling new Person() without arguments fails because no matching constructor exists."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Person {
    private String name;
    public Person(String name) {
        this.name = name;
    }
    public Person() {
        this("Unknown");
    }
}

public class Main {
    public static void main(String[] args) {
        Person p = new Person(); // now works
    }
}`,
                                explanations: [
                                    "Add an explicit no-arg constructor.",
                                    "It can delegate to the parameterized constructor using this(...)."
                                ]
                            }
                        ],
                        explanations: [
                            "Always define a no-arg constructor if you need to instantiate without arguments after defining other constructors."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Providing Constructors for Your Classes - https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html",
                    "Java Language Specification SE 17 - Chapter 8.8: Constructor Declarations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8",
                    "Java Language Specification SE 17 - Chapter 8.8.9: Default Constructor - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8.9",
                    "Effective Java (3rd Edition) - Item 4: Enforce noninstantiability with a private constructor - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Parameterized Constructors and Overloading",
        definitions: [
            "Parameterized constructors accept arguments to initialize object fields with specific values. Constructor overloading allows a class to have multiple constructors with different parameter lists.",
            "Parameterized constructors are declared with formal parameters and use those arguments to set instance variables. Overloaded constructors are distinguished by their signature (number, order, and types of parameters). One constructor can call another of the same class using this(...) to reuse initialization logic.",
            "A parameterized constructor lets you pass data when creating an object, like giving specific instructions to the factory. Overloading means you can have different constructors for different situations: one with no toppings, one with cheese, one with everything."
        ],
        lists: [
            {
                title: "Parameterized Constructor",
                definitions: [
                    "A parameterized constructor is a constructor that takes one or more parameters, allowing the caller to provide initial values for fields.",
                    "A parameterized constructor has a formal parameter list that specifies types and names. Inside the constructor, these parameters are used to assign values to instance fields, often with the this keyword to distinguish field from parameter.",
                    "When you want to create an object with specific data, you use a parameterized constructor. For example, new Car('Toyota', 2022) passes 'Toyota' and 2022 to set the car's model and year."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Parameterized constructor declaration and call",
                            code: `public class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
}

// Usage:
Person p = new Person("Alice", 30);`,
                            explanations: [
                                "The constructor takes a String and an int.",
                                "Parameters are assigned to instance fields using this.",
                                "The caller must provide arguments matching the parameter types and order.",
                                "This constructor ensures name and age are set at creation time."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Simple parameterized constructor",
                        codeExamples: [
                            {
                                description: "Class with parameterized constructor",
                                code: `public class Student {
    private String name;
    private int id;

    public Student(String name, int id) {
        this.name = name;
        this.id = id;
    }

    public void display() {
        System.out.println("Name: " + name + ", ID: " + id);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("Alice", 101);
        Student s2 = new Student("Bob", 102);
        s1.display();
        s2.display();
    }
}`,
                                explanations: [
                                    "Student constructor requires a String and an int.",
                                    "Each Student object is initialized with its own name and id.",
                                    "display() prints the fields.",
                                    "In main, two different students are created with different data."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Name: Alice, ID: 101
Name: Bob, ID: 102`,
                            explanations: [
                                "s1 has name='Alice', id=101.",
                                "s2 has name='Bob', id=102.",
                                "Each object retains its own field values."
                            ]
                        },
                        explanations: [
                            "Shows basic parameterized constructor usage.",
                            "Demonstrates how each object gets unique values."
                        ]
                    },
                    {
                        description: "Constructor with validation",
                        codeExamples: [
                            {
                                description: "Validation in constructor",
                                code: `public class BankAccount {
    private double balance;

    public BankAccount(double initialBalance) {
        if (initialBalance < 0) {
            throw new IllegalArgumentException("Initial balance cannot be negative");
        }
        this.balance = initialBalance;
    }

    public double getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount(100.0);
        System.out.println(acc.getBalance());
        // BankAccount bad = new BankAccount(-50); // throws exception
    }
}`,
                                explanations: [
                                    "Constructor validates that initialBalance is non-negative.",
                                    "If negative, it throws IllegalArgumentException.",
                                    "Otherwise, it assigns the value to balance.",
                                    "In main, a valid account is created; the commented line would cause an exception."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `100.0`,
                            explanations: [
                                "The valid account prints balance=100.0.",
                                "The invalid creation would stop execution with an exception message."
                            ]
                        },
                        explanations: [
                            "Illustrates validation inside constructor to enforce invariants.",
                            "Important for preventing invalid object state."
                        ]
                    }
                ],
                commonCases: [
                    "Creating objects with required data (e.g., new User(username, password)).",
                    "Ensuring all fields are initialized at creation time.",
                    "Implementing immutable classes where all fields are final and set in constructor.",
                    "Using validation to reject invalid arguments early."
                ]
            },
            {
                title: "Constructor Overloading",
                definitions: [
                    "Constructor overloading allows a class to have multiple constructors with the same name but different parameter lists, enabling object creation with different sets of initial data.",
                    "In Java, constructor overloading is a form of static polymorphism where constructors are distinguished by their signatures (number, order, and types of parameters). The compiler selects the appropriate constructor based on the arguments passed to new.",
                    "Overloading is like having different order forms for a product: one form for basic model, one for deluxe, one for custom. You fill out the form that matches what you want, and the factory produces accordingly."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Overloaded constructors with different parameter lists",
                            code: `public class Rectangle {
    private double width;
    private double height;

    public Rectangle() {              // no-arg
        this(1.0, 1.0);
    }

    public Rectangle(double side) {   // square
        this(side, side);
    }

    public Rectangle(double width, double height) { // full
        this.width = width;
        this.height = height;
    }
}`,
                            explanations: [
                                "Three constructors: no-arg, one-arg (square), two-arg (full).",
                                "No-arg delegates to two-arg with (1.0,1.0).",
                                "One-arg delegates to two-arg with (side,side).",
                                "Two-arg performs actual field assignment.",
                                "Overloading is based on parameter count and types."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Overloaded constructors with chaining",
                        codeExamples: [
                            {
                                description: "Class with multiple constructors using this()",
                                code: `public class Employee {
    private String name;
    private int id;
    private double salary;

    public Employee(String name, int id, double salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }

    public Employee(String name, int id) {
        this(name, id, 0.0); // delegates to three-arg
    }

    public Employee() {
        this("Unknown", 0, 0.0);
    }

    public void show() {
        System.out.println(name + " " + id + " " + salary);
    }
}

public class Main {
    public static void main(String[] args) {
        Employee e1 = new Employee("Alice", 1, 50000);
        Employee e2 = new Employee("Bob", 2);
        Employee e3 = new Employee();
        e1.show();
        e2.show();
        e3.show();
    }
}`,
                                explanations: [
                                    "Three overloaded constructors.",
                                    "Two-arg constructor calls three-arg with salary=0.0.",
                                    "No-arg constructor calls three-arg with defaults.",
                                    "Chaining reduces code duplication.",
                                    "In main, three different constructors are used."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice 1 50000.0
Bob 2 0.0
Unknown 0 0.0`,
                            explanations: [
                                "e1 uses full constructor: salary=50000.0.",
                                "e2 uses two-arg constructor, which sets salary=0.0.",
                                "e3 uses no-arg, with name='Unknown', id=0, salary=0.0."
                            ]
                        },
                        explanations: [
                            "Demonstrates overloaded constructors and chaining.",
                            "Shows how to provide default values conveniently."
                        ]
                    },
                    {
                        description: "Overloading with different parameter types",
                        codeExamples: [
                            {
                                description: "Constructors accepting different types",
                                code: `public class Data {
    private String value;

    public Data(int number) {
        this.value = String.valueOf(number);
    }

    public Data(double decimal) {
        this.value = String.valueOf(decimal);
    }

    public Data(String text) {
        this.value = text;
    }

    public void print() {
        System.out.println(value);
    }
}

public class Main {
    public static void main(String[] args) {
        Data d1 = new Data(10);
        Data d2 = new Data(3.14);
        Data d3 = new Data("Hello");
        d1.print();
        d2.print();
        d3.print();
    }
}`,
                                explanations: [
                                    "Three constructors with different parameter types: int, double, String.",
                                    "Each constructor converts the input to a String and stores it.",
                                    "Overloading based on parameter type.",
                                    "In main, different argument types select the appropriate constructor."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `10
3.14
Hello`,
                            explanations: [
                                "d1 constructed with int 10 -> '10'.",
                                "d2 with double 3.14 -> '3.14'.",
                                "d3 with String 'Hello' -> 'Hello'."
                            ]
                        },
                        explanations: [
                            "Shows overloading by parameter type.",
                            "Useful when different input types should be handled differently."
                        ]
                    }
                ],
                commonCases: [
                    "Providing convenience constructors with fewer parameters and defaults.",
                    "Supporting both primitive and wrapper types (e.g., int and Integer).",
                    "Creating objects from different data sources (e.g., String, File).",
                    "Implementing classes with optional fields using overloaded constructors."
                ]
            },
            {
                title: "Using this() for Constructor Chaining",
                definitions: [
                    "Constructor chaining is the practice of one constructor calling another constructor of the same class using the this() syntax, allowing reuse of initialization code.",
                    "In Java, a constructor can invoke another constructor of the same class by using this(...) as the first statement. This delegates initialization to that constructor, which may further chain. The call must be the first statement, and only one this() call is allowed per constructor.",
                    "If you have multiple constructors, one can call another to avoid repeating setup. It's like one employee saying, 'Let me ask my colleague to do the basic setup, then I'll add my part.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Constructor chaining with this()",
                            code: `public ClassName() {
    this(defaultValue); // calls another constructor
}

public ClassName(Type param) {
    // actual initialization
}`,
                            explanations: [
                                "The no-arg constructor calls the parameterized one with a default value.",
                                "The this(...) call must be the first statement in the constructor.",
                                "The called constructor performs the actual field assignments.",
                                "After the called constructor returns, the calling constructor continues (if there are statements after).",
                                "This reduces duplication."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Chaining with default values",
                        codeExamples: [
                            {
                                description: "Chaining to set defaults",
                                code: `public class Car {
    private String model;
    private int year;
    private String color;

    public Car(String model, int year, String color) {
        this.model = model;
        this.year = year;
        this.color = color;
    }

    public Car(String model, int year) {
        this(model, year, "Black"); // default color
    }

    public Car(String model) {
        this(model, 2022, "Black"); // default year and color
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
                                    "Three constructors chained to provide defaults.",
                                    "Two-arg constructor calls three-arg with color='Black'.",
                                    "One-arg constructor calls three-arg with year=2022, color='Black'.",
                                    "All paths lead to the full constructor.",
                                    "In main, different constructors are used."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Toyota 2020 Red
Honda 2021 Black
Ford 2022 Black`,
                            explanations: [
                                "c1 uses full constructor with all values.",
                                "c2 uses two-arg, so color becomes 'Black'.",
                                "c3 uses one-arg, so year=2022, color='Black'."
                            ]
                        },
                        explanations: [
                            "Demonstrates constructor chaining for default values.",
                            "Shows how to minimize duplication."
                        ]
                    }
                ],
                commonCases: [
                    "Providing multiple convenience constructors with different levels of detail.",
                    "Ensuring a single constructor performs all validation and initialization.",
                    "Implementing immutable classes with constructors that delegate to a primary constructor.",
                    "Creating builders or fluent APIs where constructors chain internally."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Ambiguous overloaded constructors with null argument",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class Ambiguous {
    public Ambiguous(String s) {}
    public Ambiguous(Integer i) {}
    public static void main(String[] args) {
        Ambiguous a = new Ambiguous(null); // error: reference to Ambiguous is ambiguous
    }
}`,
                                explanations: [
                                    "null matches both String and Integer, which are unrelated reference types.",
                                    "The compiler cannot determine which constructor to call.",
                                    "This results in a compile-time error."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Ambiguous {
    public Ambiguous(String s) {}
    public Ambiguous(Integer i) {}
    public static void main(String[] args) {
        Ambiguous a = new Ambiguous((String) null); // explicit cast
    }
}`,
                                explanations: [
                                    "Cast null to String to select the String constructor.",
                                    "This resolves ambiguity."
                                ]
                            }
                        ],
                        explanations: [
                            "Be cautious when overloading with reference types that can accept null.",
                            "Use explicit casts or avoid such overloads."
                        ]
                    },
                    {
                        description: "Missing super() call when superclass has no no-arg constructor",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    Parent(int x) {}
}
class Child extends Parent {
    Child() {
        // no explicit super(x)
    }
}`,
                                explanations: [
                                    "Parent has no no-arg constructor.",
                                    "Child constructor implicitly calls super(), which doesn't exist.",
                                    "Compile error: constructor Parent in class Parent cannot be applied to given types."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    Parent(int x) {}
}
class Child extends Parent {
    Child() {
        super(0); // explicit call to Parent(int)
    }
}`,
                                explanations: [
                                    "Child explicitly calls super(0) to invoke Parent(int).",
                                    "Now compilation succeeds."
                                ]
                            }
                        ],
                        explanations: [
                            "Always ensure superclass constructors are properly invoked, either implicitly (if no-arg exists) or explicitly with super(...)."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Providing Constructors for Your Classes - https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html",
                    "Java Language Specification SE 17 - Chapter 8.8.8: Constructor Overloading - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8.8",
                    "Java Language Specification SE 17 - Chapter 8.8.7.1: Explicit Constructor Invocations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8.7.1",
                    "Effective Java (3rd Edition) - Item 1: Consider static factory methods instead of constructors - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Constructor Chaining with super()",
        definitions: [
            "Constructor chaining with super() is the mechanism by which a subclass constructor invokes a superclass constructor to initialize the inherited part of the object.",
            "In Java, every constructor must ultimately call a superclass constructor, either implicitly (via compiler-inserted super()) or explicitly via super(...) as the first statement. This ensures that the superclass portion of the object is initialized before the subclass part.",
            "When you create an object of a subclass, the parent part of the object must be set up first. The super() call is like saying, 'First, let my parent do its initialization, then I'll do mine.'"
        ],
        lists: [
            {
                title: "Calling Superclass Constructors",
                definitions: [
                    "The super() statement is used in a subclass constructor to invoke a specific superclass constructor, passing arguments if necessary.",
                    "super(...) must be the first statement in a constructor (unless this(...) is used, which eventually leads to a super call). It calls the matching constructor of the direct superclass. If no explicit super() is given, the compiler inserts a no-arg super() call.",
                    "super(...) is like calling your parent's constructor to initialize inherited fields. You can specify which parent constructor to use by passing the right arguments."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Explicit super() call",
                            code: `public class SubClass extends SuperClass {
    public SubClass(parameters) {
        super(arguments); // must be first
        // subclass initialization
    }
}`,
                            explanations: [
                                "super(arguments) calls the superclass constructor that matches the argument types.",
                                "It must be the first statement in the subclass constructor.",
                                "If omitted, the compiler inserts super() (no args).",
                                "If the superclass has no no-arg constructor, an explicit super(...) is required."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Subclass calling parameterized superclass constructor",
                        codeExamples: [
                            {
                                description: "Inheritance chain with explicit super()",
                                code: `class Animal {
    private String species;
    Animal(String species) {
        this.species = species;
        System.out.println("Animal created: " + species);
    }
}

class Dog extends Animal {
    private String breed;
    Dog(String breed) {
        super("Canine"); // explicit super call
        this.breed = breed;
        System.out.println("Dog created: " + breed);
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog("Labrador");
    }
}`,
                                explanations: [
                                    "Animal has a parameterized constructor requiring species.",
                                    "Dog constructor must call super() with a species argument because Animal has no no-arg constructor.",
                                    "super('Canine') invokes Animal(String) and initializes species.",
                                    "After super returns, Dog's constructor sets breed and prints.",
                                    "Output shows the order: Animal constructor runs first."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Animal created: Canine
Dog created: Labrador`,
                            explanations: [
                                "First line from Animal constructor.",
                                "Second line from Dog constructor after super returns.",
                                "Demonstrates top-down initialization."
                            ]
                        },
                        explanations: [
                            "Shows explicit super() call to satisfy superclass constructor requirement.",
                            "Illustrates the order of initialization in inheritance."
                        ]
                    }
                ],
                commonCases: [
                    "Subclasses that must pass data to the superclass (e.g., id, name).",
                    "Extending classes with only parameterized constructors.",
                    "Initializing inherited fields before subclass fields."
                ]
            },
            {
                title: "Implicit super() Call",
                definitions: [
                    "If a constructor does not explicitly call this(...) or super(...), the Java compiler automatically inserts a no-argument super() call as the first statement.",
                    "The implicit super() invokes the superclass's no-arg constructor. If the superclass lacks a no-arg constructor, a compile-time error occurs. This ensures the superclass is initialized before the subclass constructor body executes.",
                    "If you don't say which parent constructor to call, Java assumes you want the no-argument one and calls it for you."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Implicit super() insertion",
                            code: `public class SubClass extends SuperClass {
    public SubClass() {
        // compiler inserts super(); here
        // subclass initialization
    }
}`,
                            explanations: [
                                "Even if no super() is written, the compiler adds it.",
                                "The superclass must have an accessible no-arg constructor.",
                                "If the superclass has no no-arg constructor, the code fails to compile."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Implicit super() with no-arg superclass constructor",
                        codeExamples: [
                            {
                                description: "Class hierarchy with default constructors",
                                code: `class Base {
    Base() {
        System.out.println("Base constructor");
    }
}

class Derived extends Base {
    Derived() {
        // implicit super() inserted here
        System.out.println("Derived constructor");
    }
}

public class Main {
    public static void main(String[] args) {
        Derived d = new Derived();
    }
}`,
                                explanations: [
                                    "Base has a no-arg constructor.",
                                    "Derived constructor does not explicitly call super(), so compiler inserts super().",
                                    "This calls Base's constructor first.",
                                    "Then Derived's constructor body executes.",
                                    "Output shows Base first, then Derived."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Base constructor
Derived constructor`,
                            explanations: [
                                "Base constructor runs due to implicit super().",
                                "Then Derived constructor body runs."
                            ]
                        },
                        explanations: [
                            "Demonstrates the automatic insertion of super().",
                            "Shows that you don't need to write super() if the superclass has a no-arg constructor."
                        ]
                    }
                ],
                commonCases: [
                    "Simple inheritance where the superclass has a no-arg constructor.",
                    "Understanding why a subclass can be instantiated without explicit super() calls.",
                    "Recognizing that adding a parameterized constructor to a superclass without a no-arg constructor breaks subclasses that relied on implicit super()."
                ]
            },
            {
                title: "Order of Initialization",
                definitions: [
                    "The order of initialization in Java when creating an object is: superclass constructor, then instance field initializers and instance initializer blocks of the current class, then the rest of the current constructor body.",
                    "The JLS specifies that when an object is created, the superclass constructor is called first (via super()), then the current class's instance variable initializers and instance initializer blocks are executed in textual order, and finally the constructor body continues after the super() call.",
                    "When you create an object, the parent's setup happens first, then any field initializers you wrote (like int x = 5) run in order, then the remaining code in your constructor."
                ],
                example: {
                    codeExamples: [
                        {
                            description: "Order of initialization example",
                            code: `class Parent {
    int a = 10;
    Parent() {
        System.out.println("Parent constructor: a=" + a);
        a = 20;
    }
}

class Child extends Parent {
    int b = a + 5; // field initializer using inherited a
    Child() {
        // implicit super() first, then field initializers, then body
        System.out.println("Child field b=" + b);
        System.out.println("Child constructor: a=" + a + ", b=" + b);
    }
}

public class Main {
    public static void main(String[] args) {
        Child c = new Child();
    }
}`,
                            explanations: [
                                "When new Child() is called, first Parent constructor runs: a initialized to 10, then prints, then a=20.",
                                "After Parent returns, Child's instance field initializer b = a + 5 executes, using a=20, so b=25.",
                                "Then Child constructor body prints b and a, b.",
                                "Output shows the sequence."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `Parent constructor: a=10
Child field b=25
Child constructor: a=20, b=25`,
                        explanations: [
                            "Parent constructor prints a=10 before changing to 20.",
                            "Child field b is computed as 20+5=25.",
                            "Child constructor prints a=20, b=25."
                        ]
                    },
                    explanations: [
                        "Illustrates the precise order: superclass constructor, field initializers, constructor body.",
                        "Important to understand when using inherited fields in initializers."
                    ]
                },
                commonCases: [
                    "Avoiding surprises when field initializers depend on superclass state.",
                    "Understanding why a field may not have the expected value if superclass constructor modifies it.",
                    "Placing initialization logic in the right place (field initializer vs constructor body)."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Calling super() after other statements",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    Parent() {}
}
class Child extends Parent {
    Child() {
        System.out.println("Before super"); // error: call to super must be first statement
        super();
    }
}`,
                                explanations: [
                                    "super() must be the first statement in a constructor.",
                                    "Any statement before it causes a compile error."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    Parent() {}
}
class Child extends Parent {
    Child() {
        super(); // first
        System.out.println("After super");
    }
}`,
                                explanations: [
                                    "Place super() as the first statement.",
                                    "Other statements can follow."
                                ]
                            }
                        ],
                        explanations: [
                            "Always put super() or this() as the first statement in a constructor."
                        ]
                    },
                    {
                        description: "Missing explicit super() when superclass has no no-arg constructor",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    Parent(int x) {}
}
class Child extends Parent {
    Child() {
        // implicit super() fails because Parent has no no-arg constructor
    }
}`,
                                explanations: [
                                    "Parent only has Parent(int).",
                                    "Child constructor does not explicitly call super(int), so compiler inserts super() which fails.",
                                    "Compile error."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    Parent(int x) {}
}
class Child extends Parent {
    Child() {
        super(0); // explicit call with argument
    }
}`,
                                explanations: [
                                    "Explicitly call super(0) to invoke Parent(int).",
                                    "Now compiles."
                                ]
                            }
                        ],
                        explanations: [
                            "Check superclass constructors and provide explicit super(...) when needed."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Using the Keyword super - https://docs.oracle.com/javase/tutorial/java/IandI/super.html",
                    "Java Language Specification SE 17 - Chapter 8.8.7.1: Explicit Constructor Invocations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8.7.1",
                    "Java Language Specification SE 17 - Chapter 12.5: Creation of New Class Instances - https://docs.oracle.com/javase/specs/jls/se17/html/jls-12.html#jls-12.5",
                    "Effective Java (3rd Edition) - Item 19: Design and document for inheritance or else prohibit it - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Advanced Constructor Topics",
        definitions: [
            "Advanced constructor topics include private constructors for singletons and utility classes, copy constructors for object cloning, and instance initializer blocks for shared initialization.",
            "Java allows constructors to be private to prevent external instantiation, enabling singleton or utility class patterns. Copy constructors accept an instance of the same class to create a copy. Instance initializer blocks (non-static) run before the constructor body and can be used for common initialization across constructors.",
            "These are special techniques: private constructors are like a secret factory only the class can use; copy constructors let you duplicate an object; instance initializer blocks are code that runs before any constructor, no matter which one is called."
        ],
        lists: [
            {
                title: "Private Constructors and Singleton Pattern",
                definitions: [
                    "A private constructor restricts object creation to within the class itself, commonly used to implement the Singleton design pattern.",
                    "A private constructor has the access modifier 'private', preventing instantiation from outside the class. The singleton pattern uses a private constructor and a static method to provide a single instance, often with lazy initialization or an enum.",
                    "If a constructor is private, no one outside the class can create an object of that class. This is useful when you want only one instance, like a single printer queue."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Private constructor for singleton",
                            code: `public class Singleton {
    private static Singleton instance;
    private Singleton() {}
    public static Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
}`,
                            explanations: [
                                "Private constructor blocks external new Singleton().",
                                "static field holds the single instance.",
                                "getInstance() lazily creates and returns the instance.",
                                "Thread-safety issues require synchronization or eager initialization."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Singleton with private constructor and eager initialization",
                        codeExamples: [
                            {
                                description: "Thread-safe singleton",
                                code: `public class Database {
    private static final Database INSTANCE = new Database();
    private Database() {
        System.out.println("Database initialized");
    }
    public static Database getInstance() {
        return INSTANCE;
    }
    public void query(String sql) {
        System.out.println("Executing: " + sql);
    }
}

public class Main {
    public static void main(String[] args) {
        Database db1 = Database.getInstance();
        Database db2 = Database.getInstance();
        db1.query("SELECT 1");
        System.out.println(db1 == db2);
    }
}`,
                                explanations: [
                                    "Eager initialization: INSTANCE is created when class is loaded, before any getInstance() call.",
                                    "Private constructor prints message when called once.",
                                    "getInstance() simply returns the pre-created instance.",
                                    "db1 and db2 are same instance, so 'true' is printed.",
                                    "Thread-safe because initialization happens at class load."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Database initialized
Executing: SELECT 1
true`,
                            explanations: [
                                "The private constructor runs during class initialization, printing the message.",
                                "db1.query executes the SQL.",
                                "db1 == db2 confirms singleton."
                            ]
                        },
                        explanations: [
                            "Demonstrates a simple thread-safe singleton using eager initialization.",
                            "Private constructor ensures only one instance."
                        ]
                    },
                    {
                        description: "Utility class with private constructor",
                        codeExamples: [
                            {
                                description: "Class with only static members",
                                code: `public final class MathUtils {
    private MathUtils() {
        throw new AssertionError("No instances allowed");
    }
    public static int add(int a, int b) {
        return a + b;
    }
}

public class Main {
    public static void main(String[] args) {
        int sum = MathUtils.add(5, 3);
        System.out.println(sum);
        // MathUtils obj = new MathUtils(); // compile error: private access
    }
}`,
                                explanations: [
                                    "MathUtils has a private constructor that throws AssertionError.",
                                    "This prevents even internal accidental instantiation.",
                                    "All methods are static, so no instance is needed.",
                                    "The commented line would not compile."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `8`,
                            explanations: [
                                "add(5,3) returns 8.",
                                "No object creation involved."
                            ]
                        },
                        explanations: [
                            "Shows the idiom for non-instantiable utility classes.",
                            "Private constructor with throw prevents any instantiation."
                        ]
                    }
                ],
                commonCases: [
                    "Implementing singletons for configuration, database connections, or caches.",
                    "Creating utility classes like java.lang.Math or java.util.Collections.",
                    "Controlling object creation through factory methods with private constructors.",
                    "Classes with only static methods that should never be instantiated."
                ]
            },
            {
                title: "Copy Constructors",
                definitions: [
                    "A copy constructor is a constructor that takes an instance of the same class and creates a new object by copying the fields from the passed object.",
                    "In Java, there is no automatic copy constructor like in C++; a copy constructor must be explicitly defined as a constructor that accepts an object of the same type. It typically performs a shallow or deep copy depending on the implementation.",
                    "A copy constructor is like a photocopy machine for objects: you give it an existing object, and it makes a new one with the same data."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Copy constructor declaration",
                            code: `public ClassName(ClassName other) {
    // copy fields from other to this
    this.field1 = other.field1;
    this.field2 = other.field2; // may need deep copy for mutable objects
}`,
                            explanations: [
                                "The parameter type is the same as the class.",
                                "Fields are copied from the source object.",
                                "For mutable fields (e.g., arrays, collections), consider creating new instances for deep copy.",
                                "The new object is independent of the original if deep copy is performed."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Copy constructor with shallow copy",
                        codeExamples: [
                            {
                                description: "Class with primitive and immutable fields",
                                code: `public class Point {
    private int x;
    private int y;
    private String label;

    public Point(int x, int y, String label) {
        this.x = x;
        this.y = y;
        this.label = label;
    }

    // Copy constructor
    public Point(Point other) {
        this(other.x, other.y, other.label);
    }

    public void display() {
        System.out.println(x + "," + y + " " + label);
    }
}

public class Main {
    public static void main(String[] args) {
        Point p1 = new Point(1, 2, "A");
        Point p2 = new Point(p1); // copy constructor
        p1.display();
        p2.display();
        System.out.println(p1 == p2); // false
    }
}`,
                                explanations: [
                                    "Point has three fields: two ints and a String (immutable).",
                                    "Copy constructor delegates to the full constructor using this(...).",
                                    "Since fields are primitives or immutable, shallow copy is safe.",
                                    "p1 and p2 are different objects, so 'false' for reference equality."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `1,2 A
1,2 A
false`,
                            explanations: [
                                "Both points have same coordinates and label.",
                                "They are separate objects, so identity comparison is false."
                            ]
                        },
                        explanations: [
                            "Shows a copy constructor using constructor chaining.",
                            "Safe for immutable fields."
                        ]
                    },
                    {
                        description: "Copy constructor with deep copy for mutable array",
                        codeExamples: [
                            {
                                description: "Class with array field",
                                code: `public class DataSet {
    private int[] values;

    public DataSet(int[] values) {
        this.values = values.clone(); // defensive copy in constructor
    }

    // Copy constructor with deep copy
    public DataSet(DataSet other) {
        this.values = other.values.clone(); // clone array
    }

    public int[] getValues() {
        return values.clone();
    }

    public void setValue(int index, int val) {
        values[index] = val;
    }
}

public class Main {
    public static void main(String[] args) {
        int[] arr = {1,2,3};
        DataSet ds1 = new DataSet(arr);
        DataSet ds2 = new DataSet(ds1); // copy constructor
        ds1.setValue(0, 99);
        System.out.println(ds1.getValues()[0]); // 99
        System.out.println(ds2.getValues()[0]); // 1 (independent)
    }
}`,
                                explanations: [
                                    "DataSet stores an int array.",
                                    "The copy constructor clones the array from the source object, ensuring deep copy.",
                                    "Modifying ds1's array does not affect ds2's array.",
                                    "Output shows independence."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `99
1`,
                            explanations: [
                                "ds1 values[0] changed to 99.",
                                "ds2 values[0] remains 1 because it has its own copy."
                            ]
                        },
                        explanations: [
                            "Demonstrates deep copy to avoid shared mutable state.",
                            "Copy constructor with defensive copying."
                        ]
                    }
                ],
                commonCases: [
                    "Creating defensive copies in getters and setters.",
                    "Cloning objects where clone() is not desired.",
                    "Creating independent copies in multi-threaded environments.",
                    "Implementing value objects that need to be duplicated safely."
                ]
            },
            {
                title: "Instance Initializer Blocks",
                definitions: [
                    "Instance initializer blocks are non-static blocks inside a class that run each time an object is created, before the constructor body.",
                    "An instance initializer block is a block of code enclosed in braces, not preceded by any keyword, placed directly in the class body. It is executed after the superclass constructor and before the current class's constructor body. Multiple blocks run in textual order.",
                    "An instance initializer block is a piece of code that runs automatically when an object is created, regardless of which constructor is used. It's like a common setup step for all constructors."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Instance initializer block",
                            code: `public class MyClass {
    {
        // instance initializer block
        // runs before constructor body, after super()
    }
}`,
                            explanations: [
                                "The block is placed directly inside the class body.",
                                "It runs each time an object is created.",
                                "Multiple blocks run in order of appearance.",
                                "They can access instance fields and methods."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Instance initializer block for common setup",
                        codeExamples: [
                            {
                                description: "Class with initializer block",
                                code: `public class Employee {
    private int id;
    private String name;
    {
        // instance initializer: assign unique id
        id = generateId();
        System.out.println("Initializer block: id set to " + id);
    }
    private static int nextId = 1;
    private static int generateId() {
        return nextId++;
    }

    public Employee(String name) {
        this.name = name;
        System.out.println("Constructor: name set to " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        Employee e1 = new Employee("Alice");
        Employee e2 = new Employee("Bob");
    }
}`,
                                explanations: [
                                    "The instance initializer block assigns id using generateId().",
                                    "It runs before the constructor body.",
                                    "In main, two Employee objects are created; initializer block runs each time.",
                                    "Output shows initializer before constructor message."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Initializer block: id set to 1
Constructor: name set to Alice
Initializer block: id set to 2
Constructor: name set to Bob`,
                            explanations: [
                                "For e1, initializer runs, id=1, then constructor sets name.",
                                "For e2, initializer runs again, id=2, then constructor sets name.",
                                "Order: initializer block before constructor body."
                            ]
                        },
                        explanations: [
                            "Shows how initializer blocks are executed for each object.",
                            "Useful for common initialization not tied to constructor parameters."
                        ]
                    },
                    {
                        description: "Multiple initializer blocks and field initializers order",
                        codeExamples: [
                            {
                                description: "Order of execution",
                                code: `public class OrderTest {
    private int a = 10;
    {
        a = 20;
        System.out.println("First initializer: a=" + a);
    }
    private int b = a + 5;
    {
        System.out.println("Second initializer: a=" + a + ", b=" + b);
    }
    public OrderTest() {
        System.out.println("Constructor: a=" + a + ", b=" + b);
    }
    public static void main(String[] args) {
        new OrderTest();
    }
}`,
                                explanations: [
                                    "Field initializer a=10 runs first.",
                                    "First instance initializer sets a=20.",
                                    "Field initializer b = a + 5 uses updated a, so b=25.",
                                    "Second initializer prints both.",
                                    "Constructor body runs last.",
                                    "Output shows the sequence."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `First initializer: a=20
Second initializer: a=20, b=25
Constructor: a=20, b=25`,
                            explanations: [
                                "a initialized to 10, then set to 20 in first initializer.",
                                "b computed as 20+5=25.",
                                "Second initializer prints a=20, b=25.",
                                "Constructor prints same values."
                            ]
                        },
                        explanations: [
                            "Demonstrates textual order of field initializers and initializer blocks.",
                            "Important for understanding initialization sequence."
                        ]
                    }
                ],
                commonCases: [
                    "Assigning unique IDs or timestamps to objects.",
                    "Common validation or setup for all constructors.",
                    "Initializing collections or arrays with default values.",
                    "In anonymous classes, where constructors cannot be defined, initializer blocks are used for initialization."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Attempting to use a private constructor from outside",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class Singleton {
    private Singleton() {}
}
public class Main {
    public static void main(String[] args) {
        Singleton s = new Singleton(); // compile error
    }
}`,
                                explanations: [
                                    "Singleton constructor is private.",
                                    "Cannot be accessed from Main."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Singleton {
    private Singleton() {}
    public static Singleton create() {
        return new Singleton();
    }
}
public class Main {
    public static void main(String[] args) {
        Singleton s = Singleton.create();
    }
}`,
                                explanations: [
                                    "Provide a static factory method to create instances."
                                ]
                            }
                        ],
                        explanations: [
                            "Private constructors require an alternative creation mechanism."
                        ]
                    },
                    {
                        description: "Shallow copy leading to shared mutable state",
                        codeExamples: [
                            {
                                description: "Incorrect: copy constructor with shallow copy of array",
                                code: `public class Data {
    private int[] arr;
    public Data(int[] arr) {
        this.arr = arr; // no clone
    }
    public Data(Data other) {
        this.arr = other.arr; // shallow copy
    }
    public void set(int i, int v) { arr[i] = v; }
    public int get(int i) { return arr[i]; }
}`,
                                explanations: [
                                    "Copy constructor just copies the array reference.",
                                    "Both original and copy share the same array.",
                                    "Modifying one affects the other."
                                ]
                            },
                            {
                                description: "Correct: deep copy",
                                code: `public class Data {
    private int[] arr;
    public Data(int[] arr) {
        this.arr = arr.clone();
    }
    public Data(Data other) {
        this.arr = other.arr.clone();
    }
    public void set(int i, int v) { arr[i] = v; }
    public int get(int i) { return arr[i]; }
}`,
                                explanations: [
                                    "Clone the array in both constructors and copy constructor.",
                                    "Each object has its own array."
                                ]
                            }
                        ],
                        explanations: [
                            "Always deep copy mutable fields in copy constructors."
                        ]
                    },
                    {
                        description: "Recursive constructor chaining causing StackOverflowError",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class A {
    A() {
        this(); // recursive call
    }
}`,
                                explanations: [
                                    "Constructor calls itself directly, causing infinite recursion.",
                                    "At runtime, StackOverflowError."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class A {
    A() {
        this(0); // calls another constructor
    }
    A(int x) {
        // initialization
    }
}`,
                                explanations: [
                                    "Call a different constructor to break recursion."
                                ]
                            }
                        ],
                        explanations: [
                            "Ensure constructor chaining is acyclic."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Initializing Fields - https://docs.oracle.com/javase/tutorial/java/javaOO/initial.html",
                    "Java Language Specification SE 17 - Chapter 8.6: Instance Initializers - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.6",
                    "Java Language Specification SE 17 - Chapter 8.8.10: Preventing Instantiation of a Class - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8.10",
                    "Effective Java (3rd Edition) - Item 3: Enforce the singleton property with a private constructor or an enum type - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Effective Java (3rd Edition) - Item 13: Override clone judiciously - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    }
]/*[
    {
        title: 'What is a Constructor in Java?',
        definitions: [
            `Java constructor is a special method used to initialize objects when they are created.`,
            `It initializes the object's state, allocates memory for its attributes, and must have the exact same name as the class.`,
            `Constructors do not have return types, not even void.`
        ],
        example: {
            codeExamples: [
                {
                    description: 'Syntax',
                    code: `class ClassName {
    dataType variableName;

    ClassName() {
        variableName = value;
    }
}`
                },{
                    description: 'Car.java',
                    code: `class Car {
    String model;

    Car() { // Constructor
        model = "Default Model";
    }
}`, explanations: [
        `Same name as the class.`,
        `No return type (not even void).`,
        `Runs automatically when you use new. `
    ]
                        },{
                            description: 'Main.java',
                            code: `class Main {
    public static void main(String[] args) {
        Car c1 = new Car();
        System.out.println(c1.model);
    }
}`
                        }
                    ], outputExample: {outputCode: 'Default Model'}
                }
            }, {
                title: 'Types of Constructors',
                lists: [
                {
                    title: 'Default Constructor',
                    definition: `Provided automatically by Java if no constructors are defined.`,
                    example: {
                        codeExamples: [
                            {
                                description: 'Car.java',
                                code: `class Car {
    Car() { // Constructor
        // No constructor defined → compiler adds default constructor
    }
}`
                            }, {
                                description: 'Main.java',
                                code: `class Main {
    public static void main(String[] args) {
        Car c1 = new Car();       // default constructor
    }
}`
                            }
                        ], 
                        explanation: `Initializes fields to default values (e.g., 0, null, false).`
                    }
                }, {
                    title: 'No-Argument Constructor',
                    definition: `Constructor with no parameters, usually for default initialization.`,
                    example: {
                        codeExamples: [
                            {
                                description: 'Car.java',
                                code: `class Car {
    Car() { // Constructor
        System.out.println("Toyota");
    }
}`
                            }, {
                                description: 'Main.java',
                                code: `class Main {
    public static void main(String[] args) {
        Car c1 = new Car();       // default constructor
    }
}`
                            }
                        ], 
                        outputExample: {outputCode: 'Toyota'},
                        explanation: `Creates objects with preset default values.`
                    }
                }, {
                    title: 'Parameterized Constructor',
                    definition: `Takes arguments to initialize object fields.`,
                    example: {
                        codeExamples: [
                            {
                                description: 'Car.java',
                                code: `class Car {
    String brand;

    Car(String b) { // Constructor
        brand = b;
    }
}`
                            }, {
                                description: 'Main.java',
                                code: `class Main {
    public static void main(String[] args) {
        Car c1 = new Car("Honda");       // default constructor
        System.out.println(c1.brand);
    }
}`
                            }
                        ], 
                        outputExample: {outputCode: 'Honda'},
                        explanation: `Allows creating objects with custom values at creation time.`
                    }
                }
            ]
    }
]*/

