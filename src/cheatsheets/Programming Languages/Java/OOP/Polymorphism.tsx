import { type Components } from "../../../../components/Documentation"

export const JavaPolymorphism: Components[] = [
    {
        title: "Java Polymorphism",
        definitions: [
            "Core Definition: Polymorphism is the ability of an object to take on many forms, allowing a single interface to represent different underlying types and enabling code to work with objects of multiple classes through a common supertype.",
            "Technical Definition: In Java, polymorphism is realized through two mechanisms: compile-time polymorphism (static binding via method overloading) and runtime polymorphism (dynamic binding via method overriding). The Java Language Specification defines method overriding rules governing signature matching, return type covariance, and access modifier constraints [citation:5].",
            "Beginner-Friendly Explanation: Polymorphism means 'many forms.' Think of a universal remote that can control different devices—you press 'play,' and a DVD player plays a disc, while a streaming box plays a movie. The command is the same, but the behavior depends on the actual object."
        ]
    },
    {
        title: "The Two Core Types of Polymorphism",
        definitions: [
            "Core Definition: Java supports two fundamental forms of polymorphism distinguished by when the method binding occurs: compile-time (static) and runtime (dynamic).",
            "Technical Definition: Static binding resolves method calls at compile time based on the reference type, while dynamic binding resolves calls at runtime based on the actual object type. The Java Language Specification defines which elements use each binding mechanism [citation:2][citation:9].",
            "Beginner-Friendly Explanation: Compile-time polymorphism is decided 'on paper' before the program runs. Runtime polymorphism is decided 'on the fly' while the program is running."
        ],
        lists: [
            {
                title: "Compile-time Polymorphism (Static Binding)",
                definitions: [
                    "Core Definition: Polymorphism resolved during compilation, achieved through method overloading where multiple methods share the same name but differ in parameter lists.",
                    "Technical Definition: Static binding looks at the type of the reference variable and is predetermined at compile time since a variable's type never changes. Used for data members, private methods, and static methods [citation:2][citation:9].",
                    "Beginner-Friendly Explanation: The compiler picks which method to call by looking at the 'label' (reference type) you're using, not what's actually inside the box."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Method overloading syntax",
                            code: `public class Calculator {
    // Same name, different parameter types
    public int add(int a, int b) {
        return a + b;
    }

    public double add(double a, double b) {
        return a + b;
    }

    // Same name, different number of parameters
    public int add(int a, int b, int c) {
        return a + b + c;
    }
}`,
                            explanations: [
                                "All three methods share the name 'add'.",
                                "The compiler distinguishes them by parameter types and count.",
                                "Return type alone cannot distinguish overloaded methods.",
                                "The correct method is selected at compile time based on argument types."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Compile-time polymorphism with overloaded methods",
                        codeExamples: [
                            {
                                description: "OverloadingDemo.java — Multiple add methods",
                                code: `public class OverloadingDemo {
    // int + int
    public static int add(int a, int b) {
        System.out.println("int add called");
        return a + b;
    }

    // double + double
    public static double add(double a, double b) {
        System.out.println("double add called");
        return a + b;
    }

    // String + String (concatenation)
    public static String add(String a, String b) {
        System.out.println("String add called");
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(5, 10));       // int version
        System.out.println(add(5.5, 10.5));   // double version
        System.out.println(add("Hello, ", "World!")); // String version
    }
}`,
                                explanations: [
                                    "Line 3: int version of add.",
                                    "Line 9: double version of add.",
                                    "Line 15: String version of add.",
                                    "Line 21: compiler selects int add (arguments are int literals).",
                                    "Line 22: compiler selects double add (arguments are double literals).",
                                    "Line 23: compiler selects String add (arguments are Strings).",
                                    "Each call is bound to its specific method at compile time."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `int add called
15
double add called
16.0
String add called
Hello, World!`,
                            explanations: [
                                "Each method prints its identifier before returning.",
                                "The compiler resolved each call based on argument types.",
                                "No runtime type checking is involved—binding is static."
                            ]
                        },
                        explanations: [
                            "Overloading is resolved entirely by the compiler based on the static types of arguments.",
                            "The output confirms which overload was invoked for each call."
                        ]
                    }
                ],
                commonCases: [
                    "Math libraries with operations for different numeric types.",
                    "Constructor overloading to provide multiple initialization options.",
                    "Convenience methods that accept fewer parameters and delegate to fuller versions."
                ]
            },
            {
                title: "Runtime Polymorphism (Dynamic Binding)",
                definitions: [
                    "Core Definition: Polymorphism resolved at runtime through method overriding, where a subclass provides its own implementation of a method declared in a superclass.",
                    "Technical Definition: Dynamic binding looks at the type of the actual object being pointed to, not the reference variable. This binding occurs while the program is running. Used for all non-static, non-private, non-final methods [citation:2][citation:3][citation:9].",
                    "Beginner-Friendly Explanation: Even if you're holding a 'Vehicle' remote, when you press 'move,' the actual car or plane decides what 'move' means for itself."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Method overriding syntax",
                            code: `class Animal {
    public void makeSound() {
        System.out.println("Some generic sound");
    }
}

class Dog extends Animal {
    @Override
    public void makeSound() {
        System.out.println("Woof!");
    }
}

class Cat extends Animal {
    @Override
    public void makeSound() {
        System.out.println("Meow!");
    }
}`,
                            explanations: [
                                "Animal declares makeSound() as the polymorphic method.",
                                "Dog overrides makeSound() with a specific implementation.",
                                "Cat overrides makeSound() with a different implementation.",
                                "@Override annotation triggers compile-time verification [citation:18][citation:24]."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Runtime polymorphism with method overriding",
                        codeExamples: [
                            {
                                description: "PolymorphismDemo.java — Animals making sounds",
                                code: `class Animal {
    public void makeSound() {
        System.out.println("Some generic sound");
    }
}

class Dog extends Animal {
    @Override
    public void makeSound() {
        System.out.println("Woof!");
    }
}

class Cat extends Animal {
    @Override
    public void makeSound() {
        System.out.println("Meow!");
    }
}

public class PolymorphismDemo {
    public static void main(String[] args) {
        // Upcasting: Dog and Cat stored as Animal
        Animal a1 = new Dog();
        Animal a2 = new Cat();
        Animal a3 = new Animal();

        // Dynamic method dispatch resolves the actual implementation
        a1.makeSound();  // Dog's version
        a2.makeSound();  // Cat's version
        a3.makeSound();  // Animal's version
    }
}`,
                                explanations: [
                                    "Line 2: Animal declares makeSound().",
                                    "Line 8: Dog overrides makeSound().",
                                    "Line 15: Cat overrides makeSound().",
                                    "Line 24: a1 is declared Animal but references Dog.",
                                    "Line 25: a2 is declared Animal but references Cat.",
                                    "Line 26: a3 references Animal directly.",
                                    "Lines 29-31: JVM dispatches to the actual object's method at runtime."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Woof!
Meow!
Some generic sound`,
                            explanations: [
                                "a1 references a Dog object → Dog's makeSound() executes.",
                                "a2 references a Cat object → Cat's makeSound() executes.",
                                "a3 references an Animal object → Animal's makeSound() executes.",
                                "The reference type (Animal) is the same for all three, but behavior differs."
                            ]
                        },
                        explanations: [
                            "The JVM determines which method to invoke based on the actual object type at runtime.",
                            "This is the essence of dynamic method dispatch [citation:3].",
                            "Adding new Animal subclasses requires no changes to existing code."
                        ]
                    }
                ],
                commonCases: [
                    "Collections framework: List interface with ArrayList/LinkedList implementations.",
                    "Event handling: different Listener implementations responding to the same event.",
                    "Template method pattern: superclass defines algorithm skeleton, subclasses fill in steps."
                ]
            }
        ]
    },
    {
        title: "The Execution Mechanism: Dynamic Method Dispatch",
        definitions: [
            "Core Definition: Dynamic method dispatch is the JVM mechanism that resolves overridden method calls at runtime based on the actual type of the object, not the declared type of the reference.",
            "Technical Definition: When an overridden method is called through a superclass reference, Java determines which version to execute based upon the type of the object being referred to at the time the call occurs. This determination is made at run time [citation:3].",
            "Beginner-Friendly Explanation: When you call a method on a variable, Java doesn't just look at what type the variable is—it looks at what kind of object is actually inside, and that object decides how to respond."
        ],
        lists: [
            {
                title: "How Dynamic Dispatch Works",
                definitions: [
                    "Core Definition: The runtime process by which the JVM selects the most specific implementation of a method based on the receiver object's actual class.",
                    "Technical Definition: The JVM uses a virtual method table (vtable) or similar mechanism to look up the correct method implementation. The call site is compiled to a virtual dispatch instruction that inspects the object's class metadata [citation:3][citation:10].",
                    "Beginner-Friendly Explanation: The JVM keeps a lookup table for each class. When a method is called, it checks the actual object's table to find the right version."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Dynamic dispatch in action",
                            code: `class Shape {
    public double area() { return 0; }
}

class Circle extends Shape {
    private double radius;
    public Circle(double r) { radius = r; }
    
    @Override
    public double area() { return Math.PI * radius * radius; }
}

class Rectangle extends Shape {
    private double w, h;
    public Rectangle(double w, double h) { this.w = w; this.h = h; }
    
    @Override
    public double area() { return w * h; }
}

public class DispatchDemo {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(5), new Rectangle(4, 6) };
        
        for (Shape s : shapes) {
            // Dynamic dispatch: JVM picks the right area()
            System.out.println(s.area());
        }
    }
}`,
                            explanations: [
                                "Shape declares area() returning 0 (default).",
                                "Circle overrides area() with πr².",
                                "Rectangle overrides area() with w×h.",
                                "The shapes array holds both Circle and Rectangle as Shape.",
                                "At runtime, the JVM dispatches to the correct area() based on actual type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Dynamic dispatch with a collection of shapes",
                        codeExamples: [
                            {
                                description: "ShapeDispatch.java — Polymorphic area calculation",
                                code: `import java.util.*;

abstract class Shape {
    public abstract double area();
    public abstract String name();
}

class Circle extends Shape {
    private double radius;
    public Circle(double r) { radius = r; }
    public double area() { return Math.PI * radius * radius; }
    public String name() { return "Circle"; }
}

class Rectangle extends Shape {
    private double width, height;
    public Rectangle(double w, double h) { width = w; height = h; }
    public double area() { return width * height; }
    public String name() { return "Rectangle"; }
}

public class ShapeDispatch {
    public static void main(String[] args) {
        List<Shape> shapes = Arrays.asList(
            new Circle(3),
            new Rectangle(4, 5),
            new Circle(1.5)
        );
        
        for (Shape s : shapes) {
            // Dynamic dispatch resolves area() and name()
            System.out.printf("%s: %.2f%n", s.name(), s.area());
        }
    }
}`,
                                explanations: [
                                    "Line 3-6: abstract Shape defines the polymorphic contract.",
                                    "Line 8-12: Circle implements area() and name().",
                                    "Line 14-18: Rectangle implements area() and name().",
                                    "Line 23-27: List<Shape> holds mixed shape types.",
                                    "Line 29-31: enhanced for loop calls name() and area() on each Shape.",
                                    "The JVM dispatches to the actual object's methods at runtime."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Circle: 28.27
Rectangle: 20.00
Circle: 7.07`,
                            explanations: [
                                "Circle(3): π × 9 ≈ 28.27.",
                                "Rectangle(4,5): 4 × 5 = 20.00.",
                                "Circle(1.5): π × 2.25 ≈ 7.07.",
                                "Each shape reports its own name and area."
                            ]
                        },
                        explanations: [
                            "The abstract Shape class defines the interface for all shapes.",
                            "Dynamic dispatch ensures the correct area() and name() execute for each object.",
                            "This pattern scales to any number of shape types without modifying the loop."
                        ]
                    }
                ],
                commonCases: [
                    "Collections framework: iterating over a List interface with various implementations.",
                    "GUI frameworks: handling events through common listener interfaces.",
                    "Plugin architectures: loading implementations dynamically and invoking through common interfaces."
                ]
            }
        ]
    },
    {
        title: "Reference Variable Casting",
        definitions: [
            "Core Definition: Casting in Java's type hierarchy involves converting a reference from one type to another, either widening (upcasting) or narrowing (downcasting).",
            "Technical Definition: Upcasting converts a subclass reference to a superclass reference and is implicit. Downcasting converts a superclass reference back to a subclass reference and requires explicit cast syntax. Improper downcasting throws ClassCastException at runtime [citation:6][citation:13].",
            "Beginner-Friendly Explanation: Upcasting is like putting a specific tool into a general toolbox—it always fits. Downcasting is taking it back out—you need to remember exactly what tool it was, or you'll grab the wrong thing."
        ],
        lists: [
            {
                title: "Upcasting",
                definitions: [
                    "Core Definition: Converting a subclass reference to a superclass reference, which happens implicitly and is always safe.",
                    "Technical Definition: Upcasting uses a widening reference conversion. The compiler performs the conversion automatically and implicitly. The reference type becomes more general, and only members declared in the superclass are accessible through the reference [citation:1][citation:6][citation:13].",
                    "Beginner-Friendly Explanation: You can always treat a Dog as an Animal—no questions asked. But once you do, you can only do 'Animal things' with it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Upcasting syntax",
                            code: `// Implicit upcasting (no cast operator needed)
Animal a = new Dog();

// Also valid with explicit cast (redundant but legal)
Animal a2 = (Animal) new Dog();

// Upcasting in method parameters
public void processAnimal(Animal a) { ... }
processAnimal(new Dog());  // Dog upcast to Animal`,
                            explanations: [
                                "Line 2: Dog object assigned to Animal reference—implicit widening.",
                                "Line 5: explicit cast is allowed but unnecessary.",
                                "Line 8-9: Dog argument upcast to Animal parameter type.",
                                "Only Animal's members are accessible through the Animal reference."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Upcasting with method dispatch",
                        codeExamples: [
                            {
                                description: "UpcastingDemo.java — Accessing overridden behavior",
                                code: `class Animal {
    public void eat() {
        System.out.println("Animal eats");
    }
}

class Dog extends Animal {
    @Override
    public void eat() {
        System.out.println("Dog eats kibble");
    }
    
    public void fetch() {
        System.out.println("Dog fetches ball");
    }
}

public class UpcastingDemo {
    public static void main(String[] args) {
        // Upcast: Dog object stored as Animal
        Animal a = new Dog();
        
        // Overridden method still uses Dog's implementation
        a.eat();  // "Dog eats kibble"
        
        // Cannot call fetch() through Animal reference
        // a.fetch();  // Compile error
    }
}`,
                                explanations: [
                                    "Line 2-6: Animal.eat() default implementation.",
                                    "Line 8-14: Dog overrides eat() and adds fetch().",
                                    "Line 20: Dog object upcast to Animal reference.",
                                    "Line 23: a.eat() dispatches to Dog's override.",
                                    "Line 26: fetch() is not accessible—not in Animal's API."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Dog eats kibble`,
                            explanations: [
                                "The overridden method still uses Dog's implementation.",
                                "Upcasting does not 'lose' the object's identity—only the accessible API narrows.",
                                "fetch() requires downcasting to Dog to access."
                            ]
                        },
                        explanations: [
                            "Upcasting provides a general interface while preserving polymorphic behavior.",
                            "This is the foundation of programming to interfaces."
                        ]
                    }
                ],
                commonCases: [
                    "Storing different subclass objects in a superclass-typed collection.",
                    "Passing subclass objects to methods expecting a superclass parameter.",
                    "Implementing interfaces: a class instance is upcast to the interface type."
                ]
            },
            {
                title: "Downcasting",
                definitions: [
                    "Core Definition: Converting a superclass reference back to a subclass reference, requiring an explicit cast and carrying the risk of ClassCastException.",
                    "Technical Definition: Downcasting uses a narrowing reference conversion. The programmer must use the cast operator (Subtype). The JVM performs a runtime type check; if the object is not actually an instance of the target type, ClassCastException is thrown [citation:6][citation:13].",
                    "Beginner-Friendly Explanation: You have an 'Animal' variable but need to do dog-specific things. You must explicitly say 'I know this is really a Dog'—and if you're wrong, Java throws an error."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Downcasting syntax",
                            code: `// Upcast first (required for a valid downcast)
Animal a = new Dog();

// Downcast with explicit cast operator
Dog d = (Dog) a;

// Now Dog-specific methods are accessible
d.fetch();

// Safe downcasting with instanceof check
if (a instanceof Dog) {
    Dog d2 = (Dog) a;
    d2.fetch();
}`,
                            explanations: [
                                "Line 2: Dog upcast to Animal.",
                                "Line 5: explicit downcast back to Dog.",
                                "Line 8: fetch() now accessible.",
                                "Line 11-13: instanceof guard prevents ClassCastException."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Safe downcasting with instanceof",
                        codeExamples: [
                            {
                                description: "DowncastingDemo.java — Guarded downcast",
                                code: `class Animal {
    public void eat() { System.out.println("Animal eats"); }
}

class Dog extends Animal {
    @Override
    public void eat() { System.out.println("Dog eats kibble"); }
    public void fetch() { System.out.println("Dog fetches ball"); }
}

class Cat extends Animal {
    @Override
    public void eat() { System.out.println("Cat eats fish"); }
    public void scratch() { System.out.println("Cat scratches"); }
}

public class DowncastingDemo {
    public static void main(String[] args) {
        Animal[] animals = { new Dog(), new Cat(), new Dog() };
        
        for (Animal a : animals) {
            a.eat();  // Polymorphic dispatch
            
            // Safe downcasting with instanceof
            if (a instanceof Dog) {
                Dog d = (Dog) a;
                d.fetch();
            } else if (a instanceof Cat) {
                Cat c = (Cat) a;
                c.scratch();
            }
        }
    }
}`,
                                explanations: [
                                    "Line 2-5: Animal base class.",
                                    "Line 7-11: Dog with fetch().",
                                    "Line 13-17: Cat with scratch().",
                                    "Line 22: array of mixed Animal types.",
                                    "Line 25: polymorphic eat() call.",
                                    "Line 28-32: instanceof checks guard downcasts to access specific methods."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Dog eats kibble
Dog fetches ball
Cat eats fish
Cat scratches
Dog eats kibble
Dog fetches ball`,
                            explanations: [
                                "Each animal's eat() dispatches correctly.",
                                "instanceof identifies the actual type.",
                                "Downcasting grants access to fetch() or scratch().",
                                "No ClassCastException occurs because checks precede casts."
                            ]
                        },
                        explanations: [
                            "instanceof is essential before downcasting to prevent runtime exceptions.",
                            "Modern Java (16+) allows pattern matching: if (a instanceof Dog d) combines check and cast [citation:4]."
                        ]
                    }
                ],
                commonCases: [
                    "Processing heterogeneous collections where specific subtype behavior is needed.",
                    "Implementing equals() methods that check the actual class of the argument.",
                    "Working with legacy APIs that return Object references."
                ]
            }
        ]
    },
    {
        title: "Essential Supporting Concepts",
        definitions: [
            "Core Definition: Foundational Java features and operators that enable, support, or safely complement polymorphic behavior.",
            "Technical Definition: Interfaces, abstract classes, the instanceof operator, and covariant return types form the structural and safety framework within which polymorphism operates [citation:1][citation:4][citation:12].",
            "Beginner-Friendly Explanation: These are the tools that make polymorphism practical and safe—contracts for what methods exist, checks for what type an object really is, and rules for returning the right kinds of values."
        ],
        lists: [
            {
                title: "Interfaces & Abstract Classes",
                definitions: [
                    "Core Definition: Abstract types that define method signatures without (or with partial) implementation, serving as the structural contract for polymorphic hierarchies.",
                    "Technical Definition: An interface is a reference type containing only abstract methods, default methods, static methods, and constants. An abstract class is a class that cannot be instantiated and may contain abstract methods. Both enable polymorphic substitution [citation:1].",
                    "Beginner-Friendly Explanation: Interfaces are like job descriptions—they say what must be done but not how. Abstract classes are like partially built houses—some rooms are done, others are just framed."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Interface and abstract class syntax",
                            code: `// Interface: pure contract
interface Flyable {
    void fly();
    default void land() { System.out.println("Landing..."); }
}

// Abstract class: partial implementation
abstract class Vehicle {
    protected String name;
    
    public Vehicle(String name) { this.name = name; }
    
    public abstract void move();
    
    public void describe() {
        System.out.println("Vehicle: " + name);
    }
}`,
                            explanations: [
                                "Interface methods are implicitly public and abstract (except default/static).",
                                "default methods provide implementation without breaking implementers.",
                                "Abstract class can have constructors, fields, and concrete methods.",
                                "Abstract methods must be implemented by concrete subclasses."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Polymorphism through an interface",
                        codeExamples: [
                            {
                                description: "InterfacePolymorphism.java — Flyable contract",
                                code: `interface Flyable {
    void fly();
}

class Bird implements Flyable {
    public void fly() {
        System.out.println("Bird flaps wings");
    }
}

class Airplane implements Flyable {
    public void fly() {
        System.out.println("Airplane uses engines");
    }
}

public class InterfacePolymorphism {
    public static void main(String[] args) {
        Flyable[] flyers = { new Bird(), new Airplane() };
        
        for (Flyable f : flyers) {
            f.fly();  // Polymorphic dispatch
        }
    }
}`,
                                explanations: [
                                    "Line 1-3: Flyable interface defines the contract.",
                                    "Line 5-9: Bird implements fly() with wing behavior.",
                                    "Line 11-15: Airplane implements fly() with engine behavior.",
                                    "Line 20: array of Flyable holds both types.",
                                    "Line 22: polymorphic dispatch calls the correct fly()."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Bird flaps wings
Airplane uses engines`,
                            explanations: [
                                "Both Bird and Airplane are Flyable.",
                                "The JVM dispatches to each class's fly() implementation.",
                                "No inheritance relationship exists between Bird and Airplane."
                            ]
                        },
                        explanations: [
                            "Interfaces enable polymorphism across otherwise unrelated classes.",
                            "This is the basis of many Java framework designs."
                        ]
                    }
                ],
                commonCases: [
                    "Collections framework: List, Set, Map interfaces with multiple implementations.",
                    "JDBC: Connection, Statement, ResultSet interfaces.",
                    "Callback patterns: Runnable, Callable, event listeners."
                ]
            },
            {
                title: "instanceof Operator",
                definitions: [
                    "Core Definition: A binary operator that tests whether an object is an instance of a specified type, returning true or false.",
                    "Technical Definition: The instanceof operator performs a runtime type check. It returns true if the object is non-null and is an instance of the specified type or a subtype thereof. Since Java 16, pattern matching allows the declaration of a pattern variable in the instanceof expression [citation:4][citation:11].",
                    "Beginner-Friendly Explanation: instanceof asks 'Is this object really a Dog?' before you try to treat it like one."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "instanceof syntax variants",
                            code: `// Traditional instanceof
if (obj instanceof Dog) {
    Dog d = (Dog) obj;  // Separate cast needed
    d.fetch();
}

// Pattern matching instanceof (Java 16+)
if (obj instanceof Dog d) {
    // d is already cast and in scope
    d.fetch();
}

// Negated pattern with early return
if (!(obj instanceof Dog d)) {
    return;
}
// d is in scope here
d.fetch();`,
                            explanations: [
                                "Line 2-5: traditional check and separate cast.",
                                "Line 8-11: pattern variable d declared and initialized in one step.",
                                "Line 14-17: negated pattern with flow scoping—d is available after the check."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Pattern matching instanceof for safe downcasting",
                        codeExamples: [
                            {
                                description: "InstanceofPattern.java — Modern type checking",
                                code: `class Shape {}

class Circle extends Shape {
    double radius;
    Circle(double r) { radius = r; }
}

class Rectangle extends Shape {
    double width, height;
    Rectangle(double w, double h) { width = w; height = h; }
}

public class InstanceofPattern {
    public static double getArea(Shape s) {
        // Pattern matching instanceof (Java 16+)
        if (s instanceof Circle c) {
            return Math.PI * c.radius * c.radius;
        } else if (s instanceof Rectangle r) {
            return r.width * r.height;
        }
        return 0;
    }

    public static void main(String[] args) {
        Shape circle = new Circle(5);
        Shape rect = new Rectangle(4, 6);
        
        System.out.println("Circle area: " + getArea(circle));
        System.out.println("Rectangle area: " + getArea(rect));
    }
}`,
                                explanations: [
                                    "Line 13-21: getArea() uses pattern matching instanceof.",
                                    "Line 16: Circle c declares c as Circle and casts automatically.",
                                    "Line 18: Rectangle r declares r as Rectangle.",
                                    "Line 26-27: Circle and Rectangle objects created and upcast.",
                                    "Line 29-30: polymorphic getArea() dispatches based on actual type."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Circle area: 78.53981633974483
Rectangle area: 24.0`,
                            explanations: [
                                "Circle(5): π × 25 ≈ 78.54.",
                                "Rectangle(4,6): 4 × 6 = 24.0.",
                                "Pattern matching eliminates the separate cast step."
                            ]
                        },
                        explanations: [
                            "Pattern matching instanceof reduces boilerplate and potential errors.",
                            "The pattern variable is scoped to the block where the pattern matched."
                        ]
                    }
                ],
                commonCases: [
                    "Safe downcasting before calling subtype-specific methods.",
                    "Implementing equals() methods with class checks.",
                    "Visitor pattern implementations with type dispatch."
                ]
            },
            {
                title: "Covariant Return Types",
                definitions: [
                    "Core Definition: A feature allowing an overriding method in a subclass to return a subtype of the return type declared in the overridden superclass method.",
                    "Technical Definition: Introduced in Java 5, covariant return types permit the return type of an overriding method to be a subtype of the return type of the overridden method. This supports the Liskov substitution principle by allowing more specific return types without violating the superclass contract [citation:12][citation:18][citation:29].",
                    "Beginner-Friendly Explanation: If the parent says 'I return an Animal,' the child can say 'I return a Dog'—that's more specific but still valid."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Covariant return type syntax",
                            code: `class Animal {
    public Animal reproduce() {
        return new Animal();
    }
}

class Dog extends Animal {
    @Override
    public Dog reproduce() {  // Covariant return: Dog is subtype of Animal
        return new Dog();
    }
}

// Usage
Dog d = new Dog().reproduce();  // No cast needed!`,
                            explanations: [
                                "Line 2: Animal.reproduce() returns Animal.",
                                "Line 8: Dog.reproduce() returns Dog (subtype of Animal).",
                                "Line 9: @Override confirms valid override.",
                                "Line 15: no downcast needed—Dog.reproduce() returns Dog directly."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Covariant return types with a builder hierarchy",
                        codeExamples: [
                            {
                                description: "CovariantReturn.java — Fluent builder pattern",
                                code: `class Animal {
    protected String name;
    
    public Animal setName(String name) {
        this.name = name;
        return this;  // Returns Animal
    }
    
    public String toString() { return "Animal: " + name; }
}

class Dog extends Animal {
    @Override
    public Dog setName(String name) {  // Covariant return: Dog
        this.name = name;
        return this;
    }
    
    public Dog bark() {
        System.out.println(name + " barks!");
        return this;
    }
}

public class CovariantReturn {
    public static void main(String[] args) {
        // Without covariant returns, this would need casting:
        Dog d = new Dog().setName("Rex").bark();
        
        System.out.println(d);
    }
}`,
                                explanations: [
                                    "Line 4-7: Animal.setName() returns Animal.",
                                    "Line 14-18: Dog.setName() returns Dog (covariant).",
                                    "Line 20-23: Dog.bark() returns Dog for chaining.",
                                    "Line 28: chained calls—setName() returns Dog, so bark() is accessible.",
                                    "Without covariant returns, setName() would return Animal, breaking the chain."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Rex barks!\nAnimal: Rex`,
                            explanations: [
                                "setName(\"Rex\") returns the Dog object.",
                                "bark() prints the message and returns Dog for further chaining.",
                                "The final println outputs the toString() result."
                            ]
                        },
                        explanations: [
                            "Covariant return types are essential for fluent APIs and builders.",
                            "They maintain type safety while providing more specific return types."
                        ]
                    }
                ],
                commonCases: [
                    "Builder patterns where each method returns the concrete builder type.",
                    "Object.clone() overrides returning the specific class type.",
                    "Factory methods in class hierarchies returning specific subtypes."
                ]
            }
        ]
    },
    {
        title: "References",
        definitions: [
            "Core Definition: Authoritative sources for Java polymorphism specifications, tutorials, and best practices.",
            "Technical Definition: Official Oracle documentation, the Java Language Specification, and recognized educational resources provide definitive rules and examples for polymorphic behavior.",
            "Beginner-Friendly Explanation: These are the official books and websites where you can learn more about Java polymorphism."
        ],
        lists: [
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials: Polymorphism - https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html",
                    "Java Language Specification: Method Overriding - https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
                    "Oracle Java Language Updates: Pattern Matching for instanceof - https://docs.oracle.com/en/java/javase/25/language/pattern-matching.html",
                    "Baeldung: Covariant Return Type in Java - https://www.baeldung.com/java-covariant-return-type",
                    "Baeldung: Upcasting vs. Downcasting in Java - https://www.baeldung.com/java-upcasting-vs-downcasting",
                    "Cornell CS: Static and Dynamic Binding - https://www.cs.cornell.edu/courses/cs211/2004fa/Sections/section%202/inher1.htm",
                    "Google Java Style Guide: @Override Annotation - https://google.github.io/styleguide/javaguide.html#s6.1-override-annotation"
                ]
            }
        ]
    }
]/*[
    {
        title: 'What is Polymorphism?',
        definition: `Polymorphism in Java means "many forms", the ability of an object to take on different forms depending on the context.
        It allows a single interface or method name to be used for different underlying types or behaviors.`,
    }, {
        title: 'Types of Polymorphism',
        definitions: [
            'Compile-time Polymorphism (Method Overloading)', 
            'Runtime Polymorphism (Method Overriding)'
        ],
        lists: [
                {
                    title: 'Compile-time Polymorphism (Method Overloading)',
                    definitions: [
                        <span>It allows multiple methods with the <strong>same name but different parameters</strong>.</span>,
                        <span>Methods must differ in <strong>number, type, or sequence of parameters</strong>.</span>,
                        <span>Decided by the compiler (method signature differences).</span>
                    ],
                    example: {
                        codeExample: {
                            description: 'Usage',
                            code: `class MathUtil {
    int add(int a, int b) { 
        return a + b; 
    }

    double add(double a, double b) { 
        return a + b; 
    }
}
    
public class Main {
    public static void main(String[] args) {
        MathUtil m = new MathUtil();

        System.out.println(m.add(5, 3));      // calls int version
        System.out.println(m.add(5.5, 3.3));  // calls double version
    }
}`
                        },outputExample: {outputCode: '8\n8.8'},
                        explanations: [
                            `The compiler decides which method to call based on argument types.`,
                            `Overloading cannot be done by changing return type alone. `
                        ]
                    }
                },
                {
                    title: 'Runtime Polymorphism (Method Overriding)',
                    definitions: [
                        <span>It occurs when a subclass provides its own version of a method defined in the superclass.</span>,
                        <span>Decided during program execution (actual object type matters).</span>,
                        <span>Requires inheritance and a method with the same signature.</span>,
                    ],
                    example: {
                        codeExample: {
                            description: 'Usage',
                            code: `class Animal {
    void sound() {
        System.out.println("Animal makes a sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Dog barks");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog(); // reference is Animal, object is Dog
        a.sound();
    }
}`
                        }, outputExample: {outputCode: 'Dog Barks'},
                        explanations: [
                            `The actual object type (Dog) decides which method is executed.`,
                            `This enables dynamic behavior at runtime. `,
                            `Decided during program execution (actual object type matters).`
                        ]
                    }
                }
            ]
    }, {
        title: 'Upcasting and Downcasting',
        lists: [
                {
                    title: 'Upcasting (Widening)',
                    definitions: [
                        `Assigning a subclass object to a superclass reference.`,
                        `Implicit conversion (no typecasting required).`,
                        `Allows dynamic method dispatch.`
                    ],
                    example: {
                        codeExample: {
                            code: `Animal a = new Dog(); // upcasting
a.sound();            // calls Dog's overridden method`
                        }
                    }
                }, {
                    title: 'Downcasting (Narrowing)',
                    definitions: [
                        `Converting a superclass reference back to a subclass type.`,
                        `Explicit typecasting required ((Child)).`,
                        `Must be done carefully to avoid ClassCastException.`
                    ],
                    example: {
                        codeExample: {
                            code: `class Animal {
    void makeSound() { 
        System.out.println("Animal makes a sound"); 
    }
}

class Dog extends Animal {
    void bark() { 
        System.out.println("Dog barks"); 
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();  // Upcasting
        Dog d = (Dog) a;       // Downcasting
        d.bark();              // Now we can call Dog-specific methods
    }
}`
                        }
                    }
                }
            ]
    }, {
                title: 'Key Differences: Overloading vs Overriding',
                table: {
                    equalWidth: true,
                    th: ['Feature', 'Overloading (Static)', 'Overriding (Dynamic)'],
                    td: [
                        ['Resolution Time', 'Compile-time', 'Runtime'],
                        ['Method Signature', 'Must be different', 'Must be same'],
                        ['Return Type', 'Can be different (if compatible)', 'Must be same or covariant'],
                        ['Access Modifier', 'Can change (less restrictive)', 'Can change (more accessible)'],
                        ['Inheritance Required', '❌', '✅'],
                    ]
                }
            }
]*/

export const JavaSuperKeyword: Components[] = [
    {
            title: 'What is super Keyword?',
            definitions: [
                <span>The super keyword in Java is used to refer to the immediate parent class.</span>,
                <span>It allows access to parent class variables, methods, and constructors.</span>
            ],
            example: {
                codeExample: {
                    code: `class Animal {
    String type = "Animal";
}

class Dog extends Animal {
    String type = "Dog";

    void show() {
        System.out.println(type);       // Child class variable    Dog
        System.out.println(super.type); // Parent class variable   Animal
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.show();
    }
}`
                }, outputExample: {outputCode: `Dog\nAnimal`}
            }
        }, {
            title: 'Using super to Call Parent Class Methods',
            definition: `Used when the subclass overrides a method and still needs to call the parent’s version.`,
            example: {
                codeExample: {
                    code: `class Animal {
    void sound() { 
        System.out.println("Animal makes a sound"); 
    }
}

class Dog extends Animal {
    void sound() { 
        System.out.println("Dog barks"); 
    }

    void makeSound() {
        super.sound(); // Calls parent method
        sound();       // Calls child method
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d. makeSound();
    }
}`,             explanations: [
                    `super.sound() invokes the parent’s sound() method.`,
                    `sound() (without super) calls the child’s overridden version.`
                ]
                }, outputExample: {outputCode: `Animal makes a sound\nDog barks`},
            }
        }, {
            title: 'Using super() to Call Parent Class Constructor',
            definition: 'Used inside a subclass constructor to call the parent class constructor (must be the first statement).',
            example: {
                codeExample: {
                    code: `class Animal {
    Animal(String name) {
        System.out.println("Animal name: " + name);
    }
}

class Dog extends Animal {
    Dog(String name) {
        super(name); // Calls parent constructor
        System.out.println("Dog constructor called");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog("Buddy");
    }
}`
                }, outputExample: {outputCode: `Animal name: Buddy\nDog constructor called`},
                explanations: [
                    `super(name) calls the constructor of the parent class.`,
                    `Always appears as the first statement in a subclass constructor.`
                ]
            }
        }, {
            title: 'Accessing Hidden Members',
            definitions: [
                `When a subclass defines a variable or method with the same name as the parent, the parent’s member is hidden, use super to access it. `,
                `Useful to differentiate overlapping variable names. `
            ],
            example: {
                codeExample: {
                    code: `class Parent {
    int number = 10;
}

class Child extends Parent {
    int number = 20;
    void printNumbers() {
        System.out.println(number);       // 20
        System.out.println(super.number); // 10
    }
}

public class Main {
    public static void main(String[] args) {
        Child c = new Child();
        c.printNumbers();
    }
}`
                }, explanation: `super.number accesses the parent’s field, not the overridden one.`
            }
        }, {
            title: 'super vs this',
            definition: `Both must be the first line in a constructor.`,
            table: {
                equalWidth: true,
                th: ['Feature', 'super', 'this'],
                td: [
                    ['Refers to', 'Parent class', 'Current or Same class'],
                    ['Used for', 'Accessing parent methods / variables / constructors', 'Accessing current class methods / variables / constructors'],
                    ['Can call constructors', 'Yes (using super())', 'Yes (using this())'],
                    ['Common use', 'Resolve name conflicts', 'Refer to current instance'],
                ]
            }
        }
]
