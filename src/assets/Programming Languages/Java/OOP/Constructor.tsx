import { type Components } from "../../../../components/Documentation"
import { code, codeExample, codeSyntax, java, links, output, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaConstructor: Components[] = [TDE('What is Java Constructor?', [
    'A **constructor in Java** is a special member of a class that is automatically executed when an object of that class is created. ',
    'Its primary purpose is to initialize the object\'s attributes (instance variables) and prepare the object for use.',
    <>A constructor resembles a method, but it has two important characteristics:<ol>
        <li>Its name must be exactly the same as the name of its class.</li>
        <li>It does not have a return type, not even `void`.</li>
    </ol></>,
    'Constructors are invoked when an object is instantiated using the `new` keyword.'], {
        ...codeExample(`class Student {\n\n\tString name;\n\n\tStudent() {\n\t\tname = "John";\n\t}\n}`, 
            'When a `Student` object is created, the constructor executes and assigns `"John"` to the `name` variable.')
    }
), TD('Purpose and Importance of Constructors', [ // Constructors are used for the following purposes:
    '**Object initialization** – Assigns initial values to object attributes.',
    '**Setting default values** – Provides initial values when an object is created.',
    '**Code organization** – Keeps initialization instructions inside the class.',
    '**Parameter-based initialization** – Allows users to provide values when creating objects.',
    '**Object consistency** – Helps ensure objects begin with the required data.',
    '**Constructor overloading** – Allows objects to be initialized in different ways.'
]), TDE(
    'General Syntax of a Java Constructor', '', {
        ...syntax(`accessModifier ClassName(parameterList) {\n\t// Constructor body\n}`, [
            '**`accessModifier`** - Controls the accessibility of the constructor.',
            '**`ClassName`** - Must have exactly the same name as the class.',
            '**`parameterList`** - Contains variables that receive values when the constructor is called.',
            '**`{ }`** - Encloses the constructor body.',
            '**Constructor body** - Contains statements used to initialize object attributes.'
        ]), ...codeExample(java(`public Student(String studentName) {\n\t\tname = studentName;\n\t}`, '', 'String name;', 'Student'), [
            '`public` allows the constructor to be accessed from other classes, subject to normal access rules.',
            '`Student` is the constructor name, matching the class name.',
            '`String studentName` is the parameter.',
            '`name = studentName` assigns the received value to the instance variable.',
        ])
    }
), TDList('Types of Constructors in Java', 'Java constructors are commonly discussed using the following categories:', [
    TDSCOE('A. Default Constructor', [
        'A default constructor is a constructor automatically provided by the Java compiler when a class does not explicitly declare any constructor.',
        'It takes no arguments and initializes the object using Java\'s default field values.'
    ], 
        codeSyntax(`ClassName() {\n    super();\n}`, 'This is a conceptual representation; the compiler generates the constructor automatically.', 'The compiler implicitly supplies a constructor equivalent to:'), 
        code(java(`Student s1 = new Student();\n
        System.out.println("Name: " + s1.name);
        System.out.println("Age: " + s1.age);`, `class Student {\n    String name;\n    int age;\n}`), [
            'The `Student` class does not declare a constructor.',
            'Java automatically provides a default constructor.',
            '`new Student()` creates a new Student object.',
            'The `name` variable receives its default value, `null`.',
            'The `age` variable receives its default value, `0`.',
            'The `println()` statements display the values.'
        ]), 
        output(`Name: null\nAge: 0`), 
        'Important: The default constructor is compiler-generated only when no constructor is explicitly declared in the class.'
    ), TDSCOE('B. No-Argument Constructor', [
        'A no-argument constructor is a constructor explicitly written by the programmer that does not accept any parameters.',
        'It is used to initialize an object with predefined values.'
    ], 
        codeSyntax(`ClassName() {\n    // Initialization statements\n}`), 
        code(java(`Student s1 = new Student();\n\n\t\tSystem.out.println("Name: " + s1.name);\n\t\tSystem.out.println("Age: " + s1.age);`, 
            `class Student {\n\tString name;\n\tint age;\n\n\tStudent() {\n\t\tname = "John";\n\t\tage = 20;\n\t}\n}`)), 
        output(`Name: John\nAge: 20`, [
            'The `Student()` constructor does not accept parameters.',
            'When `new Student()` is executed, the constructor automatically runs.',
            '`name = "John"` assigns John to the name attribute.',
            '`age = 20` assigns 20 to the age attribute.',
            'The output displays the initialized values.'
        ]), '**Important distinction:** A default constructor and a no-argument constructor both accept no parameters. However, the default constructor specifically refers to the constructor implicitly generated by the compiler, while a no-argument constructor can be explicitly written by the programmer.'
    ), {...TDSCOE('C. Parameterized Constructor', [
        'A parameterized constructor is a constructor that accepts one or more parameters when an object is created.',
        'It allows different objects of the same class to have different initial values.'
    ], 
        codeSyntax(`ClassName(dataType parameter1, dataType parameter2) {\n\t// Assign parameter values to object attributes\n}`), 
        code(java(`Student s1 = new Student("John", 20);\n\t\tStudent s2 = new Student("Mary", 19);\n
\t\tSystem.out.println("Student 1: " + s1.name);\n\t\tSystem.out.println("Age: " + s1.age);\n
\t\tSystem.out.println("Student 2: " + s2.name);\n\t\tSystem.out.println("Age: " + s2.age);`, `class Student {
    String name;
    int age;

    Student(String studentName, int studentAge) {
        name = studentName;
        age = studentAge;
    }
}`)), 
        output(`Student 1: John\nAge: 20\nStudent 2: Mary\nAge: 19`, [
            'The constructor accepts two parameters: `studentName` and `studentAge`.',
            '`new Student("John", 20)` passes John and 20 to the first object.',
            '`new Student("Mary", 19)` passes Mary and 19 to the second object.',
            'The constructor assigns the received values to the object\'s attributes.',
            'Each object stores its own values independently.'
        ]), 
    ), ...table(
        ['Component', 'Description'],
        [['`String studentName`', "Receives the student's name."],
        ['`int studentAge`', "Receives the student's age."],
        ['`"John"`', 'First argument passed to the constructor.'],
        ['`20`', 'Second argument passed to the constructor.'],
        ['`name = studentName`', 'Assigns the name.'],
        ['`age = studentAge`', 'Assigns the age.']], '', 'Components'
    )}, TDSCOE('D. Copy Constructor', [
        'A copy constructor is a programmer-defined constructor that creates a new object by copying the values of another object of the same class.',
        'Unlike C++, Java does not provide a built-in copy constructor. The programmer must implement this behavior.'
    ], 
        codeSyntax(`ClassName(ClassName object) {\n    // Copy attributes from the existing object\n}`), 
        code(java(`Student s1 = new Student("John", 20);\n\t\tStudent s2 = new Student(s1);\n
\t\tSystem.out.println("Original Student:");\n\t\tSystem.out.println(s1.name);\n\t\tSystem.out.println(s1.age);\n
\t\tSystem.out.println("Copied Student:");\n\t\tSystem.out.println(s2.name);\n\t\tSystem.out.println(s2.age);`, `class Student {\n\tString name;\n\tint age;\n
\tStudent(String name, int age) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\t}\n
\tStudent(Student other) {\n\t\tthis.name = other.name;\n\t\tthis.age = other.age;\n\t}\n}`)), 
        output(`Original Student:\nJohn\n20\nCopied Student:\nJohn\n20`, [
            '`s1` is the original Student object.',
            '`new Student(s1)` passes the original object to the copy constructor.',
            '`this.name = other.name` copies the original name.',
            '`this.age = other.age` copies the original age.',
            '`s2` becomes a separate object containing the same field values.'
        ]), '**Note:** This example performs a shallow field-by-field copy. If a class contains mutable objects or arrays, additional copying may be necessary to create independent nested objects.'
    )
]), TDSCOE('Constructor Overloading in Java', [
        'Constructor overloading is the process of creating multiple constructors within the same class, each having a different parameter list.',
        <>The constructors can differ in:<ul><li>Number of parameters.</li><li>Data types of parameters.</li><li>Order of parameter types.</li></ul></>,
        'This allows objects to be initialized in different ways.'
    ], codeSyntax(`class ClassName {\n\tClassName() {\n\t\t// No-argument constructor\n\t}\n\n\tClassName(dataType parameter1) {\n\t\t// One-parameter constructor\n\t}\n\n\tClassName(dataType parameter1, dataType parameter2) {\n\t\t// Two-parameter constructor\n\t}\n}`), 
    java(`Student s1 = new Student();\n\t\tStudent s2 = new Student("John");\n\t\tStudent s3 = new Student("Mary", 20);\n
\t\tSystem.out.println(s1.name + " - " + s1.age);
\t\tSystem.out.println(s2.name + " - " + s2.age);
\t\tSystem.out.println(s3.name + " - " + s3.age);`, `class Student {\n\tString name;\n\tint age;\n
\t// No-argument constructor\n\tStudent() {\n\t\tname = "Unknown";\n\t\tage = 0;\n\t}\n
\t// One-parameter constructor\n\tStudent(String name) {\n\t\tthis.name = name;\n\t\tage = 18;\n\t}\n
\t// Two-parameter constructor\n\tStudent(String name, int age) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\t}\n}`), 
    output(`Unknown - 0\nJohn - 18\nMary - 20`, [
        '`new Student()` calls the no-argument constructor.',
        '`new Student("John")` calls the one-parameter constructor.',
        '`new Student("Mary", 20)` calls the two-parameter constructor.',
        'Java identifies which constructor to execute based on the arguments supplied.',
        'Each constructor initializes the object\'s attributes differently.'
    ]), 
    '**Important:** Constructors cannot be overloaded using only different parameter names or return types. Constructors have no return type, and their signatures must be distinguishable.'
), TDList('Important Keywords Used in Java Constructors', '', [
    TDSCOE('A. `this` Keyword', 'The `this` keyword refers to the current object. It is commonly used inside constructors to distinguish instance variables from parameters with the same name.', 
        `this.variableName = parameterName;`, java(`Student s1 = new Student("John");\n\n\t\tSystem.out.println(s1.name);`, `class Student {
\tString name;\n\n\tStudent(String name) {\n\t\tthis.name = name;\n\t}\n}`), 
        `John`, [
            '`this.name` refers to the instance variable.',
            '`name` refers to the constructor parameter.',
            'The assignment copies the parameter value into the object\'s instance variable.'
        ]
    ), TDSCOE('B. `this()` Constructor Call', 'The `this()` keyword calls another constructor within the same class. This is useful for constructor chaining and avoiding repeated initialization code.', 
        `ClassName() {\n\tthis(arguments);\n}`, java(`Student s1 = new Student();\n
\t\tSystem.out.println(s1.name);\n\t\tSystem.out.println(s1.age);`, `class Student {
    String name;
    int age;\n
    Student() {
        this("Unknown", 0);
    }\n
    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }
}`), 
        output(`Unknown\n0`, [
            '`new Student()` calls the no-argument constructor.',
            '`this("Unknown", 0)` calls the parameterized constructor.',
            'The parameterized constructor initializes the instance variables.',
            'The resulting object contains the values `"Unknown"` and `0`.'
        ]), '**Important:** An explicit `this()` constructor invocation must be the first statement in a constructor.'
    ), {...TDSCOE('C. `super()` Constructor Call', 'The `super()` keyword calls a constructor of the immediate parent class. It is used in inheritance to initialize the parent-class portion of a child object.', 
        `super(arguments);`, java(`Student s1 = new Student("John", 20);\n
\t\tSystem.out.println("Name: " + s1.name);
\t\tSystem.out.println("Age: " + s1.age);`, `class Person {
    String name;

    Person(String name) {
        this.name = name;
    }
}

class Student extends Person {
    int age;

    Student(String name, int age) {
        super(name);
        this.age = age;
    }
}`), 
        `Name: John\nAge: 20`, [
            '`Student` inherits from `Person` using `extends`.',
            '`new Student("John", 20)` calls the Student constructor.',
            '`super(name)` invokes the Person constructor.',
            'The Person constructor initializes the `name` attribute.',
            'The Student constructor initializes the `age` attribute.',
            'The object contains both inherited and child-class attributes.'
        ]), ...table(
        ['`this()`', '`super()`'],
        [['Calls another constructor in the same class.', 'Calls a constructor in the parent class.'],
        ['Used for constructor chaining within a class.', 'Used for constructor chaining across inheritance.'],
        ['Refers to another constructor of the current class.', 'Refers to the immediate superclass constructor.']],
        '', 'Difference between `this()` and `super()`:'
    )}
]), {definition: 'Access modifiers determine which classes can access a constructor.', 
    ...TDSCOE('Access Modifiers in Java Constructors', [
        '**`public`** - Accessible from any class, subject to normal module and package accessibility.',
        '**`protected`** - Accessible within the same package and through subclass access rules.',
        '**`private`** - Accessible only within the declaring class.',
        '**No modifier** - Accessible within the same package.'
    ], 
    ``, java(`Student.createStudent();`, `class Student {
    private Student() {
        System.out.println("Private constructor");
    }

    public static void createStudent() {
        Student s1 = new Student();
    }
}`), 
    `Private constructor`, [
        'The constructor is declared `private`.',
        'It cannot be directly called from the `Main` class.',
        'The `createStudent()` method can call it because it belongs to the same class.',
        'This technique can be used to control object creation.'
    ]
)}, {definition: 'The following are important rules to remember:',
    ...TD('Rules and Characteristics of Java Constructors', [
        'A constructor must have the same name as its class.',
        'A constructor must not declare a return type, including `void`.',
        'A constructor executes when an object is created.',
        'Constructors can accept parameters.',
        'Constructors can be overloaded.',
        'Constructors are not inherited by subclasses.',
        'Constructors cannot be overridden.',
        'Constructors can have access modifiers such as `public`, `protected`, and `private`.',
        'Constructors cannot be declared `static`, `abstract`, or `final`.',
        'If no constructor is explicitly declared, the compiler may provide a default constructor.',
        'If a programmer declares a parameterized constructor, Java does not automatically provide a no-argument constructor.',
        'A constructor can call another constructor using `this()` or a superclass constructor using `super()`.'
    ])
}, {...TDSCOE('Difference Between Constructor and Method', '', 
        ``, code(java(`Student s1 = new Student("John");\n\n\t\ts1.display();`, `class Student {\n\tString name;\n
\t// Constructor\n\tStudent(String name) {\n\t\tthis.name = name;\n\t}\n
\t// Method\n\tvoid display() {\n\t\tSystem.out.println("Student Name: " + name);\n\t}
}`), '', 'Example of a constructor and method together'), 
        `Student Name: John`, [
            '`Student(String name)` initializes the object.',
            '`display()` performs an operation by displaying the student\'s name.',
            '`new Student("John")` invokes the constructor.',
            '`s1.display()` invokes the method.'
        ]
    ), ...table(
        ['Constructor', 'Method'],
        [['Initializes objects.', 'Performs a particular operation.'],
        ['Has the same name as the class.', 'Can have any valid method name.'],
        ['Has no return type.', 'Has a return type or `void`.'],
        ['Invoked during object creation.', 'Invoked through a method call.'],
        ['Cannot be inherited.', 'Methods can be inherited.'],
        ['Cannot be overridden.', 'Instance methods can be overridden.'],
        ['Can be overloaded.', 'Can also be overloaded.'],
        ['Used to establish initial object state.', 'Used to perform actions or calculations.']]
    )
}, {
    ...TD('Java Constructor Cheat Sheet', 'This table summarizes the important constructor types, keywords, and concepts.'),
    ...table(
        ['Type / Concept', 'Syntax', 'Purpose'],
        [['Default constructor', 'Compiler-generated `ClassName()`', 'Initializes an object using default field values.'],
        ['No-argument constructor', '`ClassName() {}`', 'Initializes an object without parameters.'],
        ['Parameterized constructor', '`ClassName(int x) {}`', 'Initializes an object using supplied values.'],
        ['Copy constructor', '`ClassName(ClassName obj) {}`', 'Copies values from another object.'],
        ['Constructor overloading', 'Multiple `ClassName()` declarations', 'Provides different initialization options.'],
        ['`this`', '`this.name = name;`', "Refers to the current object's field."],
        ['`this()`', '`this(arguments);`', 'Calls another constructor in the same class.'],
        ['`super()`', '`super(arguments);`', 'Calls the parent-class constructor.']]
    )
}, {...TDSCOE('Complete Example: Different Constructors in One Java Program', 'The following program demonstrates default field values, no-argument constructors, parameterized constructors, and copy constructors.', 
    ``, java(`Car car1 = new Car();\n\t\tCar car2 = new Car("Toyota", 2024);\n\t\tCar car3 = new Car(car2);\n
\t\tSystem.out.println("Car 1:");\n\t\tcar1.display();\n
\t\tSystem.out.println("\\nCar 2:");\n\t\tcar2.display();\n
\t\tSystem.out.println("\\nCar 3:");\n\t\tcar3.display();`, `class Car {\n\tString brand;\n\tint year;\n
\t// No-argument constructor\n\tCar() {\n\t\tbrand = "Unknown";\n\t\tyear = 0;\n\t}\n
\t// Parameterized constructor\n\tCar(String brand, int year) {\n\t\tthis.brand = brand;\n\t\tthis.year = year;\n\t}\n
\t// Copy constructor\n\tCar(Car other) {\n\t\tthis.brand = other.brand;\n\t\tthis.year = other.year;\n\t}\n
\tvoid display() {\n\t\tSystem.out.println("Brand: " + brand);\n\t\tSystem.out.println("Year: " + year);\n\t}
}`), 
    `Car 1:\nBrand: Unknown\nYear: 0\n\nCar 2:\nBrand: Toyota\nYear: 2024\n\nCar 3:\nBrand: Toyota\nYear: 2024`, 
), ...table(
        ['Object', 'Constructor Used', 'Result'],
        [['`car1`', 'No-argument', 'Uses predefined values.'], ['`car2`', 'Parameterized', 'Uses supplied values.'], ['`car3`', 'Copy', 'Copies values from `car2`.']],
        'This example demonstrates how multiple constructors can provide different ways of initializing objects within one class.'
    )
}, links([
    '**Oracle Java Tutorials:** [Providing Constructors for Your Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html?utm_source=chatgpt.com) – Constructor definitions, syntax, and examples.',
    '**Oracle Java Tutorials:** [Creating Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/objectcreation.html?utm_source=chatgpt.com) – Object creation and constructor execution.',
    '**Java Language Specification:** [Constructor Declarations (Section 8.8)](https://docs.oracle.com/en/java/javase/26/docs/specs/jls26.pdf?utm_source=chatgpt.com#page=336) – Formal Java constructor rules.',
    '**Java Language Specification:** [Default Constructors and Constructor Overloading](https://docs.oracle.com/en/java/javase/26/docs/specs/jls26.pdf?utm_source=chatgpt.com#page=346) – Default constructors and overloading.',
    '**Programiz:** [Java Constructors with Examples](https://www.programiz.com/java-programming/constructors?utm_source=chatgpt.com) – Additional beginner-friendly examples.'
])]
/*
## **13. Conclusion**
A Java constructor is an essential concept in Object-Oriented Programming (OOP). It initializes objects when they are created and establishes their initial state.
The four commonly discussed constructor categories are default, no-argument, parameterized, and copy constructors. Other important concepts include constructor overloading, constructor chaining, and the use of `this()` and `super()`.
Understanding constructors helps programmers create objects efficiently, organize initialization logic, and develop more structured Java applications.
*/