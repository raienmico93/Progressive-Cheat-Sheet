import { type Components } from "../../../../components/Documentation"

export const JavaRecords: Components[] = [
    {
        title: "Java Records",
        definitions: [
            "A special kind of class in Java designed to model immutable data as transparent carriers of a fixed set of values, declared with the `record` keyword.",
            "A record class (JLS §8.10) is a shallowly immutable, transparent carrier for a fixed set of values called record components; it automatically provides a canonical constructor, accessor methods, `equals`, `hashCode`, and `toString` implementations derived from its components.",
            "A concise way to create data-holding classes without writing repetitive boilerplate code. You just list what data the class should hold, and Java automatically creates the constructor, getters, and other useful methods for you."
        ],
        lists: [
            {
                title: "Record Declaration",
                definitions: [
                    "The syntactic form using the `record` keyword followed by a name and a header listing the record components in parentheses.",
                    "A record declaration (JLS §8.10) introduces a record class with a record header that declares the record components; the body may optionally contain additional members.",
                    "The one-line (or few-line) way to tell Java what data your class should hold: `record Name(Type1 comp1, Type2 comp2) { }`."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of a record declaration",
                                    code: `[accessModifier] record RecordName(ComponentType1 name1, ComponentType2 name2, ...) {
    // optional body: additional constructors, methods, static members
}`,
                                    explanations: [
                                        "`record` is the keyword that declares a record class.",
                                        "`RecordName` is the identifier for the record type.",
                                        "The record header in parentheses lists the record components: each has a type and a name.",
                                        "The body is optional; if empty, only the implicitly generated members exist.",
                                        "The record class is implicitly final and extends `java.lang.Record` [citation:1]."
                                    ]
                                },
                                {
                                    description: "Minimal record declaration",
                                    code: `public record Point(int x, int y) { }`,
                                    explanations: [
                                        "Declares a record named `Point` with two `int` components: `x` and `y`.",
                                        "The empty body means all members are implicitly generated.",
                                        "This single line replaces a class with two private final fields, a constructor, accessors, and equals/hashCode/toString."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic record declaration and usage",
                                codeExamples: [
                                    {
                                        description: "Complete program demonstrating a simple record",
                                        code: `public class RecordDemo {
    // Record declaration: one line for the entire data class
    public record Point(int x, int y) { }
    
    public static void main(String[] args) {
        // Create instances using the canonical constructor
        Point p1 = new Point(3, 4);
        Point p2 = new Point(3, 4);
        Point p3 = new Point(5, 6);
        
        // Access components using accessor methods
        System.out.println("p1.x = " + p1.x());
        System.out.println("p1.y = " + p1.y());
        
        // toString() is automatically generated
        System.out.println("p1 = " + p1);
        
        // equals() is automatically generated: compares components
        System.out.println("p1.equals(p2) = " + p1.equals(p2));
        System.out.println("p1.equals(p3) = " + p1.equals(p3));
        
        // hashCode() is automatically generated
        System.out.println("p1.hashCode() == p2.hashCode() = " + (p1.hashCode() == p2.hashCode()));
    }
}`,
                                        explanations: [
                                            "Line 3: `public record Point(int x, int y) { }` declares a record with two components.",
                                            "Line 7: `new Point(3, 4)` invokes the implicitly declared canonical constructor.",
                                            "Line 8: A second Point with identical components is created.",
                                            "Line 9: A third Point with different components is created.",
                                            "Lines 12-13: `p1.x()` and `p1.y()` call the automatically generated accessor methods.",
                                            "Line 16: `p1` is printed using the automatically generated `toString()`.",
                                            "Line 19: `equals` compares components: true because both have x=3, y=4.",
                                            "Line 20: `equals` returns false because components differ.",
                                            "Line 23: Equal records produce equal hash codes."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `p1.x = 3
p1.y = 4
p1 = Point[x=3, y=4]
p1.equals(p2) = true
p1.equals(p3) = false
p1.hashCode() == p2.hashCode() = true`,
                                    explanations: [
                                        "Accessors return the component values 3 and 4.",
                                        "toString() produces the format `Point[x=3, y=4]` including class name and component values.",
                                        "p1 and p2 have identical components, so equals returns true.",
                                        "p3 has different components, so equals returns false.",
                                        "Because p1 and p2 are equal, their hash codes are also equal.",
                                        "Output confirms all automatically generated members work correctly."
                                    ]
                                },
                                explanations: [
                                    "The record declaration eliminates the need for explicit fields, constructor, accessors, equals, hashCode, and toString.",
                                    "All instances are created through the canonical constructor.",
                                    "Component access uses the component name as the method name (no `get` prefix)."
                                ]
                            },
                            {
                                description: "Record implementing an interface",
                                codeExamples: [
                                    {
                                        description: "Record that implements a named interface",
                                        code: `public class InterfaceRecordDemo {
    // Interface with a method
    interface Named {
        String name();
    }
    
    // Record implementing the interface: accessor satisfies the contract
    record Person(String name, int age) implements Named { }
    
    public static void main(String[] args) {
        Person person = new Person("Alice", 30);
        
        // The record's accessor fulfills the interface method
        Named named = person;
        System.out.println("Name via interface: " + named.name());
        System.out.println("Age: " + person.age());
        System.out.println("Full: " + person);
    }
}`,
                                        explanations: [
                                            "Lines 3-5: Interface `Named` declares a method `name()`.",
                                            "Line 8: Record `Person` has components `name` and `age` and implements `Named`.",
                                            "The implicitly generated accessor `name()` satisfies the interface contract [citation:6].",
                                            "Line 13: A Person instance is created.",
                                            "Line 16: The record is treated as a Named, and the accessor is called polymorphically.",
                                            "Lines 17-18: Direct accessor calls and toString are demonstrated."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Name via interface: Alice
Age: 30
Full: Person[name=Alice, age=30]`,
                                    explanations: [
                                        "The accessor `name()` returns \"Alice\" and fulfills the Named interface.",
                                        "The `age()` accessor returns 30.",
                                        "toString() formats the record with all components.",
                                        "Output confirms records integrate cleanly with interfaces."
                                    ]
                                },
                                explanations: [
                                    "Records can implement interfaces naturally.",
                                    "The component accessor is the same method required by the interface.",
                                    "This makes records suitable for use in polymorphic contexts."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Modeling API request and response payloads where the data should be immutable from creation.",
                            "Representing value objects in domain-driven design (e.g., Money, Address, Coordinates).",
                            "Creating configuration snapshots that should not change after loading.",
                            "Defining algebraic data type variants in conjunction with sealed interfaces.",
                            "Replacing verbose DTO classes in enterprise applications."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "JEP 395: Records - https://openjdk.org/jeps/395",
                            "Java Language Specification §8.10: Record Classes - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.10"
                        ]
                    }
                ]
            },
            {
                title: "Record Components",
                definitions: [
                    "The named values declared in the record header that define the data the record carries.",
                    "Record components (JLS §8.10.1) are the variables declared in the record header; each component gives rise to a private final field, a public accessor method, and a constructor parameter, all with the same name and type.",
                    "The list of things the record holds. If you write `record Book(String title, int pages)`, then `title` and `pages` are the components."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Component declaration in the record header",
                                    code: `record RecordName(Type1 component1, Type2 component2, Type3 component3) { }`,
                                    explanations: [
                                        "Components are declared inside parentheses after the record name.",
                                        "Each component has a type followed by a name.",
                                        "Multiple components are separated by commas.",
                                        "Component names must be unique within the record header."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Multiple components with different types",
                                codeExamples: [
                                    {
                                        description: "Record with diverse component types",
                                        code: `public class ComponentDemo {
    record Employee(String name, int id, double salary, boolean active) { }
    
    public static void main(String[] args) {
        Employee emp = new Employee("Bob", 101, 75000.0, true);
        
        // Access each component via its accessor
        System.out.println("Name: " + emp.name());
        System.out.println("ID: " + emp.id());
        System.out.println("Salary: " + emp.salary());
        System.out.println("Active: " + emp.active());
    }
}`,
                                        explanations: [
                                            "Line 2: Record `Employee` declares four components of different types.",
                                            "Line 5: The canonical constructor is called with four arguments in declaration order.",
                                            "Lines 8-11: Each component is accessed via its accessor method.",
                                            "The accessor names match the component names exactly."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Name: Bob
ID: 101
Salary: 75000.0
Active: true`,
                                    explanations: [
                                        "Each accessor returns the value passed to the constructor.",
                                        "The order of component declaration determines constructor parameter order.",
                                        "Output confirms all four components are stored and accessible."
                                    ]
                                },
                                explanations: [
                                    "Components can be of any type: primitives, String, custom objects, arrays, etc.",
                                    "The component order in the header defines the constructor signature.",
                                    "Accessors are named after the components, not with get prefixes."
                                ]
                            },
                            {
                                description: "Demonstrating component order matters",
                                codeExamples: [
                                    {
                                        description: "Records with same types but different component order",
                                        code: `public class OrderMatters {
    record PointXY(int x, int y) { }
    record PointYX(int y, int x) { }
    
    public static void main(String[] args) {
        PointXY xy = new PointXY(3, 4);
        PointYX yx = new PointYX(3, 4);
        
        System.out.println("xy.x() = " + xy.x() + ", xy.y() = " + xy.y());
        System.out.println("yx.y() = " + yx.y() + ", yx.x() = " + yx.x());
        System.out.println("xy = " + xy);
        System.out.println("yx = " + yx);
    }
}`,
                                        explanations: [
                                            "Line 2: `PointXY` declares x first, then y.",
                                            "Line 3: `PointYX` declares y first, then x.",
                                            "Line 6: `new PointXY(3, 4)` assigns 3 to x and 4 to y.",
                                            "Line 7: `new PointYX(3, 4)` assigns 3 to y and 4 to x.",
                                            "Lines 9-10: Accessors reveal the different assignments.",
                                            "Lines 11-12: toString reflects the component order."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `xy.x() = 3, xy.y() = 4
yx.y() = 3, yx.x() = 4
xy = PointXY[x=3, y=4]
yx = PointYX[y=3, x=4]`,
                                    explanations: [
                                        "PointXY assigns 3 to x and 4 to y.",
                                        "PointYX assigns 3 to y and 4 to x because the parameter order follows the component order.",
                                        "The records are not equal because their types differ and component assignments differ.",
                                        "Output demonstrates that component order is semantically significant."
                                    ]
                                },
                                explanations: [
                                    "Component order determines constructor parameter order.",
                                    "Two records with the same types but different component order are distinct types.",
                                    "This is why careful naming and ordering of components matters."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Modeling geographic coordinates (latitude, longitude) where order matters.",
                            "Representing database rows where column order corresponds to component order.",
                            "Defining API pagination parameters (page, size, sortField, sortDirection).",
                            "Modeling financial transactions (amount, currency, timestamp, description).",
                            "Representing RGB color values (red, green, blue)."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §8.10.1: Record Components - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.10.1",
                            "JEP 395: Records - https://openjdk.org/jeps/395"
                        ]
                    }
                ]
            },
            {
                title: "Generated Accessors",
                definitions: [
                    "The public methods automatically created for each record component, with the same name and return type as the component.",
                    "Accessor methods (JLS §8.10.3) implicitly declared for each record component; each returns the value of the corresponding private final field, unless explicitly overridden.",
                    "The automatic \"getters\" for a record. Unlike JavaBeans, they don't start with `get`; they just use the component name directly, like `name()` instead of `getName()`."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Implicitly generated accessor usage",
                                    code: `record Point(int x, int y) { }

// Usage:
Point p = new Point(3, 4);
int xVal = p.x();  // accessor call
int yVal = p.y();  // accessor call`,
                                    explanations: [
                                        "For each component, an accessor with the same name is generated.",
                                        "The accessor takes no parameters and returns the component type.",
                                        "Accessors are public by default.",
                                        "The accessor returns the value of the private final field."
                                    ]
                                },
                                {
                                    description: "Explicitly overriding an accessor",
                                    code: `record Point(int x, int y) {
    // Override the accessor for defensive copying or derivation
    @Override
    public int x() {
        return x;  // could return a derived value
    }
}`,
                                    explanations: [
                                        "An accessor can be explicitly declared in the record body.",
                                        "The explicit accessor replaces the implicit one.",
                                        "This is useful for defensive copying of mutable components [citation:3].",
                                        "The @Override annotation documents the intent."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic accessor usage",
                                codeExamples: [
                                    {
                                        description: "Calling generated accessors",
                                        code: `public class AccessorDemo {
    record Book(String title, int pages) { }
    
    public static void main(String[] args) {
        Book book = new Book("Effective Java", 400);
        
        // Generated accessors: title() and pages()
        String t = book.title();
        int p = book.pages();
        
        System.out.println("Title: " + t);
        System.out.println("Pages: " + p);
    }
}`,
                                        explanations: [
                                            "Line 2: Record Book with components title and pages.",
                                            "Line 5: A Book instance is created.",
                                            "Lines 8-9: The generated accessors `title()` and `pages()` are called.",
                                            "Lines 11-12: The returned values are printed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Title: Effective Java
Pages: 400`,
                                    explanations: [
                                        "`title()` returns the String component value.",
                                        "`pages()` returns the int component value.",
                                        "Output confirms accessors retrieve the constructor arguments."
                                    ]
                                },
                                explanations: [
                                    "Accessors are the only way to read record components (fields are private).",
                                    "The accessor names match component names exactly.",
                                    "No `get` prefix is used, distinguishing records from JavaBeans."
                                ]
                            },
                            {
                                description: "Overriding an accessor for defensive copying",
                                codeExamples: [
                                    {
                                        description: "Record with array component and defensive copy in accessor",
                                        code: `import java.util.Arrays;

public class DefensiveAccessor {
    record Data(int[] values) {
        // Defensive copy in the compact constructor
        public Data {
            values = Arrays.copyOf(values, values.length);
        }
        
        // Override accessor to return a copy, protecting internal state
        @Override
        public int[] values() {
            return Arrays.copyOf(values, values.length);
        }
    }
    
    public static void main(String[] args) {
        int[] original = {1, 2, 3};
        Data data = new Data(original);
        
        // Modify original array: should not affect record
        original[0] = 999;
        
        int[] retrieved = data.values();
        System.out.println("Record values: " + Arrays.toString(retrieved));
        
        // Modify retrieved array: should not affect record
        retrieved[1] = 888;
        
        System.out.println("Record values after external modification: " + 
            Arrays.toString(data.values()));
    }
}`,
                                        explanations: [
                                            "Line 4: Record Data has an array component `values`.",
                                            "Lines 6-8: Compact constructor makes a defensive copy of the input array.",
                                            "Lines 11-14: Overridden accessor returns a copy, not the internal array.",
                                            "Lines 18-19: Original array is modified after record creation.",
                                            "Line 22: Accessor returns the record's internal values (unchanged by external modification).",
                                            "Line 25: Retrieved array is modified.",
                                            "Lines 27-28: Accessor again returns a copy, showing internal state is protected."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Record values: [1, 2, 3]
Record values after external modification: [1, 2, 3]`,
                                    explanations: [
                                        "The original array modification to index 0 (999) does not affect the record because the constructor copied it.",
                                        "The retrieved array modification to index 1 (888) does not affect the record because the accessor returns a copy.",
                                        "Output confirms defensive copying protects the record's immutability."
                                    ]
                                },
                                explanations: [
                                    "Mutable components (like arrays) break shallow immutability unless defensive copies are made.",
                                    "Overriding the accessor is necessary when the component type is mutable.",
                                    "The compact constructor handles input copying; the accessor handles output copying."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Exposing date or time objects that should not be mutated by callers.",
                            "Returning copies of arrays or collections from records that hold them.",
                            "Providing computed accessors that derive a value from stored components.",
                            "Fulfilling interface contracts where the method name matches a component name.",
                            "Adapting records to frameworks that expect specific accessor naming conventions."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §8.10.3: Record Class Members - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.10.3",
                            "OpenJDK: Why aren't accessor methods generated as final? - https://mail.openjdk.org/pipermail/amber-dev/2020-April/005892.html"
                        ]
                    }
                ]
            },
            {
                title: "Canonical Constructors",
                definitions: [
                    "The implicitly or explicitly declared constructor whose parameter list exactly matches the record header and initializes all component fields.",
                    "The canonical constructor (JLS §8.10.4) is the constructor whose signature matches the record descriptor; it is the only constructor that can assign the final component fields directly.",
                    "The main constructor for a record. It takes all the components as arguments in order and assigns them to the fields. If you don't write it, Java writes it for you."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Implicit canonical constructor (no explicit declaration)",
                                    code: `record Point(int x, int y) { }
// Implicit canonical constructor: Point(int x, int y)`,
                                    explanations: [
                                        "If no canonical constructor is declared, one is implicitly generated.",
                                        "The implicit constructor has the same access modifier as the record class.",
                                        "It initializes each component field with the corresponding parameter."
                                    ]
                                },
                                {
                                    description: "Explicit canonical constructor (full form)",
                                    code: `record Point(int x, int y) {
    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
}`,
                                    explanations: [
                                        "An explicit canonical constructor declares all parameters in the same order as the components.",
                                        "The body assigns each parameter to the corresponding field.",
                                        "The constructor must have at least the same access as the record class [citation:12]."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Implicit canonical constructor in action",
                                codeExamples: [
                                    {
                                        description: "Record relying on the implicit canonical constructor",
                                        code: `public class ImplicitCanonicalDemo {
    record User(String username, String email) { }
    
    public static void main(String[] args) {
        // The canonical constructor is implicitly available
        User user = new User("alice", "alice@example.com");
        
        System.out.println("User: " + user);
        System.out.println("Username: " + user.username());
        System.out.println("Email: " + user.email());
    }
}`,
                                        explanations: [
                                            "Line 2: Record User with no explicit constructor.",
                                            "Line 5: The implicit canonical constructor is invoked with two arguments.",
                                            "Lines 7-9: Accessors and toString demonstrate the record is fully initialized.",
                                            "The implicit constructor has public access because the record is public."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `User: User[username=alice, email=alice@example.com]
Username: alice
Email: alice@example.com`,
                                    explanations: [
                                        "The implicit canonical constructor assigned the arguments to the component fields.",
                                        "toString and accessors reflect the constructor arguments.",
                                        "Output confirms the implicit constructor works as expected."
                                    ]
                                },
                                explanations: [
                                    "The implicit canonical constructor is generated automatically.",
                                    "It has the same access modifier as the record class.",
                                    "It initializes all component fields in declaration order."
                                ]
                            },
                            {
                                description: "Explicit canonical constructor with validation",
                                codeExamples: [
                                    {
                                        description: "Full canonical constructor performing validation",
                                        code: `public class ExplicitCanonicalDemo {
    record PositivePoint(int x, int y) {
        // Explicit canonical constructor with validation
        public PositivePoint(int x, int y) {
            if (x < 0 || y < 0) {
                throw new IllegalArgumentException("Coordinates must be non-negative");
            }
            this.x = x;
            this.y = y;
        }
    }
    
    public static void main(String[] args) {
        PositivePoint valid = new PositivePoint(3, 4);
        System.out.println("Valid: " + valid);
        
        try {
            PositivePoint invalid = new PositivePoint(-1, 5);
            System.out.println("Should not reach here: " + invalid);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}`,
                                        explanations: [
                                            "Lines 4-10: Explicit canonical constructor with the same parameter list as the components.",
                                            "Lines 5-7: Validation checks for negative coordinates and throws an exception.",
                                            "Lines 8-9: Valid values are assigned to the component fields.",
                                            "Line 14: A valid instance is created successfully.",
                                            "Lines 17-19: Attempting to create an invalid instance throws an exception.",
                                            "Line 20: The exception is caught and its message printed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Valid: PositivePoint[x=3, y=4]
Caught: Coordinates must be non-negative`,
                                    explanations: [
                                        "The valid point passes validation and is constructed normally.",
                                        "The invalid point triggers the validation exception.",
                                        "The catch block prints the exception message.",
                                        "Output confirms the explicit canonical constructor validates input."
                                    ]
                                },
                                explanations: [
                                    "An explicit canonical constructor must repeat the parameter list.",
                                    "Validation occurs before field assignment, ensuring invalid objects are never created.",
                                    "The constructor throws an exception for invalid input, maintaining the record's invariants."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Validating constructor arguments in value objects (e.g., ensuring ranges, non-null fields).",
                            "Normalizing input values (e.g., trimming strings, converting to a canonical form).",
                            "Performing defensive copies of mutable input components.",
                            "Implementing domain constraints directly in the data carrier.",
                            "Providing controlled construction paths for records used in security-sensitive contexts."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §8.10.4: Record Constructor Declarations - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.10.4",
                            "JEP 395: Records - https://openjdk.org/jeps/395"
                        ]
                    }
                ]
            },
            {
                title: "Compact Constructors",
                definitions: [
                    "A special constructor syntax for records where the parameter list is omitted, and the body validates or transforms the implicit parameters before field assignment.",
                    "A compact constructor (JLS §8.10.4.2) is a canonical constructor declared without a formal parameter list; its body may reassign the implicitly declared parameters, which are then assigned to the component fields.",
                    "A shorter way to write a record constructor. You skip the parameter list (it's assumed), and just write the validation or setup code. The parameters are still available by their component names."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of a compact constructor",
                                    code: `record RecordName(Type1 comp1, Type2 comp2) {
    // Compact constructor: no parameter list
    public RecordName {
        // parameters comp1 and comp2 are implicitly available
        // validation or transformation logic here
        // implicit assignment to fields happens at the end
    }
}`,
                                    explanations: [
                                        "The constructor is declared with just the record name and no parentheses.",
                                        "The parameters corresponding to the components are implicitly declared and in scope.",
                                        "The body can validate or modify the parameters.",
                                        "At the end of the body, the (possibly modified) parameters are assigned to the fields."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Compact constructor for validation",
                                codeExamples: [
                                    {
                                        description: "Using a compact constructor to validate and normalize",
                                        code: `public class CompactConstructorDemo {
    record Range(int min, int max) {
        // Compact constructor: validate and normalize
        public Range {
            if (min > max) {
                // Swap to ensure min <= max
                int temp = min;
                min = max;
                max = temp;
            }
        }
    }
    
    public static void main(String[] args) {
        Range r1 = new Range(10, 5);  // min > max: normalized
        Range r2 = new Range(3, 8);   // already valid
        
        System.out.println("r1 = " + r1);
        System.out.println("r2 = " + r2);
    }
}`,
                                        explanations: [
                                            "Lines 4-10: Compact constructor for Range.",
                                            "Lines 5-9: If min > max, the values are swapped using the implicit parameters.",
                                            "The reassigned parameters are then assigned to the final fields.",
                                            "Line 14: `new Range(10, 5)` triggers normalization: min becomes 5, max becomes 10.",
                                            "Line 15: `new Range(3, 8)` passes through unchanged.",
                                            "Lines 17-18: Output shows the normalized records."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `r1 = Range[min=5, max=10]
r2 = Range[min=3, max=8]`,
                                    explanations: [
                                        "Range(10, 5) is normalized to Range(5, 10) because min > max.",
                                        "Range(3, 8) remains unchanged because min <= max.",
                                        "Output confirms the compact constructor normalized the first record."
                                    ]
                                },
                                explanations: [
                                    "The compact constructor avoids repeating `(int min, int max)` in the signature.",
                                    "The implicit parameters can be reassigned to transform the stored values.",
                                    "The final field assignment happens automatically after the body executes."
                                ]
                            },
                            {
                                description: "Compact constructor with defensive copying",
                                codeExamples: [
                                    {
                                        description: "Compact constructor protecting against mutable component aliasing",
                                        code: `import java.util.Arrays;

public class DefensiveCompactDemo {
    record Data(int[] values) {
        // Compact constructor: defensive copy of input
        public Data {
            values = Arrays.copyOf(values, values.length);
        }
    }
    
    public static void main(String[] args) {
        int[] original = {1, 2, 3};
        Data data = new Data(original);
        
        // Modify the original array
        original[0] = 999;
        
        // The record's internal array is unaffected
        System.out.println("Record values: " + Arrays.toString(data.values()));
        System.out.println("Original array: " + Arrays.toString(original));
    }
}`,
                                        explanations: [
                                            "Lines 4-8: Record Data with an array component.",
                                            "Lines 6-7: Compact constructor replaces the implicit parameter with a defensive copy.",
                                            "Line 14: The original array is modified after record creation.",
                                            "Line 17: The record's accessor returns the internal copy, which is unchanged.",
                                            "Line 18: The original array shows the modification, proving separation."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Record values: [1, 2, 3]
Original array: [999, 2, 3]`,
                                    explanations: [
                                        "The compact constructor copied the input array before assignment.",
                                        "Modifying the original array does not affect the record's internal state.",
                                        "Output confirms defensive copying protects the record's immutability."
                                    ]
                                },
                                explanations: [
                                    "Compact constructors are ideal for defensive copying of mutable components.",
                                    "The implicit parameter name (`values`) can be reassigned to the copied array.",
                                    "The final field receives the defensive copy, not the original reference."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Validating and normalizing user input in DTOs (e.g., trimming strings, lowercasing emails).",
                            "Ensuring range constraints on numeric components.",
                            "Performing defensive copies of arrays or mutable collections.",
                            "Converting input to a canonical representation (e.g., sorting lists, normalizing dates).",
                            "Enforcing domain invariants at the point of construction."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §8.10.4.2: Compact Record Constructors - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.10.4.2",
                            "InfoWorld: Introduction to Java records - https://www.infoworld.com/article/4058874"
                        ]
                    }
                ]
            },
            {
                title: "Immutable Data Modeling",
                definitions: [
                    "The practice of designing data types whose state cannot be modified after creation, which records support by making component fields private and final.",
                    "Immutability (JLS §4.12.4) means that once an object is constructed, its observable state cannot change; records achieve this by declaring component fields as private final and providing no mutator methods.",
                    "Records are naturally immutable: once you create one, you can't change its data. This makes your code safer because you don't have to worry about accidental changes."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Records are immutable by default",
                                    code: `record Point(int x, int y) { }
// The fields x and y are private final.
// No setter methods are generated.
// The record cannot be modified after construction.`,
                                    explanations: [
                                        "Record component fields are implicitly private and final.",
                                        "No setter methods are generated.",
                                        "There is no way to modify the component fields after construction.",
                                        "The only way to get a different value is to create a new record."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Immutability in practice",
                                codeExamples: [
                                    {
                                        description: "Demonstrating that record state cannot be modified",
                                        code: `public class ImmutabilityDemo {
    record Config(String host, int port) { }
    
    public static void main(String[] args) {
        Config config = new Config("localhost", 8080);
        
        System.out.println("Original: " + config);
        
        // There is no setter method:
        // config.host("example.com");  // No such method exists
        
        // To "change" a value, create a new record:
        Config newConfig = new Config("example.com", config.port());
        System.out.println("New: " + newConfig);
        
        // The original is unchanged
        System.out.println("Original still: " + config);
    }
}`,
                                        explanations: [
                                            "Line 2: Record Config with host and port components.",
                                            "Line 5: A Config instance is created.",
                                            "Line 7: The original config is printed.",
                                            "Line 10: There is no setter; attempting to call one would be a compile error.",
                                            "Line 13: A new Config is created with a different host, reusing the port from the original.",
                                            "Line 14: The new config is printed.",
                                            "Line 17: The original config remains unchanged."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Original: Config[host=localhost, port=8080]
New: Config[host=example.com, port=8080]
Original still: Config[host=localhost, port=8080]`,
                                    explanations: [
                                        "The original config cannot be modified.",
                                        "Creating a new record with different values leaves the original intact.",
                                        "Output confirms records are immutable."
                                    ]
                                },
                                explanations: [
                                    "Records provide no mutation methods.",
                                    "To \"modify\" a record, you create a new one with the desired changes.",
                                    "This pattern (often called \"copy with modification\") is common in functional programming."
                                ]
                            },
                            {
                                description: "Shallow immutability limitation with mutable components",
                                codeExamples: [
                                    {
                                        description: "Demonstrating that shallow immutability does not protect mutable components",
                                        code: `import java.util.ArrayList;
import java.util.List;

public class ShallowImmutability {
    record Team(String name, List<String> members) { }
    
    public static void main(String[] args) {
        List<String> memberList = new ArrayList<>();
        memberList.add("Alice");
        memberList.add("Bob");
        
        Team team = new Team("Dev", memberList);
        
        System.out.println("Before: " + team);
        
        // Modifying the original list modifies the record's component!
        memberList.add("Charlie");
        
        System.out.println("After external modification: " + team);
        
        // Even modifying through the accessor:
        team.members().add("Dave");
        
        System.out.println("After accessor modification: " + team);
    }
}`,
                                        explanations: [
                                            "Lines 7-9: A mutable ArrayList is created and populated.",
                                            "Line 11: The list is passed to the Team record constructor.",
                                            "Line 15: The original list is modified after record creation.",
                                            "Line 17: The record's members component reflects the change because it holds the same reference.",
                                            "Line 20: The accessor returns the internal list, which can be modified.",
                                            "Line 22: The record now shows both external modifications."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Before: Team[name=Dev, members=[Alice, Bob]]
After external modification: Team[name=Dev, members=[Alice, Bob, Charlie]]
After accessor modification: Team[name=Dev, members=[Alice, Bob, Charlie, Dave]]`,
                                    explanations: [
                                        "The record holds a reference to the original list.",
                                        "Modifying the original list changes what the record sees.",
                                        "The accessor returns the same list, which can be further modified.",
                                        "Output demonstrates that records are only shallowly immutable; defensive copying is required for deep immutability."
                                    ]
                                },
                                explanations: [
                                    "Shallow immutability means the reference cannot change, but the referenced object can.",
                                    "For true immutability with mutable components, use defensive copying in the compact constructor and accessor.",
                                    "This is a critical distinction when modeling data with records."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Modeling configuration data that should not change during application runtime.",
                            "Representing value objects in domain-driven design (e.g., Money, Quantity, Email).",
                            "Creating thread-safe data carriers for concurrent applications.",
                            "Using records as keys in HashMap or elements in HashSet where stability is essential.",
                            "Modeling events in event-driven architectures where each event is an immutable fact."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification §4.12.4: final Variables - https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html#jls-4.12.4",
                            "Inside.java: Model Data Immutably and Transparently - https://inside.java/2024/05/27/dop-v1-1-immutable-transparent-data/",
                            "Oracle Java Tutorials: Records - https://dev.java/learn/records/"
                        ]
                    }
                ]
            }
        ]
    }
]