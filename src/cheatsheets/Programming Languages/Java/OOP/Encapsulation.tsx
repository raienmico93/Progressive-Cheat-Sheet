import { type Components } from "../../../../components/Documentation"

export const JavaEncapsulation: Components[] = [
    {
        title: "Java Encapsulation",
        definitions: [
            "Encapsulation is the mechanism of bundling data (fields) and methods that operate on that data into a single unit, while restricting direct access to internal state and exposing only what is necessary through a controlled interface.",
            "In Java, encapsulation is achieved by declaring fields as private and providing public getter and setter methods (or other controlled methods) to read and modify them. This hides implementation details and enforces invariants, improving maintainability, security, and flexibility.",
            "Encapsulation is like a vending machine: you cannot reach inside to grab a snack; you must use the buttons (public methods) to interact with it. The internal machinery is hidden, but you can still get what you need safely."
        ]
    },
    {
        title: "Access Modifiers and Visibility",
        definitions: [
            "Access modifiers control the visibility and accessibility of classes, fields, methods, and constructors, playing a crucial role in encapsulation.",
            "Java provides four access levels: private (class only), public (everywhere), protected (subclasses and same package), and package-private (no modifier, same package only). Proper use ensures that internal implementation is hidden while exposing a limited API.",
            "Access modifiers are like locks on doors: private means only you (the class) can enter; public means anyone; protected means family and close friends; package-private means roommates in the same house (package)."
        ],
        lists: [
            {
                title: "Private Access",
                definitions: [
                    "Private members are accessible only within the same class, providing the strongest level of encapsulation.",
                    "A field or method declared private can only be accessed by code inside the declaring class. It is not inherited by subclasses and cannot be accessed from any other class, even within the same package.",
                    "Think of private as your personal diary: only you can read or write it. No one else, not even your family, can access it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Declaring a private field",
                            code: `public class Person {
    private int age;
}`,
                            explanations: [
                                "The age field is declared private.",
                                "Only methods inside Person can access age directly.",
                                "External classes must use public methods (getters/setters) to read or modify age."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Private field with public getter/setter",
                        codeExamples: [
                            {
                                description: "Encapsulated field with controlled access",
                                code: `public class BankAccount {
    private double balance;

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        } else {
            throw new IllegalArgumentException("Deposit must be positive");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount();
        acc.deposit(100);
        System.out.println(acc.getBalance());
        // acc.balance = 1000; // compile error: balance has private access
    }
}`,
                                explanations: [
                                    "balance is private, so external code cannot directly modify it.",
                                    "deposit() validates amount and updates balance.",
                                    "getBalance() provides read-only access.",
                                    "In main, deposit is used; direct assignment to balance would fail at compile time."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `100.0`,
                            explanations: [
                                "deposit(100) sets balance to 100.0.",
                                "getBalance() returns that value."
                            ]
                        },
                        explanations: [
                            "Shows private field encapsulation with validation.",
                            "Ensures invariants are maintained."
                        ]
                    }
                ],
                commonCases: [
                    "Hiding mutable state to prevent corruption.",
                    "Enforcing validation before state changes.",
                    "Creating immutable objects by making all fields private final with no setters.",
                    "Preventing external instantiation via private constructors."
                ]
            },
            {
                title: "Public Access",
                definitions: [
                    "Public members are accessible from any other class in any package, forming the public API of a class.",
                    "A field or method declared public can be accessed from anywhere. This is the least restrictive access level. Public methods are typically used to expose functionality that is safe for external use.",
                    "Public is like a public park: everyone is allowed to enter and use the facilities. It is open to all."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Declaring public method and constant",
                            code: `public class MathUtils {
    public static final double PI = 3.14159;
    public static double circleArea(double radius) {
        return PI * radius * radius;
    }
}`,
                            explanations: [
                                "PI is a public constant, safe for all to read.",
                                "circleArea is a public static method that can be called from anywhere.",
                                "The class is public, so it is accessible in all packages."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Public method as API",
                        codeExamples: [
                            {
                                description: "Public method for external use",
                                code: `public class StringUtil {
    public static String capitalize(String input) {
        if (input == null || input.isEmpty()) return input;
        return input.substring(0, 1).toUpperCase() + input.substring(1);
    }
}

public class Main {
    public static void main(String[] args) {
        String result = StringUtil.capitalize("hello");
        System.out.println(result);
    }
}`,
                                explanations: [
                                    "capitalize is public, so any class can call it.",
                                    "The method is stateless and safe.",
                                    "Main calls it directly."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Hello`,
                            explanations: [
                                "Input 'hello' is transformed to 'Hello'."
                            ]
                        },
                        explanations: [
                            "Demonstrates a public utility method.",
                            "Public methods should be designed carefully as they are part of the API."
                        ]
                    }
                ],
                commonCases: [
                    "Utility methods that are safe for external use.",
                    "Constants like Math.PI.",
                    "Factory methods that create instances.",
                    "Methods in interfaces (implicitly public)."
                ]
            },
            {
                title: "Protected Access",
                definitions: [
                    "Protected members are accessible within the same package and by subclasses, even if the subclass is in a different package.",
                    "The protected modifier provides a level between package-private and public. It is typically used for methods or fields that subclasses need to inherit or override but should not be exposed to the general public.",
                    "Protected is like a family secret: your siblings (same package) and your children (subclasses) can know it, but outsiders cannot."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Protected field and method",
                            code: `public class Animal {
    protected String species;
    protected void makeSound() {
        System.out.println("Some sound");
    }
}

public class Dog extends Animal {
    public Dog() {
        species = "Canine"; // accessing protected field
    }
    @Override
    protected void makeSound() {
        System.out.println("Woof");
    }
}`,
                            explanations: [
                                "species is protected, so Dog (subclass) can access it.",
                                "makeSound is protected, so Dog can override it.",
                                "The field and method are not accessible from unrelated classes."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Protected access across packages",
                        codeExamples: [
                            {
                                description: "Subclass in different package",
                                code: `// File: pkg1/Animal.java
package pkg1;
public class Animal {
    protected void eat() {
        System.out.println("Eating");
    }
}

// File: pkg2/Dog.java
package pkg2;
import pkg1.Animal;
public class Dog extends Animal {
    public void meal() {
        eat(); // OK, inherited protected method
    }
    public void test() {
        Animal a = new Dog();
        // a.eat(); // error: eat() has protected access in Animal
        Dog d = new Dog();
        d.eat(); // OK, via Dog reference
    }
}`,
                                explanations: [
                                    "Dog inherits protected method eat from Animal.",
                                    "Inside Dog, eat() can be called directly (implicitly this.eat()).",
                                    "Calling eat() on an Animal reference is not allowed because it is not a Dog or subclass.",
                                    "Calling on a Dog reference is allowed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No output unless methods are called in main`,
                            explanations: [
                                "The rules are demonstrated in the code comments.",
                                "If meal() is called, it would print 'Eating'."
                            ]
                        },
                        explanations: [
                            "Illustrates the subtle rules of protected access across packages.",
                            "Important for designing extensible classes."
                        ]
                    }
                ],
                commonCases: [
                    "Designing classes meant to be subclassed (template method pattern).",
                    "Sharing fields with subclasses while hiding from general public.",
                    "Overridable hooks in frameworks."
                ]
            },
            {
                title: "Package-Private (Default) Access",
                definitions: [
                    "Package-private access (no modifier) makes a member accessible only within the same package.",
                    "If no access modifier is specified, the member has default access, also called package-private. It is visible to all classes in the same package but not to classes in other packages, even subclasses.",
                    "Package-private is like a shared office: only people in the same office (package) can access the files; outsiders cannot, even if they are related to you."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Package-private field and method",
                            code: `package com.example.internal;

class Helper {
    int counter; // package-private field
    void increment() { // package-private method
        counter++;
    }
}`,
                            explanations: [
                                "The class Helper is package-private (no public modifier), so it is only visible within the package.",
                                "The field counter and method increment are also package-private, accessible within the package but not outside."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Package-private class used within same package",
                        codeExamples: [
                            {
                                description: "Internal utility class",
                                code: `// File: com/example/util/InternalUtil.java
package com.example.util;

class InternalUtil {
    static void log(String msg) {
        System.out.println(msg);
    }
}

// File: com/example/util/Main.java (same package)
package com.example.util;

public class Main {
    public static void main(String[] args) {
        InternalUtil.log("Hello"); // OK, same package
    }
}`,
                                explanations: [
                                    "InternalUtil is package-private, so it cannot be imported by classes outside com.example.util.",
                                    "Main is in same package and can use InternalUtil.",
                                    "This hides the utility class from external users."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Hello`,
                            explanations: [
                                "log method prints the message."
                            ]
                        },
                        explanations: [
                            "Shows package-private class for internal implementation.",
                            "Helps keep public API small."
                        ]
                    }
                ],
                commonCases: [
                    "Internal helper classes not intended for external use.",
                    "Classes that should only be used by other classes in the same module.",
                    "Fields shared among closely related classes within a package.",
                    "Testing: package-private methods can be tested by test classes in the same package."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Accessing private member from another class",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class A {
    private int x;
}
public class B {
    void method() {
        A a = new A();
        a.x = 5; // error: x has private access in A
    }
}`,
                                explanations: [
                                    "x is private to A.",
                                    "Class B cannot access it directly."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class A {
    private int x;
    public int getX() { return x; }
    public void setX(int x) { this.x = x; }
}
public class B {
    void method() {
        A a = new A();
        a.setX(5);
        int val = a.getX();
    }
}`,
                                explanations: [
                                    "Provide public getter/setter to access private field."
                                ]
                            }
                        ],
                        explanations: [
                            "Always use accessor methods to access private fields from outside."
                        ]
                    },
                    {
                        description: "Protected access via superclass reference from different package",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `package pkg1;
public class Animal {
    protected void eat() {}
}
package pkg2;
import pkg1.Animal;
public class Dog extends Animal {
    public void test() {
        Animal a = new Dog();
        a.eat(); // error: eat() has protected access in Animal
    }
}`,
                                explanations: [
                                    "In a different package, protected member cannot be accessed via a superclass reference; must use subclass reference."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `package pkg1;
public class Animal {
    protected void eat() {}
}
package pkg2;
import pkg1.Animal;
public class Dog extends Animal {
    public void test() {
        Dog d = new Dog();
        d.eat(); // OK, via Dog reference
    }
}`,
                                explanations: [
                                    "Use the subclass type to access protected member."
                                ]
                            }
                        ],
                        explanations: [
                            "Remember the special rule for protected across packages."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Controlling Access to Members of a Class - https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html",
                    "Java Language Specification SE 17 - Chapter 6.6: Access Control - https://docs.oracle.com/javase/specs/jls/se17/html/jls-6.html#jls-6.6",
                    "Effective Java (3rd Edition) - Item 15: Minimize the accessibility of classes and members - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Oracle Java Tutorials - Declaring Member Variables - https://docs.oracle.com/javase/tutorial/java/javaOO/variables.html"
                ]
            }
        ]
    },
    {
        title: "Getters and Setters (Accessors and Mutators)",
        definitions: [
            "Getters and setters are public methods that provide controlled access to private fields, forming the backbone of encapsulation.",
            "A getter (accessor) returns the value of a private field; a setter (mutator) updates the field, often with validation. Naming conventions: getX()/setX() for non-boolean, isX()/setX() for boolean. They allow external code to interact with internal state safely.",
            "Getters are like asking a receptionist for information; setters are like filling out a form to change information. The receptionist ensures rules are followed before giving or updating data."
        ],
        lists: [
            {
                title: "Getter Methods",
                definitions: [
                    "A getter is a public method that returns the current value of a private field, allowing read-only access.",
                    "Getters follow JavaBeans naming: get<FieldName> (or is<FieldName> for boolean). They have no parameters and return the field type. They should not modify the object's state, and for mutable fields, they may return a copy to preserve encapsulation.",
                    "A getter is a way to peek at a private field without being able to change it. It's like reading the time from a clock; you can see it but not set it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Standard getter declaration",
                            code: `public FieldType getFieldName() {
    return fieldName;
}`,
                            explanations: [
                                "Method is public for external access.",
                                "Return type matches field type.",
                                "Method name: get + capitalized field name.",
                                "No parameters.",
                                "Body returns the field (or a copy if mutable)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Getter returning primitive field",
                        codeExamples: [
                            {
                                description: "Simple getter",
                                code: `public class Student {
    private int age;
    public int getAge() {
        return age;
    }
}
    
public class Main {
    public static void main(String[] args) {
        // Create an instance of the Student class
        Student student = new Student();

        // Access and print the student's age using the getter method
        System.out.println("Student Age: " + student.getAge());
    }
}`,
                                explanations: [
                                    "getAge() returns the int age.",
                                    "Since int is primitive, no defensive copying needed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No output; used to retrieve age`,
                            explanations: [
                                "Calling getAge() on an instance returns the current age."
                            ]
                        },
                        explanations: [
                            "Basic getter for primitive field."
                        ]
                    },
                    {
                        description: "Getter with defensive copy for mutable field",
                        codeExamples: [
                            {
                                description: "Returning array copy",
                                code: `import java.util.Arrays;

class DataHolder {
    private final int[] values;

    public DataHolder(int[] values) {
        this.values = values.clone(); // Defensive copy
    }

    public int[] getValues() {
        return values.clone(); // Defensive copy
    }
}

public class Main {
    public static void main(String[] args) {
        // 1. Initialize holder with data
        DataHolder holder = new DataHolder(new int[]{10, 20, 30});

        // 2. Modify a retrieved copy
        int[] copy = holder.getValues();
        copy[0] = 999;

        // 3. Verify the internal data is safe and unchanged
        System.out.println("Modified Copy:   " + Arrays.toString(copy));
        System.out.println("Encapsulated Data: " + Arrays.toString(holder.getValues()));
    }
}`,
                                explanations: [
                                    "The getter returns a clone of the internal array.",
                                    "This prevents callers from modifying the internal state.",
                                    "Without clone, the caller could change the array."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Modified Copy:   [999, 20, 30]\nEncapsulated Data: [10, 20, 30]`,
                            explanations: ["If caller modifies returned array, internal array remains unchanged."]
                        },
                        explanations: [
                            "Shows defensive copying in getter.",
                            "Essential for arrays and collections."
                        ]
                    }
                ],
                commonCases: [
                    "Read-only properties.",
                    "Exposing computed or derived values.",
                    "Returning immutable views of collections.",
                    "Lazy initialization of expensive resources."
                ]
            },
            {
                title: "Setter Methods",
                definitions: [
                    "A setter is a public method that updates a private field, often with validation, providing write access while maintaining control.",
                    "Setters follow JavaBeans naming: set<FieldName>. They take one parameter of the field type, return void, and assign the parameter to the field after validation. They may throw IllegalArgumentException for invalid input.",
                    "A setter is like a deposit slip at a bank: you fill in the amount, but the teller checks it's valid before updating your account."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Standard setter declaration",
                            code: `public void setFieldName(FieldType fieldName) {
    // validation (optional)
    this.fieldName = fieldName;
}`,
                            explanations: [
                                "Method is public, return void.",
                                "Parameter type matches field type.",
                                "Name: set + capitalized field name.",
                                "Validation before assignment.",
                                "Use this to disambiguate if parameter name matches field."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Setter with validation",
                        codeExamples: [
                            {
                                description: "Age setter with validation",
                                code: `public class Person {
    private int age;
    public void setAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Invalid age");
        }
        this.age = age;
    }
}`,
                                explanations: [
                                    "Validates that age is between 0 and 150.",
                                    "Throws exception if invalid.",
                                    "Assigns only if valid.",
                                    "Preserves invariant."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If invalid age passed, exception thrown`,
                            explanations: [
                                "Example: new Person().setAge(-5) throws IllegalArgumentException."
                            ]
                        },
                        explanations: [
                            "Shows validation in setter.",
                            "Prevents invalid object state."
                        ]
                    },
                    {
                        description: "Setter with defensive copy for mutable parameter",
                        codeExamples: [
                            {
                                description: "Setting an array field safely",
                                code: `public class DataSet {
    private int[] data;
    public void setData(int[] data) {
        this.data = data.clone(); // defensive copy
    }
}`,
                                explanations: [
                                    "Clones the input array to avoid sharing mutable reference.",
                                    "Prevents external modification of internal array after setting."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No direct output; illustrates safe setter`,
                            explanations: [
                                "If caller modifies original array after setter, internal array remains unchanged."
                            ]
                        },
                        explanations: [
                            "Defensive copying in setters for mutable objects."
                        ]
                    }
                ],
                commonCases: [
                    "JavaBeans properties.",
                    "Updating configuration settings.",
                    "Modifying entity state in service layer.",
                    "Fluent setters returning this for chaining (non-standard)."
                ]
            },
            {
                title: "Validation in Setters",
                definitions: [
                    "Validation in setters ensures that only valid data is assigned to fields, maintaining class invariants.",
                    "Setters can contain conditional checks that throw IllegalArgumentException (or custom exceptions) if the argument fails constraints (e.g., non-null, range, format). This prevents the object from entering an inconsistent state.",
                    "Validation is like a security guard at a door: only people with valid ID can enter. If the ID is wrong, they are turned away."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Validation patterns in setter",
                            code: `public void setEmail(String email) {
    if (email == null || !email.contains("@")) {
        throw new IllegalArgumentException("Invalid email");
    }
    this.email = email;
}`,
                            explanations: [
                                "Checks for null and format.",
                                "Throws exception if invalid.",
                                "Only assigns if valid.",
                                "Common validations: null check, range, regex, non-empty."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Setter with multiple validations",
                        codeExamples: [
                            {
                                description: "Setting a password with rules",
                                code: `public class User {
    private String password;
    public void setPassword(String password) {
        if (password == null || password.length() < 8) {
            throw new IllegalArgumentException("Password must be at least 8 characters");
        }
        if (!password.matches(".*\\\\d.*")) {
            throw new IllegalArgumentException("Password must contain a digit");
        }
        this.password = password;
    }
}`,
                                explanations: [
                                    "Validates length and digit presence.",
                                    "Throws specific exceptions.",
                                    "Only sets password if all checks pass."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// If invalid, exception thrown; otherwise password set`,
                            explanations: [
                                "Example: setPassword('abc') throws exception; setPassword('abc12345') succeeds."
                            ]
                        },
                        explanations: [
                            "Demonstrates multi-rule validation."
                        ]
                    }
                ],
                commonCases: [
                    "Validating user input (email, phone, date).",
                    "Ensuring numeric ranges (age, salary).",
                    "Checking non-null references.",
                    "Formatting validation (regex)."
                ]
            },
            {
                title: "Defensive Copying in Getters and Setters",
                definitions: [
                    "Defensive copying is the practice of creating copies of mutable objects when storing or returning them to prevent external code from modifying internal state.",
                    "When a field is a mutable object (array, collection, Date, etc.), simply assigning or returning the reference allows external code to modify the internal state. Defensive copying involves cloning or creating a new instance (e.g., new ArrayList<>(list), array.clone()) to isolate internal state.",
                    "Defensive copying is like giving someone a photocopy of a document instead of the original. They can write on the copy, but your original stays safe."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Defensive copy in constructor, getter, setter",
                            code: `public final class Period {
    private final Date start;
    private final Date end;

    public Period(Date start, Date end) {
        this.start = new Date(start.getTime()); // copy in
        this.end = new Date(end.getTime());
        if (start.compareTo(end) > 0) throw new IllegalArgumentException();
    }

    public Date start() { return new Date(start.getTime()); } // copy out
    public Date end() { return new Date(end.getTime()); }
}`,
                            explanations: [
                                "Constructor creates copies of Date to avoid storing external references.",
                                "Getter returns copies so internal Date cannot be modified.",
                                "This is the classic example from Effective Java."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Defensive copying for a list field",
                        codeExamples: [
                            {
                                description: "Class with list field and safe accessors",
                                code: `import java.util.ArrayList;
import java.util.List;

public class Team {
    private List<String> members = new ArrayList<>();

    public void addMember(String name) {
        members.add(name);
    }

    public List<String> getMembers() {
        return new ArrayList<>(members); // copy out
    }

    public void setMembers(List<String> newMembers) {
        this.members = new ArrayList<>(newMembers); // copy in
    }
}`,
                                explanations: [
                                    "getMembers returns a new ArrayList copy, so caller cannot modify internal list.",
                                    "setMembers creates a copy of the incoming list.",
                                    "addMember provides controlled addition.",
                                    "Internal list remains private."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No direct output; illustrates defensive copying`,
                            explanations: [
                                "If caller modifies returned list, internal list unchanged."
                            ]
                        },
                        explanations: [
                            "Shows defensive copying for collections.",
                            "Important for encapsulation."
                        ]
                    }
                ],
                commonCases: [
                    "Returning collections from repository or service methods.",
                    "Storing dates or arrays in immutable objects.",
                    "Protecting internal state in getters for mutable fields."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Returning internal mutable field directly from getter",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class DataHolder {
    private List<String> items = new ArrayList<>();
    public List<String> getItems() {
        return items; // caller can modify internal list
    }
}`,
                                explanations: [
                                    "The getter returns the actual internal list.",
                                    "Caller can add/remove items, breaking encapsulation."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class DataHolder {
    private List<String> items = new ArrayList<>();
    public List<String> getItems() {
        return new ArrayList<>(items); // copy out
    }
}`,
                                explanations: [
                                    "Return a copy of the list."
                                ]
                            }
                        ],
                        explanations: [
                            "Always defensively copy mutable fields in getters."
                        ]
                    },
                    {
                        description: "Setterm storing mutable parameter without copy",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class DataHolder {
    private int[] data;
    public void setData(int[] data) {
        this.data = data; // caller can later modify
    }
}`,
                                explanations: [
                                    "The internal array references the caller's array.",
                                    "If caller modifies their array, internal state changes."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class DataHolder {
    private int[] data;
    public void setData(int[] data) {
        this.data = data.clone(); // copy in
    }
}`,
                                explanations: [
                                    "Clone the array before storing."
                                ]
                            }
                        ],
                        explanations: [
                            "Defensively copy mutable parameters in setters."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Defining Methods - https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html",
                    "JavaBeans Specification - https://www.oracle.com/java/technologies/javase/javabeans-spec.html",
                    "Effective Java (3rd Edition) - Item 16: In public classes, use accessor methods, not public fields - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Effective Java (3rd Edition) - Item 50: Make defensive copies when needed - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                ]
            }
        ]
    },
    {
        title: "Encapsulation with Immutability",
        definitions: [
            "Immutability is a design approach where objects cannot be modified after creation, providing strong encapsulation and thread-safety.",
            "An immutable class has all fields private final, no setters, and often is final itself to prevent subclassing. Mutating methods return new instances instead of modifying the current one. This ensures that once created, the object's state never changes.",
            "An immutable object is like a printed photograph: you can look at it, but you cannot change it. If you want a different photo, you take a new one."
        ],
        lists: [
            {
                title: "Designing Immutable Classes",
                definitions: [
                    "An immutable class is one whose instances cannot be modified after construction. All state is set at creation and remains constant.",
                    "To create an immutable class: declare class final, make all fields private final, initialize in constructor, no setters, and ensure no mutable sub-objects can be modified (defensive copying). Methods that would modify state return new objects.",
                    "Immutable classes are like constants: once created, they stay the same forever. You can trust them to never change, which makes them safe to share."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General immutable class structure",
                            code: `public final class ImmutableClass {
    private final int field1;
    private final String field2;

    public ImmutableClass(int field1, String field2) {
        this.field1 = field1;
        this.field2 = field2;
    }

    public int getField1() { return field1; }
    public String getField2() { return field2; }
    // No setters
}`,
                            explanations: [
                                "Class is final to prevent subclassing.",
                                "Fields are private final.",
                                "Constructor sets all fields.",
                                "Only getters, no setters.",
                                "No method can change state."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Immutable class example",
                        codeExamples: [
                            {
                                description: "Immutable Point class",
                                code: `public final class Point {
    private final int x;
    private final int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() { return x; }
    public int getY() { return y; }

    public Point translate(int dx, int dy) {
        return new Point(x + dx, y + dy); // returns new instance
    }
}

public class Main {
    public static void main(String[] args) {
        Point p1 = new Point(1, 2);
        Point p2 = p1.translate(3, 4);
        System.out.println("p1: " + p1.getX() + "," + p1.getY());
        System.out.println("p2: " + p2.getX() + "," + p2.getY());
    }
}`,
                                explanations: [
                                    "Point is final, fields final.",
                                    "translate returns a new Point instead of modifying.",
                                    "p1 remains unchanged.",
                                    "Output shows p1 and p2 different."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `p1: 1,2
p2: 4,6`,
                            explanations: [
                                "p1 stays (1,2).",
                                "p2 is (1+3,2+4) = (4,6).",
                                "Immutability is demonstrated."
                            ]
                        },
                        explanations: [
                            "Shows how immutable objects handle operations by creating new instances.",
                            "Thread-safe and predictable."
                        ]
                    },
                    {
                        description: "Immutable class with mutable field",
                        codeExamples: [
                            {
                                description: "Immutable class with Date field (defensive copy)",
                                code: `import java.util.Date;

public final class Period {
    private final Date start;
    private final Date end;

    public Period(Date start, Date end) {
        this.start = new Date(start.getTime()); // copy
        this.end = new Date(end.getTime());     // copy
        if (start.compareTo(end) > 0) throw new IllegalArgumentException("start after end");
    }

    public Date getStart() { return new Date(start.getTime()); } // copy
    public Date getEnd() { return new Date(end.getTime()); }     // copy
}`,
                                explanations: [
                                    "Date is mutable, so defensive copies are used.",
                                    "Constructor copies incoming Dates.",
                                    "Getters return copies, so internal Dates cannot be changed.",
                                    "This ensures immutability even with mutable fields."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No direct output; illustrates defensive copying for immutability`,
                            explanations: [
                                "If caller modifies the returned Date, internal Date unaffected."
                            ]
                        },
                        explanations: [
                            "Demonstrates immutability with mutable fields.",
                            "Follows Effective Java guidelines."
                        ]
                    }
                ],
                commonCases: [
                    "Value objects like Money, Point, Color.",
                    "Security-sensitive objects (String, Integer).",
                    "Cache keys or configuration objects.",
                    "Objects shared across threads."
                ]
            },
            {
                title: "Builder Pattern for Immutable Objects",
                definitions: [
                    "The Builder pattern is used to create immutable objects with many parameters, especially when some are optional, by using a mutable builder that eventually produces an immutable object.",
                    "A builder is a static nested class that has chainable methods to set parameters and a build() method that constructs the immutable object. The immutable class has a private constructor taking the builder. This avoids telescoping constructors and ensures immutability.",
                    "The Builder pattern is like ordering a custom sandwich: you tell the builder what you want step by step, and at the end it creates the final, unchangeable sandwich."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Builder pattern structure",
                            code: `public final class ImmutableClass {
    private final int required;
    private final int optional;

    private ImmutableClass(Builder builder) {
        this.required = builder.required;
        this.optional = builder.optional;
    }

    public static class Builder {
        private final int required; // required field
        private int optional = 0;   // optional with default

        public Builder(int required) {
            this.required = required;
        }
        public Builder optional(int val) {
            this.optional = val;
            return this;
        }
        public ImmutableClass build() {
            // validation here
            return new ImmutableClass(this);
        }
    }
}`,
                            explanations: [
                                "ImmutableClass has private constructor taking Builder.",
                                "Builder has required field set in its constructor, optional with default.",
                                "Chainable methods return Builder.",
                                "build() creates the immutable object after validation.",
                                "Typical usage: new Builder(req).optional(10).build();"
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Builder for immutable Person",
                        codeExamples: [
                            {
                                description: "Person with builder",
                                code: `public final class Person {
    private final String name;
    private final int age;
    private final String email;

    private Person(Builder builder) {
        this.name = builder.name;
        this.age = builder.age;
        this.email = builder.email;
    }

    public static class Builder {
        private final String name; // required
        private int age = 0;       // optional
        private String email = ""; // optional

        public Builder(String name) {
            this.name = name;
        }

        public Builder age(int age) {
            this.age = age;
            return this;
        }

        public Builder email(String email) {
            this.email = email;
            return this;
        }

        public Person build() {
            if (age < 0) throw new IllegalArgumentException("Age cannot be negative");
            return new Person(this);
        }
    }

    public String getName() { return name; }
    public int getAge() { return age; }
    public String getEmail() { return email; }
}

public class Main {
    public static void main(String[] args) {
        Person p = new Person.Builder("Alice")
            .age(30)
            .email("alice@example.com")
            .build();
        System.out.println(p.getName() + " " + p.getAge() + " " + p.getEmail());
    }
}`,
                                explanations: [
                                    "Person immutable with private constructor.",
                                    "Builder has required name, optional age and email.",
                                    "Chainable methods set optional fields.",
                                    "build() validates age and creates Person.",
                                    "Main creates person using builder."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice 30 alice@example.com`,
                            explanations: [
                                "Builder sets name, age, email.",
                                "build() returns immutable Person.",
                                "Fields are printed."
                            ]
                        },
                        explanations: [
                            "Shows builder pattern for immutable object.",
                            "Clean and readable construction."
                        ]
                    }
                ],
                commonCases: [
                    "Creating immutable configuration objects.",
                    "Building domain objects with many optional attributes.",
                    "Reducing constructor overloads.",
                    "Ensuring object validity before creation."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Immutable class with mutable field not defensively copied",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public final class ImmutableWithArray {
    private final int[] arr;
    public ImmutableWithArray(int[] arr) {
        this.arr = arr; // no copy; caller can modify
    }
    public int[] getArr() {
        return arr; // returns internal reference
    }
}`,
                                explanations: [
                                    "The array is mutable and stored without copy.",
                                    "Caller can modify the array after construction or through getter.",
                                    "Immutability compromised."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public final class ImmutableWithArray {
    private final int[] arr;
    public ImmutableWithArray(int[] arr) {
        this.arr = arr.clone();
    }
    public int[] getArr() {
        return arr.clone();
    }
}`,
                                explanations: [
                                    "Clone in constructor and getter to ensure immutability."
                                ]
                            }
                        ],
                        explanations: [
                            "Always defensively copy mutable fields in immutable classes."
                        ]
                    },
                    {
                        description: "Builder validation missing or in wrong place",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public class PersonBuilder {
    private int age;
    public PersonBuilder age(int age) {
        this.age = age;
        return this; // no validation
    }
    public Person build() {
        // no validation; could create invalid Person
        return new Person(age);
    }
}`,
                                explanations: [
                                    "Validation omitted.",
                                    "Invalid age could be set."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `public class PersonBuilder {
    private int age;
    public PersonBuilder age(int age) {
        if (age < 0) throw new IllegalArgumentException();
        this.age = age;
        return this;
    }
    public Person build() {
        return new Person(age);
    }
}`,
                                explanations: [
                                    "Validate in setter or build() method."
                                ]
                            }
                        ],
                        explanations: [
                            "Ensure validation occurs during building."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials - Immutable Objects - https://docs.oracle.com/javase/tutorial/essential/concurrency/immutable.html",
                    "Effective Java (3rd Edition) - Item 17: Minimize mutability - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Effective Java (3rd Edition) - Item 2: Consider a builder when faced with many constructor parameters - https://www.oreilly.com/library/view/effective-java/9780134686097/",
                    "Java Language Specification SE 17 - Chapter 4.12.4: final Variables - https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html#jls-4.12.4"
                ]
            }
        ]
    }
]/*[
    {
        title: `What is Encapsulation?`,
        nestedDefinition: {
            name: ``,
            list: [
                {name: 'Encapsulation is the OOP principle of hiding an object’s internal data and controlling access to it through methods.'},
                {name: 'Keeps data safe from unintended access or modification.'},
                {name: 'Prevents unauthorized access to fields.'},
                {
                    name: `Achieved by:`,
                    list: [
                        {name: 'private variables (data hiding)'},
                        {name: 'public getter/setter methods (controlled access)'}
                    ]
                }
            ]
        },
        example: {
            codeExamples: [
                {
                    description: 'Person.java',
                    code: `// 1. Private fields (Data Hiding)
public class Person {
    private String name; // private field
    private int age;

    // 2. Public Getter (Controlled Read)
    public String getName() {
        return name;
    }

    // 3. Public Setter (Controlled Write)
    public void setName(String name) {
        this.name = name;
    }

    // Getter
    public int getAge() {
        return age;
    }

    // Setter with validation
    public void setAge(int age) {
        if (age > 0) this.age = age;
    }
}`, explanations: [
    `private → fields cannot be accessed directly from outside.`, 
    `getName() and setName() → control access to the data or name.`,
    `setAge() includes validation logic to prevent invalid data and protect data integrity.`
]
    }, {
        description: 'Main.java',
        code: `public class Main {
    public static void main(String[] args) {
        Person p = new Person();
        p.setName("Alice");
        p.setAge(25);

        System.out.println(p.getName()); // Alice
        System.out.println(p.getAge());  // 25
    }
}`
                        }
                    ]
                },
                table: {
                    caption: 'Getter and Setter Methods',
                    th: ['Method Type', 'Purpose'],
                    td: [
                        ['Getter (Accessor)', 'Retrieves private variable value'],
                        ['Setter (Mutator)', 'Updates private variable value with conditions']
                    ]
                }
            }, {
                title: 'Read-only',
                definition: 'only getter, no setter',
                example: {
                    codeExamples: [
                        {
                            description: 'Employee.java',
                            code: `class Employee {
    private String empName = "John Doe";

    // Only getter, no setter (read-only)
    public String getEmpName() {
        return empName;
    }
}`
            }, {
                description: 'Main.java',
                code: `class Main {
    public static void main(String[] args) {
        Employee emp = new Employee();\n
        System.out.println(emp.getEmpName()); // ✅ Allowed
        // emp.empName = "New Name";          // ❌ Not allowed
    }
}`
                }
            ]
        }
    }, {
        title: 'Write-only',
        definition: 'only setter, no getter',
        example: {
            codeExamples: [
                {
                    description: 'SecuredData.java',
                    code: `class SecureData {
    private String secret;

    // Only setter, no getter (write-only)
    public void setSecret(String secret) {
        this.secret = secret;
    }
}`
                }, {
                    description: 'Main.java',
                    code: `class Main {
    public static void main(String[] args) {
        SecureData data = new SecureData();\n
        data.setSecret("Top Secret");            // ✅ Allowed
        // System.out.println(data.getSecret()); // ❌ Not allowed
    }
}`
                }
            ]
        }
    }, {
        title: 'Why Use Encapsulation?',
        definitions: [
            `Data Hiding or protection – prevents unauthorized changes.`,
            `Validation – ensures only valid values are set.`,
            `Flexibility – can change internal implementation without affecting external code.`,
            `Readability & maintenance – cleaner, controlled access to data.`,
            `Controlled Access - You decide what can be read/changed. `,
            `Maintainability - Easier to debug and modify code. `
        ]
    }
]*/