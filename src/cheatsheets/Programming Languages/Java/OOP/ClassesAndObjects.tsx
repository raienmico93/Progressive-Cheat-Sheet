import { type Components } from "../../../../components/Documentation"

export const JavaClassesAndObjects: Components[] = [
    {
        title: "Java Classes and Objects",
        definitions: [
            "The foundational constructs of Java's object-oriented programming model, where a class serves as a blueprint and an object is a runtime instance of that blueprint.",
            "A class is a reference type declared with the `class` keyword that encapsulates fields and methods, while an object is an instance of a class created via the `new` operator, occupying heap memory and accessed through a reference variable[citation:4][citation:5].",
            "A class is like a cookie cutter — it defines the shape. An object is the actual cookie made from that cutter. You can make many cookies (objects) from one cutter (class), and each cookie can have its own decorations (data)."
        ],
        lists: [
            {
                title: "Class Definition",
                definitions: [
                    "A class declaration serves as the blueprint or template that specifies the structure and behavior of objects.",
                    "A class declaration (JLS §8.1) introduces a reference type with a body containing field declarations, method declarations, and other members; it may include modifiers, type parameters, and an extends clause[citation:1][citation:7].",
                    "Writing a class is like drawing a plan for a house — it describes what the house will have (rooms, doors) and what you can do in it, but it's not an actual house until you build one."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of a class declaration",
                                    code: `[modifiers] class ClassName [extends Superclass] [implements Interfaces] {
    // field declarations
    // constructor declarations
    // method declarations
}`,
                                    explanations: [
                                        "`modifiers` include access modifiers (public, private, protected) and other modifiers (final, abstract)[citation:1].",
                                        "`class` is the keyword that declares a class.",
                                        "`ClassName` must match the filename if the class is public[citation:8].",
                                        "The body `{ }` contains members: fields, constructors, and methods[citation:7]."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "A simple class definition",
                                codeExamples: [
                                    {
                                        description: "Complete program defining and using a Book class",
                                        code: `public class Book {
    // Fields (attributes)
    String title;
    String author;
    int pages;
    boolean available;
    
    // Method (behavior)
    void displayInfo() {
        System.out.println("Title: " + title);
        System.out.println("Author: " + author);
        System.out.println("Pages: " + pages);
        System.out.println("Available: " + available);
    }
    
    public static void main(String[] args) {
        // Create an object using the class as blueprint
        Book myBook = new Book();\n
        myBook.title = "Effective Java";
        myBook.author = "Joshua Bloch";
        myBook.pages = 400;
        myBook.available = true;
        
        myBook.displayInfo();
    }
}`,
                                        explanations: [
                                            "Line 1: `public class Book` declares a public class named Book.",
                                            "Lines 3-6: Four fields define the data each Book object will hold.",
                                            "Lines 9-14: `displayInfo()` is an instance method that prints the object's state[citation:4].",
                                            "Line 18: `new Book()` creates an object from the class blueprint[citation:5].",
                                            "Lines 19-22: Fields are assigned values for this specific object.",
                                            "Line 24: The method is called on the object."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Title: Effective Java
Author: Joshua Bloch
Pages: 400
Available: true`,
                                    explanations: [
                                        "The object `myBook` holds the values assigned to its fields.",
                                        "`displayInfo()` reads those field values and prints them.",
                                        "Output confirms the class defined the structure and the object held specific data."
                                    ]
                                },
                                explanations: [
                                    "The class defines what a Book is (fields and methods).",
                                    "The object is a specific Book with its own values.",
                                    "Methods operate on the object's own data when called via the reference."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Modeling domain entities in business applications (Customer, Order, Product).",
                            "Defining data structures for algorithms (Node for linked lists, Tree for BSTs).",
                            "Creating UI components in desktop applications (Button, Panel, Window).",
                            "Representing records in database-mapped applications (Employee, Invoice)."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Classes and Objects - https://docs.oracle.com/javase/tutorial/java/javaOO/classes.html",
                            "Java Language Specification §8.1: Class Declarations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html"
                        ]
                    }
                ]
            },
            {
                title: "Object Creation",
                definitions: [
                    "The process of instantiating a class using the `new` keyword, which allocates memory on the heap and invokes a constructor.",
                    "Object creation via the `new` operator (JLS §15.9) allocates memory for a new object, initializes fields to default values, invokes the specified constructor, and returns a reference to the new object[citation:5][citation:11].",
                    "Building an actual object from the class blueprint. When you use `new`, Java reserves memory, sets up the object, and gives you back a reference so you can use it."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of object creation",
                                    code: `ClassName variableName = new ClassName(arguments);`,
                                    explanations: [
                                        "`ClassName` on the left declares the reference variable type.",
                                        "`variableName` is the name of the reference variable.",
                                        "`new` is the operator that creates the object[citation:5].",
                                        "`ClassName(arguments)` is the constructor call that initializes the object.",
                                        "The reference to the new object is assigned to the variable."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Object creation with different constructors",
                                codeExamples: [
                                    {
                                        description: "Demonstrating default and parameterized construction",
                                        code: `public class Student {
    String name;
    int id;
    double gpa;
    
    // No-arg constructor
    public Student() {
        this.name = "Unknown";
        this.id = 0;
        this.gpa = 0.0;
    }
    
    // Parameterized constructor
    public Student(String name, int id, double gpa) {
        this.name = name;
        this.id = id;
        this.gpa = gpa;
    }
    
    void display() {
        System.out.println(name + " (ID: " + id + ", GPA: " + gpa + ")");
    }
    
    public static void main(String[] args) {
        // Using no-arg constructor
        Student s1 = new Student();
        s1.display();
        
        // Using parameterized constructor
        Student s2 = new Student("Alice", 101, 3.8);
        s2.display();
    }
}`,
                                        explanations: [
                                            "Lines 3-5: Three instance fields.",
                                            "Lines 8-12: No-arg constructor initializes fields to defaults[citation:10].",
                                            "Lines 15-19: Parameterized constructor uses `this` to distinguish fields from parameters[citation:8].",
                                            "Line 27: `new Student()` invokes the no-arg constructor.",
                                            "Line 31: `new Student(\"Alice\", 101, 3.8)` invokes the parameterized constructor."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Unknown (ID: 0, GPA: 0.0)
Alice (ID: 101, GPA: 3.8)`,
                                    explanations: [
                                        "The no-arg constructor set defaults: name=\"Unknown\", id=0, gpa=0.0.",
                                        "The parameterized constructor set the values passed as arguments.",
                                        "Output confirms both constructors produced correctly initialized objects."
                                    ]
                                },
                                explanations: [
                                    "The `new` operator creates a Student object and invokes the matching constructor.",
                                    "Each object gets its own copy of instance fields.",
                                    "Constructors ensure objects start in a valid state."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating DTO objects when receiving data from APIs or databases.",
                            "Instantiating service classes in dependency injection frameworks.",
                            "Building UI components dynamically at runtime.",
                            "Creating temporary objects for computations or transformations."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Creating Objects - https://docs.oracle.com/javase/tutorial/java/javaOO/objectcreation.html",
                            "Java Language Specification §15.9: Class Instance Creation Expressions - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html"
                        ]
                    }
                ]
            },
            {
                title: "Object References",
                definitions: [
                    "Variables that hold the memory address of an object, allowing access to its members through dot notation.",
                    "A reference variable (JLS §4.12.2) is a variable of a class type that stores a reference to an object on the heap; multiple reference variables can point to the same object[citation:5][citation:11].",
                    "A reference is like a remote control pointed at a TV. The TV is the object; the remote (reference) lets you control it. You can have multiple remotes pointed at the same TV."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Declaration and assignment of reference variables",
                                    code: `// Declare a reference variable (no object created yet)
ClassName ref;

// Create an object and assign its reference
ref = new ClassName();

// Access members through the reference
ref.fieldName = value;
ref.methodName();`,
                                    explanations: [
                                        "The declaration `ClassName ref;` creates a reference variable but no object[citation:11].",
                                        "The assignment `ref = new ClassName();` creates an object and stores its reference.",
                                        "Members are accessed using `ref.fieldName` or `ref.methodName()`[citation:4]."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Reference sharing and aliasing",
                                codeExamples: [
                                    {
                                        description: "Demonstrating that references point to the same object",
                                        code: `public class ReferenceDemo {
    int value;
    
    void setValue(int v) {
        value = v;
    }
    
    public static void main(String[] args) {
        // Create one object
        ReferenceDemo obj1 = new ReferenceDemo();
        obj1.setValue(10);
        
        // Assign the reference to another variable
        ReferenceDemo obj2 = obj1;  // obj2 points to the same object
        
        // Modify through obj2
        obj2.setValue(20);
        
        // Both see the change because they reference the same object
        System.out.println("obj1.value: " + obj1.value);
        System.out.println("obj2.value: " + obj2.value);
        
        // Create a separate object
        ReferenceDemo obj3 = new ReferenceDemo();
        obj3.setValue(30);
        
        System.out.println("obj3.value: " + obj3.value);
        System.out.println("obj1 == obj2: " + (obj1 == obj2));
        System.out.println("obj1 == obj3: " + (obj1 == obj3));
    }
}`,
                                        explanations: [
                                            "Lines 8-9: One object is created and its value set to 10.",
                                            "Line 12: `obj2 = obj1` copies the reference, so both point to the same object[citation:11].",
                                            "Line 15: Modifying through `obj2` changes the shared object's value to 20.",
                                            "Lines 18-19: Both references see the same value.",
                                            "Line 22: A new, separate object is created.",
                                            "Lines 25-26: Reference comparison shows `obj1` and `obj2` are the same object, while `obj1` and `obj3` are different."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `obj1.value: 20
obj2.value: 20
obj3.value: 30
obj1 == obj2: true
obj1 == obj3: false`,
                                    explanations: [
                                        "obj1 and obj2 point to the same object, so both show 20.",
                                        "obj3 points to a separate object with value 30.",
                                        "`==` returns true for obj1 and obj2 (same reference).",
                                        "`==` returns false for obj1 and obj3 (different objects).",
                                        "Output confirms reference semantics."
                                    ]
                                },
                                explanations: [
                                    "Reference assignment copies the address, not the object.",
                                    "Multiple references to the same object share state.",
                                    "`==` compares references, not content."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Passing objects to methods, where the method can modify the original object[citation:10].",
                            "Storing objects in collections, where the collection holds references.",
                            "Implementing linked data structures (linked lists, trees) where nodes reference other nodes.",
                            "Managing object lifecycles in frameworks (e.g., Spring beans are references)."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Variables - https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html",
                            "Oracle Java Tutorials: Creating Objects - https://docs.oracle.com/javase/tutorial/java/javaOO/objectcreation.html"
                        ]
                    }
                ]
            },
            {
                title: "Fields (Attributes/Variables)",
                definitions: [
                    "Data variables defined within a class that represent the properties or state of objects created from that class.",
                    "Fields (JLS §8.3) are variables declared within a class body but outside any method, constructor, or initializer block; instance fields are non-static and unique to each object, while static fields belong to the class itself[citation:3][citation:9].",
                    "Fields are the data an object holds. If a class is a blueprint for a car, the fields are things like color, speed, and fuel level."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Field declaration syntax",
                                    code: `[accessModifier] [static] [final] dataType fieldName [= initializer];`,
                                    explanations: [
                                        "`accessModifier` controls visibility (private, public, protected, package-private).",
                                        "`static` makes the field belong to the class rather than instances[citation:3].",
                                        "`final` makes the field a constant that cannot be reassigned.",
                                        "`dataType` is the type of value the field holds.",
                                        "`fieldName` is the identifier for the field.",
                                        "The initializer is optional; fields have default values if not initialized[citation:10]."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Instance fields with default initialization",
                                codeExamples: [
                                    {
                                        description: "Demonstrating field defaults and explicit initialization",
                                        code: `public class FieldDemo {
    // Instance fields with default values (not explicitly initialized)
    int intField;        // default 0
    double doubleField;  // default 0.0
    boolean boolField;   // default false
    String stringField;  // default null
    
    // Static field with explicit initializer
    static int objectCount = 0;
    
    // Final field
    final int id;
    
    public FieldDemo() {
        id = ++objectCount;  // assign final field once
    }
    
    void display() {
        System.out.println("intField: " + intField);
        System.out.println("doubleField: " + doubleField);
        System.out.println("boolField: " + boolField);
        System.out.println("stringField: " + stringField);
        System.out.println("id: " + id);
        System.out.println("objectCount: " + objectCount);
    }
    
    public static void main(String[] args) {
        FieldDemo obj1 = new FieldDemo();
        obj1.display();
        System.out.println("---");
        
        FieldDemo obj2 = new FieldDemo();
        obj2.display();
    }
}`,
                                        explanations: [
                                            "Lines 3-6: Instance fields without initializers get default values[citation:10].",
                                            "Line 9: `objectCount` is a static field shared by all instances[citation:3].",
                                            "Line 12: `id` is a final field assigned in the constructor.",
                                            "Line 15: Each construction increments the shared counter and assigns a unique id.",
                                            "Lines 18-23: `display()` prints all field values for the object.",
                                            "Lines 27-28: First object created; id=1.",
                                            "Lines 31-32: Second object created; id=2."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `intField: 0
doubleField: 0.0
boolField: false
stringField: null
id: 1
objectCount: 2
---
intField: 0
doubleField: 0.0
boolField: false
stringField: null
id: 2
objectCount: 2`,
                                    explanations: [
                                        "Default values are confirmed for uninitialized fields.",
                                        "The first object received id=1; the second received id=2.",
                                        "objectCount is 2 for both objects because it's static and shared.",
                                        "Output confirms instance vs. static field behavior."
                                    ]
                                },
                                explanations: [
                                    "Fields without initializers receive default values based on type.",
                                    "Final fields are assigned once, typically in the constructor.",
                                    "Static fields are shared; instance fields are unique per object."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Modeling entity attributes in business applications (Customer.name, Account.balance).",
                            "Tracking counters or shared configuration with static fields.",
                            "Defining constants with static final fields.",
                            "Storing computed values or cached results in instance fields."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Variables - https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html",
                            "Java Language Specification §8.3: Field Declarations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html"
                        ]
                    }
                ]
            },
            {
                title: "Methods",
                definitions: [
                    "Functions defined within a class that describe the actions or behaviors an object can perform.",
                    "Methods (JLS §8.4) are members of a class declared with a return type, name, parameter list, and body; instance methods operate on the specific object they are invoked on, while static methods belong to the class[citation:4][citation:9].",
                    "Methods are the things an object can do. If a class is a blueprint for a dog, methods might be bark(), eat(), and sleep()."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Method declaration syntax",
                                    code: `[accessModifier] [static] returnType methodName(parameters) {
    // method body
    return value; // if returnType is not void
}`,
                                    explanations: [
                                        "`accessModifier` controls visibility.",
                                        "`static` makes the method a class method[citation:4].",
                                        "`returnType` is the type of value returned or `void` if none.",
                                        "`methodName` is the identifier following camelCase convention.",
                                        "`parameters` are inputs the method accepts.",
                                        "The body contains the executable statements."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Instance and static methods",
                                codeExamples: [
                                    {
                                        description: "Demonstrating both types of methods",
                                        code: `public class Calculator {
    // Instance field
    private int memory;
    
    // Instance method: operates on this specific object
    public void addToMemory(int value) {
        memory += value;
        System.out.println("Memory now: " + memory);
    }
    
    public int getMemory() {
        return memory;
    }
    
    // Static method: belongs to the class
    public static int add(int a, int b) {
        return a + b;
    }
    
    public static int multiply(int a, int b) {
        return a * b;
    }
    
    public static void main(String[] args) {
        // Call static methods via class name
        System.out.println("Static add: " + Calculator.add(5, 3));
        System.out.println("Static multiply: " + Calculator.multiply(4, 7));
        
        // Create objects for instance methods
        Calculator calc1 = new Calculator();
        Calculator calc2 = new Calculator();
        
        calc1.addToMemory(10);
        calc1.addToMemory(5);
        
        calc2.addToMemory(100);
        
        System.out.println("calc1 memory: " + calc1.getMemory());
        System.out.println("calc2 memory: " + calc2.getMemory());
    }
}`,
                                        explanations: [
                                            "Line 3: `memory` is an instance field unique to each Calculator.",
                                            "Lines 6-9: `addToMemory` modifies this object's memory field.",
                                            "Line 12: `getMemory` reads this object's memory.",
                                            "Lines 15-17: `add` is static and operates only on parameters[citation:4].",
                                            "Lines 19-21: `multiply` is static.",
                                            "Line 25: Static methods called via class name.",
                                            "Lines 28-29: Two separate Calculator objects created.",
                                            "Lines 31-32: calc1's memory modified independently.",
                                            "Line 34: calc2's memory modified separately."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Static add: 8
Static multiply: 28
Memory now: 10
Memory now: 15
Memory now: 100
calc1 memory: 15
calc2 memory: 100`,
                                    explanations: [
                                        "Static methods work without any object.",
                                        "calc1 accumulates 10 then 5, resulting in 15.",
                                        "calc2 has its own memory starting at 0, then 100.",
                                        "Each object's instance field is independent.",
                                        "Output confirms instance methods operate on specific objects."
                                    ]
                                },
                                explanations: [
                                    "Static methods are utility functions that don't depend on object state.",
                                    "Instance methods operate on the specific object they're called on.",
                                    "Each object has its own copy of instance fields."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Business logic methods that compute values based on object state (calculateTotal, applyDiscount).",
                            "Utility methods with static (Math.max, Arrays.sort).",
                            "Accessor and mutator methods for encapsulation (getName, setName)[citation:5].",
                            "Behavior methods that change object state (deposit, withdraw)."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Defining Methods - https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html",
                            "Java Language Specification §8.4: Method Declarations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html"
                        ]
                    }
                ]
            },
            {
                title: "Constructors",
                definitions: [
                    "Special methods invoked automatically during object creation to initialize the object's fields.",
                    "A constructor (JLS §8.8) is a special member of a class with the same name as the class and no return type; it is invoked by the `new` operator to initialize the new object[citation:4][citation:10].",
                    "A constructor is like a setup routine that runs automatically when you create an object. It puts the object into a valid starting state."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Constructor declaration syntax",
                                    code: `[accessModifier] ClassName(parameters) {
    // initialization statements
}`,
                                    explanations: [
                                        "The constructor name must exactly match the class name[citation:4].",
                                        "Constructors have no return type (not even void).",
                                        "`parameters` provide values for initializing fields.",
                                        "The body contains initialization logic."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Constructor overloading",
                                codeExamples: [
                                    {
                                        description: "Demonstrating multiple constructors",
                                        code: `public class Rectangle {
    double width;
    double height;
    
    // No-arg constructor
    public Rectangle() {
        this(1.0, 1.0);  // calls the two-arg constructor
    }
    
    // One-arg constructor
    public Rectangle(double side) {
        this(side, side);  // calls the two-arg constructor
    }
    
    // Two-arg constructor
    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }
    
    double area() {
        return width * height;
    }
    
    public static void main(String[] args) {
        Rectangle r1 = new Rectangle();
        Rectangle r2 = new Rectangle(5.0);
        Rectangle r3 = new Rectangle(3.0, 4.0);
        
        System.out.println("r1 area: " + r1.area());
        System.out.println("r2 area: " + r2.area());
        System.out.println("r3 area: " + r3.area());
    }
}`,
                                        explanations: [
                                            "Lines 3-4: Two instance fields.",
                                            "Lines 7-9: No-arg constructor delegates to two-arg with defaults.",
                                            "Lines 12-14: One-arg constructor delegates for a square.",
                                            "Lines 17-20: Two-arg constructor assigns both fields.",
                                            "Line 24: `area()` computes width * height.",
                                            "Lines 27-29: Three objects created with different constructors.",
                                            "Lines 31-33: Each object's area computed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `r1 area: 1.0
r2 area: 25.0
r3 area: 12.0`,
                                    explanations: [
                                        "r1 uses defaults 1.0 x 1.0 = 1.0.",
                                        "r2 uses 5.0 x 5.0 = 25.0.",
                                        "r3 uses 3.0 x 4.0 = 12.0.",
                                        "Output confirms constructor overloading works correctly."
                                    ]
                                },
                                explanations: [
                                    "Constructor overloading provides multiple ways to create objects.",
                                    "`this()` delegates to another constructor to avoid duplication.",
                                    "The no-arg constructor is only available if explicitly defined or no constructors are defined."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating objects with required vs. optional parameters (full constructor and simplified constructor).",
                            "Validating input in constructors to prevent invalid objects.",
                            "Deep copying objects by constructing a new object from an existing one.",
                            "Initializing complex objects with computed values."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Providing Constructors for Your Classes - https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html",
                            "Java Language Specification §8.8: Constructor Declarations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html"
                        ]
                    }
                ]
            },
            {
                title: "Object State",
                definitions: [
                    "The current values stored in an object's instance fields at any given moment.",
                    "Object state refers to the combination of all instance field values of an object at a point in time; it is manipulated through instance methods and persists as long as the object exists[citation:5].",
                    "The state of an object is its current data — like the score in a game, the fuel level in a car, or the balance in a bank account."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "State is stored in fields and accessed through methods",
                                    code: `class ObjectName {
    // Fields define what state can exist
    dataType field1;
    dataType field2;
    
    // Methods can read or modify state
    void modifyState(dataType newValue) {
        field1 = newValue;  // changes state
    }
    
    dataType readState() {
        return field1;  // reads state
    }
}`,
                                    explanations: [
                                        "Fields define the possible state dimensions.",
                                        "Mutator methods change the state.",
                                        "Accessor methods read the state.",
                                        "Each object has its own state."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Tracking object state changes",
                                codeExamples: [
                                    {
                                        description: "Demonstrating state changes over time",
                                        code: `public class BankAccount {
    private double balance;
    private String owner;
    
    public BankAccount(String owner, double initialBalance) {
        this.owner = owner;
        this.balance = initialBalance;
    }
    
    public void deposit(double amount) {
        balance += amount;
        System.out.println("Deposited " + amount + ". New balance: " + balance);
    }
    
    public void withdraw(double amount) {
        if (amount <= balance) {
            balance -= amount;
            System.out.println("Withdrew " + amount + ". New balance: " + balance);
        } else {
            System.out.println("Insufficient funds for withdrawal of " + amount);
        }
    }
    
    public double getBalance() {
        return balance;
    }
    
    public static void main(String[] args) {
        BankAccount account = new BankAccount("Alice", 1000.0);
        System.out.println("Initial balance: " + account.getBalance());
        
        account.deposit(500.0);
        account.withdraw(200.0);
        account.withdraw(2000.0);
        
        System.out.println("Final balance: " + account.getBalance());
    }
}`,
                                        explanations: [
                                            "Line 3: `balance` field holds the account's state.",
                                            "Lines 6-8: Constructor sets initial state.",
                                            "Lines 11-13: `deposit` changes state by increasing balance.",
                                            "Lines 15-22: `withdraw` changes state if sufficient funds exist.",
                                            "Line 24: `getBalance` reads current state.",
                                            "Line 28: Initial state set to 1000.0.",
                                            "Lines 30-32: State changes through method calls."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Initial balance: 1000.0
Deposited 500.0. New balance: 1500.0
Withdrew 200.0. New balance: 1300.0
Insufficient funds for withdrawal of 2000.0
Final balance: 1300.0`,
                                    explanations: [
                                        "Initial state: balance = 1000.0.",
                                        "After deposit: balance = 1500.0.",
                                        "After withdrawal: balance = 1300.0.",
                                        "Second withdrawal fails due to insufficient funds; state unchanged.",
                                        "Final balance confirms state changes were tracked correctly."
                                    ]
                                },
                                explanations: [
                                    "Object state evolves as methods are called.",
                                    "Validation in methods prevents invalid state transitions.",
                                    "The object's state persists between method calls."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Tracking user session state in web applications.",
                            "Managing game character state (health, position, inventory).",
                            "Maintaining shopping cart contents in e-commerce.",
                            "Monitoring device state in IoT applications (temperature, status)."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Object-Oriented Programming Concepts - https://docs.oracle.com/javase/tutorial/java/concepts/"
                        ]
                    }
                ]
            },
            {
                title: "Object Behavior",
                definitions: [
                    "The actions an object can perform, determined by the methods defined in its class.",
                    "Object behavior refers to the set of instance methods that can be invoked on an object; these methods define what the object can do and how it responds to messages[citation:4][citation:5].",
                    "Behavior is what an object can do — like a dog's bark() method or a car's drive() method."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Behavior is defined by methods",
                                    code: `class ObjectName {
    // Fields define state
    dataType field;
    
    // Methods define behavior
    returnType action(parameters) {
        // behavior logic
    }
}

// Behavior is invoked through the object
ObjectName obj = new ObjectName();
obj.action(arguments);`,
                                    explanations: [
                                        "Methods define what the object can do.",
                                        "Behavior is invoked via dot notation on an object reference[citation:4].",
                                        "Methods can read or modify the object's state."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Object behavior with state changes",
                                codeExamples: [
                                    {
                                        description: "A Light switch demonstrating behavior",
                                        code: `public class Light {
    private boolean isOn;
    private int brightness;
    
    public Light() {
        this.isOn = false;
        this.brightness = 50;
    }
    
    // Behavior: turn on
    public void turnOn() {
        isOn = true;
        System.out.println("Light is ON at brightness " + brightness);
    }
    
    // Behavior: turn off
    public void turnOff() {
        isOn = false;
        System.out.println("Light is OFF");
    }
    
    // Behavior: adjust brightness
    public void setBrightness(int level) {
        if (level >= 0 && level <= 100) {
            brightness = level;
            System.out.println("Brightness set to " + brightness);
        } else {
            System.out.println("Invalid brightness: " + level);
        }
    }
    
    // Behavior: check status
    public String status() {
        return isOn ? "ON at " + brightness : "OFF";
    }
    
    public static void main(String[] args) {
        Light lamp = new Light();
        System.out.println("Initial: " + lamp.status());    // Initial: OFF
        
        lamp.turnOn();               // Light is ON at brightness 50
        lamp.setBrightness(75);      // Brightness set to 75
        lamp.setBrightness(150);     // Invalid brightness: 150
        lamp.turnOff();              // Light is OFF
        
        System.out.println("Final: " + lamp.status());      // Final: OFF
    }
}`,
                                        explanations: [
                                            "Lines 3-4: Fields define state (isOn, brightness).",
                                            "Lines 8-11: `turnOn` is a behavior that changes state.",
                                            "Lines 14-17: `turnOff` is another behavior.",
                                            "Lines 20-27: `setBrightness` validates input before changing state.",
                                            "Lines 30-32: `status` reads state and returns a description.",
                                            "Lines 35-41: Behaviors are invoked on the lamp object."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Initial: OFF
Light is ON at brightness 50
Brightness set to 75
Invalid brightness: 150
Light is OFF
Final: OFF`,
                                    explanations: [
                                        "Initial state is OFF.",
                                        "turnOn() changes state and prints confirmation.",
                                        "setBrightness(75) succeeds; setBrightness(150) fails validation.",
                                        "turnOff() changes state back to OFF.",
                                        "Final status confirms state after all behaviors."
                                    ]
                                },
                                explanations: [
                                    "Behaviors (methods) define what the object can do.",
                                    "Some behaviors modify state; others just report it.",
                                    "Validation in behaviors prevents invalid state."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Service methods in business logic layers (processOrder, calculateTax).",
                            "UI event handlers in graphical applications (onClick, onHover).",
                            "Data access methods in repository classes (save, findById).",
                            "Utility methods in helper classes (formatDate, validateEmail)."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Defining Methods - https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html",
                            "Oracle Java Tutorials: Object-Oriented Programming Concepts - https://docs.oracle.com/javase/tutorial/java/concepts/"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
                title: 'What is a Class?',
                definitions: [
                    <span>A <strong>class</strong> in Java is a <u>blueprint or template</u> for creating objects.</span>,
                    <span>It defines fields (variables) and methods (functions) that describe an object’s properties and behaviors.</span>
                ], 
                lists: [
                {
                    title: 'Class Attributes',
                    definitions: [
                        <span><strong>Attributes</strong> also called fields or variables.</span>,
                        <span>They are variables defined inside a class but <strong>outside methods</strong>.</span>,
                        <span>They represent the <strong>state or properties</strong> of objects.</span>,
                    ],
                    example: {
                        codeExamples: [
                            {
                                description: 'Syntax',
                                code: `class ClassName {
    dataType variableName;
}\n\n`
                            }, {
                                description: 'Usage',
                                code: `class Car {
    String brand; 
    int year; 
}`
                            }
                        ],
                        explanations: [
    `brand and year are attributes of the Car class.`,
    `Each object created from Car has its own brand and year values.`,
]
                    }
                }, {
                    title: 'Class Methods',
                    definitions: [
                        <span>They are functions declared <strong>inside a class</strong>. </span>,
                        <span>They represent the <strong>behavior</strong> of a class.</span>,
                    ],
                    example: {
                        codeExamples: [
                            {
                                description: 'Syntax',
                                code: `class ClassName {
    dataType functionName() {
        // method body;
    }
}`,
                            }, {
                                description: 'Usage',
                                code: `class Car {
    void displayInfo() {
        System.out.println(brand + " - " + year);
    }
}`,
                            }
                        ], explanations: [
                            `displayInfo() is a method that prints the attributes of a Car.`, 
                            `Methods usually act on the class’s attributes.`,
                            `A class does not hold actual data until an object is created.`
                        ]
                    }
                }
            ]
            }, {
                title: 'What is an Object?',
                definition: <span>An <strong>object</strong> is an instance of a class. it has its own values for the fields and can use the class’s methods.</span>,
                example: {
                    codeExample: {
                        code: `public class Main {
    public static void main(String[] args) {
        Car myCar = new Car();      // Create an Object

        myCar.brand = "Toyota";     // It assigns a value to the attribute
        myCar.year = 2022;
        myCar.displayInfo();        // Calls the method
    }
}`
                    },
                    outputExample: {outputCode: 'Toyota - 2022'},
                    explanations: [
                        `new Car() creates an object in heap memory.`,
                        `Each object has its own copies of the fields.`
                    ]
                }
            }
]*/
