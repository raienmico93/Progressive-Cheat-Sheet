import { type Components } from "../../../../components/Documentation"

export const JavaSealedTypes: Components[] = [
    {
        title: "Java Sealed Types",
        definitions: [
            "A language feature that restricts which classes or interfaces can extend or implement a given type.",
            "Sealed classes and interfaces (JLS §8.1.1.2, §9.1.1.3) are types declared with the `sealed` modifier and a `permits` clause that explicitly enumerates the permitted direct subclasses or subinterfaces.",
            "A way to say \"only these specific classes are allowed to extend me\" — closing off inheritance to a known, finite set of subtypes."
        ],
        lists: [
            {
                title: "Sealed Classes",
                definitions: [
                    "A class declared with the `sealed` modifier that restricts which classes may directly extend it.",
                    "A sealed class (JLS §8.1.1.2) is a class whose direct subclasses are explicitly enumerated in a `permits` clause; only those listed classes may extend it, and they must be in the same module or package.",
                    "A class that acts like a closed club — only the classes listed in its `permits` clause are allowed to be its subclasses."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for declaring a sealed class",
                                    code: `[accessModifier] sealed class ClassName [extends Superclass] [implements Interfaces] permits Subclass1, Subclass2, ... {
    // class body
}`,
                                    explanations: [
                                        "`sealed` is the modifier that declares the class as sealed.",
                                        "`permits` introduces the list of classes that may directly extend this class.",
                                        "Each permitted subclass must be accessible at compile time and must directly extend the sealed class.",
                                        "Permitted subclasses must declare themselves as `final`, `sealed`, or `non-sealed` [citation:5]."
                                    ]
                                },
                                {
                                    description: "Sealed class with permitted subclasses in separate files",
                                    code: `// Shape.java
public sealed class Shape permits Circle, Square, Rectangle { }

// Circle.java
public final class Circle extends Shape {
    public float radius;
}

// Square.java
public non-sealed class Square extends Shape {
    public double side;
}

// Rectangle.java
public sealed class Rectangle extends Shape permits FilledRectangle {
    public double length, width;
}

// FilledRectangle.java
public final class FilledRectangle extends Rectangle {
    public int red, green, blue;
}`,
                                    explanations: [
                                        "Shape is sealed and permits Circle, Square, and Rectangle to extend it [citation:5].",
                                        "Circle is final: it cannot be extended further.",
                                        "Square is non-sealed: it can be extended by any class.",
                                        "Rectangle is sealed: it permits only FilledRectangle.",
                                        "FilledRectangle is final: it ends the sealing chain."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sealed class hierarchy for geometric shapes",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating sealed classes with final and non-sealed subclasses",
                                        code: `public class SealedShapeDemo {
    // Sealed class permits only these three subclasses
    public sealed static abstract class Shape permits Circle, Square, Rectangle {
        abstract double area();
    }
    
    // Final subclass: cannot be extended
    public static final class Circle extends Shape {
        private final double radius;
        Circle(double r) { this.radius = r; }
        @Override double area() { return Math.PI * radius * radius; }
    }
    
    // Non-sealed subclass: can be extended by any class
    public static non-sealed class Square extends Shape {
        private final double side;
        Square(double s) { this.side = s; }
        @Override double area() { return side * side; }
    }
    
    // Sealed subclass: permits only one further subclass
    public static sealed class Rectangle extends Shape permits FilledRectangle {
        private final double length;
        private final double width;
        Rectangle(double l, double w) { this.length = l; this.width = w; }
        @Override double area() { return length * width; }
    }
    
    // Final subclass of Rectangle
    public static final class FilledRectangle extends Rectangle {
        FilledRectangle(double l, double w) { super(l, w); }
    }
    
    public static void main(String[] args) {
        Shape[] shapes = {
            new Circle(5.0),
            new Square(4.0),
            new Rectangle(3.0, 6.0),
            new FilledRectangle(2.0, 5.0)
        };
        
        for (Shape s : shapes) {
            System.out.println(s.getClass().getSimpleName() + " area: " + s.area());
        }
    }
}`,
                                        explanations: [
                                            "Line 3: `Shape` is declared `sealed` and permits Circle, Square, Rectangle.",
                                            "Line 4: `Shape` is abstract; it cannot be instantiated directly.",
                                            "Lines 7-12: `Circle` is `final`; it cannot be extended further.",
                                            "Lines 15-20: `Square` is `non-sealed`; any class can extend it.",
                                            "Lines 23-29: `Rectangle` is `sealed`; it permits only `FilledRectangle`.",
                                            "Lines 32-34: `FilledRectangle` is `final` and extends `Rectangle`.",
                                            "Lines 37-42: All four shapes are created and their areas computed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Circle area: 78.53981633974483\nSquare area: 16.0\nRectangle area: 18.0\nFilledRectangle area: 10.0`,
                                    explanations: [
                                        "Circle area: π * 5^2 = 78.5398...",
                                        "Square area: 4 * 4 = 16.0",
                                        "Rectangle area: 3 * 6 = 18.0",
                                        "FilledRectangle inherits Rectangle's area method: 2 * 5 = 10.0",
                                        "Output confirms the sealed hierarchy works as designed."
                                    ]
                                },
                                explanations: [
                                    "The sealed class restricts extensions to the three permitted subclasses.",
                                    "Each subclass declares its sealing status: final, non-sealed, or sealed.",
                                    "The hierarchy forms a closed set that the compiler can fully enumerate."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Modeling geometric shapes in a graphics library where only specific shapes are supported [citation:5].",
                            "Representing expression types in a compiler or interpreter (e.g., PlusExpr, TimesExpr, NegExpr) [citation:6].",
                            "Defining the allowed response types in an API where only certain outcomes are valid.",
                            "Modeling payment methods (CreditCard, DebitCard, BankTransfer) where no other method is supported.",
                            "Creating closed state hierarchies in state machines."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "JEP 409: Sealed Classes - https://openjdk.org/jeps/409",
                            "Java Language Specification §8.1.1.2: sealed Classes - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.1.1.2"
                        ]
                    }
                ]
            },
            {
                title: "Sealed Interfaces",
                definitions: [
                    "An interface declared with the `sealed` modifier that restricts which interfaces may extend it and which classes may implement it.",
                    "A sealed interface (JLS §9.1.1.3) is an interface whose direct subinterfaces and implementing classes are explicitly listed in a `permits` clause; only those types may directly implement or extend the interface [citation:8].",
                    "An interface that says \"only the types I list are allowed to implement me\" — controlling who can provide an implementation."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for declaring a sealed interface",
                                    code: `[accessModifier] sealed interface InterfaceName [extends SuperInterfaces] permits Implementor1, Implementor2, ... {
    // interface body
}`,
                                    explanations: [
                                        "`sealed` declares the interface as sealed.",
                                        "`permits` lists the classes that may implement this interface and the interfaces that may extend it.",
                                        "Permitted implementors must be `final`, `sealed`, or `non-sealed`.",
                                        "A sealed interface cannot be declared `final` [citation:8]."
                                    ]
                                },
                                {
                                    description: "Sealed interface with record implementors",
                                    code: `public sealed interface Expr permits PlusExpr, TimesExpr, NegExpr { }

public record PlusExpr(Expr a, Expr b) implements Expr { }
public record TimesExpr(Expr a, Expr b) implements Expr { }
public record NegExpr(Expr e) implements Expr { }`,
                                    explanations: [
                                        "Expr is a sealed interface permitting three record types [citation:6].",
                                        "PlusExpr, TimesExpr, and NegExpr are records that implement Expr.",
                                        "Records are implicitly final, satisfying the sealing constraint.",
                                        "This models an algebraic data type for arithmetic expressions."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sealed interface for API responses",
                                codeExamples: [
                                    {
                                        description: "Complete program using a sealed interface for typed API responses",
                                        code: `public class SealedInterfaceDemo {
    // Sealed interface permits exactly three response types
    public sealed interface ApiResponse permits Success, Error, Pending { }
    
    // Final record implementations
    public record Success(String data) implements ApiResponse { }
    public record Error(int code, String message) implements ApiResponse { }
    public record Pending(String requestId) implements ApiResponse { }
    
    // Method that processes responses exhaustively
    public static String handle(ApiResponse response) {
        return switch (response) {
            case Success s -> "Data: " + s.data();
            case Error e -> "Error " + e.code() + ": " + e.message();
            case Pending p -> "Pending: " + p.requestId();
            // No default needed: sealed interface guarantees exhaustiveness
        };
    }
    
    public static void main(String[] args) {
        ApiResponse[] responses = {
            new Success("{\"value\": 42}"),
            new Error(404, "Not Found"),
            new Pending("req-123")
        };
        
        for (ApiResponse r : responses) {
            System.out.println(handle(r));
        }
    }
}`,
                                        explanations: [
                                            "Line 3: `ApiResponse` is a sealed interface permitting Success, Error, Pending.",
                                            "Lines 6-8: Three record types implement the sealed interface.",
                                            "Lines 11-16: Switch expression handles all three permitted types.",
                                            "No default case is needed because the sealed interface makes the switch exhaustive [citation:7].",
                                            "Lines 19-24: Each response type is processed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Data: {"value": 42}\nError 404: Not Found\nPending: req-123`,
                                    explanations: [
                                        "Success record matches the first case and returns its data.",
                                        "Error record matches the second case with code and message.",
                                        "Pending record matches the third case with request ID.",
                                        "The switch is exhaustive without a default because all permitted types are handled."
                                    ]
                                },
                                explanations: [
                                    "The sealed interface defines a closed set of API response types.",
                                    "Records provide concise implementations of each response type.",
                                    "Pattern matching in switch eliminates the need for if-else chains and default cases."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Modeling JSON value types (JsonString, JsonNumber, JsonBoolean, JsonNull, JsonObject, JsonArray) [citation:6].",
                            "Defining expression nodes in a compiler (binary ops, unary ops, literals).",
                            "Representing trading operations (Buy, Sell) in financial systems [citation:7].",
                            "Modeling UI events (ClickEvent, KeyEvent, FocusEvent) with a closed set of event types.",
                            "Defining the allowed states in a state machine (e.g., OrderStatus: Pending, Shipped, Delivered)."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §9.1.1.3: sealed Interfaces - https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html#jls-9.1.1.3",
                            "JEP 409: Sealed Classes - https://openjdk.org/jeps/409"
                        ]
                    }
                ]
            },
            {
                title: "The permits Clause",
                definitions: [
                    "A clause in a sealed class or interface declaration that explicitly lists the classes or interfaces permitted to directly extend or implement the sealed type.",
                    "The `permits` clause (JLS §8.1.1.2, §9.1.1.3) follows any `extends` and `implements` clauses and enumerates the direct subclasses or subinterfaces of the sealed type [citation:4].",
                    "The list attached to a sealed type that names exactly which classes are allowed to be its children."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of the permits clause",
                                    code: `sealed class ClassName permits Subclass1, Subclass2, Subclass3 { }
sealed interface InterfaceName permits Implementor1, Implementor2 { }`,
                                    explanations: [
                                        "`permits` follows the `extends` and `implements` clauses.",
                                        "The list is comma-separated.",
                                        "Each listed type must be accessible at compile time.",
                                        "If omitted, all permitted types must be in the same source file."
                                    ]
                                },
                                {
                                    description: "Omitting the permits clause when subclasses are in the same file",
                                    code: `package com.example;

public sealed class Figure { }

final class Circle extends Figure { }
non-sealed class Square extends Figure { }
sealed class Rectangle extends Figure permits FilledRectangle { }
final class FilledRectangle extends Rectangle { }`,
                                    explanations: [
                                        "The `permits` clause is omitted because Circle, Square, and Rectangle are in the same file [citation:5].",
                                        "The compiler infers the permitted subclasses from the same compilation unit.",
                                        "This is a convenience for compact declarations."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Permits clause with classes in same file",
                                codeExamples: [
                                    {
                                        description: "Sealed class with inferred permits from same-file subclasses",
                                        code: `package com.example;

public class SameFileSealed {
    // Sealed class with no permits clause: subclasses in same file
    public sealed static abstract class Vehicle {
        abstract int wheels();
    }
    
    // These are inferred as permitted subclasses
    static final class Car extends Vehicle {
        @Override int wheels() { return 4; }
    }
    
    static final class Motorcycle extends Vehicle {
        @Override int wheels() { return 2; }
    }
    
    public static void main(String[] args) {
        Vehicle v1 = new Car();
        Vehicle v2 = new Motorcycle();
        
        System.out.println("Car wheels: " + v1.wheels());
        System.out.println("Motorcycle wheels: " + v2.wheels());
    }
}`,
                                        explanations: [
                                            "Lines 4-7: Vehicle is sealed but has no explicit permits clause.",
                                            "Lines 10-15: Car and Motorcycle are declared in the same file.",
                                            "The compiler infers that Car and Motorcycle are the permitted subclasses.",
                                            "Lines 18-22: Both vehicles are created and their wheels counted."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Car wheels: 4
Motorcycle wheels: 2`,
                                    explanations: [
                                        "Car returns 4 wheels.",
                                        "Motorcycle returns 2 wheels.",
                                        "The omitted permits clause works because subclasses are in the same file."
                                    ]
                                },
                                explanations: [
                                    "Omitting permits is convenient for tightly coupled hierarchies.",
                                    "The compiler still enforces that no other classes extend Vehicle.",
                                    "This pattern is useful for small, self-contained sealed hierarchies."
                                ]
                            },
                            {
                                description: "Permits clause with classes in separate files",
                                codeExamples: [
                                    {
                                        description: "Sealed class with explicit permits clause across files",
                                        code: `// File: Payment.java
package com.example.payments;
public sealed interface Payment permits CreditCard, DebitCard, BankTransfer { }

// File: CreditCard.java
package com.example.payments;
public record CreditCard(String number, String expiry) implements Payment { }

// File: DebitCard.java
package com.example.payments;
public record DebitCard(String number, String pin) implements Payment { }

// File: BankTransfer.java
package com.example.payments;
public final class BankTransfer implements Payment {
    private final String iban;
    public BankTransfer(String iban) { this.iban = iban; }
    public String iban() { return iban; }
}`,
                                        explanations: [
                                            "Payment is a sealed interface with an explicit permits clause.",
                                            "CreditCard, DebitCard, and BankTransfer are in separate files but the same package.",
                                            "Each implementor is either a record (implicitly final) or a final class.",
                                            "The explicit permits clause is required because implementors are in different files."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Sealed interface Payment with 3 permitted implementors:
- CreditCard (record)
- DebitCard (record)
- BankTransfer (final class)`,
                                    explanations: [
                                        "The permits clause explicitly names all three implementors.",
                                        "Records are implicitly final, satisfying the sealing constraint.",
                                        "BankTransfer is explicitly final.",
                                        "The hierarchy is closed and the compiler knows all possible Payment types."
                                    ]
                                },
                                explanations: [
                                    "Explicit permits clauses are necessary when subclasses span multiple files.",
                                    "All permitted types must be in the same package as the sealed type.",
                                    "The permits clause serves as documentation of the intended hierarchy."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Declaring all permitted implementations of a plugin interface in a single module.",
                            "Documenting the closed set of message types in a messaging protocol.",
                            "Restricting the implementations of a strategy interface to a known set.",
                            "Modeling command types in a command pattern where only specific commands are valid.",
                            "Defining the allowed node types in an abstract syntax tree."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §8.1.1.2: sealed Classes - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.1.1.2",
                            "Oracle Java Tutorials: Sealed Classes and Interfaces - https://docs.oracle.com/en/java/javase/21/language/sealed-classes-and-interfaces.html"
                        ]
                    }
                ]
            },
            {
                title: "Controlled Inheritance",
                definitions: [
                    "The practice of restricting which types may extend or implement a given type, replacing Java's default open inheritance with a closed, explicitly enumerated set.",
                    "Controlled inheritance is achieved through sealed types (JLS §8.1.1.2), where the supertype explicitly permits a fixed set of direct subtypes, each of which must declare itself as final, sealed, or non-sealed [citation:5].",
                    "Instead of letting anyone extend your class, you name exactly who is allowed to be a subclass — like a VIP list for inheritance."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Controlled inheritance through sealing modifiers",
                                    code: `// Sealed supertype: controls who can extend
public sealed class Base permits SubA, SubB, SubC { }

// final: no further extension allowed
public final class SubA extends Base { }

// sealed: controlled extension by its own permits clause
public sealed class SubB extends Base permits SubB1 { }
public final class SubB1 extends SubB { }

// non-sealed: reopens inheritance to any class
public non-sealed class SubC extends Base { }
// Any class can now extend SubC`,
                                    explanations: [
                                        "Base is sealed and permits only SubA, SubB, and SubC.",
                                        "SubA is final: the chain ends here.",
                                        "SubB is sealed: only SubB1 may extend it.",
                                        "SubC is non-sealed: it reopens inheritance for its own subclasses.",
                                        "This demonstrates the three possible continuation strategies for permitted subclasses [citation:5]."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Multi-level controlled inheritance",
                                codeExamples: [
                                    {
                                        description: "Demonstrating final, sealed, and non-sealed continuation",
                                        code: `public class ControlledInheritanceDemo {
    // Level 1: Sealed base
    public sealed static class Level1 permits Level2A, Level2B, Level2C { }
    
    // Level 2A: final - chain ends
    public static final class Level2A extends Level1 { }
    
    // Level 2B: sealed - continues controlled
    public static sealed class Level2B extends Level1 permits Level3 { }
    public static final class Level3 extends Level2B { }
    
    // Level 2C: non-sealed - reopens inheritance
    public static non-sealed class Level2C extends Level1 { }
    
    // Level 3 from non-sealed: any class can extend
    public static class Level3FromNonSealed extends Level2C { }
    
    public static void main(String[] args) {
        System.out.println("Controlled inheritance hierarchy:");
        System.out.println("Level1 (sealed)");
        System.out.println("  Level2A (final)");
        System.out.println("  Level2B (sealed)");
        System.out.println("    Level3 (final)");
        System.out.println("  Level2C (non-sealed)");
        System.out.println("    Level3FromNonSealed (open)");
        
        // All types are instantiable
        Level1 a = new Level2A();
        Level1 b = new Level2B();
        Level1 b1 = new Level3();
        Level1 c = new Level2C();
        Level1 c1 = new Level3FromNonSealed();
        
        System.out.println("\\nAll instances created successfully.");
    }
}`,
                                        explanations: [
                                            "Line 3: Level1 is sealed and permits Level2A, Level2B, Level2C.",
                                            "Line 6: Level2A is final, ending its branch.",
                                            "Lines 9-10: Level2B is sealed and permits Level3.",
                                            "Line 13: Level2C is non-sealed, reopening inheritance.",
                                            "Line 16: Level3FromNonSealed extends the non-sealed Level2C freely.",
                                            "Lines 19-25: The hierarchy is displayed as a tree.",
                                            "Lines 28-32: All types are instantiated to confirm they work."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Controlled inheritance hierarchy:
Level1 (sealed)
  Level2A (final)
  Level2B (sealed)
    Level3 (final)
  Level2C (non-sealed)
    Level3FromNonSealed (open)

All instances created successfully.`,
                                    explanations: [
                                        "The output shows the three continuation strategies visually.",
                                        "Final branches end; sealed branches continue controlled; non-sealed branches reopen.",
                                        "All instances compile and run because the hierarchy is valid."
                                    ]
                                },
                                explanations: [
                                    "Controlled inheritance can be composed hierarchically.",
                                    "Each level decides how to continue sealing.",
                                    "This provides fine-grained control over extensibility at each level."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Library APIs where the author wants to control the set of valid implementations.",
                            "Domain models where the business rules define a closed set of entity types.",
                            "Protocol implementations where only specific message types are valid.",
                            "Plugin systems where the host application controls which plugins can integrate.",
                            "State machine designs where the set of valid states is fixed."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "JEP 409: Sealed Classes - https://openjdk.org/jeps/409",
                            "Oracle Java Tutorials: Sealed Classes and Interfaces - https://docs.oracle.com/en/java/javase/21/language/sealed-classes-and-interfaces.html"
                        ]
                    }
                ]
            },
            {
                title: "Exhaustive Type Modeling",
                definitions: [
                    "The ability to model a domain as a closed set of types such that all possible values are known and can be exhaustively handled.",
                    "Exhaustive type modeling is achieved when a sealed hierarchy (JLS §8.1.1.2) permits a finite set of subtypes, enabling the compiler to verify that switch expressions handle every possible case without a default clause [citation:7].",
                    "Building a type system where you've listed every possible case, so the compiler knows you've covered them all — no \"default\" catch-all needed."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Exhaustive switch over a sealed hierarchy",
                                    code: `sealed interface Result permits Success, Failure { }
record Success(String data) implements Result { }
record Failure(String message) implements Result { }

// Switch is exhaustive without default
String handle(Result r) {
    return switch (r) {
        case Success s -> "OK: " + s.data();
        case Failure f -> "Error: " + f.message();
    };
}`,
                                    explanations: [
                                        "Result is a sealed interface with two permitted records.",
                                        "The switch handles both Success and Failure.",
                                        "No default clause is needed because the compiler knows the sealed hierarchy is complete.",
                                        "If a new permitted type were added, the switch would fail to compile until updated [citation:7]."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Exhaustive pattern matching with sealed interface",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating exhaustive type modeling",
                                        code: `public class ExhaustiveDemo {
    // Sealed interface models a closed set of JSON values
    public sealed interface JsonValue permits JsonString, JsonNumber, JsonBoolean, JsonNull { }
    
    public record JsonString(String value) implements JsonValue { }
    public record JsonNumber(double value) implements JsonValue { }
    public record JsonBoolean(boolean value) implements JsonValue { }
    public record JsonNull() implements JsonValue { }
    
    // Exhaustive conversion: no default needed
    public static String toDisplay(JsonValue json) {
        return switch (json) {
            case JsonString s -> "\\"" + s.value() + "\\"";
            case JsonNumber n -> String.valueOf(n.value());
            case JsonBoolean b -> String.valueOf(b.value());
            case JsonNull ignored -> "null";
        };
    }
    
    public static void main(String[] args) {
        JsonValue[] values = {
            new JsonString("hello"),
            new JsonNumber(3.14),
            new JsonBoolean(true),
            new JsonNull()
        };
        
        for (JsonValue v : values) {
            System.out.println(toDisplay(v));
        }
    }
}`,
                                        explanations: [
                                            "Line 3: JsonValue is sealed and permits four record types.",
                                            "Lines 5-8: Four records implement JsonValue, covering all JSON primitives.",
                                            "Lines 11-17: Switch expression handles all four types with no default.",
                                            "The compiler verifies exhaustiveness because JsonValue is sealed [citation:7].",
                                            "Lines 20-27: Each JSON type is converted to a display string."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `"hello"\n3.14\ntrue\nnull`,
                                    explanations: [
                                        "JsonString prints with quotes.",
                                        "JsonNumber prints the numeric value.",
                                        "JsonBoolean prints true.",
                                        "JsonNull prints \"null\".",
                                        "All cases are handled exhaustively without a default clause."
                                    ]
                                },
                                explanations: [
                                    "The sealed interface defines a complete set of JSON value types.",
                                    "The switch expression is exhaustive, so the compiler requires no default.",
                                    "Adding a new JSON type would cause a compile-time error until all switches are updated."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Modeling expression trees in compilers (literals, binary ops, unary ops, conditionals).",
                            "Representing API response types (success, error, pending) with exhaustive handling [citation:7].",
                            "Modeling JSON values (string, number, boolean, null, object, array) [citation:6].",
                            "Defining command types in a command pattern with guaranteed coverage.",
                            "Modeling UI event types (click, key, focus, scroll) with exhaustive handling."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "JEP 409: Sealed Classes - https://openjdk.org/jeps/409",
                            "JEP 441: Pattern Matching for switch - https://openjdk.org/jeps/441",
                            "Java Language Specification §14.11.1.1: Exhaustive Switch Blocks - https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11.1.1"
                        ]
                    }
                ]
            }
        ]
    }
]