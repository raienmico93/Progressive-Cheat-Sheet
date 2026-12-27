import { type Components } from "../../../../components/Documentation"

export const JavaEnums: Components[] = [
    {
        title: "Java Enumerations",
        definitions: [
            "Core Definition: A Java enumeration (enum) is a special data type that enables a variable to be a set of predefined constants, providing type safety and a fixed set of possible values.",
            "Technical Definition: Per the Java Language Specification, an enum type is a special kind of class that implicitly extends java.lang.Enum<E>. Enum constants are the only instances of the enum class, and the class may declare fields, constructors (implicitly private), methods, and constant-specific class bodies [citation:8].",
            "Beginner-Friendly Explanation: Think of an enum as a list of approved options. If you have a variable that should only ever hold 'RED', 'GREEN', or 'BLUE', an enum enforces that rule at compile time—no typos, no invalid values."
        ]
    },
    {
        title: "Core Syntax & Structural Components",
        definitions: [
            "Core Definition: The fundamental building blocks of an enum declaration, including constants, fields, constructors, and methods.",
            "Technical Definition: An enum declaration specifies a list of enum constants, followed by an optional body containing fields, constructors, methods, and constant-specific class bodies. The constructor is always private [citation:8].",
            "Beginner-Friendly Explanation: These are the 'parts' you can put inside an enum—the values themselves, plus any data or behavior you want them to carry."
        ],
        lists: [
            {
                title: "Enum Constants",
                definitions: [
                    "Core Definition: The predefined, unique instances declared at the beginning of an enum class (e.g., RED, GREEN, BLUE).",
                    "Technical Definition: Enum constants are the only instances of the enum class. They are implicitly public, static, and final. Each constant corresponds to a field and is initialized when the enum class is loaded [citation:8].",
                    "Beginner-Friendly Explanation: These are the actual options in your list—the only values the enum can ever have."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic enum constant declaration",
                            code: `public enum Day {
    MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY
}`,
                            explanations: [
                                "The enum keyword introduces the type.",
                                "Constants are comma-separated identifiers.",
                                "A semicolon is only required if members follow the constants.",
                                "Each constant is a public static final instance of Day."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Enum constants with implicit methods",
                        codeExamples: [
                            {
                                description: "DayEnumDemo.java — Iterating and converting",
                                code: `public class DayEnumDemo {
    enum Day {
        MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY
    }
    
    public static void main(String[] args) {
        // values() returns all constants in order
        for (Day d : Day.values()) {
            System.out.println(d.name() + " (ordinal " + d.ordinal() + ")");
        }
        
        // valueOf() converts string to constant
        Day friday = Day.valueOf("FRIDAY");
        System.out.println("Converted: " + friday);
        
        // name() returns the declared name
        System.out.println("Name: " + friday.name());
    }
}`,
                                explanations: [
                                    "Line 2-4: Day enum with five constants.",
                                    "Line 8: values() returns array of all constants in declaration order.",
                                    "Line 9: name() returns the constant's identifier; ordinal() returns its position (0-based).",
                                    "Line 13: valueOf() converts the exact string to the matching constant.",
                                    "Line 16: name() returns 'FRIDAY'."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `MONDAY (ordinal 0)
TUESDAY (ordinal 1)
WEDNESDAY (ordinal 2)
THURSDAY (ordinal 3)
FRIDAY (ordinal 4)
Converted: FRIDAY
Name: FRIDAY`,
                            explanations: [
                                "values() returns constants in declaration order.",
                                "ordinal() starts at 0 for the first constant.",
                                "valueOf() requires an exact match (case-sensitive)."
                            ]
                        },
                        explanations: [
                            "Every enum automatically receives values(), valueOf(), name(), and ordinal() methods.",
                            "These methods are implicitly declared by the compiler [citation:8]."
                        ]
                    }
                ],
                commonCases: [
                    "Days of the week, months, directions, colors.",
                    "Status codes (SUCCESS, FAILURE, PENDING).",
                    "Configuration options with a fixed set of values."
                ]
            },
            {
                title: "Enum Fields",
                definitions: [
                    "Core Definition: Instance variables declared within an enum to hold data specific to each constant.",
                    "Technical Definition: Enum fields are declared like normal class fields. They are initialized in the enum constructor with values passed by each constant [citation:10].",
                    "Beginner-Friendly Explanation: Data that travels with each constant. If RED should have a hex code '#FF0000', you store that in a field."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Enum with fields",
                            code: `public enum Planet {
    MERCURY(3.303e+23, 2.4397e6),
    VENUS(4.869e+24, 6.0518e6),
    EARTH(5.976e+24, 6.37814e6);
    
    private final double mass;      // in kilograms
    private final double radius;    // in meters
    
    Planet(double mass, double radius) {
        this.mass = mass;
        this.radius = radius;
    }
    
    public double getMass() { return mass; }
    public double getRadius() { return radius; }
}`,
                            explanations: [
                                "Line 2-4: each constant passes its specific values to the constructor.",
                                "Line 6-7: final fields hold the data.",
                                "Line 9-12: private constructor initializes the fields.",
                                "Line 14-15: getter methods expose the data."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Planet enum with mass and radius fields",
                        codeExamples: [
                            {
                                description: "PlanetDemo.java — Data-carrying constants",
                                code: `public class PlanetDemo {
    enum Planet {
        MERCURY(3.303e+23, 2.4397e6),
        VENUS(4.869e+24, 6.0518e6),
        EARTH(5.976e+24, 6.37814e6);
        
        private final double mass;
        private final double radius;
        
        Planet(double mass, double radius) {
            this.mass = mass;
            this.radius = radius;
        }
        
        // Surface gravity calculation
        public double surfaceGravity() {
            final double G = 6.67300E-11;
            return G * mass / (radius * radius);
        }
    }
    
    public static void main(String[] args) {
        for (Planet p : Planet.values()) {
            System.out.printf("%s: gravity = %.2f%n", 
                p.name(), p.surfaceGravity());
        }
    }
}`,
                                explanations: [
                                    "Line 3-5: constants pass mass and radius to constructor.",
                                    "Line 7-8: final fields store the data.",
                                    "Line 18-21: surfaceGravity() uses the constant's own data.",
                                    "Line 25-27: each planet reports its calculated gravity."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `MERCURY: gravity = 3.70
VENUS: gravity = 8.87
EARTH: gravity = 9.80`,
                            explanations: [
                                "Each constant computes gravity from its own mass and radius.",
                                "The formula uses the universal gravitational constant G.",
                                "Data and behavior are encapsulated within the enum."
                            ]
                        },
                        explanations: [
                            "Fields make enum constants self-contained data objects.",
                            "No external map or switch statement is needed to look up values."
                        ]
                    }
                ],
                commonCases: [
                    "HTTP status codes with numeric code and reason phrase.",
                    "Error codes with severity levels.",
                    "Planets, elements, or other scientific data."
                ]
            },
            {
                title: "Enum Constructors",
                definitions: [
                    "Core Definition: Private constructors used to initialize fields when enum constants are created.",
                    "Technical Definition: The constructor of an enum is implicitly private and cannot be public or protected. If no constructor is declared, a private no-arg constructor is provided [citation:8].",
                    "Beginner-Friendly Explanation: The constructor runs once for each constant, receiving the values you specified in parentheses."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Enum constructor syntax",
                            code: `public enum Status {
    SUCCESS(200, "OK"),
    NOT_FOUND(404, "Not Found"),
    ERROR(500, "Internal Server Error");
    
    private final int code;
    private final String message;
    
    // Implicitly private constructor
    Status(int code, String message) {
        this.code = code;
        this.message = message;
    }
}`,
                            explanations: [
                                "Line 2-4: constants pass two arguments each.",
                                "Line 6-7: fields receive the values.",
                                "Line 10-13: constructor initializes the fields.",
                                "The constructor is implicitly private."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Enum constructor with validation",
                        codeExamples: [
                            {
                                description: "HttpStatusDemo.java — Constructor with validation",
                                code: `public class HttpStatusDemo {
    enum HttpStatus {
        OK(200), CREATED(201), BAD_REQUEST(400), NOT_FOUND(404);
        
        private final int code;
        
        HttpStatus(int code) {
            if (code < 100 || code > 599) {
                throw new IllegalArgumentException("Invalid HTTP code: " + code);
            }
            this.code = code;
        }
        
        public int getCode() { return code; }
    }
    
    public static void main(String[] args) {
        for (HttpStatus status : HttpStatus.values()) {
            System.out.println(status + ": " + status.getCode());
        }
    }
}`,
                                explanations: [
                                    "Line 3: constants pass HTTP status codes.",
                                    "Line 8-12: constructor validates the code range.",
                                    "Line 10: invalid codes throw an exception at class load time.",
                                    "Line 18-20: each status prints its code."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `OK: 200
CREATED: 201
BAD_REQUEST: 400
NOT_FOUND: 404`,
                            explanations: [
                                "All codes are valid (100-599).",
                                "The constructor's validation runs once per constant.",
                                "Invalid codes would prevent the enum from loading."
                            ]
                        },
                        explanations: [
                            "Constructors can validate data and throw exceptions to catch errors early.",
                            "This ensures no invalid enum constant can exist."
                        ]
                    }
                ],
                commonCases: [
                    "HTTP status codes with validation.",
                    "Error codes with range checking.",
                    "Configuration constants with interdependent values."
                ]
            },
            {
                title: "Enum Methods",
                definitions: [
                    "Core Definition: Standard instance or static methods declared within an enum to add behavior.",
                    "Technical Definition: Enum methods are declared like normal class methods. They can access the enum's fields and can be overridden by constant-specific class bodies [citation:10].",
                    "Beginner-Friendly Explanation: Actions your enum constants can perform. A Planet can calculate its gravity; an HttpStatus can check if it's an error."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Enum method syntax",
                            code: `public enum Operation {
    PLUS {
        public double apply(double x, double y) { return x + y; }
    },
    MINUS {
        public double apply(double x, double y) { return x - y; }
    };
    
    // Abstract method implemented by each constant
    public abstract double apply(double x, double y);
    
    // Concrete method shared by all
    public String describe() {
        return "Operation: " + name();
    }
}`,
                            explanations: [
                                "Line 2-7: constant-specific class bodies override apply().",
                                "Line 10: abstract method forces each constant to implement it.",
                                "Line 13-15: concrete method available to all constants."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Enum with abstract method and constant-specific implementations",
                        codeExamples: [
                            {
                                description: "OperationDemo.java — Polymorphic enum behavior",
                                code: `public class OperationDemo {
    enum Operation {
        PLUS {
            public double apply(double x, double y) { return x + y; }
        },
        MINUS {
            public double apply(double x, double y) { return x - y; }
        },
        TIMES {
            public double apply(double x, double y) { return x * y; }
        };
        
        public abstract double apply(double x, double y);
    }
    
    public static void main(String[] args) {
        double x = 10, y = 3;
        
        for (Operation op : Operation.values()) {
            System.out.printf("%.0f %s %.0f = %.1f%n",
                x, op.name(), y, op.apply(x, y));
        }
    }
}`,
                                explanations: [
                                    "Line 3-11: each constant overrides apply() with its own logic.",
                                    "Line 13: abstract method declares the contract.",
                                    "Line 18-22: polymorphic dispatch calls the correct implementation."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `10 PLUS 3 = 13.0
10 MINUS 3 = 7.0
10 TIMES 3 = 30.0`,
                            explanations: [
                                "Each constant provides its own arithmetic operation.",
                                "No switch statement is needed.",
                                "The JVM dispatches to the correct apply() at runtime."
                            ]
                        },
                        explanations: [
                            "Abstract methods in enums force constant-specific implementations.",
                            "This is safer than switch statements because the compiler verifies all constants implement the method [citation:11]."
                        ]
                    }
                ],
                commonCases: [
                    "Arithmetic operations (PLUS, MINUS, TIMES, DIVIDE).",
                    "State-dependent behavior (each state knows its next state).",
                    "Strategy pattern implementations embedded in enums."
                ]
            }
        ]
    },
    {
        title: "Advanced & Missing Capabilities",
        definitions: [
            "Core Definition: Sophisticated enum features that go beyond simple constant lists, including constant-specific class bodies, interface implementation, and built-in methods.",
            "Technical Definition: Enum constants can have class bodies that override methods, enums can implement interfaces for polymorphism, and the compiler synthesizes values() and valueOf() methods [citation:8][citation:11].",
            "Beginner-Friendly Explanation: These are the 'power user' features of enums—ways to make each constant behave differently, or to use enums where you'd normally need a class hierarchy."
        ],
        lists: [
            {
                title: "Constant-Specific Class Bodies",
                definitions: [
                    "Core Definition: The ability to override a method directly inside a specific enum constant to give it unique behavior without using switch statements.",
                    "Technical Definition: An enum constant may have a class body following its name. The class body creates an anonymous subclass of the enum for that constant. Abstract methods in the enum must be implemented by all constants [citation:11].",
                    "Beginner-Friendly Explanation: Instead of writing a switch statement to decide what each constant does, you write the behavior directly inside the constant."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Constant-specific class body syntax",
                            code: `public enum PayrollDay {
    MONDAY(PayType.WEEKDAY),
    TUESDAY(PayType.WEEKDAY),
    SATURDAY(PayType.WEEKEND),
    SUNDAY(PayType.WEEKEND);
    
    private final PayType payType;
    
    PayrollDay(PayType payType) {
        this.payType = payType;
    }
    
    double pay(double hours, double rate) {
        return payType.pay(hours, rate);
    }
    
    private enum PayType {
        WEEKDAY {
            double overtimePay(double hours, double rate) {
                return hours <= 8 ? 0 : (hours - 8) * rate * 1.5;
            }
        },
        WEEKEND {
            double overtimePay(double hours, double rate) {
                return hours * rate * 1.5;
            }
        };
        
        abstract double overtimePay(double hours, double rate);
        
        double pay(double hours, double rate) {
            return hours * rate + overtimePay(hours, rate);
        }
    }
}`,
                            explanations: [
                                "Line 2-5: each day associates with a PayType.",
                                "Line 15-16: WEEKDAY has specific overtime rules.",
                                "Line 21-23: WEEKEND has different overtime rules.",
                                "Line 27: abstract method forces both types to implement."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Constant-specific bodies for arithmetic operations",
                        codeExamples: [
                            {
                                description: "ConstantBodyDemo.java — Safer than switch",
                                code: `public class ConstantBodyDemo {
    enum Operation {
        PLUS {
            public double apply(double x, double y) { return x + y; }
        },
        MINUS {
            public double apply(double x, double y) { return x - y; }
        },
        TIMES {
            public double apply(double x, double y) { return x * y; }
        },
        DIVIDE {
            public double apply(double x, double y) { 
                if (y == 0) throw new ArithmeticException("Division by zero");
                return x / y; 
            }
        };
        
        public abstract double apply(double x, double y);
    }
    
    public static void main(String[] args) {
        for (Operation op : Operation.values()) {
            System.out.printf("10 %s 4 = %.2f%n", 
                op.name(), op.apply(10, 4));
        }
    }
}`,
                                explanations: [
                                    "Line 3-5: PLUS implements apply() with addition.",
                                    "Line 15-18: DIVIDE implements apply() with zero check.",
                                    "Line 21: abstract method declares the contract.",
                                    "Line 25-27: each operation is called polymorphically."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `10 PLUS 4 = 14.00
10 MINUS 4 = 6.00
10 TIMES 4 = 40.00
10 DIVIDE 4 = 2.50`,
                            explanations: [
                                "Each constant provides its own implementation.",
                                "No switch statement or if-else chain is needed.",
                                "Adding a new operation requires adding a constant with its implementation."
                            ]
                        },
                        explanations: [
                            "Constant-specific bodies eliminate the need for external switch statements [citation:11].",
                            "The compiler enforces that every constant implements abstract methods."
                        ]
                    }
                ],
                commonCases: [
                    "Calculator operations.",
                    "State machines where each state has unique transitions.",
                    "Strategy pattern where each constant represents an algorithm."
                ]
            },
            {
                title: "Interface Implementation",
                definitions: [
                    "Core Definition: Java enums cannot extend other classes (they implicitly extend java.lang.Enum), but they can implement interfaces to achieve polymorphism.",
                    "Technical Definition: An enum declaration may include an implements clause. The enum must implement all abstract methods of the interface, either at the enum level or through constant-specific class bodies [citation:8].",
                    "Beginner-Friendly Explanation: Enums can't inherit from a parent class (other than Enum), but they can sign contracts (interfaces) that guarantee certain methods."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Enum implementing an interface",
                            code: `interface Describable {
    String describe();
}

public enum Color implements Describable {
    RED("FF0000"), GREEN("00FF00"), BLUE("0000FF");
    
    private final String hexCode;
    
    Color(String hexCode) {
        this.hexCode = hexCode;
    }
    
    @Override
    public String describe() {
        return name() + " (#" + hexCode + ")";
    }
}`,
                            explanations: [
                                "Line 1-3: Describable interface with one method.",
                                "Line 5: Color implements Describable.",
                                "Line 14-16: describe() satisfies the interface contract."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Enum polymorphism through interface",
                        codeExamples: [
                            {
                                description: "InterfaceEnumDemo.java — Enum as polymorphic type",
                                code: `import java.util.Arrays;
import java.util.List;

interface Displayable {
    void display();
}

enum Screen implements Displayable {
    HOME {
        public void display() { System.out.println("Home Screen"); }
    },
    SETTINGS {
        public void display() { System.out.println("Settings Screen"); }
    };
}

public class InterfaceEnumDemo {
    public static void main(String[] args) {
        List<Displayable> screens = Arrays.asList(
            Screen.HOME, Screen.SETTINGS
        );
        
        for (Displayable d : screens) {
            d.display();  // Polymorphic call
        }
    }
}`,
                                explanations: [
                                    "Line 4-6: Displayable interface.",
                                    "Line 8: Screen implements Displayable.",
                                    "Line 9-13: each constant overrides display().",
                                    "Line 19-21: Screen constants stored as Displayable.",
                                    "Line 23-25: polymorphic dispatch."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Home Screen
Settings Screen`,
                            explanations: [
                                "Each Screen constant provides its own display() implementation.",
                                "The enum is used polymorphically as Displayable.",
                                "This allows enums to integrate with interface-based APIs."
                            ]
                        },
                        explanations: [
                            "Interface implementation enables enums to participate in polymorphic hierarchies.",
                            "This is useful when enum constants need to be treated as general-purpose objects."
                        ]
                    }
                ],
                commonCases: [
                    "Enum implementing Comparable for custom ordering.",
                    "Enum implementing Runnable for task execution.",
                    "Enum constants as listeners or handlers in frameworks."
                ]
            },
            {
                title: "Built-in Methods (values() and valueOf())",
                definitions: [
                    "Core Definition: Implicitly generated static methods that the compiler adds to every enum: values() returns all constants, and valueOf(String) returns the matching constant.",
                    "Technical Definition: The compiler synthesizes public static E[] values() and public static E valueOf(String name). These methods are implicitly declared for every enum type [citation:8].",
                    "Beginner-Friendly Explanation: Free methods you get with every enum: one to list all values, one to look up a value by name."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "values() and valueOf() usage",
                            code: `enum Direction { NORTH, SOUTH, EAST, WEST }

// values() returns array of all constants
Direction[] all = Direction.values();
System.out.println(Arrays.toString(all));

// valueOf() converts String to constant
Direction d = Direction.valueOf("NORTH");
System.out.println(d);`,
                            explanations: [
                                "values() returns a new array each call.",
                                "valueOf() is case-sensitive and throws IllegalArgumentException for invalid names."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Iterating and looking up enum values",
                        codeExamples: [
                            {
                                description: "ValuesValueOfDemo.java — Built-in methods",
                                code: `import java.util.Arrays;

public class ValuesValueOfDemo {
    enum Priority { LOW, MEDIUM, HIGH, CRITICAL }
    
    public static void main(String[] args) {
        // values() for iteration
        System.out.println("All priorities:");
        for (Priority p : Priority.values()) {
            System.out.println("  " + p + " (ordinal: " + p.ordinal() + ")");
        }
        
        // valueOf() for parsing
        String input = "HIGH";
        try {
            Priority selected = Priority.valueOf(input);
            System.out.println("Selected: " + selected);
        } catch (IllegalArgumentException e) {
            System.out.println("Invalid priority: " + input);
        }
        
        // Safe parsing with case normalization
        String userInput = "high";
        Priority safe = Priority.valueOf(userInput.toUpperCase());
        System.out.println("Safe selected: " + safe);
    }
}`,
                                explanations: [
                                    "Line 8-10: values() iterates all constants.",
                                    "Line 14-15: valueOf() converts exact string to constant.",
                                    "Line 19-20: toUpperCase() makes valueOf() more forgiving.",
                                    "Line 17-18: exception handling for invalid input."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `All priorities:
  LOW (ordinal: 0)
  MEDIUM (ordinal: 1)
  HIGH (ordinal: 2)
  CRITICAL (ordinal: 3)
Selected: HIGH
Safe selected: HIGH`,
                            explanations: [
                                "values() returns constants in order.",
                                "valueOf(\"HIGH\") succeeds.",
                                "valueOf(\"high\") would throw; toUpperCase() prevents this."
                            ]
                        },
                        explanations: [
                            "values() and valueOf() are the standard way to work with enum values programmatically.",
                            "Always handle IllegalArgumentException when using valueOf() with external input."
                        ]
                    }
                ],
                commonCases: [
                    "Building dropdown menus from enum values.",
                    "Parsing configuration strings into enum constants.",
                    "Serializing/deserializing enums by name."
                ]
            },
            {
                title: "Inherited java.lang.Enum Methods",
                definitions: [
                    "Core Definition: Methods inherited from java.lang.Enum that provide fundamental enum functionality, including ordinal(), name(), compareTo(), and others.",
                    "Technical Definition: All enum types implicitly extend java.lang.Enum<E>, which provides final methods ordinal(), name(), compareTo(), getDeclaringClass(), and equals()/hashCode() [citation:8].",
                    "Beginner-Friendly Explanation: Methods every enum gets from its parent class—like getting the constant's name, its position, or comparing two constants."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Inherited Enum methods",
                            code: `enum Level { LOW, MEDIUM, HIGH }

Level a = Level.MEDIUM;
Level b = Level.HIGH;

System.out.println(a.name());           // "MEDIUM"
System.out.println(a.ordinal());        // 1
System.out.println(a.compareTo(b));     // negative (a before b)
System.out.println(a.getDeclaringClass()); // class Level`,
                            explanations: [
                                "name() returns the declared identifier.",
                                "ordinal() returns the 0-based position.",
                                "compareTo() compares by ordinal.",
                                "getDeclaringClass() returns the enum's Class object."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using inherited methods with toString override",
                        codeExamples: [
                            {
                                description: "EnumMethodsDemo.java — name() vs toString()",
                                code: `public class EnumMethodsDemo {
    enum Status {
        SUCCESS(200, "Operation completed"),
        ERROR(500, "Something went wrong");
        
        private final int code;
        private final String message;
        
        Status(int code, String message) {
            this.code = code;
            this.message = message;
        }
        
        @Override
        public String toString() {
            return code + ": " + message;
        }
    }
    
    public static void main(String[] args) {
        Status s = Status.SUCCESS;
        
        // name() returns the declared identifier
        System.out.println("name(): " + s.name());
        
        // toString() returns the overridden representation
        System.out.println("toString(): " + s);
        
        // ordinal() returns position
        System.out.println("ordinal(): " + s.ordinal());
        
        // compareTo compares ordinals
        System.out.println("compareTo ERROR: " + s.compareTo(Status.ERROR));
    }
}`,
                                explanations: [
                                    "Line 14-16: toString() is overridden for human-readable output.",
                                    "Line 23: name() returns 'SUCCESS' (unchanged).",
                                    "Line 26: toString() returns '200: Operation completed'.",
                                    "Line 29: ordinal() returns 0.",
                                    "Line 32: compareTo() returns negative (SUCCESS before ERROR)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name(): SUCCESS
toString(): 200: Operation completed
ordinal(): 0
compareTo ERROR: -1`,
                            explanations: [
                                "name() is the canonical identifier for serialization.",
                                "toString() is for display and can be customized.",
                                "ordinal() is the 0-based position in the declaration."
                            ]
                        },
                        explanations: [
                            "name() and toString() serve different purposes—use name() for persistence, toString() for display [citation:10].",
                            "ordinal() should never be persisted because reordering breaks stored data."
                        ]
                    }
                ],
                commonCases: [
                    "Logging enum constants by name().",
                    "Custom display formatting via toString().",
                    "Sorting enums by declaration order via compareTo()."
                ]
            }
        ]
    },
    {
        title: "Dedicated Collections",
        definitions: [
            "Core Definition: Specialized collection implementations—EnumSet and EnumMap—designed for high performance with enum types.",
            "Technical Definition: EnumSet is a Set implementation backed by a bit vector, and EnumMap is a Map implementation backed by an array. Both provide O(1) performance for most operations [citation:1].",
            "Beginner-Friendly Explanation: These are super-fast collections that only work with enums. Because enums have a fixed number of values, the computer can use tricks to make them incredibly efficient."
        ],
        lists: [
            {
                title: "EnumSet",
                definitions: [
                    "Core Definition: A highly optimized Set implementation explicitly designed for use with enum types, internally represented as bit vectors.",
                    "Technical Definition: EnumSet is an abstract class with static factory methods (of(), noneOf(), allOf(), range(), complementOf()). Internally, it uses a long (or long array) as a bit vector, where each bit represents the presence of one enum constant [citation:8].",
                    "Beginner-Friendly Explanation: A set for enums that uses bits instead of objects, making it extremely fast and memory-efficient."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "EnumSet factory methods",
                            code: `// Create from individual elements
EnumSet<Day> weekend = EnumSet.of(Day.SATURDAY, Day.SUNDAY);

// All constants
EnumSet<Day> all = EnumSet.allOf(Day.class);

// Empty set
EnumSet<Day> none = EnumSet.noneOf(Day.class);

// Range
EnumSet<Day> weekdays = EnumSet.range(Day.MONDAY, Day.FRIDAY);

// Complement (all except)
EnumSet<Day> notWeekend = EnumSet.complementOf(weekend);`,
                            explanations: [
                                "of() creates a set from specified constants.",
                                "allOf() includes every constant.",
                                "noneOf() creates an empty set.",
                                "range() includes all constants between two endpoints.",
                                "complementOf() returns all constants not in the given set."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "EnumSet for weekend/weekday logic",
                        codeExamples: [
                            {
                                description: "EnumSetDemo.java — Fast set operations",
                                code: `import java.util.EnumSet;

public class EnumSetDemo {
    enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }
    
    public static void main(String[] args) {
        // Weekend set
        EnumSet<Day> weekend = EnumSet.of(Day.SAT, Day.SUN);
        
        // Weekdays = complement
        EnumSet<Day> weekdays = EnumSet.complementOf(weekend);
        
        System.out.println("Weekend: " + weekend);
        System.out.println("Weekdays: " + weekdays);
        
        // Check membership (O(1))
        System.out.println("SAT is weekend? " + weekend.contains(Day.SAT));
        
        // Add and remove
        weekdays.add(Day.SAT);
        System.out.println("After adding SAT: " + weekdays);
    }
}`,
                                explanations: [
                                    "Line 7: weekend contains SAT and SUN.",
                                    "Line 10: complementOf() gives all other days.",
                                    "Line 16: contains() is O(1) due to bit operations.",
                                    "Line 19: add() modifies the set in place."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Weekend: [SAT, SUN]
Weekdays: [MON, TUE, WED, THU, FRI]
SAT is weekend? true
After adding SAT: [MON, TUE, WED, THU, FRI, SAT]`,
                            explanations: [
                                "EnumSet iterates in ordinal (declaration) order.",
                                "complementOf() returns all constants not in the original set.",
                                "Operations are extremely fast due to bit vector representation."
                            ]
                        },
                        explanations: [
                            "EnumSet is the most efficient Set implementation for enum types [citation:1].",
                            "It uses bitwise operations for O(1) contains(), add(), and remove()."
                        ]
                    }
                ],
                commonCases: [
                    "Scheduling: which days are weekdays/weekends.",
                    "Permissions: which actions are allowed.",
                    "Feature flags: which features are enabled."
                ]
            },
            {
                title: "EnumMap",
                definitions: [
                    "Core Definition: A highly efficient Map implementation for use with enum keys, internally represented as a super-fast array.",
                    "Technical Definition: EnumMap is a specialized Map that uses an array internally, indexed by the ordinal() of the enum keys. This provides O(1) performance for get(), put(), and containsKey() [citation:1].",
                    "Beginner-Friendly Explanation: A map where the keys are enum constants. Because enums have a fixed number, the map can use an array instead of a hash table."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "EnumMap creation and usage",
                            code: `// Create an EnumMap with a key type
EnumMap<Day, String> schedule = new EnumMap<>(Day.class);

// Put values
schedule.put(Day.MON, "Work");
schedule.put(Day.SAT, "Rest");

// Get values
String monday = schedule.get(Day.MON);

// Iterate in enum order
for (Day d : Day.values()) {
    if (schedule.containsKey(d)) {
        System.out.println(d + ": " + schedule.get(d));
    }
}`,
                            explanations: [
                                "EnumMap constructor requires the key class object.",
                                "put() and get() use enum constants as keys.",
                                "Iteration follows enum declaration order.",
                                "Internal array indexed by ordinal provides O(1) access."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "EnumMap for day-schedule mapping",
                        codeExamples: [
                            {
                                description: "EnumMapDemo.java — Fast enum-keyed map",
                                code: `import java.util.EnumMap;

public class EnumMapDemo {
    enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }
    
    public static void main(String[] args) {
        EnumMap<Day, String> schedule = new EnumMap<>(Day.class);
        
        schedule.put(Day.MON, "Team meeting");
        schedule.put(Day.WED, "Code review");
        schedule.put(Day.FRI, "Deploy");
        
        // Iterate in ordinal order
        for (Day d : Day.values()) {
            String task = schedule.get(d);
            System.out.println(d + ": " + (task != null ? task : "Free"));
        }
        
        // Size and containsKey
        System.out.println("Scheduled days: " + schedule.size());
        System.out.println("Has MON? " + schedule.containsKey(Day.MON));
    }
}`,
                                explanations: [
                                    "Line 6: EnumMap created for Day keys.",
                                    "Line 8-10: tasks assigned to specific days.",
                                    "Line 13-16: iteration in declaration order.",
                                    "Line 19-20: O(1) size() and containsKey()."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `MON: Team meeting
TUE: Free
WED: Code review
THU: Free
FRI: Deploy
SAT: Free
SUN: Free
Scheduled days: 3
Has MON? true`,
                            explanations: [
                                "Iteration follows enum order (MON to SUN).",
                                "Missing keys return null (shown as 'Free').",
                                "Operations are O(1) due to array backing."
                            ]
                        },
                        explanations: [
                            "EnumMap is significantly faster than HashMap when keys are enums [citation:1].",
                            "It maintains keys in their natural enum order, unlike HashMap."
                        ]
                    }
                ],
                commonCases: [
                    "Counting occurrences by enum category.",
                    "Mapping enum constants to configuration values.",
                    "State transition tables indexed by enum states."
                ]
            }
        ]
    },
    {
        title: "Advanced Architecture & Modeling",
        definitions: [
            "Core Definition: Design patterns and architectural uses of enums that leverage their type safety, singleton nature, and behavioral capabilities.",
            "Technical Definition: Enums can model state machines, implement the strategy pattern, and provide the best singleton implementation due to serialization guarantees and thread safety [citation:4].",
            "Beginner-Friendly Explanation: Using enums not just as constants, but as full-fledged objects that can model complex behavior and design patterns."
        ],
        lists: [
            {
                title: "Enum-based State Modeling",
                definitions: [
                    "Core Definition: Using enums to represent states in a State Design Pattern, where each constant encapsulates state-specific behavior and transitions.",
                    "Technical Definition: Each enum constant represents a state with its own methods and data. Transitions can be modeled as methods that return the next state. This creates a finite state machine within a single enum [citation:4].",
                    "Beginner-Friendly Explanation: Each enum value is a 'state' that knows what it can do and what comes next. Like a traffic light: RED knows it goes to GREEN."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "State machine enum syntax",
                            code: `public enum State {
    NEW {
        State next() { return RUNNING; }
    },
    RUNNING {
        State next() { return FINISHED; }
    },
    FINISHED {
        State next() { return this; }  // Terminal state
    };
    
    abstract State next();
}`,
                            explanations: [
                                "Each constant overrides next() with its transition.",
                                "Abstract method enforces implementation.",
                                "Terminal state returns itself."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Traffic light state machine",
                        codeExamples: [
                            {
                                description: "TrafficLightDemo.java — State pattern with enum",
                                code: `public class TrafficLightDemo {
    enum TrafficLight {
        RED {
            TrafficLight next() { return GREEN; }
            String action() { return "STOP"; }
        },
        GREEN {
            TrafficLight next() { return YELLOW; }
            String action() { return "GO"; }
        },
        YELLOW {
            TrafficLight next() { return RED; }
            String action() { return "CAUTION"; }
        };
        
        abstract TrafficLight next();
        abstract String action();
    }
    
    public static void main(String[] args) {
        TrafficLight light = TrafficLight.RED;
        
        for (int i = 0; i < 6; i++) {
            System.out.println(light + " -> " + light.action());
            light = light.next();
        }
    }
}`,
                                explanations: [
                                    "Line 3-6: RED transitions to GREEN.",
                                    "Line 7-10: GREEN transitions to YELLOW.",
                                    "Line 11-14: YELLOW transitions back to RED.",
                                    "Line 20-23: cycle through states using next()."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `RED -> STOP\nGREEN -> GO\nYELLOW -> CAUTION\nRED -> STOP\nGREEN -> GO\nYELLOW -> CAUTION`,
                            explanations: [
                                "The light cycles through RED → GREEN → YELLOW → RED.",
                                "Each state defines its own action.",
                                "No switch statement is used."
                            ]
                        },
                        explanations: [
                            "Enums naturally model finite state machines [citation:4].",
                            "State transitions are type-safe and compile-time verified."
                        ]
                    }
                ],
                commonCases: [
                    "Order processing states (NEW, PROCESSING, SHIPPED, DELIVERED).",
                    "Connection states (CONNECTING, CONNECTED, DISCONNECTED).",
                    "Game character states (IDLE, RUNNING, JUMPING, ATTACKING)."
                ]
            },
            {
                title: "Strategy Pattern with Enums",
                definitions: [
                    "Core Definition: Using constant-specific bodies or passing functional interfaces into enum constructors to swap algorithms cleanly.",
                    "Technical Definition: Each enum constant can implement a strategy by overriding a method or by storing a functional interface (e.g., Function, BiFunction) that defines the algorithm. This replaces the traditional strategy pattern's interface + multiple classes [citation:4].",
                    "Beginner-Friendly Explanation: Instead of creating many classes for different algorithms, you put them all in one enum where each constant is a different strategy."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Strategy pattern with functional interfaces",
                            code: `import java.util.function.BinaryOperator;

public enum Calculator {
    ADD((a, b) -> a + b),
    SUBTRACT((a, b) -> a - b),
    MULTIPLY((a, b) -> a * b);
    
    private final BinaryOperator<Double> operation;
    
    Calculator(BinaryOperator<Double> operation) {
        this.operation = operation;
    }
    
    public double apply(double a, double b) {
        return operation.apply(a, b);
    }
}`,
                            explanations: [
                                "Each constant passes a lambda for its operation.",
                                "BinaryOperator<Double> stores the strategy.",
                                "apply() delegates to the stored function."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Enum-based strategy pattern",
                        codeExamples: [
                            {
                                description: "StrategyEnumDemo.java — Clean strategy swapping",
                                code: `import java.util.function.BinaryOperator;

public class StrategyEnumDemo {
    enum Calculator {
        ADD((a, b) -> a + b),
        SUBTRACT((a, b) -> a - b),
        MULTIPLY((a, b) -> a * b),
        DIVIDE((a, b) -> {
            if (b == 0) throw new ArithmeticException("Divide by zero");
            return a / b;
        });
        
        private final BinaryOperator<Double> operation;
        
        Calculator(BinaryOperator<Double> operation) {
            this.operation = operation;
        }
        
        public double apply(double a, double b) {
            return operation.apply(a, b);
        }
    }
    
    public static void main(String[] args) {
        double x = 10, y = 4;
        
        for (Calculator calc : Calculator.values()) {
            System.out.printf("10 %s 4 = %.2f%n", 
                calc.name(), calc.apply(x, y));
        }
    }
}`,
                                explanations: [
                                    "Line 4-11: each constant provides its operation lambda.",
                                    "Line 15: BinaryOperator stores the strategy.",
                                    "Line 19-21: apply() delegates to the stored function.",
                                    "Line 28-30: polymorphic strategy execution."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `ADD 4 = 14.00
SUBTRACT 4 = 6.00
MULTIPLY 4 = 40.00
DIVIDE 4 = 2.50`,
                            explanations: [
                                "Each constant executes its own strategy.",
                                "No switch statement or if-else chain.",
                                "Adding a new operation is one line."
                            ]
                        },
                        explanations: [
                            "The strategy pattern is naturally expressed with enums and lambdas [citation:4].",
                            "This pattern is used in frameworks like RocketMQ for queue selection."
                        ]
                    }
                ],
                commonCases: [
                    "Payment strategies (CREDIT_CARD, PAYPAL, CRYPTO).",
                    "Sorting strategies (ASCENDING, DESCENDING, RANDOM).",
                    "Compression algorithms (ZIP, GZIP, LZ4)."
                ]
            },
            {
                title: "Singleton Implementation",
                definitions: [
                    "Core Definition: Using a single-element enum, which Joshua Bloch (author of Effective Java) calls the best way to implement a Singleton in Java because it provides free serialization and thread safety.",
                    "Technical Definition: An enum with one constant guarantees a single instance because enum constants are initialized exactly once by the JVM. Serialization of enums is handled specially to preserve the singleton guarantee [citation:1].",
                    "Beginner-Friendly Explanation: An enum with only one value is the perfect singleton: Java guarantees there's only one, even after serialization."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Enum singleton syntax",
                            code: `public enum Singleton {
    INSTANCE;
    
    private int counter = 0;
    
    public void increment() { counter++; }
    public int getCounter() { return counter; }
}

// Usage:
Singleton.INSTANCE.increment();
System.out.println(Singleton.INSTANCE.getCounter());`,
                            explanations: [
                                "INSTANCE is the only enum constant.",
                                "Instance methods provide singleton behavior.",
                                "Access via Singleton.INSTANCE."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Enum singleton with state",
                        codeExamples: [
                            {
                                description: "SingletonDemo.java — Thread-safe singleton",
                                code: `public class SingletonDemo {
    enum ConfigManager {
        INSTANCE;
        
        private String environment = "development";
        
        public String getEnvironment() { return environment; }
        public void setEnvironment(String env) { this.environment = env; }
    }
    
    public static void main(String[] args) {
        // Access singleton from different "parts" of code
        ConfigManager config1 = ConfigManager.INSTANCE;
        ConfigManager config2 = ConfigManager.INSTANCE;
        
        // Both references point to the same instance
        System.out.println("Same instance? " + (config1 == config2));
        
        // State is shared
        config1.setEnvironment("production");
        System.out.println("Config2 env: " + config2.getEnvironment());
    }
}`,
                                explanations: [
                                    "Line 2-9: ConfigManager enum with one constant INSTANCE.",
                                    "Line 12-13: two references to the singleton.",
                                    "Line 16: identity check confirms same instance.",
                                    "Line 19-20: state changes are visible through both references."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Same instance? true\nConfig2 env: production`,
                            explanations: [
                                "Both references point to the same INSTANCE.",
                                "State modifications are shared globally.",
                                "No synchronization needed—enum initialization is thread-safe."
                            ]
                        },
                        explanations: [
                            "Enum singletons are immune to reflection and serialization attacks [citation:10].",
                            "They are initialized eagerly but safely by the JVM."
                        ]
                    }
                ],
                commonCases: [
                    "Configuration managers.",
                    "Connection pools.",
                    "Application-wide caches.",
                    "Logger instances."
                ]
            }
        ]
    },
    {
        title: "References",
        definitions: [
            "Core Definition: Authoritative sources for Java enum specifications, tutorials, and best practices.",
            "Technical Definition: Official Oracle documentation, the Java Language Specification, and recognized technical resources provide definitive rules and examples for enum behavior.",
            "Beginner-Friendly Explanation: These are the official books and websites where you can learn more about Java enums."
        ],
        lists: [
            {
                header: "References",
                references: [
                    "Java Language Specification: Enum Types - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html",
                    "Oracle Java Tutorials: Enum Types - https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html",
                    "Oracle Technotes: Enums - https://docs.oracle.com/javase/8/docs/technotes/guides/language/enums.html",
                    "OpenJDK: Update usage of type terminology in java.lang.Enum - https://bugs.openjdk.org/browse/JDK-8257844",
                    "Java EnumSet Documentation - https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/EnumSet.html",
                    "Java EnumMap Documentation - https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/EnumMap.html"
                ]
            }
        ]
    }
]