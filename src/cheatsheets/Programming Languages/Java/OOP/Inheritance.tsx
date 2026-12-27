import { type Components } from "../../../../components/Documentation"

export const JavaInheritance: Components[] = [
    {
        title: "Java Inheritance",
        definitions: [
            "Inheritance is a mechanism in object-oriented programming where a new class (subclass) is derived from an existing class (superclass), acquiring its fields and methods while also being able to add or override them.",
            "In Java, inheritance is implemented with the 'extends' keyword. The subclass inherits all non-private members of the superclass, can add new members, and can override inherited methods to provide specialized behavior. Java supports single inheritance for classes (one superclass) but multiple inheritance of interfaces.",
            "Inheritance is like a child inheriting traits from a parent. The child class automatically gets everything the parent class has, but can also have its own unique traits or modify the inherited ones."
        ]
    },
    {
        title: "Superclass and Subclass (Basic Inheritance)",
        definitions: [
            "A superclass (parent/base class) is the class from which another class inherits. A subclass (child/derived class) is the class that inherits from a superclass.",
            "In Java, a class becomes a subclass by using the 'extends' keyword followed by the superclass name. The subclass inherits all accessible fields and methods of the superclass, and can add its own members or override inherited methods. Java enforces single inheritance for classes.",
            "Think of a superclass as a general category (e.g., Vehicle) and a subclass as a specific type (e.g., Car). Car inherits common features from Vehicle like speed and fuel, but adds its own like number of doors."
        ],
        lists: [
            {
                title: "extends Keyword",
                definitions: [
                    "The 'extends' keyword is used in a class declaration to specify the superclass that the class inherits from.",
                    "Syntax: class SubClass extends SuperClass { ... }. The subclass inherits all non-private members of SuperClass. The extends clause establishes an 'is-a' relationship, where SubClass is a subtype of SuperClass.",
                    "When you write 'class Dog extends Animal', you are saying Dog is a type of Animal. Dog gets all the behaviors and properties of Animal automatically."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General extends syntax",
                            code: `[access_modifier] class SubClassName extends SuperClassName {
    // subclass body: additional fields, methods, overrides
}`,
                            explanations: [
                                "SubClassName is the new class.",
                                "SuperClassName is the existing class being inherited from.",
                                "The subclass automatically inherits accessible members of the superclass.",
                                "Only one superclass is allowed (no multiple inheritance of classes).",
                                "The subclass can be public or package-private, but the superclass must be accessible."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Basic inheritance example",
                        codeExamples: [
                            {
                                description: "Superclass Animal and subclass Dog",
                                code: `// Superclass
public class Animal {
    protected String name;

    public void eat() {
        System.out.println("Animal eats");
    }
}

// Subclass
public class Dog extends Animal {
    public void bark() {
        System.out.println(name + " barks");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.name = "Buddy";  // inherited protected field
        dog.eat();           // inherited method
        dog.bark();          // subclass method
    }
}`,
                                explanations: [
                                    "Dog extends Animal, inheriting the name field and eat() method.",
                                    "The protected name field is accessible in Dog because it's a subclass.",
                                    "Dog adds a new method bark().",
                                    "In main, a Dog object can use inherited and new members.",
                                    "Output shows inherited and subclass behavior."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Animal eats
Buddy barks`,
                            explanations: [
                                "dog.eat() prints 'Animal eats' (inherited).",
                                "dog.bark() prints 'Buddy barks' (subclass method)."
                            ]
                        },
                        explanations: [
                            "Demonstrates inheritance of fields and methods.",
                            "Shows how subclass can add new functionality."
                        ]
                    }
                ],
                commonCases: [
                    "Creating specialized classes from general ones (e.g., Car from Vehicle).",
                    "Modeling hierarchical domain entities.",
                    "Reusing base functionality in multiple subclasses.",
                    "Extending framework base classes."
                ]
            },
            {
                title: "Inheritance Hierarchy and Object Class",
                definitions: [
                    "In Java, all classes are part of a single-rooted hierarchy with java.lang.Object at the top. Every class implicitly extends Object if no other superclass is specified.",
                    "The Object class is the ultimate superclass of all classes. It provides methods like toString(), equals(), hashCode(), getClass(), etc. A class can have multiple levels of inheritance (e.g., A extends B extends C).",
                    "Imagine a family tree where the original ancestor is Object. Every class is a descendant of Object, and they inherit basic abilities like toString() and equals() from it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Implicit and explicit Object inheritance",
                            code: `// Implicit extends Object
public class MyClass {
    // inherits Object methods
}

// Explicit extends Object (rare)
public class MyClass extends Object {
}`,
                            explanations: [
                                "All classes ultimately inherit from Object.",
                                "Common Object methods: toString(), equals(), hashCode(), clone(), finalize().",
                                "You can override these methods to customize behavior."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using Object methods inherited by all classes",
                        codeExamples: [
                            {
                                description: "Overriding toString()",
                                code: `public class Point {
    private int x, y;
    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
    @Override
    public String toString() {
        return "Point(" + x + "," + y + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Point p = new Point(3, 4);
        System.out.println(p.toString()); // inherited from Object, overridden
    }
}`,
                                explanations: [
                                    "Point extends Object implicitly.",
                                    "Overrides toString() from Object.",
                                    "When printed, the overridden method is called.",
                                    "Output shows custom string representation."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Point(3,4)`,
                            explanations: [
                                "toString() returns 'Point(3,4)'.",
                                "println calls toString() automatically."
                            ]
                        },
                        explanations: [
                            "Demonstrates Object inheritance and method overriding.",
                            "Common practice to override toString for meaningful output."
                        ]
                    }
                ],
                commonCases: [
                    "Overriding equals() and hashCode() for value comparison.",
                    "Using Object references for heterogeneous collections.",
                    "Relying on getClass() or instanceof for type checks."
                ]
            },
            {
                title: "Single Inheritance vs Multiple Inheritance",
                definitions: [
                    "Single inheritance means a class can inherit from only one direct superclass. Multiple inheritance means inheriting from more than one class, which Java does not support for classes but supports via interfaces.",
                    "Java supports single implementation inheritance (one class) and multiple interface inheritance. This avoids ambiguity (diamond problem) that arises when two superclasses have methods with the same signature.",
                    "Imagine you can have only one biological father (single inheritance), but you can learn skills from many mentors (interfaces). Java enforces this to keep things simple and avoid conflicts."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Interface implementation for multiple inheritance",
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
                                "Duck implements two interfaces, achieving multiple inheritance of type.",
                                "Must provide implementations for all interface methods.",
                                "No ambiguity because interfaces only define method signatures."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Multiple interfaces",
                        codeExamples: [
                            {
                                description: "Class implementing multiple interfaces",
                                code: `interface Printable {
    void print();
}
interface Scanable {
    void scan();
}
class MultiFunctionPrinter implements Printable, Scanable {
    public void print() { System.out.println("Printing"); }
    public void scan() { System.out.println("Scanning"); }
}

public class Main {
    public static void main(String[] args) {
        MultiFunctionPrinter mfp = new MultiFunctionPrinter();
        mfp.print();
        mfp.scan();
    }
}`,
                                explanations: [
                                    "MultiFunctionPrinter implements both Printable and Scanable.",
                                    "Provides implementations for all interface methods.",
                                    "This simulates multiple inheritance of type.",
                                    "Output shows both methods."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Printing
Scanning`,
                            explanations: [
                                "print() prints 'Printing'.",
                                "scan() prints 'Scanning'."
                            ]
                        },
                        explanations: [
                            "Demonstrates multiple interface implementation.",
                            "Allows a class to assume multiple roles."
                        ]
                    }
                ],
                commonCases: [
                    "Modeling classes that need to support multiple behaviors (e.g., Comparable, Serializable).",
                    "Decoupling API from implementation.",
                    "Avoiding inheritance when composition is more appropriate."
                ]
            },
            {
                title: "Access Modifiers in Inheritance",
                definitions: [
                    "Access modifiers determine which inherited members are accessible in the subclass. Private members are not inherited; public and protected are inherited; package-private is inherited only within the same package.",
                    "In Java, public members are inherited and accessible everywhere. Protected members are inherited and accessible in subclasses and same package. Package-private members are inherited only if the subclass is in the same package. Private members are not accessible directly but still exist in the object.",
                    "Think of inheritance like receiving a box from a parent. Some items are public (anyone can use), some protected (family can use), some package-private (only those in same house), and private items stay locked in the parent's room."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Access modifiers and inheritance",
                            code: `package pkg1;
public class Parent {
    public int publicField = 1;
    protected int protectedField = 2;
    int packageField = 3; // package-private
    private int privateField = 4;
}

package pkg2;
import pkg1.Parent;
public class Child extends Parent {
    public void test() {
        System.out.println(publicField);    // accessible
        System.out.println(protectedField); // accessible (subclass)
        // System.out.println(packageField); // not accessible (different package)
        // System.out.println(privateField); // not accessible
    }
}`,
                            explanations: [
                                "publicField is accessible anywhere.",
                                "protectedField is accessible in subclass even in different package.",
                                "packageField not accessible because Child is in different package.",
                                "privateField never accessible outside Parent."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Protected member access in subclass",
                        codeExamples: [
                            {
                                description: "Using protected field",
                                code: `package animals;
public class Animal {
    protected String sound = "generic";
    protected void makeSound() {
        System.out.println(sound);
    }
}

package pets;
import animals.Animal;
public class Dog extends Animal {
    public void bark() {
        sound = "Woof"; // can modify protected field
        makeSound();    // can call protected method
    }
}`,
                                explanations: [
                                    "Dog inherits protected field sound and method makeSound.",
                                    "It can modify and call them.",
                                    "This is allowed because Dog is a subclass."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If bark() called on a Dog object: Woof`,
                            explanations: [
                                "sound set to 'Woof', makeSound prints it."
                            ]
                        },
                        explanations: [
                            "Shows protected inheritance across packages."
                        ]
                    }
                ],
                commonCases: [
                    "Designing for inheritance: making methods protected for subclasses.",
                    "Keeping internal fields private but exposing protected getters.",
                    "Using package-private for classes in same package."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Trying to access private superclass member directly",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class Parent {
    private int secret = 42;
}
public class Child extends Parent {
    public void show() {
        System.out.println(secret); // error: secret has private access
    }
}`,
                                explanations: [
                                    "Private fields are not inherited or accessible.",
                                    "Must use a public/protected getter if available."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Parent {
    private int secret = 42;
    public int getSecret() { return secret; }
}
public class Child extends Parent {
    public void show() {
        System.out.println(getSecret()); // access via getter
    }
}`,
                                explanations: [
                                    "Use public getter to access private field."
                                ]
                            }
                        ],
                        explanations: [
                            "Private members are not directly accessible, use accessor methods."
                        ]
                    },
                    {
                        description: "Trying to extend a final class",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public final class FinalClass {}
public class Sub extends FinalClass {} // error: cannot inherit from final FinalClass`,
                                explanations: [
                                    "Final classes cannot be subclassed."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class NonFinalClass {}
public class Sub extends NonFinalClass {}`,
                                explanations: [
                                    "Remove final or use composition."
                                ]
                            }
                        ],
                        explanations: [
                            "Final prevents inheritance; design accordingly."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Inheritance - https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html",
                    "Java Language Specification SE 17 - Chapter 8: Classes - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html",
                    "Effective Java (3rd Edition) - Item 19: Design and document for inheritance or else prohibit it - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Oracle Java Tutorials - Object as a Superclass - https://docs.oracle.com/javase/tutorial/java/IandI/objectclass.html"
                ]
            }
        ]
    },
    {
        title: "Method Overriding",
        definitions: [
            "Method overriding occurs when a subclass provides a specific implementation of a method that is already defined in its superclass, with the same method signature.",
            "In Java, overriding requires the same method name, parameter list, and return type (or covariant return type). The method in the subclass must have access at least as permissive as the superclass method. The @Override annotation is optional but recommended.",
            "Overriding is like a child learning a skill from a parent but doing it differently. The parent says 'speak', and the child says 'I want to speak in my own way'."
        ],
        lists: [
            {
                title: "@Override Annotation",
                definitions: [
                    "The @Override annotation is a compile-time marker that indicates a method is intended to override a superclass method.",
                    "It is a metadata annotation that causes the compiler to check if the method actually overrides a method from a supertype (class or interface). If not, a compile error occurs. It improves code clarity and prevents mistakes.",
                    "Writing @Override above a method is like telling the compiler, 'I'm overriding a method from my parent. Please check that I did it right.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using @Override",
                            code: `@Override
public ReturnType methodName(Params params) {
    // new implementation
}`,
                            explanations: [
                                "Place @Override before the method declaration.",
                                "The method must match a superclass or interface method signature.",
                                "If no matching method exists, compile error."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Correct use of @Override",
                        codeExamples: [
                            {
                                description: "Overriding toString()",
                                code: `public class Person {
    private String name;
    @Override
    public String toString() {
        return "Person: " + name;
    }
}`,
                                explanations: [
                                    "@Override ensures toString overrides Object.toString.",
                                    "If method name was misspelled (e.g., tostring), compiler would error."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If object printed: Person: null (if name not set)`,
                            explanations: [
                                "The overridden method is called."
                            ]
                        },
                        explanations: [
                            "Demonstrates @Override for compile-time checking."
                        ]
                    }
                ],
                commonCases: [
                    "Overriding equals(), hashCode(), toString().",
                    "Implementing interface methods.",
                    "Overriding framework callbacks."
                ]
            },
            {
                title: "Covariant Return Types",
                definitions: [
                    "Covariant return type means an overriding method can return a subtype of the return type of the overridden method.",
                    "Since Java 5, an overriding method may have a return type that is a subclass of the return type in the superclass method. This is useful when the subclass returns a more specific type.",
                    "If a parent method returns Animal, a child method can return Dog (which is an Animal). That's covariant return type."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Covariant return type example",
                            code: `class Super {
    Super getSelf() { return this; }
}
class Sub extends Super {
    @Override
    Sub getSelf() { return this; } // returns Sub instead of Super
}`,
                            explanations: [
                                "Sub overrides getSelf() but returns Sub.",
                                "Sub is a subtype of Super, so it's allowed.",
                                "Callers of Sub.getSelf() get a Sub reference without casting."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Covariant return in practice",
                        codeExamples: [
                            {
                                description: "Cloneable pattern",
                                code: `class Animal {
    Animal reproduce() { return new Animal(); }
}
class Dog extends Animal {
    @Override
    Dog reproduce() { return new Dog(); } // covariant
}`,
                                explanations: [
                                    "Dog's reproduce returns Dog instead of Animal.",
                                    "Caller can use Dog methods directly."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No direct output; illustrates return type covariance`,
                            explanations: [
                                "Dog d = new Dog().reproduce(); // no cast needed"
                            ]
                        },
                        explanations: [
                            "Shows benefit of covariant return types."
                        ]
                    }
                ],
                commonCases: [
                    "Factory methods in subclasses.",
                    "Clone methods returning specific types.",
                    "Builder pattern with inheritance."
                ]
            },
            {
                title: "Rules and Restrictions",
                definitions: [
                    "Method overriding has specific rules: same signature, access modifier not more restrictive, cannot throw broader checked exceptions, and cannot override final or static methods.",
                    "The overriding method must have the same name and parameter list. Access must be same or more permissive. Checked exceptions cannot be broader. Static methods are hidden, not overridden. Private methods are not inherited, so cannot be overridden.",
                    "To override a method, you must match the parent's method exactly. You can't make it harder to access or throw more exceptions. Some methods (final, static, private) can't be overridden at all."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Valid and invalid overrides",
                            code: `class Parent {
    public void method() throws IOException {}
    protected void other() {}
    final void cannotOverride() {}
    static void hidden() {}
}
class Child extends Parent {
    // Valid: same signature, same access, same exception
    @Override
    public void method() throws IOException {}
    
    // Valid: broader access (protected -> public)
    @Override
    public void other() {}
    
    // Invalid: cannot override final
    // @Override public void cannotOverride() {}
    
    // This is hiding, not overriding
    static void hidden() {}
}`,
                            explanations: [
                                "method() correctly overrides with same signature and throws same exception.",
                                "other() widens access from protected to public, allowed.",
                                "cannotOverride is final, cannot override.",
                                "hidden() is static; it hides parent's static method but doesn't override."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Invalid override: reducing access",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    public void show() {}
}
class Child extends Parent {
    @Override
    protected void show() {} // error: attempting to assign weaker access privileges
}`,
                                explanations: [
                                    "Cannot reduce public to protected.",
                                    "Compiler error."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    public void show() {}
}
class Child extends Parent {
    @Override
    public void show() {} // same access, OK
}`,
                                explanations: [
                                    "Keep same or widen access."
                                ]
                            }
                        ],
                        explanations: [
                            "Always maintain or widen access in overrides."
                        ]
                    }
                ],
                commonCases: [
                    "Overriding toString, equals, hashCode.",
                    "Providing specialized behavior in subclasses.",
                    "Implementing abstract methods from interfaces or abstract classes."
                ]
            },
            {
                title: "Dynamic Method Dispatch (Polymorphism)",
                definitions: [
                    "Dynamic method dispatch (runtime polymorphism) is the mechanism by which a call to an overridden method is resolved at runtime based on the actual object type, not the reference type.",
                    "In Java, when a method is invoked on an object reference, the JVM determines the actual class of the object and calls the most specific override of that method. This enables polymorphic behavior where a superclass reference can invoke subclass implementations.",
                    "If you have an Animal reference pointing to a Dog object, calling animal.speak() will actually run Dog's speak method, not Animal's, because the object is really a Dog."
                ],
                example: {
                    codeExamples: [
                        {
                            description: "Polymorphism example",
                            code: `class Animal {
    public void sound() { System.out.println("Some sound"); }
}
class Dog extends Animal {
    @Override
    public void sound() { System.out.println("Woof"); }
}
class Cat extends Animal {
    @Override
    public void sound() { System.out.println("Meow"); }
}

public class Main {
    public static void main(String[] args) {
        Animal a1 = new Dog();
        Animal a2 = new Cat();
        a1.sound(); // calls Dog's sound
        a2.sound(); // calls Cat's sound
    }
}`,
                            explanations: [
                                "a1 is Animal reference but actual object Dog.",
                                "Calling a1.sound() invokes Dog.sound().",
                                "a2 is Animal reference to Cat; calls Cat.sound().",
                                "Method resolution is based on actual object type at runtime."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `Woof\nMeow`,
                        explanations: [
                            "First call prints Woof (Dog).",
                            "Second prints Meow (Cat).",
                            "Polymorphism in action."
                        ]
                    },
                    explanations: [
                        "Demonstrates dynamic method dispatch.",
                        "Key feature of inheritance and overriding."
                    ]
                },
                commonCases: [
                    "Collections of superclass type containing various subclasses.",
                    "Callbacks and event handlers.",
                    "Template method pattern with abstract methods.",
                    "Testing with mock objects."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Attempting to override a static method",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    public static void print() { System.out.println("Parent"); }
}
class Child extends Parent {
    @Override
    public static void print() { System.out.println("Child"); } // error: method does not override
}`,
                                explanations: [
                                    "Static methods cannot be overridden.",
                                    "Using @Override on static method causes compile error.",
                                    "It would be hiding, not overriding."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    public static void print() { System.out.println("Parent"); }
}
class Child extends Parent {
    public static void print() { System.out.println("Child"); } // hiding
}`,
                                explanations: [
                                    "Remove @Override if you intend hiding.",
                                    "Better to avoid static method with same signature in subclass."
                                ]
                            }
                        ],
                        explanations: [
                            "Static methods are not polymorphic."
                        ]
                    },
                    {
                        description: "Overriding with incompatible return type",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    public int getValue() { return 1; }
}
class Child extends Parent {
    @Override
    public double getValue() { return 1.5; } // error: incompatible return type
}`,
                                explanations: [
                                    "Return type must be same or covariant (subtype).",
                                    "double is not a subtype of int."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    public Number getValue() { return 1; }
}
class Child extends Parent {
    @Override
    public Integer getValue() { return 2; } // Integer is subtype of Number
}`,
                                explanations: [
                                    "Use covariant return type."
                                ]
                            }
                        ],
                        explanations: [
                            "Ensure return type compatibility."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Overriding and Hiding Methods - https://docs.oracle.com/javase/tutorial/java/IandI/override.html",
                    "Java Language Specification SE 17 - Chapter 8.4.8: Inheritance, Overriding, and Hiding - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.4.8",
                    "Effective Java (3rd Edition) - Item 10: Obey the general contract when overriding equals - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Effective Java (3rd Edition) - Item 15: Minimize the accessibility of classes and members - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "super Keyword",
        definitions: [
            "The 'super' keyword is a reference variable used to refer to the immediate superclass object. It is used to access superclass members and invoke superclass constructors.",
            "In Java, 'super' can be used in three contexts: to call a superclass constructor (super(...)), to access a superclass field (super.field), and to call a superclass method (super.method()). It is only valid in non-static contexts of a subclass.",
            "Think of 'super' as a way to talk to your parent. You can ask your parent to do something (call parent method), use something from parent (field), or first let parent set themselves up (constructor)."
        ],
        lists: [
            {
                title: "Accessing Superclass Members",
                definitions: [
                    "Using 'super' to refer to superclass fields and methods allows a subclass to access hidden or overridden members.",
                    "When a subclass hides a superclass field or overrides a method, 'super.field' or 'super.method()' explicitly accesses the superclass version. This is useful when the subclass needs to use the original implementation.",
                    "If both parent and child have a field with same name, using 'super.name' inside child means the parent's field. Similarly, calling 'super.eat()' calls the parent's eat method, not the child's override."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using super.field and super.method()",
                            code: `class Parent {
    protected int value = 10;
    public void display() { System.out.println("Parent display"); }
}
class Child extends Parent {
    protected int value = 20;
    public void display() {
        super.display(); // call parent display
        System.out.println("Parent value: " + super.value); // access parent field
        System.out.println("Child value: " + this.value);  // child field
    }
}`,
                            explanations: [
                                "Child overrides display and hides value field.",
                                "super.display() calls Parent.display().",
                                "super.value accesses Parent's value field.",
                                "this.value accesses Child's value field."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Calling super method in override",
                        codeExamples: [
                            {
                                description: "Common pattern: extend parent behavior",
                                code: `class Animal {
    public void move() {
        System.out.println("Animal moving");
    }
}
class Bird extends Animal {
    @Override
    public void move() {
        super.move(); // do parent action first
        System.out.println("Bird flying");
    }
}
public class Main {
    public static void main(String[] args) {
        Bird bird = new Bird();
        bird.move();
    }
}`,
                                explanations: [
                                    "Bird.move overrides Animal.move.",
                                    "super.move() invokes parent method before adding own behavior.",
                                    "Output shows both parent and child actions."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Animal moving
Bird flying`,
                            explanations: [
                                "First line from Animal.move via super.",
                                "Second line from Bird.move."
                            ]
                        },
                        explanations: [
                            "Demonstrates extending parent method with super."
                        ]
                    }
                ],
                commonCases: [
                    "Calling superclass method in override to reuse logic.",
                    "Accessing hidden field for specific calculations.",
                    "Template method pattern where parent calls abstract methods."
                ]
            },
            {
                title: "Calling Superclass Constructors",
                definitions: [
                    "Using super() in a subclass constructor invokes the superclass constructor to initialize inherited fields.",
                    "super(...) must be the first statement in a subclass constructor (unless this(...) is used). It calls a matching constructor of the immediate superclass. If omitted, the compiler inserts a no-arg super() call.",
                    "When creating a subclass object, the parent part must be set up first. super(...) is how you tell the parent constructor what to do."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "super() constructor call",
                            code: `class Parent {
    Parent(int x) { /* ... */ }
}
class Child extends Parent {
    Child() {
        super(10); // call Parent(int)
        // child initialization
    }
}`,
                            explanations: [
                                "super(10) must be first statement.",
                                "Calls Parent constructor with int argument.",
                                "If omitted, compiler would try super() which may not exist."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Subclass calling parameterized superclass constructor",
                        codeExamples: [
                            {
                                description: "Vehicle and Car",
                                code: `class Vehicle {
    private String type;
    Vehicle(String type) {
        this.type = type;
        System.out.println("Vehicle: " + type);
    }
}
class Car extends Vehicle {
    private int doors;
    Car(String type, int doors) {
        super(type); // must call super with type
        this.doors = doors;
        System.out.println("Car with " + doors + " doors");
    }
}
public class Main {
    public static void main(String[] args) {
        Car car = new Car("Sedan", 4);
    }
}`,
                                explanations: [
                                    "Vehicle has only parameterized constructor.",
                                    "Car constructor must call super(type) as first statement.",
                                    "Then it initializes its own field.",
                                    "Output shows order: superclass first."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Vehicle: Sedan
Car with 4 doors`,
                            explanations: [
                                "Vehicle constructor prints first.",
                                "Then Car constructor body."
                            ]
                        },
                        explanations: [
                            "Demonstrates super() for superclass initialization."
                        ]
                    }
                ],
                commonCases: [
                    "Passing parameters from subclass constructor to superclass.",
                    "Ensuring superclass required initialization.",
                    "Inheritance with no default constructor in superclass."
                ]
            },
            {
                title: "super in Method Overriding",
                definitions: [
                    "When overriding a method, 'super.method()' can be used to invoke the superclass implementation of the overridden method from within the subclass method.",
                    "This is a common pattern to augment or prepend behavior before or after calling super. It allows reuse of superclass logic while adding subclass-specific behavior.",
                    "Calling super.method() is like saying, 'Do the parent's version first, then do my extra stuff.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "super.method() in override",
                            code: `class Parent {
    public void initialize() {
        System.out.println("Parent init");
    }
}
class Child extends Parent {
    @Override
    public void initialize() {
        super.initialize(); // call parent's initialize
        System.out.println("Child init");
    }
}`,
                            explanations: [
                                "Child overrides initialize.",
                                "super.initialize() calls Parent's version.",
                                "Then Child adds its own initialization.",
                                "Output shows both."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Template method pattern",
                        codeExamples: [
                            {
                                description: "Superclass controls algorithm, subclass implements steps",
                                code: `abstract class Game {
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
}`,
                                explanations: [
                                    "Game.play is final and calls abstract methods.",
                                    "Chess implements the abstract methods.",
                                    "The final method ensures the algorithm order.",
                                    "This is a classic use of super and inheritance."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If play() called on Chess: 
Chess initialized
Chess started
Chess ended`,
                            explanations: [
                                "play() calls the overridden methods in order."
                            ]
                        },
                        explanations: [
                            "Shows template method pattern with inheritance."
                        ]
                    }
                ],
                commonCases: [
                    "Extending behavior of framework methods (e.g., onCreate in Android).",
                    "Calling super in lifecycle methods.",
                    "Augmenting an algorithm in a base class."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using super in a static context",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    static void show() {}
}
class Child extends Parent {
    static void test() {
        super.show(); // error: non-static variable super cannot be referenced from a static context
    }
}`,
                                explanations: [
                                    "super cannot be used in static methods."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    static void show() {}
}
class Child extends Parent {
    static void test() {
        Parent.show(); // use class name or direct call
    }
}`,
                                explanations: [
                                    "In static context, refer to superclass by class name."
                                ]
                            }
                        ],
                        explanations: [
                            "Remember: super is only for instance contexts."
                        ]
                    },
                    {
                        description: "Omitting super() when superclass lacks no-arg constructor",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    Parent(int x) {}
}
class Child extends Parent {
    Child() {
        // implicit super() fails: no no-arg constructor in Parent
    }
}`,
                                explanations: [
                                    "Compiler inserts super() which doesn't exist.",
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
        super(0); // explicit call
    }
}`,
                                explanations: [
                                    "Provide explicit super with argument."
                                ]
                            }
                        ],
                        explanations: [
                            "Check superclass constructors and call appropriate super(...)."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Using the Keyword super - https://docs.oracle.com/javase/tutorial/java/IandI/super.html",
                    "Java Language Specification SE 17 - Chapter 15.11: Field Access Expressions - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.11",
                    "Java Language Specification SE 17 - Chapter 8.8.7.1: Explicit Constructor Invocations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8.7.1",
                    "Effective Java (3rd Edition) - Item 19: Design and document for inheritance or else prohibit it - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Inheritance and Constructors",
        definitions: [
            "Constructors are not inherited, but a subclass constructor must invoke a superclass constructor (either explicitly with super() or implicitly) to initialize the inherited part of the object.",
            "Java ensures that every constructor ultimately calls a superclass constructor. If no explicit super() or this() is present, the compiler inserts super(). This guarantees that the superclass is initialized before the subclass.",
            "When you create a child object, the parent's constructor runs first automatically. You don't inherit constructors, but you must call one of the parent's constructors to set up the parent part."
        ],
        lists: [
            {
                title: "Constructor Chaining and super()",
                definitions: [
                    "Constructor chaining is the process of one constructor calling another, either within the same class (this()) or to the superclass (super()).",
                    "In Java, every constructor must first call either another constructor of the same class (this(...)) or a superclass constructor (super(...)). This chain ultimately ends with the Object constructor. The first statement rule ensures proper initialization order.",
                    "Think of building a house: before you can build the walls (child), you must lay the foundation (parent). super() is the call to lay the foundation."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Constructor chaining with super and this",
                            code: `class Parent {
    Parent() { System.out.println("Parent()"); }
    Parent(int x) { System.out.println("Parent(int)"); }
}
class Child extends Parent {
    Child() {
        this(10); // calls Child(int)
        System.out.println("Child()");
    }
    Child(int x) {
        super(x); // calls Parent(int)
        System.out.println("Child(int)");
    }
}`,
                            explanations: [
                                "Child() first calls this(10), which then calls super(10).",
                                "super(10) invokes Parent(int).",
                                "After super returns, Child(int) body runs, then Child() continues.",
                                "Output shows order."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Chaining example",
                        codeExamples: [
                            {
                                description: "Demonstrating order",
                                code: `class A {
    A() { System.out.println("A()"); }
}
class B extends A {
    B() { System.out.println("B()"); }
}
class C extends B {
    C() { System.out.println("C()"); }
}
public class Main {
    public static void main(String[] args) {
        new C();
    }
}`,
                                explanations: [
                                    "C constructor implicitly calls super() -> B() -> A() -> Object().",
                                    "Output shows A, B, C order.",
                                    "Top-down initialization."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A()
B()
C()`,
                            explanations: [
                                "A constructor runs first.",
                                "Then B, then C.",
                                "Superclass before subclass."
                            ]
                        },
                        explanations: [
                            "Demonstrates constructor chaining."
                        ]
                    }
                ],
                commonCases: [
                    "Inheritance with required superclass initialization.",
                    "Providing multiple constructors in subclass that delegate to superclass.",
                    "Understanding object creation order."
                ]
            },
            {
                title: "Implicit super() and Default Constructors",
                definitions: [
                    "If a constructor does not explicitly call this() or super(), the compiler automatically inserts a no-argument super() call as the first statement.",
                    "This implicit super() invokes the superclass's no-arg constructor. If the superclass has no accessible no-arg constructor, a compile-time error occurs. This ensures the superclass is initialized.",
                    "If you don't specify which parent constructor to call, Java assumes you want the no-argument one and calls it automatically. If the parent doesn't have one, you must specify which constructor to call."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Implicit super() insertion",
                            code: `class Parent {
    Parent() { System.out.println("Parent no-arg"); }
}
class Child extends Parent {
    Child() {
        // implicit super() here
        System.out.println("Child no-arg");
    }
}`,
                            explanations: [
                                "Child constructor implicitly calls super().",
                                "Parent's no-arg constructor is invoked.",
                                "Then Child body executes."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Implicit super() with default constructor",
                        codeExamples: [
                            {
                                description: "Class with no explicit super()",
                                code: `class Parent {
    Parent() { System.out.println("Parent"); }
}
class Child extends Parent {
    Child() { System.out.println("Child"); }
}
public class Main {
    public static void main(String[] args) {
        Child c = new Child();
    }
}`,
                                explanations: [
                                    "Child constructor has no super(), so implicit super() inserted.",
                                    "Calls Parent() first, then Child() body.",
                                    "Output shows Parent then Child."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Parent
Child`,
                            explanations: [
                                "Parent constructor runs before Child."
                            ]
                        },
                        explanations: [
                            "Shows implicit super() behavior."
                        ]
                    }
                ],
                commonCases: [
                    "Simple inheritance without needing explicit super calls.",
                    "Ensuring superclass has no-arg constructor for subclasses to work."
                ]
            },
            {
                title: "Order of Initialization",
                definitions: [
                    "When an object is created, the initialization order is: superclass constructor, then instance field initializers and instance initializer blocks of the current class, then the rest of the current constructor body.",
                    "The JLS specifies that after super() returns, the current class's instance variables and instance initializer blocks are executed in textual order, then the constructor body continues. This ensures that fields are initialized before the constructor body uses them.",
                    "Before your constructor body runs, all field initializers (like int x = 5) and initialization blocks run. So if you use a field in constructor, it already has its initial value."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Initialization order illustration",
                            code: `class Parent {
    int a = 1;
    Parent() { System.out.println("Parent constructor a=" + a); a = 2; }
}
class Child extends Parent {
    int b = a + 10; // field initializer using inherited a
    Child() {
        System.out.println("Child field b=" + b);
        System.out.println("Child constructor a=" + a + ", b=" + b);
    }
}`,
                            explanations: [
                                "When Child object created: Parent constructor runs first (a=1 then a=2).",
                                "After super returns, Child's field b initializer runs: b = a + 10 = 12.",
                                "Then Child constructor body prints b and a, b.",
                                "Output shows order."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Order demonstration with output",
                        codeExamples: [
                            {
                                description: "Parent and Child initialization",
                                code: `class Parent {
    int x = 10;
    Parent() {
        System.out.println("Parent constructor, x=" + x);
        x = 20;
    }
}
class Child extends Parent {
    int y = x + 5;
    Child() {
        System.out.println("Child field initializer, y=" + y);
        System.out.println("Child constructor, x=" + x + ", y=" + y);
    }
}
public class Main {
    public static void main(String[] args) {
        new Child();
    }
}`,
                                explanations: [
                                    "Parent constructor sets x=20 after printing initial 10.",
                                    "Child field y computed as x+5=25.",
                                    "Child constructor prints y and x,y.",
                                    "Output shows sequence."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Parent constructor, x=10
Child field initializer, y=25
Child constructor, x=20, y=25`,
                            explanations: [
                                "Parent prints x=10 then changes to 20.",
                                "Child y uses updated x=20 -> 25.",
                                "Child constructor prints x=20, y=25."
                            ]
                        },
                        explanations: [
                            "Illustrates exact order of initialization."
                        ]
                    }
                ],
                commonCases: [
                    "Understanding why fields may not have expected values in constructor.",
                    "Placing initialization code correctly.",
                    "Debugging inheritance initialization issues."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Calling overridable method from superclass constructor",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    Parent() {
        init(); // overridable method called
    }
    public void init() { System.out.println("Parent init"); }
}
class Child extends Parent {
    private int x = 5;
    @Override
    public void init() {
        System.out.println("Child init, x=" + x);
    }
}`,
                                explanations: [
                                    "Parent constructor calls init(), which is overridden in Child.",
                                    "At that time, Child's fields not yet initialized (x=0).",
                                    "Output will show x=0 instead of 5.",
                                    "This is a known pitfall."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    Parent() {
        // do not call overridable methods
    }
    public void init() { System.out.println("Parent init"); }
}
class Child extends Parent {
    private int x = 5;
    public Child() {
        super(); // after super, fields initialized
        init(); // safe to call now
    }
    @Override
    public void init() { System.out.println("Child init, x=" + x); }
}`,
                                explanations: [
                                    "Avoid calling overridable methods in superclass constructor.",
                                    "If needed, call after construction."
                                ]
                            }
                        ],
                        explanations: [
                            "Never call overridable methods from constructors."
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
        // implicit super() fails
    }
}`,
                                explanations: [
                                    "Parent has no no-arg constructor.",
                                    "Implicit super() causes compile error."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    Parent(int x) {}
}
class Child extends Parent {
    Child() {
        super(0); // explicit
    }
}`,
                                explanations: [
                                    "Explicitly call super with argument."
                                ]
                            }
                        ],
                        explanations: [
                            "Always check superclass constructors."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Understanding Constructors - https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html",
                    "Java Language Specification SE 17 - Chapter 12.5: Creation of New Class Instances - https://docs.oracle.com/javase/specs/jls/se17/html/jls-12.html#jls-12.5",
                    "Effective Java (3rd Edition) - Item 17: Minimize mutability - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Java Language Specification SE 17 - Chapter 8.8.7.1: Explicit Constructor Invocations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8.7.1"
                ]
            }
        ]
    },
    {
        title: "Abstract Classes and Inheritance",
        definitions: [
            "An abstract class is a class that cannot be instantiated and may contain abstract methods (methods without a body) that subclasses must implement.",
            "In Java, a class is declared abstract with the 'abstract' keyword. Abstract classes can have both abstract and concrete methods. Subclasses must implement all abstract methods or be declared abstract themselves. Abstract classes can have constructors, fields, and methods.",
            "Think of an abstract class as a blueprint that is incomplete. It says what methods should exist but doesn't provide implementation for some. You cannot build an object from it; you must first complete it in a subclass."
        ],
        lists: [
            {
                title: "Abstract Class Declaration",
                definitions: [
                    "An abstract class is declared with the 'abstract' modifier. It may contain abstract methods (declared without a body) and concrete methods.",
                    "Syntax: abstract class ClassName { ... }. Abstract methods are declared with 'abstract' and no body: abstract returnType methodName(params);. Abstract classes can have fields, constructors, and regular methods.",
                    "An abstract class is like a partially completed form. It has some parts filled in (concrete methods) and some blanks to be filled by subclasses (abstract methods)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Abstract class declaration",
                            code: `public abstract class Shape {
    protected String color;
    public abstract double area(); // abstract method
    public void setColor(String color) {
        this.color = color;
    }
}`,
                            explanations: [
                                "abstract class Shape cannot be instantiated.",
                                "area() is abstract; no body.",
                                "Subclasses must implement area().",
                                "setColor is concrete, inherited by subclasses."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Abstract class with abstract and concrete methods",
                        codeExamples: [
                            {
                                description: "Shape abstract class",
                                code: `public abstract class Shape {
    protected String name;
    public Shape(String name) {
        this.name = name;
    }
    public abstract double area();
    public void display() {
        System.out.println(name + " area: " + area());
    }
}
class Circle extends Shape {
    private double radius;
    public Circle(double r) {
        super("Circle");
        radius = r;
    }
    @Override
    public double area() {
        return Math.PI * radius * radius;
    }
}`,
                                explanations: [
                                    "Shape is abstract with abstract area().",
                                    "display() is concrete and calls area() polymorphically.",
                                    "Circle extends Shape and implements area().",
                                    "Circle can use inherited display()."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If display called on Circle: Circle area: 78.5398...`,
                            explanations: [
                                "area() is resolved at runtime to Circle's implementation.",
                                "display uses the overridden area."
                            ]
                        },
                        explanations: [
                            "Shows abstract class with template-like method."
                        ]
                    }
                ],
                commonCases: [
                    "Framework base classes.",
                    "Hierarchical domain models with common behavior.",
                    "Template Method pattern.",
                    "Partial implementation of interfaces."
                ]
            },
            {
                title: "Abstract Methods and Subclass Implementation",
                definitions: [
                    "Abstract methods are method declarations without a body, meant to be implemented by subclasses. Subclasses must provide implementations unless they are also abstract.",
                    "An abstract method is declared with the 'abstract' keyword and no braces. Subclasses must override it with a concrete method with the same signature (or be abstract). The @Override annotation is recommended.",
                    "An abstract method is like a promise: the abstract class says 'I will have this method', but the subclass must actually write the code for it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Abstract method and subclass implementation",
                            code: `abstract class Animal {
    abstract void sound();
}
class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Woof");
    }
}`,
                            explanations: [
                                "sound() is abstract in Animal.",
                                "Dog must override sound() with concrete body.",
                                "@Override ensures correctness."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Subclass implementing abstract method",
                        codeExamples: [
                            {
                                description: "Animal hierarchy",
                                code: `abstract class Animal {
    abstract String makeSound();
}
class Dog extends Animal {
    @Override
    String makeSound() { return "Woof"; }
}
class Cat extends Animal {
    @Override
    String makeSound() { return "Meow"; }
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
                                    "makeSound is abstract in Animal.",
                                    "Dog and Cat provide different implementations.",
                                    "Polymorphic call returns appropriate sound.",
                                    "Output shows Woof and Meow."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Woof
Meow`,
                            explanations: [
                                "a1 is Dog, calls Dog.makeSound.",
                                "a2 is Cat, calls Cat.makeSound."
                            ]
                        },
                        explanations: [
                            "Demonstrates abstract method implementation and polymorphism."
                        ]
                    }
                ],
                commonCases: [
                    "Defining operations that vary by subclass.",
                    "Creating pluggable algorithms.",
                    "Defining DAO or service interfaces as abstract classes."
                ]
            },
            {
                title: "Abstract Class vs Interface",
                definitions: [
                    "Both abstract classes and interfaces can define abstract methods, but abstract classes can have state and concrete methods, while interfaces are purely contracts (though Java 8+ allows default and static methods).",
                    "Abstract classes can have fields (including non-static), constructors, and method implementations. Interfaces primarily declare methods; since Java 8 they can have default and static methods, but no instance fields (only constants). A class can implement multiple interfaces but extend only one abstract class.",
                    "Think of an abstract class as a parent with some instructions and some tasks you must do. An interface is like a contract that says you must be able to do certain things, but doesn't give you any starting code."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Comparison",
                            code: `// Abstract class
abstract class Vehicle {
    protected int speed;
    public abstract void move();
    public void stop() { speed = 0; }
}

// Interface
interface Movable {
    void move(); // public abstract
    default void stop() { System.out.println("Stopped"); } // default
}`,
                            explanations: [
                                "Abstract class has field speed and concrete stop().",
                                "Interface has abstract move and default stop.",
                                "A class can extend Vehicle and implement Movable, but not extend two abstract classes."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using both abstract class and interface",
                        codeExamples: [
                            {
                                description: "Combining",
                                code: `interface Drivable {
    void drive();
}
abstract class Vehicle {
    protected int speed;
    abstract void accelerate();
    void stop() { speed = 0; }
}
class Car extends Vehicle implements Drivable {
    public void drive() { System.out.println("Car driving"); }
    void accelerate() { speed += 10; }
}`,
                                explanations: [
                                    "Car extends Vehicle and implements Drivable.",
                                    "Inherits stop() and speed, implements drive() and accelerate().",
                                    "Shows how both can be used together."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If methods called: Car driving, speed changes`,
                            explanations: [
                                "Car satisfies both abstract class and interface contracts."
                            ]
                        },
                        explanations: [
                            "Illustrates combining abstract class and interface."
                        ]
                    }
                ],
                commonCases: [
                    "When you need shared state, use abstract class.",
                    "When you need multiple inheritance of type, use interfaces.",
                    "When you need default implementations, consider interfaces with default methods.",
                    "Framework base classes often abstract."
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
                                code: `abstract class Shape {}
public class Main {
    public static void main(String[] args) {
        Shape s = new Shape(); // error: Shape is abstract; cannot be instantiated
    }
}`,
                                explanations: [
                                    "Abstract classes cannot be instantiated."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `abstract class Shape {}
class Circle extends Shape {}
public class Main {
    public static void main(String[] args) {
        Shape s = new Circle(); // use concrete subclass
    }
}`,
                                explanations: [
                                    "Instantiate a concrete subclass."
                                ]
                            }
                        ],
                        explanations: [
                            "Always use a concrete subclass."
                        ]
                    },
                    {
                        description: "Subclass not implementing all abstract methods",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `abstract class Animal {
    abstract void sound();
    abstract void move();
}
class Dog extends Animal {
    // only implements sound, not move -> error: Dog is not abstract and does not override abstract method move()
    void sound() {}
}`,
                                explanations: [
                                    "Dog must implement all abstract methods or be abstract."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `abstract class Animal {
    abstract void sound();
    abstract void move();
}
abstract class Dog extends Animal {
    void sound() {}
    // Dog remains abstract because move not implemented
}`,
                                explanations: [
                                    "Declare Dog abstract or implement move."
                                ]
                            }
                        ],
                        explanations: [
                            "Ensure all abstract methods are implemented."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Abstract Methods and Classes - https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html",
                    "Java Language Specification SE 17 - Chapter 8.1.1.1: abstract Classes - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.1.1.1",
                    "Java Language Specification SE 17 - Chapter 8.4.3.1: abstract Methods - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.4.3.1",
                    "Effective Java (3rd Edition) - Item 20: Prefer interfaces to abstract classes - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Polymorphism through Inheritance",
        definitions: [
            "Polymorphism is the ability of an object to take many forms. Through inheritance, a superclass reference can point to subclass objects, and method calls are resolved based on the actual object type at runtime.",
            "Java supports two types of polymorphism: compile-time (method overloading) and runtime (method overriding). Inheritance enables runtime polymorphism (dynamic method dispatch) where a superclass variable can hold a subclass object and invoke overridden methods.",
            "Polymorphism means 'many shapes'. If you have an Animal variable, it can point to a Dog, Cat, or Bird, and when you call makeSound(), each responds in its own way."
        ],
        lists: [
            {
                title: "Upcasting and Downcasting",
                definitions: [
                    "Upcasting is converting a subclass reference to a superclass reference (implicit). Downcasting is converting a superclass reference back to a subclass reference (explicit, requires cast).",
                    "In Java, upcasting is always safe and implicit because a subclass object is also an instance of the superclass. Downcasting requires an explicit cast and may throw ClassCastException if the object is not actually of that type.",
                    "Upcasting is like treating a specific dog as just an animal. Downcasting is like saying 'I know this animal is actually a dog, so let me treat it as one.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Upcasting and downcasting",
                            code: `class Animal {}
class Dog extends Animal {
    void bark() {}
}
public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        Animal animal = dog; // upcasting, implicit
        Dog d2 = (Dog) animal; // downcasting, explicit
        d2.bark();
        // Cat c = (Cat) animal; // ClassCastException
    }
}`,
                            explanations: [
                                "Upcasting: Dog to Animal, no cast needed.",
                                "Downcasting: Animal to Dog, explicit cast required.",
                                "Invalid downcast throws ClassCastException at runtime."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Upcasting in collections",
                        codeExamples: [
                            {
                                description: "List of Animals",
                                code: `import java.util.ArrayList;
import java.util.List;
class Animal { void sound() {} }
class Dog extends Animal { void sound() { System.out.println("Woof"); } }
class Cat extends Animal { void sound() { System.out.println("Meow"); } }
public class Main {
    public static void main(String[] args) {
        List<Animal> animals = new ArrayList<>();
        animals.add(new Dog()); // upcast
        animals.add(new Cat()); // upcast
        for (Animal a : animals) {
            a.sound(); // polymorphic call
        }
    }
}`,
                                explanations: [
                                    "Dog and Cat objects are upcast to Animal when added to list.",
                                    "Loop calls sound() on each, actual type determines behavior.",
                                    "Output shows Woof then Meow."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Woof
Meow`,
                            explanations: [
                                "First element is Dog, prints Woof.",
                                "Second is Cat, prints Meow."
                            ]
                        },
                        explanations: [
                            "Shows upcasting and polymorphism in collections."
                        ]
                    }
                ],
                commonCases: [
                    "Collections of superclass type.",
                    "Method parameters accepting superclass type.",
                    "Return types as superclass with actual subclass objects."
                ]
            },
            {
                title: "instanceof Operator",
                definitions: [
                    "The 'instanceof' operator tests whether an object is an instance of a specific class or interface, returning a boolean.",
                    "Syntax: object instanceof Type. It returns true if the object is an instance of Type or any subtype. It is commonly used before downcasting to ensure type safety.",
                    "instanceof is like asking 'Is this animal actually a dog?' It tells you whether you can safely treat it as a dog."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using instanceof before downcasting",
                            code: `Animal animal = getAnimal();
if (animal instanceof Dog) {
    Dog dog = (Dog) animal;
    dog.bark();
} else if (animal instanceof Cat) {
    Cat cat = (Cat) animal;
    cat.meow();
}`,
                            explanations: [
                                "Check type before casting.",
                                "Prevents ClassCastException.",
                                "Allows safe access to subclass methods."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "instanceof with pattern matching (Java 16+)",
                        codeExamples: [
                            {
                                description: "Modern type check and cast",
                                code: `Animal animal = new Dog();
if (animal instanceof Dog dog) {
    dog.bark(); // no explicit cast needed
}`,
                                explanations: [
                                    "Pattern matching simplifies instanceof.",
                                    "dog variable is available within the if block.",
                                    "Requires Java 16 or later."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If bark prints, output depends`,
                            explanations: [
                                "The variable dog is bound only if instanceof succeeds."
                            ]
                        },
                        explanations: [
                            "Shows modern instanceof with pattern matching."
                        ]
                    }
                ],
                commonCases: [
                    "Safe downcasting in event handlers.",
                    "Implementing equals() where type check needed.",
                    "Handling different subtypes in a generic collection."
                ]
            },
            {
                title: "Virtual Method Invocation",
                definitions: [
                    "Virtual method invocation is the JVM's mechanism of resolving method calls to the most specific override based on the actual object type, enabling runtime polymorphism.",
                    "All instance methods in Java are virtual by default (except static, final, and private). When a method is called on an object reference, the JVM looks up the method in the actual class of the object and invokes the most specific override.",
                    "Virtual method invocation is like a dispatcher that sends a request to the right department based on the actual item, not the label on the box."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Virtual method invocation in action",
                            code: `class Animal {
    void eat() { System.out.println("Animal eating"); }
}
class Dog extends Animal {
    @Override
    void eat() { System.out.println("Dog eating"); }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.eat(); // invokes Dog's eat
    }
}`,
                            explanations: [
                                "Reference type Animal, actual object Dog.",
                                "Method call a.eat() is resolved to Dog.eat() at runtime.",
                                "Output 'Dog eating'."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Non-virtual static method",
                        codeExamples: [
                            {
                                description: "Static method hiding",
                                code: `class Parent {
    static void show() { System.out.println("Parent"); }
}
class Child extends Parent {
    static void show() { System.out.println("Child"); }
}
public class Main {
    public static void main(String[] args) {
        Parent p = new Child();
        p.show(); // prints "Parent" because static method resolved by reference type
    }
}`,
                                explanations: [
                                    "Static method call is resolved at compile time.",
                                    "Reference type Parent, so Parent.show() called.",
                                    "This is hiding, not polymorphism."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Parent`,
                            explanations: [
                                "Static methods are not polymorphic."
                            ]
                        },
                        explanations: [
                            "Contrast with instance methods."
                        ]
                    }
                ],
                commonCases: [
                    "Overridden methods in subclass hierarchies.",
                    "Callback methods.",
                    "Framework hooks."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "ClassCastException from invalid downcasting",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Animal a = new Cat();
Dog d = (Dog) a; // runtime ClassCastException`,
                                explanations: [
                                    "a is actually Cat, not Dog.",
                                    "Cast throws ClassCastException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Animal a = new Cat();
if (a instanceof Dog) {
    Dog d = (Dog) a;
} else {
    // handle
}`,
                                explanations: [
                                    "Use instanceof before casting."
                                ]
                            }
                        ],
                        explanations: [
                            "Always check type before downcasting."
                        ]
                    },
                    {
                        description: "Static method hiding confusion",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `class Parent { static void m() {} }
class Child extends Parent { static void m() {} }
Parent p = new Child();
p.m(); // calls Parent.m, not Child.m, unexpectedly`,
                                explanations: [
                                    "Static methods are hidden, not overridden.",
                                    "The reference type determines which static method runs."
                                ]
                            },
                            {
                                description: "Correct understanding",
                                code: `// Use instance methods for polymorphism`,
                                explanations: [
                                    "Make methods non-static to get polymorphism."
                                ]
                            }
                        ],
                        explanations: [
                            "Remember static methods are not polymorphic."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Polymorphism - https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html",
                    "Java Language Specification SE 17 - Chapter 15.20.2: Type Comparison Operator instanceof - https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.20.2",
                    "Effective Java (3rd Edition) - Item 10: Obey the general contract when overriding equals - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Java Language Specification SE 17 - Chapter 5.5: Casting Contexts - https://docs.oracle.com/javase/specs/jls/se17/html/jls-5.html#jls-5.5"
                ]
            }
        ]
    },
    {
        title: "Final Classes and Methods in Inheritance",
        definitions: [
            "Final classes and methods are used to prevent inheritance and overriding, respectively. A final class cannot be extended; a final method cannot be overridden.",
            "In Java, the 'final' keyword on a class prevents subclassing. On a method, it prevents overriding in subclasses. On a field, it makes the variable constant. Final classes are often used for immutability or security.",
            "Final is like a lock: a final class cannot be inherited from, and a final method cannot be changed by subclasses. It's a way to say 'this is complete and should not be altered.'"
        ],
        lists: [
            {
                title: "final Classes",
                definitions: [
                    "A final class is declared with the 'final' modifier and cannot be subclassed.",
                    "Syntax: final class ClassName { ... }. Attempting to extend a final class results in a compile error. Final classes are often immutable (e.g., String, Integer) or utility classes (e.g., Math).",
                    "A final class is like a sealed box: you cannot open it and add more stuff. It is complete as is."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Final class declaration",
                            code: `public final class StringUtils {
    private StringUtils() {} // private constructor
    // static methods only
}`,
                            explanations: [
                                "StringUtils is final, cannot be extended.",
                                "Often combined with private constructor for utility classes.",
                                "Example: java.lang.String is final."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Final class example: String",
                        codeExamples: [
                            {
                                description: "Using final class",
                                code: `public final class ImmutablePoint {
    private final int x, y;
    public ImmutablePoint(int x, int y) { this.x = x; this.y = y; }
    public int getX() { return x; }
    public int getY() { return y; }
    // No setters
}
// Cannot do: class ColoredPoint extends ImmutablePoint {} // error`,
                                explanations: [
                                    "ImmutablePoint is final and immutable.",
                                    "Cannot be extended.",
                                    "Ensures no subclass can add mutable state."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No direct output; demonstrates final class`,
                            explanations: [
                                "Immutability is protected by final."
                            ]
                        },
                        explanations: [
                            "Shows use of final for immutable classes."
                        ]
                    }
                ],
                commonCases: [
                    "Immutable value classes.",
                    "Utility classes.",
                    "Security-sensitive classes.",
                    "Classes designed to be complete and closed."
                ]
            },
            {
                title: "final Methods",
                definitions: [
                    "A final method is declared with the 'final' modifier and cannot be overridden by subclasses.",
                    "Syntax: public final void methodName() { ... }. Final methods are used to lock down behavior, preventing subclasses from changing it. They can still be inherited and called.",
                    "A final method is like a recipe that cannot be altered. Subclasses can use it but cannot change how it works."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Final method declaration",
                            code: `class Parent {
    public final void importantMethod() {
        // critical logic
    }
}
class Child extends Parent {
    // @Override public void importantMethod() {} // error: cannot override final method
}`,
                            explanations: [
                                "importantMethod is final in Parent.",
                                "Child cannot override it.",
                                "It can still call it via inheritance."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Final method in template pattern",
                        codeExamples: [
                            {
                                description: "Game play method final",
                                code: `abstract class Game {
    public final void play() {
        initialize();
        start();
        end();
    }
    protected abstract void initialize();
    protected abstract void start();
    protected abstract void end();
}
class Chess extends Game {
    protected void initialize() { System.out.println("Init chess"); }
    protected void start() { System.out.println("Start chess"); }
    protected void end() { System.out.println("End chess"); }
}`,
                                explanations: [
                                    "play() is final to ensure algorithm order.",
                                    "Subclasses implement abstract steps but cannot override play.",
                                    "This is a common use of final methods."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If play called: Init chess, Start chess, End chess`,
                            explanations: [
                                "Final method controls flow, subclasses provide details."
                            ]
                        },
                        explanations: [
                            "Shows final method for template method pattern."
                        ]
                    }
                ],
                commonCases: [
                    "Template method pattern with final algorithm.",
                    "Preventing override of security checks.",
                    "Methods that must not be changed (e.g., clone in some contexts)."
                ]
            },
            {
                title: "final Fields and Inheritance",
                definitions: [
                    "Final fields are constants that cannot be reassigned after initialization. In inheritance, they are inherited by subclasses but cannot be modified (if mutable object, internal state can still change unless defensive).",
                    "A final field must be initialized either at declaration, in an initializer block, or in every constructor. Subclasses inherit final fields but cannot reassign them. For reference types, finality prevents reassigning the reference, but the object's state may be mutable.",
                    "A final field is like a fixed setting that cannot be changed. Subclasses see the value but cannot alter it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Final field inheritance",
                            code: `class Parent {
    protected final int id;
    Parent(int id) { this.id = id; }
}
class Child extends Parent {
    Child(int id) { super(id); }
    // cannot do: id = 5; // error: cannot assign to final variable
}`,
                            explanations: [
                                "id is final in Parent.",
                                "Child inherits id and can read it.",
                                "Cannot change id after construction."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Inherited final constant",
                        codeExamples: [
                            {
                                description: "static final constant",
                                code: `class Constants {
    public static final double PI = 3.14159;
}
class Circle extends Constants {
    double radius;
    double area() {
        return PI * radius * radius; // inherited
    }
}`,
                                explanations: [
                                    "PI is inherited from Constants.",
                                    "Circle uses PI without qualification."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No output; illustrates inherited constant`,
                            explanations: [
                                "PI is accessible in subclass."
                            ]
                        },
                        explanations: [
                            "Shows inheritance of static final constants."
                        ]
                    }
                ],
                commonCases: [
                    "Constants shared across hierarchy.",
                    "Immutable fields in superclass.",
                    "Preventing modification of critical data."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Trying to extend a final class",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public final class Base {}
public class Derived extends Base {} // error: cannot inherit from final Base`,
                                explanations: [
                                    "Cannot extend final class."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class Base {}
public class Derived extends Base {}`,
                                explanations: [
                                    "Remove final if inheritance is needed."
                                ]
                            }
                        ],
                        explanations: [
                            "Design classes as final only if inheritance is not intended."
                        ]
                    },
                    {
                        description: "Trying to override a final method",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    public final void show() {}
}
class Child extends Parent {
    @Override
    public void show() {} // error: overridden method is final
}`,
                                explanations: [
                                    "Cannot override final method."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    public void show() {} // non-final
}
class Child extends Parent {
    @Override
    public void show() {} // okay
}`,
                                explanations: [
                                    "Remove final to allow overriding."
                                ]
                            }
                        ],
                        explanations: [
                            "Use final methods sparingly."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Final Classes and Methods - https://docs.oracle.com/javase/tutorial/java/IandI/final.html",
                    "Java Language Specification SE 17 - Chapter 8.1.1.2: final Classes - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.1.1.2",
                    "Java Language Specification SE 17 - Chapter 8.4.3.3: final Methods - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.4.3.3",
                    "Effective Java (3rd Edition) - Item 17: Minimize mutability - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Composition over Inheritance",
        definitions: [
            "Composition is a design principle where a class contains an instance of another class and delegates behavior to it, rather than inheriting from it. It is often preferred over inheritance for code reuse because it provides greater flexibility and reduces coupling.",
            "In Java, composition is implemented by declaring a field of the desired type and forwarding method calls to it. This is also known as delegation. It allows changing behavior at runtime and avoids the fragile base class problem associated with inheritance.",
            "Instead of saying 'A Car is a Vehicle' (inheritance), you say 'A Car has an Engine' (composition). The Car uses the Engine's methods rather than inheriting them."
        ],
        lists: [
            {
                title: "Problems with Inheritance",
                definitions: [
                    "Inheritance can lead to tight coupling, fragile base class problem, and difficulty in changing superclass without affecting subclasses. It also exposes protected members, which can be abused.",
                    "Inheritance creates a compile-time dependency between subclass and superclass. Changes to superclass can break subclasses. It can also lead to deep hierarchies that are hard to understand. The Liskov Substitution Principle may be violated if a subclass cannot fully substitute its superclass.",
                    "Inheritance is like a parent-child relationship where the child is stuck with the parent's traits. If the parent changes, the child may break. Composition gives you more control because you can swap parts."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Fragile base class problem",
                            code: `class Base {
    void step1() { /* */ }
    void step2() { /* */ }
    public void execute() {
        step1();
        step2();
    }
}
class Derived extends Base {
    @Override
    void step1() { /* changed */ }
    // If Base modifies execute to call newStep(), Derived may break
}`,
                            explanations: [
                                "Base changes can affect Derived unexpectedly.",
                                "Inheritance couples implementations."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Inheritance where it doesn't fit",
                        codeExamples: [
                            {
                                description: "Square extends Rectangle problem",
                                code: `class Rectangle {
    private int width, height;
    public void setWidth(int w) { width = w; }
    public void setHeight(int h) { height = h; }
    public int area() { return width * height; }
}
class Square extends Rectangle {
    @Override
    public void setWidth(int w) { super.setWidth(w); super.setHeight(w); }
    @Override
    public void setHeight(int h) { super.setHeight(h); super.setWidth(h); }
}
// Violates LSP: Square cannot be substituted for Rectangle in all cases`,
                                explanations: [
                                    "Square inherits behavior that doesn't fit perfectly.",
                                    "Overriding setters to maintain square invariant can break expectations.",
                                    "Better to use composition."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No output; illustrates inheritance misuse`,
                            explanations: [
                                "Shows why inheritance is not always suitable."
                            ]
                        },
                        explanations: [
                            "Classic example of inheritance misuse."
                        ]
                    }
                ],
                commonCases: [
                    "When 'is-a' relationship is not clear.",
                    "When subclass cannot fully substitute superclass.",
                    "When superclass changes frequently and affects subclasses."
                ]
            },
            {
                title: "Composition and Delegation",
                definitions: [
                    "Composition is the act of building a class by combining objects of other classes. Delegation is forwarding method calls to a contained object to reuse its behavior.",
                    "In Java, composition is implemented by declaring a private field of the desired type and providing methods that call corresponding methods on that object. This creates a 'has-a' relationship. It allows changing the contained object at runtime and avoids tight coupling.",
                    "Composition is like assembling a computer from parts: you can replace the hard drive or memory without changing the whole computer. Delegation is like asking a colleague to do a task for you."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Composition example",
                            code: `class Engine {
    void start() { System.out.println("Engine started"); }
    void stop() { System.out.println("Engine stopped"); }
}
class Car {
    private Engine engine = new Engine(); // composition
    public void start() {
        engine.start(); // delegation
    }
    public void stop() {
        engine.stop();
    }
}`,
                            explanations: [
                                "Car has an Engine (composition).",
                                "Car delegates start/stop to Engine.",
                                "Engine can be swapped easily.",
                                "No inheritance used."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Composition with interface",
                        codeExamples: [
                            {
                                description: "Using interface for flexible engine",
                                code: `interface Engine {
    void start();
    void stop();
}
class GasEngine implements Engine {
    public void start() { System.out.println("Gas engine start"); }
    public void stop() { System.out.println("Gas engine stop"); }
}
class ElectricEngine implements Engine {
    public void start() { System.out.println("Electric engine start"); }
    public void stop() { System.out.println("Electric engine stop"); }
}
class Car {
    private Engine engine;
    public Car(Engine engine) { this.engine = engine; }
    public void start() { engine.start(); }
    public void stop() { engine.stop(); }
}
public class Main {
    public static void main(String[] args) {
        Car gasCar = new Car(new GasEngine());
        gasCar.start();
        Car electricCar = new Car(new ElectricEngine());
        electricCar.start();
    }
}`,
                                explanations: [
                                    "Engine interface allows different implementations.",
                                    "Car can be constructed with any Engine.",
                                    "Composition provides flexibility.",
                                    "Output shows different engine starts."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Gas engine start
Electric engine start`,
                            explanations: [
                                "gasCar uses GasEngine.",
                                "electricCar uses ElectricEngine."
                            ]
                        },
                        explanations: [
                            "Demonstrates composition with interface for swapping behavior."
                        ]
                    }
                ],
                commonCases: [
                    "Dependency injection.",
                    "Strategy pattern.",
                    "Decorator pattern.",
                    "Adapters and wrappers."
                ]
            },
            {
                title: "When to Use Inheritance",
                definitions: [
                    "Inheritance should be used when there is a clear 'is-a' relationship and the subclass is fully substitutable for the superclass (Liskov Substitution Principle).",
                    "Use inheritance when you need polymorphism, when the superclass is designed for extension (e.g., abstract classes with template methods), and when code reuse is natural within a hierarchy. Otherwise, prefer composition.",
                    "Use inheritance only when you can say 'Child is a Parent' and it makes sense everywhere Parent is used. If not, use composition."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Good inheritance: Animal hierarchy",
                            code: `abstract class Animal {
    abstract void makeSound();
}
class Dog extends Animal {
    void makeSound() { System.out.println("Woof"); }
}
class Cat extends Animal {
    void makeSound() { System.out.println("Meow"); }
}`,
                            explanations: [
                                "Dog is an Animal, Cat is an Animal.",
                                "Both can be used wherever Animal is expected.",
                                "Polymorphism works naturally."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "When inheritance is justified",
                        codeExamples: [
                            {
                                description: "Framework base class",
                                code: `abstract class HttpServlet {
    public void service(Request req, Response res) {
        if (req.getMethod().equals("GET")) doGet(req, res);
        else if (req.getMethod().equals("POST")) doPost(req, res);
    }
    protected void doGet(Request req, Response res) {}
    protected void doPost(Request req, Response res) {}
}
class MyServlet extends HttpServlet {
    @Override
    protected void doGet(Request req, Response res) {
        // handle GET
    }
}`,
                                explanations: [
                                    "HttpServlet provides template and default behavior.",
                                    "Subclass overrides specific methods.",
                                    "This is a classic inheritance use."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No output; framework example`,
                            explanations: [
                                "Shows inheritance for extensibility."
                            ]
                        },
                        explanations: [
                            "Demonstrates appropriate inheritance in framework design."
                        ]
                    }
                ],
                commonCases: [
                    "Extending abstract base classes.",
                    "Implementing template methods.",
                    "Polymorphic hierarchies where substitution is valid.",
                    "Frameworks and libraries designed for extension."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using inheritance for code reuse only",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Stack extends ArrayList {
    // inherits methods that break Stack LIFO semantics
}`,
                                explanations: [
                                    "Stack is not truly an ArrayList; LIFO violated.",
                                    "Better to compose with ArrayList."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Stack {
    private ArrayList list = new ArrayList();
    public void push(Object o) { list.add(o); }
    public Object pop() { return list.remove(list.size()-1); }
}`,
                                explanations: [
                                    "Composition hides ArrayList methods.",
                                    "Stack semantics preserved."
                                ]
                            }
                        ],
                        explanations: [
                            "Inheritance should not be used just to reuse code; prefer composition."
                        ]
                    },
                    {
                        description: "Violating Liskov Substitution Principle",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Bird {
    void fly() {}
}
class Ostrich extends Bird {
    @Override
    void fly() { throw new UnsupportedOperationException(); } // breaks LSP
}`,
                                explanations: [
                                    "Ostrich cannot fly, so it cannot substitute Bird.",
                                    "Clients may expect fly to work."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `abstract class Bird { }
interface Flyable { void fly(); }
class Sparrow extends Bird implements Flyable {
    public void fly() { System.out.println("Flying"); }
}
class Ostrich extends Bird {
    // not Flyable
}`,
                                explanations: [
                                    "Separate flying capability into interface.",
                                    "Only birds that can fly implement Flyable."
                                ]
                            }
                        ],
                        explanations: [
                            "Design to avoid LSP violations."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Effective Java (3rd Edition) - Item 18: Favor composition over inheritance - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Oracle Java Tutorials - Inheritance - https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html",
                    "Martin Fowler - Composition vs Inheritance - https://martinfowler.com/bliki/CompositionVsInheritance.html",
                    "Java Language Specification SE 17 - Chapter 8: Classes - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html"
                ]
            }
        ]
    }
]/*[
    {
        title: 'What is Inheritance?',
        definition: 'Inheritance is an OOP principle that allows one class (child/subclass) to acquire properties and behaviors from another class (parent/superclass).',
        examples: [
            {
                description: 'Syntax',
                codeExample: {
                    code: `class Parent {\n    // fields and methods\n}\n
class Child extends Parent {\n    // additional fields and methods\n}`, 
                    explanations: [
                        'extends keyword → used to inherit from another class.', 
                        'Child class can use all non-private members of the parent class.'
                    ]
                }
            }, {
                description: 'Example',
                codeExample: {
                    code: `class Animal {
    void eat() { 
        System.out.println("This animal eats food."); 
    }
}

class Dog extends Animal {
    void bark() { 
        System.out.println("The dog barks."); 
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();

        d.eat();  // inherited method
        d.bark(); // subclass method
    }
}`
                },outputExample: {outputCode: `This animal eats food.\nThe dog barks.`},
                explanations: [
                    `Dog inherits eat() from Animal.`,
                    `Dog also defines its own method bark().`
                ]
            }
        ]
    }, {
        title: 'Superclass and Subclass',
        definitions: [
            `Superclass (Parent Class) – The class whose properties are inherited.`,
            `Subclass (Child Class) – The class that inherits the properties of another class.`,
        ],
        example: {
            codeExample: {
                code: `// Superclass\nclass Vehicle { \n    // fields and methods\n}\n
// Subclass\nclass Car extends Vehicle {\n    // additional fields and methods\n}`
            }
        }
    }, {
        title: 'Types of Inheritance in Java',
        table: {
            th: ['Type', 'Description'],
            td: [
                ['Single', 'One child inherits from one parent'],
                ['Multilevel', 'A chain of inheritance'],
                ['Hierarchical', 'Multiple children inherit from one parent'],
                ['Multiple', 'One class inherits from multiple parents (Not supported in Java, but possible with interfaces)'],
                ['Hybrid', 'Combination of multiple inheritance types (Not supported in Java, but possible with interfaces)']
            ]
        }
    }, {
        title: 'Method Overriding',
        definition: `When a child class provides a specific implementation of a method that exists in the parent class.`,
        example: {
            codeExample: {
                code: `class Animal {\n    void sound() {\n        System.out.println("Animal makes a sound"); \n    }\n}\n
class Dog extends Animal {\n    @Override\n    void sound() { \n        System.out.println("Dog barks"); \n    }\n}`
            }
        }
    }
]*/

export const JavaInheritanceSingle: Components[] = [
{
                title: 'What is Single Inheritance?',
                definition: `One class inherits from one parent class.`,
                example: {
                    codeExamples: [
                        {
                            description: 'Usage',
                            code: `class Animal {
    void eat() {
        System.out.println("Eating...");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Barking...");
    }
}`
                        }, {
                            description: 'Main.java',
                            code: `public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();

        d.eat();  // inherited method
        d.bark(); // subclass method
    }
}`
                        }
                    ], 
                    outputExample: {outputCode: `Eating...\nBarking...`},
                    explanations: [
                        `Dog inherits eat() from Animal`,
                        `Simple and most commonly used`
                    ]
                }
            }
]

export const JavaInheritanceMultilevel: Components[] = [
{
                title: 'What is Multilevel Inheritance?',
                definition: `A class inherits from a class, which itself inherits from another class.`,
                example: {
                    codeExamples: [
                        {
                            description: '',
                            code: `class Animal {
    void eat() {
        System.out.println("Eating...");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Barking...");
    }
}

class Puppy extends Dog {
    void weep() {
        System.out.println("Weeping...");
    }
}`
                        }, {
                            description: 'Main.java',
                            code: `public class Main {
    public static void main(String[] args) {
        Puppy p = new Puppy();

        p.eat();
        p.bark();  // inherited method
        p.weep(); // subclass method
    }
}`
                        }
                    ], 
                    outputExample: {outputCode: `Eating...\nBarking...\nWeeping...`},
                    nestedExplanations: [
                        {
                            name: 'Pupplu inherits',
                            list: [
                                {name: 'bark() from Dog'},
                                {name: 'eat() from Animal'}
                            ],
                        }, {name: 'Chain of inheritance'}
                    ]
                }
            }
]

export const JavaInheritanceHierarchical: Components[] = [
{
                title: 'What is Hierarchical Inheritance?',
                definition: `Multiple classes inherit from the same parent.`,
                example: {
                    codeExamples: [
                        {
                            description: 'Usage',
                            code: `class Animal {
    void eat() {
        System.out.println("Eating...");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Barking...");
    }
}

class Cat extends Animal {
    void meow() {
        System.out.println("Meowing...");
    }
}`
                        }, {
                            description: 'Main.java',
                            code: `public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.bark();  
        d.eat();
        
        Cat c = new Cat();
        c.meow(); 
        c.eat();
    }
}`
                        }
                    ], 
                    outputExample: {outputCode: `Barking...\nEating...\nMeowing...\nEating...`},
                    explanations: [
                        `Both each other inherit eat()`,
                        `It promotes code reusability`
                    ]
                }
            }
]

export const JavaInheritanceMultiple: Components[] = [
{
                title: 'What is Multiple Inheritance?',
                definition: `A class inherits from more than one class. This is not supported due to ambiguity problem.`,
                example: {
                    codeExamples: [
                        {
                            description: ``,
                            code: `interface Animal {
    void eat();
}

interface Pet {
    void play();
}

class Dog implements Animal, Pet {
    public void eat() {
        System.out.println("Eating...");
    }

    public void play() {
        System.out.println("Playing...");
    }
}`
                        }, {
                            description: 'Main.java',
                            code: `public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();

        d.eat();
        d.play();
    }
}`
                        }
                    ], 
                    outputExample: {outputCode: `Eating...\nPlaying...`},
                    explanations: [
                        `Java avoids ambiguity by using interfaces`,
                        `A class can implement multiple interfaces`
                    ]
                }
            }
]

export const JavaInheritanceHybrid: Components[] = [
    {
                title: 'What is Hybrid Inheritance?',
                definition: `Combination of at least two inheritance types. This is not supported due to ambiguity problem.`,
                example: {
                    codeExamples: [
                        {
                            description: `Usage`,
                            code: `interface A {
    void methodA();
}

interface B extends A {
    void methodB();
}

interface C extends A {
    void methodC();
}

class D implements B, C {
    public void methodA() {
        System.out.println("Method A");
    }

    public void methodB() {
        System.out.println("Method B");
    }

    public void methodC() {
        System.out.println("Method C");
    }
}`
                        }, {
                            description: 'Main.java',
                            code: `public class Main {
    public static void main(String[] args) {
        D p = new D();

        p.methodA();
        p.methodB();  // inherited method
        p.methodC(); // subclass method
    }
}`
                        }
                    ], 
                    outputExample: {outputCode: `Method A\nMethod B\nMethod C`},
                    explanations: [
                        `Combines hierarchical + multiple inheritance`,
                        `Achieved safely via interfaces`
                    ]
                }
            }
]
