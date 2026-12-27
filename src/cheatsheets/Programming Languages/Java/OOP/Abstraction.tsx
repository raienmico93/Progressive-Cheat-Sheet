import { type Components } from "../../../../components/Documentation"

export const JavaAbstraction: Components[] = [
    {
        title: "Java Abstraction",
        definitions: [
            "Abstraction is the process of hiding implementation details and exposing only essential features of an object or system, focusing on what an object does rather than how it does it.",
            "In Java, abstraction is achieved through abstract classes and interfaces. Abstract classes can contain abstract methods (without body) and concrete methods, while interfaces define contracts that implementing classes must fulfill. Abstraction reduces complexity, isolates impact of changes, and promotes code reuse.",
            "Abstraction is like using a car: you only need to know how to drive (steering wheel, pedals), not how the engine works internally. The complex details are hidden behind simple controls."
        ]
    },
    {
        title: "Abstract Classes",
        definitions: [
            "An abstract class is a class declared with the 'abstract' keyword that cannot be instantiated and may contain abstract methods (without implementation) as well as concrete methods.",
            "In Java, an abstract class is a partially implemented class that serves as a base for subclasses. It can have instance fields, constructors, and methods (abstract or concrete). Subclasses must implement all abstract methods unless they are also abstract. Abstract classes support single inheritance.",
            "Think of an abstract class as a blueprint for a house that has some rooms fully designed (concrete methods) and some rooms left empty (abstract methods) for you to design later."
        ],
        lists: [
            {
                title: "Abstract Class Declaration",
                definitions: [
                    "An abstract class is declared using the 'abstract' modifier before the class keyword, indicating it cannot be instantiated directly.",
                    "Syntax: [public] abstract class ClassName { ... }. The class may contain abstract methods, concrete methods, fields, constructors, and nested types. The abstract modifier prevents creation of objects of that class.",
                    "When you declare a class abstract, you are telling Java: 'This class is incomplete; you cannot create an object directly from it. You must first create a subclass that fills in the missing parts.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General abstract class declaration",
                            code: `[public | protected | private] abstract class ClassName [extends SuperClass] [implements Interfaces] {
    // fields, constructors, abstract methods, concrete methods
}`,
                            explanations: [
                                "Access modifier can be public or package-private (top-level).",
                                "The 'abstract' keyword is required.",
                                "Can extend another class (which may be abstract or concrete).",
                                "Can implement multiple interfaces.",
                                "Body can contain any mix of members, but at least one abstract method is common (not required)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Basic abstract class with abstract and concrete methods",
                        codeExamples: [
                            {
                                description: "Shape abstract class",
                                code: `public abstract class Shape {
    protected String color;

    public Shape(String color) {
        this.color = color;
    }

    // Abstract method - subclasses must implement
    public abstract double area();

    // Concrete method - can be used as-is
    public void display() {
        System.out.println("Shape color: " + color + ", area: " + area());
    }
}`,
                                explanations: [
                                    "Shape is declared abstract.",
                                    "It has a constructor to initialize color.",
                                    "area() is abstract, no body, subclasses will implement.",
                                    "display() is concrete and calls the abstract area(), demonstrating polymorphism.",
                                    "Subclasses like Circle or Rectangle will extend Shape and implement area()."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No direct output from Shape alone; must be subclassed and instantiated.`,
                            explanations: [
                                "Shape cannot be instantiated: new Shape() would cause compile error.",
                                "The class provides a template for subclasses."
                            ]
                        },
                        explanations: [
                            "Shows the structure of an abstract class with both abstract and concrete methods.",
                            "The abstract method defines a contract, while concrete methods provide shared functionality."
                        ]
                    },
                    {
                        description: "Abstract class with no abstract methods (still cannot instantiate)",
                        codeExamples: [
                            {
                                description: "Utility-like abstract class",
                                code: `public abstract class BaseService {
    protected void log(String message) {
        System.out.println("Log: " + message);
    }
    // No abstract methods, but class is abstract to prevent direct instantiation
}`,
                                explanations: [
                                    "BaseService has only a concrete method log.",
                                    "It is declared abstract to serve as a base only.",
                                    "Subclasses can extend it and use log, but BaseService itself cannot be instantiated.",
                                    "This is useful to enforce inheritance for design reasons."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No output; demonstrates abstract class without abstract methods.`,
                            explanations: [
                                "The class is abstract, so no object can be created from it.",
                                "Subclasses inherit log()."
                            ]
                        },
                        explanations: [
                            "Shows that an abstract class may have no abstract methods; the abstract modifier alone prevents instantiation."
                        ]
                    }
                ],
                commonCases: [
                    "Defining base classes for a hierarchy (e.g., Animal, Shape, Vehicle).",
                    "Providing common fields and methods while forcing subclasses to implement specific behavior.",
                    "Creating framework base classes that manage lifecycle and call abstract hooks."
                ]
            },
            {
                title: "Abstract Methods",
                definitions: [
                    "An abstract method is a method declared without an implementation (no body), using the 'abstract' keyword. Subclasses must provide an implementation.",
                    "Abstract methods have the syntax: abstract returnType methodName(parameters); They are declared in abstract classes (or interfaces). They define a contract but no behavior. Subclasses override them with concrete implementations.",
                    "An abstract method is like an empty box in a form: the abstract class says 'you must fill this box', but it doesn't tell you what to write. The subclass fills it in."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Abstract method declaration inside abstract class",
                            code: `public abstract class Animal {
    public abstract void makeSound(); // no body, semicolon ends declaration
}`,
                            explanations: [
                                "The method is declared abstract.",
                                "No curly braces, ends with semicolon.",
                                "Any concrete subclass must override makeSound().",
                                "The method can have any access modifier except private."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Abstract method with multiple subclasses",
                        codeExamples: [
                            {
                                description: "Animal hierarchy with abstract makeSound",
                                code: `abstract class Animal {
    public abstract String makeSound();
}
class Dog extends Animal {
    @Override
    public String makeSound() {
        return "Woof";
    }
}
class Cat extends Animal {
    @Override
    public String makeSound() {
        return "Meow";
    }
}
public class Main {
    public static void main(String[] args) {
        Animal a1 = new Dog();
        Animal a2 = new Cat();
        System.out.println(a1.makeSound());
        System.out.println(a2.makeSound());
    }
}`,
                                explanations: [
                                    "Animal declares abstract makeSound.",
                                    "Dog and Cat override it with specific sounds.",
                                    "Animal reference can hold any subclass.",
                                    "Calling makeSound dispatches to actual object's implementation.",
                                    "Output shows Woof and Meow."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Woof
Meow`,
                            explanations: [
                                "First call: Dog.makeSound() returns 'Woof'.",
                                "Second call: Cat.makeSound() returns 'Meow'."
                            ]
                        },
                        explanations: [
                            "Demonstrates abstract method implementation and polymorphism."
                        ]
                    }
                ],
                commonCases: [
                    "Defining operations that vary by subclass (e.g., area(), draw()).",
                    "Template method pattern where abstract hooks are called by concrete template methods.",
                    "Forcing subclasses to provide specific behavior for framework integration."
                ]
            },
            {
                title: "Concrete Methods and State in Abstract Classes",
                definitions: [
                    "Abstract classes can contain concrete methods (with implementation) and instance fields, allowing shared behavior and state to be inherited by subclasses.",
                    "Unlike interfaces, abstract classes can have non-static, non-final fields and fully implemented methods. This enables reuse of common code and data across the hierarchy while still enforcing abstraction through abstract methods.",
                    "Abstract classes can have actual working parts (methods) and data storage (fields) that subclasses inherit for free, saving them from writing the same code."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Abstract class with fields and concrete methods",
                            code: `public abstract class Vehicle {
    protected int speed;
    protected String model;

    public Vehicle(String model) {
        this.model = model;
        this.speed = 0;
    }

    public void accelerate(int increment) {
        speed += increment;
        System.out.println(model + " accelerated to " + speed);
    }

    public abstract void brake(); // abstract method
}`,
                            explanations: [
                                "Vehicle has fields speed and model.",
                                "Constructor initializes them.",
                                "accelerate is concrete, shared behavior.",
                                "brake is abstract, subclasses must implement.",
                                "Subclasses inherit speed, model, and accelerate; they only need to implement brake."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Template Method using concrete and abstract methods",
                        codeExamples: [
                            {
                                description: "Game abstract class",
                                code: `public abstract class Game {
    public final void play() {
        initialize();
        startPlay();
        endPlay();
    }
    protected abstract void initialize();
    protected abstract void startPlay();
    protected abstract void endPlay();
}
class Chess extends Game {
    @Override protected void initialize() { System.out.println("Chess initialized"); }
    @Override protected void startPlay() { System.out.println("Chess started"); }
    @Override protected void endPlay() { System.out.println("Chess ended"); }
}
public class Main {
    public static void main(String[] args) {
        Game chess = new Chess();
        chess.play();
    }
}`,
                                explanations: [
                                    "Game.play is a concrete final method that defines the algorithm.",
                                    "It calls abstract methods (steps) implemented by subclasses.",
                                    "Chess provides concrete implementations for those steps.",
                                    "The play method controls the order and cannot be overridden.",
                                    "Output shows the sequence."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Chess initialized
Chess started
Chess ended`,
                            explanations: [
                                "play() calls initialize, startPlay, endPlay in order.",
                                "Each call dispatches to Chess's override."
                            ]
                        },
                        explanations: [
                            "Shows how concrete methods can define a template and abstract methods provide customization."
                        ]
                    }
                ],
                commonCases: [
                    "Base classes that provide utility methods to subclasses.",
                    "Template method pattern for algorithm reuse.",
                    "Shared state management (e.g., logging, configuration)."
                ]
            },
            {
                title: "Constructors and Abstract Classes",
                definitions: [
                    "Abstract classes can have constructors, which are called when a subclass object is created, to initialize the abstract class's part of the object.",
                    "Although abstract classes cannot be instantiated directly, their constructors are invoked via super() from subclass constructors. This allows initialization of fields and ensures proper setup of the inherited state.",
                    "Even though you can't create an object directly from an abstract class, it still needs a constructor to set up its own fields when a subclass object is made."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Abstract class with parameterized constructor",
                            code: `public abstract class Shape {
    protected String color;
    public Shape(String color) {
        this.color = color;
    }
    public abstract double area();
}
class Circle extends Shape {
    private double radius;
    public Circle(String color, double radius) {
        super(color); // call abstract class constructor
        this.radius = radius;
    }
    @Override
    public double area() {
        return Math.PI * radius * radius;
    }
}`,
                            explanations: [
                                "Shape constructor initializes color.",
                                "Circle constructor calls super(color) to set color.",
                                "Then initializes its own field radius.",
                                "This ensures color is set before Circle-specific initialization."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Abstract class with no-arg constructor",
                        codeExamples: [
                            {
                                description: "Simple abstract class with default constructor",
                                code: `abstract class Base {
    protected int id;
    Base() {
        id = generateId();
        System.out.println("Base created with id " + id);
    }
    protected abstract int generateId();
}
class Derived extends Base {
    @Override
    protected int generateId() {
        return 42;
    }
    public static void main(String[] args) {
        Derived d = new Derived();
    }
}`,
                                explanations: [
                                    "Base has a no-arg constructor that calls generateId().",
                                    "generateId is abstract, overridden in Derived.",
                                    "During construction of Derived, Base constructor runs and calls the overridden generateId (dangerous if fields not initialized).",
                                    "In this simple case, it works because generateId doesn't rely on Derived fields.",
                                    "Output shows Base constructor message."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Base created with id 42`,
                            explanations: [
                                "Base constructor calls generateId, which returns 42 from Derived.",
                                "Then prints the message."
                            ]
                        },
                        explanations: [
                            "Illustrates that abstract class constructors can call abstract methods, but caution is needed."
                        ]
                    }
                ],
                commonCases: [
                    "Initializing common fields in abstract classes.",
                    "Forcing subclasses to provide necessary data via constructor parameters.",
                    "Ensuring superclass invariants before subclass initialization."
                ]
            },
            {
                title: "Inheritance from Abstract Classes",
                definitions: [
                    "Subclasses extend an abstract class and must implement all inherited abstract methods, while also inheriting concrete members and state.",
                    "A class that extends an abstract class becomes concrete if it implements all abstract methods; otherwise, it must be declared abstract. The subclass may override concrete methods and add new members, and it can call super to access the abstract class implementation.",
                    "When you extend an abstract class, you are completing the missing pieces. You inherit all the finished parts (concrete methods, fields) and you must provide the missing parts (abstract methods)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Subclass extending abstract class",
                            code: `abstract class Animal {
    protected String name;
    abstract void sound();
    public void eat() { System.out.println(name + " eating"); }
}
class Dog extends Animal {
    Dog(String name) { this.name = name; }
    @Override
    void sound() { System.out.println("Woof"); }
}`,
                            explanations: [
                                "Dog extends Animal (abstract).",
                                "Provides implementation for abstract sound().",
                                "Inherits eat() and name field.",
                                "Dog is concrete and can be instantiated."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Concrete subclass with additional features",
                        codeExamples: [
                            {
                                description: "Inheritance from abstract class",
                                code: `abstract class Shape {
    protected String color;
    Shape(String color) { this.color = color; }
    abstract double area();
    void setColor(String c) { color = c; }
}
class Circle extends Shape {
    private double radius;
    Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }
    @Override
    double area() { return Math.PI * radius * radius; }
    void setRadius(double r) { radius = r; } // new method
}
public class Main {
    public static void main(String[] args) {
        Circle c = new Circle("red", 2.0);
        System.out.println(c.area());
        c.setColor("blue");
        c.setRadius(3.0);
        System.out.println(c.area());
    }
}`,
                                explanations: [
                                    "Circle extends Shape, implements area().",
                                    "Adds setRadius method.",
                                    "Inherits setColor and color field.",
                                    "In main, area changes after setRadius.",
                                    "Output shows area for radius 2 then 3."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `12.566370614359172
28.274333882308138`,
                            explanations: [
                                "First area: pi * 4 = 12.566...",
                                "After setRadius(3.0), area = pi * 9 = 28.274..."
                            ]
                        },
                        explanations: [
                            "Shows subclass extending abstract class and adding new methods."
                        ]
                    }
                ],
                commonCases: [
                    "Creating concrete domain classes from abstract base classes.",
                    "Implementing abstract methods from a framework base class.",
                    "Building class hierarchies with shared behavior."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Trying to instantiate an abstract class",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `abstract class Animal {}
public class Test {
    public static void main(String[] args) {
        Animal a = new Animal(); // compile error: Animal is abstract; cannot be instantiated
    }
}`,
                                explanations: [
                                    "Abstract classes cannot be instantiated.",
                                    "Must use a concrete subclass."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `abstract class Animal {}
class Dog extends Animal {}
public class Test {
    public static void main(String[] args) {
        Animal a = new Dog();
    }
}`,
                                explanations: [
                                    "Use a concrete subclass."
                                ]
                            }
                        ],
                        explanations: [
                            "Always create an instance of a concrete subclass."
                        ]
                    },
                    {
                        description: "Subclass not implementing all abstract methods",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `abstract class Shape {
    abstract double area();
    abstract void draw();
}
class Circle extends Shape {
    // only implements area, missing draw -> compile error
    double area() { return 0; }
}`,
                                explanations: [
                                    "Circle must implement both abstract methods or be abstract."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `abstract class Shape {
    abstract double area();
    abstract void draw();
}
abstract class Circle extends Shape {
    double area() { return 0; }
    // draw still abstract, so Circle is abstract
}`,
                                explanations: [
                                    "Declare Circle abstract or implement draw."
                                ]
                            }
                        ],
                        explanations: [
                            "Ensure all abstract methods are implemented in concrete subclasses."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Abstract Methods and Classes - https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html",
                    "Java Language Specification SE 17 - Chapter 8.1.1.1: abstract Classes - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.1.1.1",
                    "Effective Java (3rd Edition) - Item 20: Prefer interfaces to abstract classes - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Effective Java (3rd Edition) - Item 18: Favor composition over inheritance - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Interfaces",
        definitions: [
            "An interface is a reference type in Java that defines a contract of methods that implementing classes must provide. It can contain abstract methods, constants, and (since Java 8) default and static methods.",
            "In Java, an interface is declared with the 'interface' keyword. It specifies a set of method signatures without implementation (abstract methods) that classes must implement. Interfaces support multiple inheritance of type, enabling polymorphic behavior across unrelated class hierarchies.",
            "Think of an interface as a job contract: it lists the skills (methods) you must have, but not how to perform them. Any worker (class) that signs the contract must provide those skills."
        ],
        lists: [
            {
                title: "Interface Declaration",
                definitions: [
                    "An interface is declared with the 'interface' keyword, containing method signatures, constants, and possibly default/static methods.",
                    "Syntax: [public] interface InterfaceName [extends OtherInterfaces] { ... }. All methods are implicitly public and abstract (unless default or static). Fields are implicitly public static final (constants). An interface can extend multiple interfaces.",
                    "Declaring an interface is like writing a list of requirements. You don't provide the implementation, just the method names and parameters that any implementing class must have."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General interface declaration",
                            code: `[public] interface InterfaceName [extends Interface1, Interface2, ...] {
    // constants (implicitly public static final)
    int MAX = 100;
    // abstract methods (implicitly public abstract)
    void method1();
    int method2(int param);
    // default method (Java 8+)
    default void methodWithDefault() { ... }
    // static method (Java 8+)
    static void staticMethod() { ... }
}`,
                            explanations: [
                                "Access modifier: public or package-private.",
                                "Can extend multiple interfaces.",
                                "Fields are constants: public static final (modifiers optional).",
                                "Abstract methods: public abstract (modifiers optional).",
                                "Default methods provide implementation; can be overridden.",
                                "Static methods belong to interface, called as InterfaceName.method()."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Basic interface and implementation",
                        codeExamples: [
                            {
                                description: "Drawable interface",
                                code: `public interface Drawable {
    void draw(); // abstract method
}
class Circle implements Drawable {
    @Override
    public void draw() {
        System.out.println("Drawing circle");
    }
}
class Square implements Drawable {
    @Override
    public void draw() {
        System.out.println("Drawing square");
    }
}
public class Main {
    public static void main(String[] args) {
        Drawable d1 = new Circle();
        Drawable d2 = new Square();
        d1.draw();
        d2.draw();
    }
}`,
                                explanations: [
                                    "Drawable interface declares draw method.",
                                    "Circle and Square implement Drawable.",
                                    "Drawable reference can hold any implementing object.",
                                    "Calling draw dispatches to actual implementation.",
                                    "Output shows respective drawings."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Drawing circle
Drawing square`,
                            explanations: [
                                "First call: Circle.draw.",
                                "Second call: Square.draw."
                            ]
                        },
                        explanations: [
                            "Shows basic interface declaration and implementation with polymorphism."
                        ]
                    },
                    {
                        description: "Interface with constants and default methods",
                        codeExamples: [
                            {
                                description: "Greeting interface",
                                code: `public interface Greeting {
    int DEFAULT = 1; // constant
    void greet();
    default void greetWithDefault() {
        System.out.println("Hello (default)");
    }
    static void staticGreet() {
        System.out.println("Static greet");
    }
}
class EnglishGreeting implements Greeting {
    @Override
    public void greet() {
        System.out.println("Hi");
    }
}`,
                                explanations: [
                                    "Greeting has a constant DEFAULT, abstract greet, default method, and static method.",
                                    "EnglishGreeting implements greet; inherits default method.",
                                    "Static method called via Greeting.staticGreet()."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If methods called, output would be:
Hi
Hello (default)
Static greet`,
                            explanations: [
                                "greet() prints Hi.",
                                "greetWithDefault() prints default message.",
                                "staticGreet() prints static message."
                            ]
                        },
                        explanations: [
                            "Demonstrates interface constants, default methods, and static methods."
                        ]
                    }
                ],
                commonCases: [
                    "Defining service contracts (e.g., Repository, Service).",
                    "Callbacks and listeners (e.g., ActionListener).",
                    "Marker interfaces (e.g., Serializable).",
                    "Functional interfaces for lambda expressions."
                ]
            },
            {
                title: "Implementing Multiple Interfaces",
                definitions: [
                    "A class can implement any number of interfaces, achieving multiple inheritance of type. It must provide implementations for all abstract methods from each interface.",
                    "Java allows a class to implement multiple interfaces, separated by commas. This enables a class to be treated as multiple types, fulfilling different contracts. If two interfaces have conflicting default methods, the class must override to resolve.",
                    "A class can be both a Flyer and a Swimmer by implementing both interfaces. It must have fly() and swim() methods, and can be used wherever either interface is expected."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Implementing multiple interfaces",
                            code: `interface Flyable {
    void fly();
}
interface Swimmable {
    void swim();
}
class Duck implements Flyable, Swimmable {
    public void fly() { System.out.println("Duck flying"); }
    public void swim() { System.out.println("Duck swimming"); }
}`,
                            explanations: [
                                "Duck implements both Flyable and Swimmable.",
                                "Must provide implementations for fly and swim.",
                                "Duck can be used as Flyable or Swimmable."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Resolving default method conflict",
                        codeExamples: [
                            {
                                description: "Conflicting defaults",
                                code: `interface A {
    default void show() { System.out.println("A"); }
}
interface B {
    default void show() { System.out.println("B"); }
}
class C implements A, B {
    @Override
    public void show() {
        A.super.show(); // call A's version
        B.super.show(); // call B's version
        System.out.println("C");
    }
}
public class Main {
    public static void main(String[] args) {
        C c = new C();
        c.show();
    }
}`,
                                explanations: [
                                    "A and B both have default show().",
                                    "C must override show() to resolve conflict.",
                                    "Inside override, can call specific interface defaults using Interface.super.method().",
                                    "Output shows A, B, then C."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A
B
C`,
                            explanations: [
                                "Calls A.show, then B.show, then prints C."
                            ]
                        },
                        explanations: [
                            "Demonstrates resolving conflicting default methods."
                        ]
                    }
                ],
                commonCases: [
                    "Classes that need to be Comparable and Serializable.",
                    "Domain objects implementing multiple role interfaces.",
                    "Adapters implementing multiple listener interfaces."
                ]
            },
            {
                title: "Default Methods",
                definitions: [
                    "Default methods (Java 8+) are methods in interfaces with a default implementation. They can be inherited or overridden by implementing classes, providing a form of multiple inheritance of behavior.",
                    "A default method is declared with the 'default' keyword and contains a body. Implementing classes can use the default implementation or override it. This allows interfaces to evolve without breaking existing implementations.",
                    "Default methods are like pre-written instructions that come with an interface. If you don't want to write your own, you can use the default. But you can override it if needed."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Default method in interface",
                            code: `interface Greeting {
    default void greet() {
        System.out.println("Hello");
    }
    void customGreet();
}`,
                            explanations: [
                                "greet is default, has body.",
                                "customGreet is abstract, must be implemented.",
                                "Classes can inherit greet or override it."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Default method overriding",
                        codeExamples: [
                            {
                                description: "Interface with default and override",
                                code: `interface Drawable {
    void draw();
    default void display() {
        System.out.println("Displaying drawable");
    }
}
class Circle implements Drawable {
    public void draw() { System.out.println("Circle drawn"); }
    // uses default display
}
class CustomCircle implements Drawable {
    public void draw() { System.out.println("Custom circle"); }
    @Override
    public void display() {
        System.out.println("Custom display");
    }
}
public class Main {
    public static void main(String[] args) {
        Drawable c1 = new Circle();
        c1.display();
        Drawable c2 = new CustomCircle();
        c2.display();
    }
}`,
                                explanations: [
                                    "Circle inherits default display.",
                                    "CustomCircle overrides display.",
                                    "Output shows default vs custom."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Displaying drawable
Custom display`,
                            explanations: [
                                "Circle uses default message.",
                                "CustomCircle uses override."
                            ]
                        },
                        explanations: [
                            "Demonstrates default method inheritance and override."
                        ]
                    }
                ],
                commonCases: [
                    "Adding new methods to existing interfaces (e.g., List.sort).",
                    "Providing convenience methods in interfaces.",
                    "Implementing trait-like behavior."
                ]
            },
            {
                title: "Static Methods in Interfaces",
                definitions: [
                    "Static methods in interfaces (Java 8+) are methods that belong to the interface itself, not to implementing classes. They are called using InterfaceName.methodName().",
                    "Static methods in interfaces are similar to static methods in classes. They cannot be overridden by implementing classes and are not inherited. They are useful for utility methods related to the interface.",
                    "Static methods are like tools provided with the interface; you don't need an object to use them, just the interface name."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Static method in interface",
                            code: `interface MathOperations {
    static int add(int a, int b) {
        return a + b;
    }
    int multiply(int a, int b);
}`,
                            explanations: [
                                "add is static, called as MathOperations.add(1,2).",
                                "multiply is abstract, implemented by classes.",
                                "Static methods cannot be overridden by implementing classes."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using static interface method",
                        codeExamples: [
                            {
                                description: "Interface with static utility",
                                code: `interface Converter {
    static double celsiusToFahrenheit(double celsius) {
        return (celsius * 9/5) + 32;
    }
    double convert(double value);
}
class TemperatureConverter implements Converter {
    public double convert(double celsius) {
        return Converter.celsiusToFahrenheit(celsius); // call static
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(Converter.celsiusToFahrenheit(100));
    }
}`,
                                explanations: [
                                    "Converter interface has static method celsiusToFahrenheit.",
                                    "TemperatureConverter implements convert, using static method internally.",
                                    "Main calls static method via interface name.",
                                    "Output shows 212.0."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `212.0`,
                            explanations: [
                                "100 Celsius = 212 Fahrenheit."
                            ]
                        },
                        explanations: [
                            "Shows static method usage in interfaces."
                        ]
                    }
                ],
                commonCases: [
                    "Utility functions related to interface (e.g., Comparator.naturalOrder).",
                    "Factory methods returning instances (e.g., List.of).",
                    "Helper methods for converting or validating."
                ]
            },
            {
                title: "Functional Interfaces and Lambdas",
                definitions: [
                    "A functional interface is an interface that contains exactly one abstract method. It can be used as the target type for lambda expressions and method references.",
                    "Functional interfaces are annotated with @FunctionalInterface (optional). They may have default and static methods, but only one abstract method. Lambda expressions provide a concise way to implement the single abstract method.",
                    "A functional interface is like a single-slot form: it has exactly one blank to fill in. You can fill it with a lambda expression, which is a quick way to write the method body."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Functional interface and lambda",
                            code: `@FunctionalInterface
interface Greeting {
    void greet(String name);
}

public class Main {
    public static void main(String[] args) {
        Greeting g = (name) -> System.out.println("Hello, " + name);
        g.greet("Alice");
    }
}`,
                            explanations: [
                                "Greeting has one abstract method greet.",
                                "Lambda expression (name) -> ... implements it.",
                                "The lambda provides the body for greet.",
                                "Output: Hello, Alice."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using lambda with built-in functional interfaces",
                        codeExamples: [
                            {
                                description: "Runnable and Comparator",
                                code: `import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        Runnable r = () -> System.out.println("Running");
        r.run();

        List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
        names.sort((a, b) -> a.length() - b.length());
        System.out.println(names);
    }
}`,
                                explanations: [
                                    "Runnable is a functional interface; lambda provides run method.",
                                    "Comparator is functional; lambda provides compare method.",
                                    "sort uses the lambda to sort by length.",
                                    "Output: Running, then sorted list."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Running
[Bob, Alice, Charlie]`,
                            explanations: [
                                "Bob length 3, Alice 5, Charlie 7, sorted by length ascending."
                            ]
                        },
                        explanations: [
                            "Shows functional interfaces with lambda expressions."
                        ]
                    }
                ],
                commonCases: [
                    "Event handlers using lambdas (e.g., ActionListener).",
                    "Stream operations (map, filter, reduce).",
                    "Callbacks and strategy implementations.",
                    "Replacing anonymous inner classes."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Class does not implement all interface methods",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `interface I {
    void m1();
    void m2();
}
class C implements I {
    public void m1() {}
    // missing m2 -> compile error
}`,
                                explanations: [
                                    "C must implement all abstract methods or be abstract."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `interface I {
    void m1();
    void m2();
}
class C implements I {
    public void m1() {}
    public void m2() {}
}`,
                                explanations: [
                                    "Implement all methods."
                                ]
                            }
                        ],
                        explanations: [
                            "Always implement all abstract methods from interfaces."
                        ]
                    },
                    {
                        description: "Conflicting default methods from two interfaces",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `interface A { default void m() {} }
interface B { default void m() {} }
class C implements A, B {
    // error: inherits unrelated defaults for m()
}`,
                                explanations: [
                                    "Both A and B provide default m.",
                                    "Class must override m to resolve."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `interface A { default void m() {} }
interface B { default void m() {} }
class C implements A, B {
    public void m() { A.super.m(); B.super.m(); }
}`,
                                explanations: [
                                    "Override m and call desired defaults."
                                ]
                            }
                        ],
                        explanations: [
                            "Resolve conflicts by overriding the method."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Interfaces - https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html",
                    "Java Language Specification SE 17 - Chapter 9: Interfaces - https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html",
                    "Effective Java (3rd Edition) - Item 20: Prefer interfaces to abstract classes - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Effective Java (3rd Edition) - Item 21: Design interfaces for posterity - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Abstraction in Practice",
        definitions: [
            "Abstraction is applied through design patterns and principles that separate what a system does from how it does it, using abstract classes and interfaces to create flexible and maintainable code.",
            "In practice, abstraction is used to define contracts (interfaces) and base implementations (abstract classes). It enables dependency injection, testing with mocks, and swapping implementations without affecting clients. Patterns like Strategy, Factory, and Template Method rely on abstraction.",
            "Abstraction in practice means you can change the engine of a car without redesigning the whole car; you just plug in a different engine that follows the same interface."
        ],
        lists: [
            {
                title: "Abstraction and Dependency Inversion",
                definitions: [
                    "Dependency Inversion Principle (DIP) states that high-level modules should not depend on low-level modules; both should depend on abstractions. Abstraction is key to implementing DIP.",
                    "By depending on interfaces or abstract classes, high-level components are decoupled from specific implementations. This allows substituting implementations (e.g., for testing or changing storage) without modifying the high-level code.",
                    "Instead of your class directly using a specific database, you depend on a Repository interface. You can then swap the database implementation without changing your class."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Depending on abstraction",
                            code: `interface PaymentGateway {
    void processPayment(double amount);
}
class PayPalGateway implements PaymentGateway {
    public void processPayment(double amount) {
        System.out.println("PayPal: $" + amount);
    }
}
class StripeGateway implements PaymentGateway {
    public void processPayment(double amount) {
        System.out.println("Stripe: $" + amount);
    }
}
class OrderService {
    private PaymentGateway gateway;
    OrderService(PaymentGateway gateway) {
        this.gateway = gateway;
    }
    void checkout(double amount) {
        gateway.processPayment(amount);
    }
}`,
                            explanations: [
                                "OrderService depends on PaymentGateway interface, not concrete class.",
                                "PaymentGateway implementations can be swapped.",
                                "OrderService remains unchanged if new gateway added.",
                                "This is dependency inversion in action."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Testing with a mock implementation",
                        codeExamples: [
                            {
                                description: "Using abstraction for testing",
                                code: `interface EmailService {
    void sendEmail(String to, String message);
}
class RealEmailService implements EmailService {
    public void sendEmail(String to, String message) {
        // actual sending logic
        System.out.println("Sending email to " + to);
    }
}
class UserService {
    private EmailService emailService;
    UserService(EmailService emailService) {
        this.emailService = emailService;
    }
    void register(String email) {
        // registration logic
        emailService.sendEmail(email, "Welcome");
    }
}
// In test: create mock EmailService
class MockEmailService implements EmailService {
    public void sendEmail(String to, String message) {
        // assert or record
        System.out.println("Mock email sent to " + to);
    }
}`,
                                explanations: [
                                    "UserService depends on EmailService interface.",
                                    "In production, RealEmailService used; in test, MockEmailService.",
                                    "Allows testing without actual email sending.",
                                    "Demonstrates abstraction for testability."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If register called with mock:
Mock email sent to user@example.com`,
                            explanations: [
                                "MockEmailService records the interaction."
                            ]
                        },
                        explanations: [
                            "Shows how abstraction enables mocking and testing."
                        ]
                    }
                ],
                commonCases: [
                    "Dependency injection in Spring or other frameworks.",
                    "Repository interfaces for data access.",
                    "Service interfaces for business logic.",
                    "Strategy pattern for interchangeable algorithms."
                ]
            },
            {
                title: "Strategy Pattern with Abstraction",
                definitions: [
                    "The Strategy pattern defines a family of algorithms, encapsulates each one, and makes them interchangeable through a common interface, allowing the algorithm to vary independently from clients that use it.",
                    "Strategy uses composition and abstraction: a context class holds a reference to a strategy interface. Different strategy implementations can be plugged in at runtime. This promotes open/closed principle and reduces conditional logic.",
                    "Strategy is like having different navigation apps (Google Maps, Waze) that all follow the same 'navigate' interface. You can switch between them without changing your car's steering."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Strategy pattern structure",
                            code: `interface SortingStrategy {
    void sort(int[] data);
}
class QuickSort implements SortingStrategy {
    public void sort(int[] data) { /* quick sort */ }
}
class MergeSort implements SortingStrategy {
    public void sort(int[] data) { /* merge sort */ }
}
class Sorter {
    private SortingStrategy strategy;
    Sorter(SortingStrategy strategy) {
        this.strategy = strategy;
    }
    void setStrategy(SortingStrategy strategy) {
        this.strategy = strategy;
    }
    void sort(int[] data) {
        strategy.sort(data);
    }
}`,
                            explanations: [
                                "SortingStrategy interface defines sort.",
                                "Different algorithms implement it.",
                                "Sorter uses the strategy and can change it at runtime.",
                                "Client code depends on Sorter and SortingStrategy."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Strategy with lambda expressions",
                        codeExamples: [
                            {
                                description: "Using functional interface for strategy",
                                code: `import java.util.function.IntBinaryOperator;

public class Calculator {
    public static int compute(IntBinaryOperator op, int a, int b) {
        return op.applyAsInt(a, b);
    }
    public static void main(String[] args) {
        int add = compute((x, y) -> x + y, 10, 5);
        int subtract = compute((x, y) -> x - y, 10, 5);
        System.out.println("Add: " + add);
        System.out.println("Subtract: " + subtract);
    }
}`,
                                explanations: [
                                    "IntBinaryOperator is a functional interface for binary operations.",
                                    "Lambda expressions provide strategy implementations.",
                                    "compute method uses the strategy.",
                                    "Output shows addition and subtraction."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Add: 15
Subtract: 5`,
                            explanations: [
                                "First call: addition lambda.",
                                "Second: subtraction lambda."
                            ]
                        },
                        explanations: [
                            "Demonstrates Strategy pattern with lambdas and functional interfaces."
                        ]
                    }
                ],
                commonCases: [
                    "Sorting algorithms selectable at runtime.",
                    "Payment processing with different gateways.",
                    "Validation rules.",
                    "Compression algorithms."
                ]
            },
            {
                title: "Factory Pattern with Abstraction",
                definitions: [
                    "The Factory Method pattern defines an interface for creating objects, but lets subclasses decide which class to instantiate. It uses abstraction to defer instantiation to subclasses.",
                    "In Java, factory methods are often implemented as static methods or through interfaces/abstract classes. The factory returns an interface or abstract type, hiding the concrete implementation from the caller.",
                    "A factory is like a vending machine that gives you a drink; you don't know or care how the drink is made, just that you get a Drink object that satisfies your need."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Simple factory",
                            code: `interface Animal {
    void speak();
}
class Dog implements Animal {
    public void speak() { System.out.println("Woof"); }
}
class Cat implements Animal {
    public void speak() { System.out.println("Meow"); }
}
class AnimalFactory {
    public static Animal createAnimal(String type) {
        if (type.equalsIgnoreCase("dog")) return new Dog();
        else if (type.equalsIgnoreCase("cat")) return new Cat();
        else throw new IllegalArgumentException("Unknown type");
    }
}`,
                            explanations: [
                                "AnimalFactory returns Animal interface.",
                                "Client does not know concrete class.",
                                "Factory can be modified to return different implementations.",
                                "This is a simple factory; factory method pattern uses abstract creator."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Factory with reflection",
                        codeExamples: [
                            {
                                description: "Using reflection for dynamic creation",
                                code: `interface Shape { void draw(); }
class Circle implements Shape { public void draw() { System.out.println("Circle"); } }
class Square implements Shape { public void draw() { System.out.println("Square"); } }

class ShapeFactory {
    public static Shape createShape(String className) throws Exception {
        Class<?> clazz = Class.forName(className);
        return (Shape) clazz.getDeclaredConstructor().newInstance();
    }
}
public class Main {
    public static void main(String[] args) throws Exception {
        Shape s = ShapeFactory.createShape("Circle");
        s.draw();
    }
}`,
                                explanations: [
                                    "Factory uses reflection to instantiate based on class name.",
                                    "Returns Shape interface.",
                                    "Client is decoupled from concrete classes.",
                                    "Adding new shape requires no change to factory.",
                                    "Output: Circle."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Circle`,
                            explanations: [
                                "Circle.draw() invoked."
                            ]
                        },
                        explanations: [
                            "Shows factory with reflection for flexibility."
                        ]
                    }
                ],
                commonCases: [
                    "Creating database connections.",
                    "Creating UI components in frameworks.",
                    "Creating service objects with different configurations.",
                    "Abstract factory for cross-platform UI."
                ]
            },
            {
                title: "Abstraction and Loose Coupling",
                definitions: [
                    "Abstraction promotes loose coupling by allowing components to interact through interfaces or abstract classes, reducing dependencies on concrete implementations.",
                    "Loose coupling means components are independent and can be modified or replaced with minimal impact on others. Abstraction is the primary mechanism to achieve this in Java, often combined with dependency injection.",
                    "Loose coupling is like using a standard electrical plug; you can plug any device that fits the socket, regardless of its internal workings."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Loose coupling via interface",
                            code: `interface MessageSender {
    void send(String message);
}
class EmailSender implements MessageSender {
    public void send(String message) { /* send email */ }
}
class SmsSender implements MessageSender {
    public void send(String message) { /* send SMS */ }
}
class NotificationService {
    private MessageSender sender;
    NotificationService(MessageSender sender) {
        this.sender = sender;
    }
    void notify(String msg) {
        sender.send(msg);
    }
}`,
                            explanations: [
                                "NotificationService depends on MessageSender interface.",
                                "Sender can be swapped without modifying service.",
                                "Loose coupling achieved."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Changing implementation at runtime",
                        codeExamples: [
                            {
                                description: "Switching message senders",
                                code: `public class Main {
    public static void main(String[] args) {
        NotificationService service = new NotificationService(new EmailSender());
        service.notify("Hello");
        // switch to SMS
        service = new NotificationService(new SmsSender());
        service.notify("Hello");
    }
}`,
                                explanations: [
                                    "The same NotificationService class works with different senders.",
                                    "Switching is done by changing the injected implementation.",
                                    "No modification to NotificationService needed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// Assuming senders print:
Email: Hello
SMS: Hello`,
                            explanations: [
                                "Each sender handles the message."
                            ]
                        },
                        explanations: [
                            "Demonstrates loose coupling and abstraction benefit."
                        ]
                    }
                ],
                commonCases: [
                    "Microservices communication.",
                    "Plug-in architectures.",
                    "Testing with mocks and stubs.",
                    "Swapping between in-memory and database repositories."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Depending on concrete classes instead of abstractions",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class OrderService {
    private MySQLDatabase db = new MySQLDatabase(); // tightly coupled
}`,
                                explanations: [
                                    "Direct dependency on concrete database class.",
                                    "Hard to test or swap."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `interface Database { void save(Object o); }
class MySQLDatabase implements Database { ... }
class OrderService {
    private Database db;
    OrderService(Database db) { this.db = db; }
}`,
                                explanations: [
                                    "Depend on Database interface.",
                                    "Easy to mock or replace."
                                ]
                            }
                        ],
                        explanations: [
                            "Always depend on abstractions to achieve loose coupling."
                        ]
                    },
                    {
                        description: "Using instanceof instead of polymorphism",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `if (animal instanceof Dog) {
    ((Dog) animal).bark();
} else if (animal instanceof Cat) {
    ((Cat) animal).meow();
}`,
                                explanations: [
                                    "Breaks polymorphism; adding new type requires change.",
                                    "Better to define abstract method and override."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `animal.sound(); // polymorphic call, no instanceof`,
                                explanations: [
                                    "Let subclasses override sound().",
                                    "Cleaner and extensible."
                                ]
                            }
                        ],
                        explanations: [
                            "Use polymorphism over type checks."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Abstraction - https://docs.oracle.com/javase/tutorial/java/concepts/interface.html",
                    "Effective Java (3rd Edition) - Item 64: Refer to objects by their interfaces - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Design Patterns: Elements of Reusable Object-Oriented Software - https://www.oreilly.com/library/view/design-patterns-elements/0201633612/",
                    "Martin Fowler - Inversion of Control Containers and the Dependency Injection pattern - https://martinfowler.com/articles/injection.html"
                ]
            }
        ]
    }
]/*[
        {
            title: 'What is Abstraction in Java?',
            definitions: [
                <span>Abstraction in Java is the <strong>process of hiding implementation details</strong> and exposing only the essential features of an object. It focuses on what an object does rather than how it does it.</span>,
                <span><strong>Real-life Example: </strong>When you use a TV remote, you just press a button (what), you don’t care about the internal circuits (how).</span>
            ]
        }, {
            title: 'Abstraction Levels ',
            nestedDefinition: {
                name: 'Abstraction can be achieved in two ways:',
                list: [
                    {name: <span><strong>Abstract Classes:</strong> Partial abstraction (can have abstract + concrete methods).</span>},
                    {name: <span><strong>Interfaces:</strong> 100% abstraction (before Java 8), now can have default & static methods too.</span>}
                ],
            }
        }, {
            title: 'Abstract Class',
            definitions: [
                `A class declared with the abstract keyword that may have abstract methods (without body) and concrete methods (with body).`,
                ` A class that cannot be instantiated and may contain abstract methods (methods without a body).`
            ], example: {
                codeExample: {
                    code: `abstract class AbstractClass {

    abstract void AbstractMethod(); 

    void ConcreteMethod() { 
        System.out.println("This is Concrete Method in AbstractClass"); 
    }
}

class ConcreteClass extends AbstractClass {
    @Override
    void AbstractMethod() {
        System.out.println("This is Abstract Method in ConcreteClass");
    }
}

public class Main {
    public static void main(String[] args) {
        ConcreteClass s = new ConcreteClass();

        s.AbstractMethod();  // Calls overridden method
        s.ConcreteMethod();  // Calls concrete method from abstract class
    }
}`
                }, 
                outputExample: {outputCode: `This is Concrete Method in AbstractClass\nThis is Abstract Method in ConcreteClass`},
                explanation: `Subclasses must implement all abstract methods unless they are also abstract.`
            }
        }
        ]

export const JavaInterface: Components[] = [
        {
            title: 'What is Interfaces in Java?',
            definitions: [
                'An interface is a fully abstract blueprint in Java that can contain only constants, method signatures, default methods, static methods, and nested types.',
                'It cannot contain instance fields or constructors.'
            ],
            example: {
                codeExample: {
                    code: `interface InterfaceClass {
    void abstractMethod();    // Abstract method
}

class ImplementingClass implements InterfaceClass {
    public void abstractMethod() {
        System.out.println("This is Abstract Method in ImplementingClass");
    }
}

public class Main {
    public static void main(String[] args) {
        ImplementingClass s = new ImplementingClass();

        s.abstractMethod();   // Calls the implemented method (Output)
    }
}`
                },outputExample: {outputCode: `This is Abstract Method in ImplementingClass`}
            },
        }, {
            title: `Interface Features (Modern Java)`,
            lists: [
                {
                    title: 'Default Methods (Java 8+)',
                    definition: `Interfaces can have default methods with implementation.`,
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `interface Vehicle {
    default void start() {
        System.out.println("Vehicle starts");
    }
}

public class Main implements Vehicle {
    public static void main(String[] args) {
        Main m = new Main();
        m.start();
    }
}`
                        }, outputExample: {outputCode: 'Vehicle starts'}
                        , explanation: `Has a body, can be inherited or overridden`
                    }
                }, {
                    title: 'Static Methods',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            description: 'Example',
                            code: `interface MathUtil {\n    static int add(int a, int b) {
        return a + b;\n    }\n}

public class Main implements MathUtil {
    public static void main(String[] args) {
        int result = MathUtil.add(5, 3);
        System.out.println("Result: " + result);
    }
}`
                        }, outputExample: {outputCode: 'Result: 15'}
                    }
                }, {
                    title: 'Multiple Inheritance',
                    example: {
                        codeExample: {
                            code: `interface A {
    void methodA();
}

interface B {
    void methodB();
}

class C implements A, B {
    public void methodA() {
        System.out.println("A method");
    }

    public void methodB() {
        System.out.println("B method");
    }
}`
                        }
                    }
                }
            ]
        }, {
            title: 'Abstract Class vs Interface',
            table: {
                equalWidth: true,
                th: ['Feature', 'Abstract Class', 'Interface'],
                td: [
                    ['Methods', 'Abstract + Concrete', 'Abstract (default/static method)'],
                    ['Variables', 'Instance variables allowed', 'Only public static final constants'],
                    ['Access Modifiers', 'Can be any', 'Methods are public by default'],
                    ['Inheritance', 'No Single inheritance (extends)', 'Multiple inheritance (implements)'],
                    ['Use Case', 'When classes share common code', 'When unrelated classes share behavior'],
                ]
            }
        }
    ]
*/