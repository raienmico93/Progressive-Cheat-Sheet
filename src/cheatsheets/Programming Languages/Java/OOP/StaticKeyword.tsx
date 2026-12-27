import { type Components } from "../../../../components/Documentation"

export const JavaStaticKeyword: Components[] = [
    {
        title: "Java static Keyword",
        definitions: [
            "A non-access modifier in Java that designates a member as belonging to the class itself rather than to any specific instance of the class.",
            "A modifier (JLS §8.3.1.1, §8.4.3.2, §8.7) that creates class variables, class methods, and static initialization blocks, which are associated with the class rather than with objects and are allocated in a fixed location in memory shared by all instances.",
            "A keyword that means \"this belongs to the class, not to any particular object.\" Static members are shared by all objects of that class, and you can use them without creating an object first."
        ],
        lists: [
            {
                title: "Static Fields (Class Variables)",
                definitions: [
                    "A field declared with the static modifier, associated with the class rather than any object, with exactly one copy shared by all instances.",
                    "A class variable (JLS §8.3.1.1) declared with the static keyword; it is created when the class is initialized and exists in a single fixed location in memory for the lifetime of the class.",
                    "A variable that belongs to the class itself. All objects of that class see the same value, and you can read or change it even if you never create an object."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for declaring and accessing a static field",
                                    code: `public class ClassName {
    // Declaration
    [accessModifier] static [final] dataType fieldName [= initializer];
    
    // Access within the class
    fieldName = value;
    
    // Access from outside the class
    ClassName.fieldName = value;
}`,
                                    explanations: [
                                        "`static` is the modifier that makes this a class variable.",
                                        "`final` (optional) makes the field a constant that cannot be reassigned.",
                                        "`dataType` can be any primitive type or reference type.",
                                        "The initializer runs once when the class is initialized.",
                                        "Inside the class, static fields can be referenced by simple name.",
                                        "Outside the class, static fields are accessed via `ClassName.fieldName` (discouraged: via an instance reference like `obj.fieldName`)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Static counter shared across all instances",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating a static field tracking instance count",
                                        code: `public class Bicycle {
    // Instance variables: unique to each Bicycle object
    private int cadence;
    private int gear;
    private int speed;
    private int id;
    
    // Static field: shared by all Bicycle objects
    private static int numberOfBicycles = 0;
    
    public Bicycle(int startCadence, int startSpeed, int startGear) {
        gear = startGear;
        cadence = startCadence;
        speed = startSpeed;
        
        // Increment the shared counter and assign unique id
        id = ++numberOfBicycles;
    }
    
    public int getID() {
        return id;
    }
    
    // Static method to access the shared counter
    public static int getNumberOfBicycles() {
        return numberOfBicycles;
    }
    
    public static void main(String[] args) {
        Bicycle bike1 = new Bicycle(10, 0, 1);
        Bicycle bike2 = new Bicycle(20, 5, 3);
        Bicycle bike3 = new Bicycle(15, 2, 2);
        
        System.out.println("Bike 1 ID: " + bike1.getID());
        System.out.println("Bike 2 ID: " + bike2.getID());
        System.out.println("Bike 3 ID: " + bike3.getID());
        System.out.println("Total bicycles created: " + Bicycle.getNumberOfBicycles());
    }
}`,
                                        explanations: [
                                            "Lines 7-10: Instance variables (cadence, gear, speed, id) are unique to each Bicycle.",
                                            "Line 13: `numberOfBicycles` is a static field shared by all Bicycle objects.",
                                            "Line 20: Each constructor call increments the shared counter using `++numberOfBicycles`.",
                                            "Line 21: `id` receives the incremented value, giving each bike a unique ID.",
                                            "Lines 28-30: A static method provides access to the static field without an instance.",
                                            "Lines 33-35: Three Bicycle objects are created, each triggering the constructor.",
                                            "Lines 37-39: Each bike reports its unique instance ID.",
                                            "Line 40: The static method reports the total count."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Bike 1 ID: 1\nBike 2 ID: 2\nBike 3 ID: 3\nTotal bicycles created: 3`,
                                    explanations: [
                                        "The first Bicycle constructor increments numberOfBicycles from 0 to 1, assigning id=1.",
                                        "The second constructor increments it to 2, assigning id=2.",
                                        "The third constructor increments it to 3, assigning id=3.",
                                        "The static method returns 3 because all instances share the same field.",
                                        "Output confirms the counter is shared and correctly incremented."
                                    ]
                                },
                                explanations: [
                                    "The static field provides class-level bookkeeping without duplicating the counter in each object.",
                                    "Instance variables hold per-object data (cadence, gear, speed, id).",
                                    "The static method allows reading the count without creating an object."
                                ]
                            },
                            {
                                description: "Static final constants",
                                codeExamples: [
                                    {
                                        description: "Defining and using static final constants",
                                        code: `public class MathConstants {
    // Static final fields: constants shared by all, cannot be reassigned
    public static final double PI = 3.141592653589793;
    public static final double E = 2.718281828459045;
    public static final int MAX_PRECISION = 15;
    
    public static void main(String[] args) {
        double radius = 5.0;
        
        // Access constants directly via class name
        double circumference = 2 * MathConstants.PI * radius;
        double area = MathConstants.PI * radius * radius;
        
        System.out.println("Circumference: " + circumference);
        System.out.println("Area: " + area);
        System.out.println("Max precision: " + MathConstants.MAX_PRECISION);
        
        // Attempting to reassign a static final field causes a compile error:
        // MathConstants.PI = 3.0; // Compile-time error
    }
}`,
                                        explanations: [
                                            "Lines 3-5: Three static final fields are declared as constants.",
                                            "Line 3: `PI` is a mathematical constant with a fixed value.",
                                            "Line 4: `E` is Euler's number.",
                                            "Line 5: `MAX_PRECISION` is an integer constant.",
                                            "Lines 8-11: The constants are accessed via `MathConstants.PI`, etc.",
                                            "Line 15: Any attempt to reassign `PI` would be a compile-time error.",
                                            "Line 16: The comment documents the restriction."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Circumference: 31.41592653589793\nArea: 78.53981633974483\nMax precision: 15`,
                                    explanations: [
                                        "The circumference is computed as 2 * PI * 5.0, yielding approximately 31.4159.",
                                        "The area is computed as PI * 5.0^2, yielding approximately 78.5398.",
                                        "MAX_PRECISION is printed directly as 15.",
                                        "The output confirms that static final constants are accessible and produce the expected mathematical results."
                                    ]
                                },
                                explanations: [
                                    "static final fields are constants: only one copy exists, and it cannot be changed after initialization.",
                                    "By convention, constant names use uppercase letters.",
                                    "Accessing via the class name makes it clear that the value belongs to the class."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Counting instances of a class (e.g., total connections opened, total users registered).",
                            "Defining mathematical or physical constants (PI, E, speed of light).",
                            "Storing application-wide configuration that must be consistent across all components.",
                            "Caching shared resources or lookup tables that are expensive to compute and identical for all instances.",
                            "Implementing the Singleton pattern's instance holder."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Understanding Class Members - https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html",
                            "Java Language Specification §8.3.1.1: static Fields - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.3.1.1"
                        ]
                    }
                ]
            },
            {
                title: "Static Methods (Class Methods)",
                definitions: [
                    "A method declared with the static modifier, invoked on the class itself rather than on an instance, and unable to access instance members directly.",
                    "A class method (JLS §8.4.3.2) declared with the static keyword; it can be invoked without creating an instance and does not have access to the this reference.",
                    "A method that belongs to the class, not to any object. You can call it using just the class name, but it cannot directly use the object-specific data."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for declaring and invoking a static method",
                                    code: `public class ClassName {
    // Declaration
    [accessModifier] static returnType methodName(parameters) {
        // method body
        // cannot use this or access instance members directly
    }
    
    // Invocation from within the class
    methodName(args);
    
    // Invocation from outside the class
    ClassName.methodName(args);
}`,
                                    explanations: [
                                        "`static` is the modifier that makes this a class method.",
                                        "`returnType` can be any type or void.",
                                        "The method body cannot use `this` or `super`.",
                                        "Instance variables and instance methods cannot be accessed directly.",
                                        "Inside the class, static methods can be called by simple name.",
                                        "Outside, they are called via `ClassName.methodName`."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Utility static methods for arithmetic",
                                codeExamples: [
                                    {
                                        description: "A utility class with static methods for basic math operations",
                                        code: `public class MathUtils {
    // Static method: adds two integers
    public static int add(int a, int b) {
        return a + b;
    }
    
    // Static method: finds the maximum of two integers
    public static int max(int a, int b) {
        return (a > b) ? a : b;
    }
    
    // Static method: checks if a number is even
    public static boolean isEven(int n) {
        return n % 2 == 0;
    }
    
    public static void main(String[] args) {
        // Invoke static methods via class name
        int sum = MathUtils.add(10, 20);
        int larger = MathUtils.max(15, 42);
        boolean evenCheck = MathUtils.isEven(7);
        
        System.out.println("Sum: " + sum);
        System.out.println("Max: " + larger);
        System.out.println("Is 7 even? " + evenCheck);
        
        // Can also call without class name inside the same class
        System.out.println("Sum (direct): " + add(5, 3));
    }
}`,
                                        explanations: [
                                            "Lines 3-5: `add` is a static method that returns the sum of two parameters.",
                                            "Lines 8-10: `max` is a static method using the ternary operator.",
                                            "Lines 13-15: `isEven` is a static method returning a boolean.",
                                            "Lines 18-20: Static methods are invoked using `MathUtils.methodName`.",
                                            "Line 27: Inside the same class, static methods can be called directly by name."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Sum: 30\nMax: 42\nIs 7 even? false\nSum (direct): 8`,
                                    explanations: [
                                        "add(10, 20) returns 30.",
                                        "max(15, 42) returns 42 because 42 > 15.",
                                        "isEven(7) returns false because 7 % 2 == 1.",
                                        "add(5, 3) called directly returns 8.",
                                        "Output confirms static methods work without any object creation."
                                    ]
                                },
                                explanations: [
                                    "Static utility methods encapsulate operations that do not depend on object state.",
                                    "No instance of MathUtils is ever created.",
                                    "The methods can be called from anywhere with access to the class."
                                ]
                            },
                            {
                                description: "Static method accessing static field but not instance field",
                                codeExamples: [
                                    {
                                        description: "Demonstrating access rules for static methods",
                                        code: `public class Counter {
    private int instanceCount = 0;       // instance field
    private static int classCount = 0;   // static field
    
    // Static method: can access static field, cannot access instance field
    public static void incrementClassCount() {
        classCount++;  // OK: static field accessible
        // instanceCount++;  // Compile-time error: cannot access instance field
    }
    
    // Instance method: can access both
    public void incrementBoth() {
        instanceCount++;  // OK
        classCount++;     // OK
    }
    
    public static void main(String[] args) {
        Counter.incrementClassCount();  // Static call, no object needed
        System.out.println("Class count: " + classCount);
        
        Counter c = new Counter();
        c.incrementBoth();  // Instance call
        c.incrementBoth();
        
        System.out.println("Instance count: " + c.instanceCount);
        System.out.println("Class count after instance calls: " + classCount);
    }
}`,
                                        explanations: [
                                            "Line 2: `instanceCount` is a non-static field.",
                                            "Line 3: `classCount` is a static field.",
                                            "Lines 6-9: `incrementClassCount` is static and can only access `classCount`.",
                                            "Line 8: The commented line would cause a compile error because `instanceCount` requires an instance.",
                                            "Lines 12-15: `incrementBoth` is an instance method and can access both fields.",
                                            "Line 18: Static method called via class name without an object.",
                                            "Lines 21-23: Two instance calls each increment both counts.",
                                            "Lines 25-26: Output shows the final counts."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Class count: 1\nInstance count: 2\nClass count after instance calls: 3`,
                                    explanations: [
                                        "The static call increments classCount from 0 to 1.",
                                        "The two instance calls each increment instanceCount and classCount.",
                                        "instanceCount reaches 2 (one per instance call on object c).",
                                        "classCount reaches 3 (1 from static call + 2 from instance calls).",
                                        "Output confirms static and instance access rules."
                                    ]
                                },
                                explanations: [
                                    "Static methods cannot access instance fields because there is no object context.",
                                    "Instance methods can access both instance and static fields.",
                                    "The static field is shared, so changes via instance methods affect the class-wide value."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Utility classes like java.lang.Math, java.util.Arrays, and java.util.Collections.",
                            "The main method, which must be static to serve as the JVM entry point.",
                            "Factory methods that create objects without requiring an existing instance.",
                            "Helper methods for validation, formatting, or conversion that operate purely on parameters.",
                            "Accessor methods for static fields (e.g., getInstanceCount())."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Understanding Class Members - https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html",
                            "Java Language Specification §8.4.3.2: static Methods - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.4.3.2"
                        ]
                    }
                ]
            },
            {
                title: "Static Initialization Blocks",
                definitions: [
                    "A block of code marked with the static keyword that executes exactly once when the class is first initialized, used for complex static field setup.",
                    "A static initializer (JLS §8.7) is a block introduced by the static keyword; it is executed when the class is initialized (JLS §12.4.2) and can assign values to static fields or perform other one-time setup.",
                    "A special block that runs one time, when the class is first loaded, to set up things that static fields cannot easily do on their own."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for a static initialization block",
                                    code: `public class ClassName {
    static dataType field1;
    static dataType field2;
    
    // Static initialization block
    static {
        // statements executed once when class is initialized
        field1 = computeValue();
        field2 = anotherComputation();
    }
}`,
                                    explanations: [
                                        "`static { ... }` defines a static initialization block.",
                                        "The block has no name, parameters, or return type.",
                                        "It runs exactly once when the class is initialized.",
                                        "Multiple static blocks execute in the order they appear in the source file.",
                                        "Static fields and static blocks execute in textual order."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Static block for complex initialization with error handling",
                                codeExamples: [
                                    {
                                        description: "Using a static block to safely initialize a static field with a default value",
                                        code: `public class ConfigLoader {
    public static final String CONFIG_VALUE;
    
    // Static initialization block performs complex setup
    static {
        String value = null;
        try {
            // Simulate loading configuration from an external source
            value = loadFromExternalSource();
        } catch (Exception e) {
            // Fallback to default if loading fails
            value = "DEFAULT_CONFIG";
            System.err.println("Using default configuration: " + e.getMessage());
        }
        CONFIG_VALUE = value;
    }
    
    private static String loadFromExternalSource() throws Exception {
        // Simulate a failure for demonstration
        throw new Exception("External source unavailable");
    }
    
    public static void main(String[] args) {
        System.out.println("Config value: " + ConfigLoader.CONFIG_VALUE);
    }
}`,
                                        explanations: [
                                            "Line 2: `CONFIG_VALUE` is a static final field without an initializer.",
                                            "Lines 5-16: Static block attempts to load a configuration value.",
                                            "Lines 8-10: Calls a method that may throw an exception.",
                                            "Lines 11-15: Catches the exception and assigns a default value.",
                                            "Line 16: Assigns the value to the static final field.",
                                            "Line 19: The method throws an exception to demonstrate the fallback.",
                                            "Line 23: The main method prints the final config value."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Using default configuration: External source unavailable\nConfig value: DEFAULT_CONFIG`,
                                    explanations: [
                                        "The static block runs when ConfigLoader is first accessed in main.",
                                        "loadFromExternalSource() throws an exception.",
                                        "The catch block prints the error message and sets value to \"DEFAULT_CONFIG\".",
                                        "CONFIG_VALUE is assigned \"DEFAULT_CONFIG\".",
                                        "Output confirms the fallback mechanism worked."
                                    ]
                                },
                                explanations: [
                                    "Static blocks allow try-catch logic that cannot be expressed in a field initializer.",
                                    "The final field is assigned exactly once, satisfying its final contract.",
                                    "The block runs once, when the class is first loaded."
                                ]
                            },
                            {
                                description: "Multiple static blocks in textual order",
                                codeExamples: [
                                    {
                                        description: "Demonstrating execution order of static fields and blocks",
                                        code: `public class OrderDemo {
    // Static field with initializer (runs first, textual order)
    static int a = initializeA();
    
    // Static block (runs second)
    static {
        System.out.println("Static block 1: a=" + a);
        b = 20;
    }
    
    // Static field after block (runs third)
    static int b = 30;
    
    // Another static block (runs fourth)
    static {
        System.out.println("Static block 2: a=" + a + ", b=" + b);
    }
    
    static int initializeA() {
        System.out.println("Initializing a");
        return 10;
    }
    
    public static void main(String[] args) {
        System.out.println("Main: a=" + a + ", b=" + b);
    }
}`,
                                        explanations: [
                                            "Line 3: Static field `a` is initialized by calling `initializeA()`.",
                                            "Lines 6-9: First static block runs after `a` is initialized.",
                                            "Line 8: Assigns `b = 20`.",
                                            "Line 12: Static field `b` is initialized to 30 (overwriting the previous 20).",
                                            "Lines 15-17: Second static block runs after `b`'s initializer.",
                                            "Line 23: Main method prints final values."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Initializing a\nStatic block 1: a=10\nStatic block 2: a=10, b=30\nMain: a=10, b=30`,
                                    explanations: [
                                        "`initializeA()` runs first, printing \"Initializing a\" and setting a=10.",
                                        "Static block 1 runs next, printing a=10, then sets b=20.",
                                        "Field initializer for b runs after block 1, setting b=30 (overwriting 20).",
                                        "Static block 2 runs last among initializers, printing b=30.",
                                        "Main confirms final values: a=10, b=30.",
                                        "Output demonstrates strict textual order of execution."
                                    ]
                                },
                                explanations: [
                                    "Static initializers and field initializers execute in the exact order they appear in the source file.",
                                    "Later initializers can overwrite values set by earlier blocks.",
                                    "Understanding this order is critical for avoiding subtle bugs."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Registering JDBC drivers (Class.forName(\"com.mysql.jdbc.Driver\") triggers the driver's static block to register itself).",
                            "Loading native libraries (System.loadLibrary in a static block).",
                            "Performing expensive one-time computations for lookup tables or caches.",
                            "Validating configuration or environment at class load time.",
                            "Initializing static collections with default values that require loops or conditionals."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §8.7: Static Initializers - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.7",
                            "Java Language Specification §12.4: Initialization of Classes and Interfaces - https://docs.oracle.com/javase/specs/jls/se17/html/jls-12.html#jls-12.4"
                        ]
                    }
                ]
            },
            {
                title: "Class-Level State",
                definitions: [
                    "State that is maintained at the class level through static fields and is shared by all instances of the class.",
                    "The collection of static fields and their values that constitute the class-wide state of a type, existing independently of any object instance.",
                    "Information that belongs to the whole class, not to any single object — like a counter of how many objects exist or a shared configuration value."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General pattern for class-level state",
                                    code: `public class ClassName {
    // Class-level state
    private static dataType sharedState;
    
    // Instance-level state
    private dataType instanceState;
    
    // Static method to read/modify class state
    public static dataType getSharedState() {
        return sharedState;
    }
    
    public static void setSharedState(dataType value) {
        sharedState = value;
    }
}`,
                                    explanations: [
                                        "`private static dataType sharedState` declares class-level state.",
                                        "`private dataType instanceState` declares per-object state.",
                                        "Static methods provide controlled access to the shared state.",
                                        "Instance methods can also access the shared state."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Shared configuration and counters",
                                codeExamples: [
                                    {
                                        description: "Class-level state for a system-wide counter and configuration",
                                        code: `public class SystemStatus {
    // Class-level state
    private static int activeConnections = 0;
    private static String statusMessage = "OK";
    private static final int MAX_CONNECTIONS = 100;
    
    // Instance-level state
    private int connectionId;
    
    public SystemStatus() {
        if (activeConnections >= MAX_CONNECTIONS) {
            throw new IllegalStateException("Max connections reached");
        }
        connectionId = ++activeConnections;
    }
    
    public void close() {
        activeConnections--;
        System.out.println("Connection " + connectionId + " closed.");
    }
    
    public static String getStatus() {
        return "Active: " + activeConnections + "/" + MAX_CONNECTIONS + " - " + statusMessage;
    }
    
    public static void setStatusMessage(String msg) {
        statusMessage = msg;
    }
    
    public static void main(String[] args) {
        SystemStatus conn1 = new SystemStatus();
        SystemStatus conn2 = new SystemStatus();
        
        System.out.println(SystemStatus.getStatus());
        
        SystemStatus.setStatusMessage("Degraded");
        System.out.println(SystemStatus.getStatus());
        
        conn1.close();
        System.out.println(SystemStatus.getStatus());
    }
}`,
                                        explanations: [
                                            "Lines 3-5: Class-level state fields (activeConnections, statusMessage, MAX_CONNECTIONS).",
                                            "Line 8: connectionId is instance-level state.",
                                            "Lines 10-15: Constructor checks and increments the shared connection counter.",
                                            "Lines 17-20: close() decrements the shared counter.",
                                            "Lines 22-28: Static methods read and modify class-level state.",
                                            "Lines 30-37: Main creates two connections, reads status, changes status, and closes one."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Active: 2/100 - OK\nActive: 2/100 - Degraded\nConnection 1 closed.\nActive: 1/100 - Degraded`,
                                    explanations: [
                                        "Two SystemStatus objects are created, each incrementing activeConnections.",
                                        "First getStatus() shows 2 active connections and status \"OK\".",
                                        "setStatusMessage(\"Degraded\") changes the shared status message.",
                                        "Second getStatus() shows the updated message.",
                                        "conn1.close() decrements activeConnections to 1.",
                                        "Final getStatus() shows 1 active connection and \"Degraded\" status.",
                                        "Output confirms class-level state is shared and mutable."
                                    ]
                                },
                                explanations: [
                                    "The class-level state tracks system-wide information.",
                                    "All instances see the same activeConnections and statusMessage.",
                                    "Static methods provide the interface for reading and modifying class state."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Connection pools tracking total active connections.",
                            "Application-wide configuration settings (timeouts, feature flags).",
                            "Global counters for metrics and monitoring.",
                            "Caches for expensive computations that are identical across instances.",
                            "State machines that track global system status."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Understanding Class Members - https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html",
                            "Java Language Specification §8.3.1.1: static Fields - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.3.1.1"
                        ]
                    }
                ]
            },
            {
                title: "Instance versus Class Members",
                definitions: [
                    "The distinction between members that belong to individual objects (instance members) and members that belong to the class as a whole (static/class members).",
                    "The semantic and memory-model difference (JLS §8.2, §8.3, §8.4) between fields and methods declared with the static modifier (class members) and those declared without it (instance members).",
                    "Instance members are the data and actions unique to each object; class members are the data and actions shared by all objects of that class."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Side-by-side declaration of instance and class members",
                                    code: `public class MixedMembers {
    // Instance members (no static)
    private int instanceField;
    public void instanceMethod() {
        // can access both instance and static members
        instanceField = 10;
        staticField = 20;
        staticMethod();
    }
    
    // Class members (with static)
    private static int staticField;
    public static void staticMethod() {
        // can access only static members directly
        staticField = 30;
        // instanceField = 40;  // Compile-time error
        // instanceMethod();    // Compile-time error
    }
}`,
                                    explanations: [
                                        "Lines 3-4: Instance field and method (no static modifier).",
                                        "Lines 6-11: Instance method can access both instance and static members.",
                                        "Lines 14-15: Static field and method (with static modifier).",
                                        "Lines 16-20: Static method can only access static members directly.",
                                        "Lines 18-19: Commented lines would cause compile errors."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Comparing instance and class member behavior",
                                codeExamples: [
                                    {
                                        description: "Program demonstrating the difference between instance and static fields",
                                        code: `public class MemberComparison {
    // Instance field: each object has its own copy
    private int instanceCounter = 0;
    
    // Static field: shared by all objects
    private static int staticCounter = 0;
    
    public void increment() {
        instanceCounter++;
        staticCounter++;
    }
    
    public void display(String name) {
        System.out.println(name + " - Instance: " + instanceCounter + ", Static: " + staticCounter);
    }
    
    public static void main(String[] args) {
        MemberComparison obj1 = new MemberComparison();
        MemberComparison obj2 = new MemberComparison();
        
        obj1.increment();
        obj1.display("obj1 after 1 increment");
        
        obj2.increment();
        obj2.display("obj2 after 1 increment");
        
        obj1.increment();
        obj1.display("obj1 after 2 increments");
        
        obj2.increment();
        obj2.display("obj2 after 2 increments");
    }
}`,
                                        explanations: [
                                            "Line 3: `instanceCounter` is an instance field; each object gets its own.",
                                            "Line 6: `staticCounter` is a static field; shared by all objects.",
                                            "Lines 8-11: increment() modifies both the instance and static counters.",
                                            "Lines 13-15: display() shows the current values for a given object.",
                                            "Lines 18-19: Two separate objects are created.",
                                            "Lines 21-27: Each object increments and displays its state.",
                                            "The output reveals how instance and static counters diverge."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `obj1 after 1 increment - Instance: 1, Static: 1\nobj2 after 1 increment - Instance: 1, Static: 2
obj1 after 2 increments - Instance: 2, Static: 3\nobj2 after 2 increments - Instance: 2, Static: 4`,
                                    explanations: [
                                        "After obj1.increment(): obj1.instanceCounter=1, staticCounter=1.",
                                        "After obj2.increment(): obj2.instanceCounter=1 (its own), staticCounter=2 (shared).",
                                        "After obj1.increment() again: obj1.instanceCounter=2, staticCounter=3.",
                                        "After obj2.increment() again: obj2.instanceCounter=2, staticCounter=4.",
                                        "The instance counter is always 1 per increment per object; the static counter accumulates across all increments.",
                                        "Output clearly demonstrates the difference between instance and class-level state."
                                    ]
                                },
                                explanations: [
                                    "Instance fields are per-object: obj1 and obj2 have independent instanceCounter values.",
                                    "Static fields are per-class: both objects modify the same staticCounter.",
                                    "The output makes the distinction visible and concrete."
                                ]
                            },
                            {
                                description: "Accessing instance members from static context via object reference",
                                codeExamples: [
                                    {
                                        description: "Static method accessing instance members through an object parameter",
                                        code: `public class AccessDemo {
    private int value;
    
    public AccessDemo(int v) {
        value = v;
    }
    
    public int getValue() {
        return value;
    }
    
    // Static method that operates on an AccessDemo instance
    public static void printValue(AccessDemo obj) {
        // Cannot access obj.value directly if it were private from here? Actually can, same class.
        // But must use the object reference.
        System.out.println("Value via static method: " + obj.getValue());
        // System.out.println(value);  // Compile-time error: no instance context
    }
    
    public static void main(String[] args) {
        AccessDemo demo = new AccessDemo(42);
        AccessDemo.printValue(demo);  // Passing instance to static method
    }
}`,
                                        explanations: [
                                            "Line 2: `value` is an instance field.",
                                            "Lines 8-10: `getValue` is an instance method.",
                                            "Lines 13-17: `printValue` is a static method that takes an AccessDemo parameter.",
                                            "Line 16: Uses the object reference `obj` to call the instance method.",
                                            "Line 17: A direct reference to `value` without an object would be a compile error.",
                                            "Line 21: Creates an instance and passes it to the static method."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Value via static method: 42`,
                                    explanations: [
                                        "The static method receives the AccessDemo object as a parameter.",
                                        "It calls obj.getValue() to access the instance state.",
                                        "The instance's value is 42.",
                                        "Output confirms static methods can work with instance state when given an object reference."
                                    ]
                                },
                                explanations: [
                                    "Static methods cannot access instance members without an explicit object reference.",
                                    "Passing an object as a parameter allows a static method to operate on instance state.",
                                    "This pattern is common in utility methods that process objects."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Designing classes where some data is per-object (e.g., username) and some is shared (e.g., total user count).",
                            "Utility classes that contain only static methods and no instance state.",
                            "Singleton implementations where a single static instance is shared globally.",
                            "Factory classes with static creation methods and instance-based products.",
                            "Configuration managers where settings are static while individual consumers are instances."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Java Tutorials: Understanding Class Members - https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html",
                            "Java Language Specification §8.2: Class Members - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.2"
                        ]
                    }
                ]
            }
        ]
    }
]