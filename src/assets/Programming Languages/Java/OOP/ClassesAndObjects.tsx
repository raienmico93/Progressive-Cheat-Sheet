import { type Components } from "../../../../components/Documentation"
import { codeExample, codeSyntax, java, links, outputExample, syntax, table, TD, TDE } from "../../../../components/Reusable"

export const JavaClassesAndObjects: Components[] = [TD('What are Java Classes and Objects?', [
    'Java is an object-oriented programming (OOP) language. One of its fundamental concepts is the use of **classes and objects** to organize program data and behavior.',
    'Classes and objects allow programmers to represent real-world entities, such as students, employees, vehicles, and products, in a computer program.',
    'For example, a student has information (name, age, and student number) and behaviors (studying, taking exams, and attending classes). Java can represent these characteristics using a class and its objects.'
]), TDE('Definition of a Class', [
        'A class in Java is a blueprint, template, or model used to create objects. It defines the properties (attributes or fields) and behaviors (methods) that objects created from it can have.',
        'A class describes what an object contains and what it can do, but the class itself is not an individual object.',
        <>A `Student` class can define the following:<ul>
            <li>Name</li><li>Age</li><li>Student ID</li><li>Display student information</li>
        </ul></>,
        'These properties and behaviors serve as a template for creating individual student objects.'
    ], {
        ...syntax(`class ClassName {\n\n\t// Attributes or fields\n\tdataType variableName;\n\n\t// Methods\n\treturnType methodName() {\n\t\t// Statements\n\t}\n}`, [
            '**`class`** - Keyword used to declare a class.', '**`ClassName`** - Name assigned to the class.', '**`{ }`** - Curly braces that enclose the class body.', '**`dataType`** - Specifies the type of data a variable can store.',
            '**`variableName`** - Name of an attribute or field.', '**`returnType`** - Specifies the type of value a method returns, or `void` if it returns nothing.', '**`methodName`** - Name assigned to a method.', 
            '**Statements** - Instructions executed when a method is called.',
        ]), 
        ...codeExample(java(`System.out.println("Name: " + name);\n\t\tSystem.out.println("Age: " + age);`, '', `String name;\n\tint age;`, 'Student'), [
            'This code only declares a class named `Student`. It defines two attributes (`name` and `age`) and one method (`displayInfo()`).',
            'No object has been created, and the method has not been called. Therefore, the program does not display anything.'
        ])
    }
), TDE('Definition of an Object', [
    'An object in Java is an instance of a class. It is a concrete entity created from a class that contains its own data (state) and can perform actions through the methods defined by its class.',
    'An object represents an individual instance of the class.',
    <>For example, if `Student` is a class, the following can be objects:<ul>
        <li>Student 1: John, age 20</li><li>Student 2: Maria, age 19</li><li>Student 3: James, age 21</li>
    </ul></>,
    'All three objects are created from the same `Student` class, but each can have different attribute values.'
    ], {
        ...syntax(`ClassName objectName = new ClassName();`, [
            '**`ClassName`** - Specifies the class from which the object will be created.',
            '**`objectName`** - Variable used to refer to the object.',
            '**`=`** - Assignment operator that assigns the object reference to the variable.',
            '**`new`** - Keyword used to create a new object.',
            '**`ClassName()`** - Calls the class constructor to initialize the object.',
            '**`;`** - Marks the end of the Java statement.', <>The statement has three important stages:<ol>
                <li><b>Declaration:</b> Declares a reference variable.</li>
                <li><b>Instantiation:</b> Uses `new` to create an object.</li>
                <li><b>Initialization:</b> Calls the constructor to initialize the object.</li>
            </ol></>
        ]), 
        ...codeExample(java(`Student student1 = new Student();\n\n\t\tstudent1.displayInfo();`, '', `String name = "John";
\tint age = 20;\n\n\tvoid displayInfo() {\n\t\tSystem.out.println("Name: " + name);\n\t\tSystem.out.println("Age: " + age);\n\t}`), [
            '`Student` declares the class.',
            '`name` and `age` are the class attributes.',
            '`displayInfo()` displays the student\'s information.',
            '`main()` is the entry point of this standalone Java application.',
            '`new Student()` creates a new Student object.',
            '`student1` stores a reference to the newly created object.',
            '`student1.displayInfo()` calls the object\'s method.'
        ]), ...outputExample(`Name: John\nAge: 20`, 'The output displays the values assigned to the object\'s attributes.')
    }
), TDE('Attributes or Fields in Java', [
    'Attributes, also called fields or member variables, are variables declared inside a class but outside its methods and constructors. They store the data or characteristics of an object.',
    <>For example, a `Car` class may have the following attributes:<ul><li>Brand</li><li>Model</li><li>Color</li><li>Speed</li></ul></>
    ], {
        ...syntax(`dataType attributeName;`, ['**`dataType`** - Determines the kind of data the attribute stores.', '**`attributeName`** - Identifies the attribute.', '**`;`** - Terminates the declaration.']),
        ...codeExample(java(`Car car1 = new Car();\n
\t\tcar1.brand = "Toyota";\n\t\tcar1.color = "Black";\n\t\tcar1.year = 2024;\n
\t\tSystem.out.println("Brand: " + car1.brand);\n\t\tSystem.out.println("Color: " + car1.color);\n\t\tSystem.out.println("Year: " + car1.year);`, '', `String brand;\n\tString color;\n\tint year;`, 'Car'), [
        '`brand`, `color`, and `year` are attributes of the `Car` class.',
        '`new Car()` creates a Car object.',
        'The dot operator (`.`) accesses the object\'s attributes.',
        'The assignment operator (`=`) assigns values to the attributes.',
        '`System.out.println()` displays the assigned values.'
    ]), ...outputExample(`Brand: Toyota\nColor: Black\nYear: 2024`, '**Important:** Each object has its own instance fields. Changing one object\'s instance field does not automatically change the corresponding field of another object.')
    }
), {...TDE('Methods in Java', [
    'A method is a block of code that performs a specific task. Methods define the behavior or actions that an object can perform.',
    <>For example, a `Car` object may have methods such as:<ul><li>`startEngine()`</li><li>`stopEngine()`</li><li>`accelerate()`</li><li>`brake()`</li></ul></>,
    'Methods help organize code, reduce repetition, and make programs easier to maintain.'
    ], {
        ...syntax(`accessModifier returnType methodName(parameters) {\n    // Statements\n\n    return value;\n}`, [
            'For a method that does not return a value, use `void`.',
            '**`accessModifier`** - Determines where the method can be accessed.',
            '**`returnType`** - Specifies the type of value returned by the method.',
            '**`methodName`** - Identifies the method.',
            '**`parameters`** - Values accepted by the method.',
            '**`{ }`** - Encloses the method body.',
            '**`return`** - Sends a result back to the calling code.'
        ]), ...codeExample(java(`Calculator calc = new Calculator();\n
\t\tint result = calc.add(10, 5);\n
\t\tSystem.out.println("Sum: " + result);`, '', `int add(int a, int b) {\n\n\t\treturn a + b;\n\t}`, 'Calculator'), [
            '`Calculator` is the class name.',
            '`add()` is a method that accepts two integer parameters.',
            '`int` indicates that the method returns an integer.',
            '`return a + b` calculates and returns the sum.',
            '`calc` is an object of the Calculator class.',
            '`calc.add(10, 5)` calls the method and passes two arguments.',
            '`result` stores the returned value.'
        ]), ...outputExample(`Sum: 15`, 'The output is `15` because 10 + 5 = 15.')
    }), lists: [ // Types of Methods Based on Return Values
        TDE('A. Void Method', 'A void method performs an operation without returning a value.', {...codeExample(`void greet() {\n\tSystem.out.println("Hello, Java!");\n}`)}),
        TDE('B. Method with a Return Value', 'A method with a return type sends a value back to the calling code.', {...codeExample(`int getAge() {\n\treturn 20;\n}`)}),
    ]
}, {
    ...TDE('Constructors in Java', [
        'A constructor is a special member of a class used to initialize newly created objects. It is automatically called when an object is created using the `new` keyword.',
        'A constructor has the same name as its class and does not have a return type, not even `void`.'
        ], {
            ...syntax(`class ClassName {\n\tClassName() {\n\t\t// Initialization statements\n\t}\n}`, [
                '**`ClassName`** - Must have the same name as the class.',
                '**`()`** - Contains the constructor parameters, if any.',
                '**`{ }`** - Encloses the constructor body.',
                '**Initialization statements** - Assign initial values to object attributes.'
            ])
        } // Types of Constructors
    ), lists: [TDE('A. Default Constructor', 'A default constructor is the no-argument constructor automatically supplied by the Java compiler when a class declares no constructor.', {
            ...codeExample(java(`Student s1 = new Student();\n
\t\tSystem.out.println(s1.name);
\t\tSystem.out.println(s1.age);`, '', `String name;\n\tint age;`, 'Student')),
            ...outputExample(`null\n0`, [
                '`new Student()` creates a Student object.',
                'No constructor is explicitly declared, so the compiler provides a default no-argument constructor.',
                'The instance field `name` receives its default value of `null`.',
                'The instance field `age` receives its default value of `0`.'
            ]), explanation: 'Note: If you declare your own constructor, Java no longer automatically supplies this compiler-provided default constructor.'
        }
    ), TDE('B. No-Argument Constructor', 'A no-argument constructor is a constructor explicitly written by the programmer that does not accept any parameters.', {
            ...codeExample(java(`Student s1 = new Student();\n
\t\tSystem.out.println("Name: " + s1.name);
\t\tSystem.out.println("Age: " + s1.age);`, '', `String name;\n\tint age;\n\n\tStudent() {\n\t\tname = "John";\n\t\tage = 20;\n\t}`, 'Student')),
            ...outputExample(`Name: John\nAge: 20`, 'The constructor automatically executes when `new Student()` creates an object. It initializes the student\'s name to John and age to 20.')
        }
    ), TDE('C. Parameterized Constructor', 'A parameterized constructor is a constructor that accepts parameters to initialize an object with specific values when it is created.', {
            ...syntax(`ClassName(dataType parameter1, dataType parameter2) {\n\n    // Initialization statements\n}`),
            ...codeExample(java(`Student s1 = new Student("Maria", 19);\n
\t\tSystem.out.println("Name: " + s1.name);
\t\tSystem.out.println("Age: " + s1.age);`, '', `String name;\n\tint age;\n\n\tStudent(String n, int a) {\n\n\t\tname = n;\n\t\tage = a;\n\t}`, 'Student')),
            ...outputExample(`Name: Maria\nAge: 19`, [
                '`Student(String n, int a)` declares a parameterized constructor.',
                '`n` receives `"Maria"`.', '`a` receives `19`.',
                '`name = n` assigns the name to the object\'s attribute.',
                '`age = a` assigns the age to the object\'s attribute.',
                '`new Student("Maria", 19)` creates and initializes the object.'
            ])
        }
    ), {title: 'Comparison of Constructor Types', ...table(
        ['Constructor', 'Description'],
        [['Compiler-provided default', 'Automatically supplied if no constructor is declared.'],
        ['No-argument', 'Explicitly written without parameters.'],
        ['Parameterized', 'Accepts parameters to initialize an object.'],]
    )}]
}, TDE('The `this` Keyword in Java', 'The `this` keyword refers to the current object of a class. It is commonly used to distinguish instance variables from constructor or method parameters when they have the same names.', {
        ...syntax(`this.variableName = parameterName;`, [
            '**`this`** - Refers to the current object.',
            '**`.`** - Member access operator.',
            '**`variableName`** - Instance variable belonging to the current object.',
            '**`parameterName`** - Value received by the constructor or method.',
            '**`=`** - Assigns the parameter value to the instance variable.'
        ]), ...codeExample(java(`Student s1 = new Student("James", 21);\n\n\t\ts1.display();`, '', `String name;\n\tint age;\n
\tStudent(String name, int age) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\t}\n
\tvoid display() {\n\t\tSystem.out.println("Name: " + this.name);\n\t\tSystem.out.println("Age: " + this.age);\n\t}`, 'Student')), ...outputExample(`Name: James\nAge: 21`, [
            'In the constructor, both the parameters and instance variables have the same names.',
            '- `this.name` refers to the object\'s instance variable.',
            '- `name` refers to the constructor parameter.',
            '- `this.age` refers to the object\'s instance variable.',
            '- `age` refers to the constructor parameter.',
            'The `this` keyword ensures that the correct variables are accessed and assigned.'
        ])
    }
), TDE('Multiple Objects in Java', 'Multiple objects refer to two or more separate instances created from the same class. Each object has its own instance variables and can store different information.', {
        ...syntax(`ClassName object1 = new ClassName();\nClassName object2 = new ClassName();`), 
        ...codeExample(java(`Student s1 = new Student("John", 20);\n\t\tStudent s2 = new Student("Maria", 19);\n\t\tStudent s3 = new Student("James", 21);\n
\t\ts1.display();\n\t\ts2.display();\n\t\ts3.display();`, '', `String name;
\tint age;\n
\tStudent(String name, int age) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\t}\n
\tvoid display() {\n\t\tSystem.out.println(name + " - " + age);\n\t}`, 'Student')),
        ...outputExample(`John - 20\nMaria - 19\nJames - 21`, [
            '`Student` is the class.',
            '`s1`, `s2`, and `s3` are separate object reference variables.',
            'Each `new Student()` creates a different object.',
            'Each object has its own `name` and `age`.',
            'Calling `display()` on each object prints its individual information.'
        ]), explanation: 'This demonstrates how one class can be used to create multiple objects with different values.'
    }
), {...TD('Static and Instance Members', 'Java class members can be categorized as static members and instance members.'), lists: [
    TDE('A. Static Members', 'Static members belong to the class itself rather than to individual objects. A static variable is shared by all objects of that class.', {
        ...syntax(`static dataType variableName;`)
    }), TDE('B. Instance Members', 'Instance members belong to individual objects. Each object has its own copy of an instance variable.', {
        ...syntax(`dataType variableName;`), 
        ...codeExample(java(`Student s1 = new Student("John");\n\t\tStudent s2 = new Student("Maria");\n
\t\ts1.display();\n\t\ts2.display();`, '', `String name;\n\n\tstatic String school = "ABC University";\n\n\tStudent(String name) {\n\t\tthis.name = name;\n\t}\n\n\tvoid display() {\n\t\tSystem.out.println(name + " - " + school);\n\t}`, 'Student')),
        ...outputExample(`John - ABC University\nMaria - ABC University`, [
            '`name` is an instance variable, so each object has its own name.',
            '`school` is a static variable, so both objects share the same school value.',
            '`s1` and `s2` have different names but the same school.'
        ])
    })]
}, TDE('Access Modifiers in Java', [
    'Access modifiers are keywords that determine the accessibility or visibility of classes, attributes, constructors, and methods. Java has four main access levels.',
    <>Types of Access Modifiers<ul>
        <li><b>`public`:</b> Accessible from any class, subject to module and package accessibility.</li>
        <li><b>`private`:</b> Accessible only within the declaring class.</li>
        <li><b>`protected`:</b> Accessible within the same package and by subclasses, subject to inheritance access rules.</li>
        <li><b>Default (no modifier):</b> Accessible within the same package.</li>
    </ul></>
    ], {
        ...syntax(`public class Student {\n\tprivate String name;\n\n\tpublic void display() {\n\t\tSystem.out.println(name);\n\t}\n}`), 
        ...codeExample(java(`Student s1 = new Student();\n\n\t\ts1.display();`, '', `private String name = "John";\n\n\tpublic void display() {\n\t\tSystem.out.println("Name: " + name);\n\t}`, 'Student')),
        ...outputExample(`Name: John`, [
            '`private String name` prevents direct access to the name field from outside the Student class.',
            '`public void display()` allows other classes to call the display method.',
            '`s1.display()` calls the public method, which can access the private field internally.'
        ]), explanation: 'Access modifiers help implement **encapsulation**, which protects an object\'s internal data from unauthorized direct access.'
    }
), TDE('Object Reference Variables and the Dot Operator', [
    'An object reference variable is a variable that stores a reference to an object rather than the object\'s actual contents.',
    'The dot operator (`.`) is used to access accessible fields and methods through that reference.'
    ], {
        syntaxes: [codeSyntax(`objectName.attributeName;`, '', 'Accessing an attribute'), codeSyntax(`objectName.methodName();`, '', 'Calling a method')], 
        ...codeExample(java(`Car car1 = new Car();\n
\t\tSystem.out.println(car1.brand);\n
\t\tcar1.start();`, '', `String brand = "Toyota";\n\n\tvoid start() {\n\t\tSystem.out.println("Car is starting.");\n\t}`, 'Car')),
        ...outputExample(`Toyota\nCar is starting.`, [
            '`car1` is an object reference variable.', '`car1.brand` accesses the brand attribute.',
            '`car1.start()` calls the start method.', 'The dot operator connects the object reference to its accessible members.'
        ])
    }
), TDE('Complete Java Classes and Objects Example', [
    'The following program combines the major concepts discussed in this research: classes, objects, attributes, constructors, methods, and multiple objects.',
    '**Scenario:** Create a student information program that stores and displays information about two students.'
    ], {
        ...codeExample(java(`// Creating objects\n\t\tStudent student1 = new Student("John", 20, "BSIT");\n\t\tStudent student2 = new Student("Maria", 19, "BSCS");\n
\t\t// Calling methods\n\t\tstudent1.displayInfo();\n\t\tstudent2.displayInfo();`, '', `// Attributes\n\tString name;\n\tint age;\n\tString course;\n
    // Parameterized constructor\n\tStudent(String name, int age, String course) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\t\tthis.course = course;\n\t}\n
    // Method
    void displayInfo() {\n\t\tSystem.out.println("Student Name: " + name);\n\t\tSystem.out.println("Age: " + age);\n\t\tSystem.out.println("Course: " + course);
\t\tSystem.out.println("-------------------");\n\t}`, 'Student'), [
            '**`class Student`** - Declares the Student class.',
            '**`String name`** - Stores the student\'s name.',
            '**`int age`** - Stores the student\'s age.',
            '**`String course`** - Stores the student\'s course.',
            '**`Student(...)`** - Initializes each student object.',
            '**`this.name = name`** - Assigns the constructor parameter to the instance variable.',
            '**`displayInfo()`** - Displays the student\'s information.',
            '**`main()`** - Starting point of the application.',
            '**`new Student(...)`** - Creates a new Student object.',
            '**`student1` and `student2`** - Reference variables for separate objects.',
            '**`displayInfo()`** - Executes the display method for each object.'
        ]),
        ...outputExample(`Student Name: John\nAge: 20\nCourse: BSIT\n-------------------\nStudent Name: Maria\nAge: 19\nCourse: BSCS\n-------------------`, [
            'The `Student` class serves as a blueprint for creating student objects. The program creates two separate objects with different information using the same parameterized constructor.',
            'Each object stores its own attributes, while the `displayInfo()` method performs the same operation for both objects.',
            'This demonstrates the primary purpose of Java classes and objects: creating reusable structures that organize data and behavior.'
        ])
    }
), {...TD('Java Classes and Objects Cheat Sheet', 'Use this table as a quick reference when studying or writing Java programs.'), ...table(
        ['Concept', 'Syntax / Keyword', 'Purpose'],
        [['Class', '`class Student { }`', 'Defines a blueprint.'],
        ['Object', '`new Student()`', 'Creates an object.'],
        ['Attribute', '`String name;`', 'Stores object information.'],
        ['Method', '`void display() { }`', 'Defines an action.'],
        ['Constructor', '`Student() { }`', 'Initializes an object.'],
        ['Parameterized constructor', '`Student(String name) { }`', 'Initializes an object using parameters.'],
        ['`this` keyword', '`this.name = name;`', 'Refers to the current object.'],
        ['Static variable', '`static int count;`', 'Shares data across objects.'],
        ['Instance variable', '`int age;`', 'Stores individual object data.'],
        ['Public modifier', '`public`', 'Allows accessible external access.'],
        ['Private modifier', '`private`', 'Restricts access to the declaring class.'],
        ['Protected modifier', '`protected`', 'Provides package and subclass access.'],
        ['Dot operator', '`student.name`', "Accesses an object's member."],
        ['Return statement', '`return value;`', 'Returns a value from a method.'],
        ['Void', '`void display()`', 'Declares a method with no return value.'],])
}, {...TD('Difference Between Classes and Objects', 'This is one of the most important distinctions in Java.'), ...table(
        ['Class', 'Object'],
        [['A blueprint or template.', 'An instance of a class.'],
        ['Defines attributes and methods.', 'Contains actual values and uses methods.'],
        ['Declared using the `class` keyword.', 'Commonly created using the `new` keyword.'],
        ['Does not represent an individual instance.', 'Represents an individual instance.'],
        ['One class can create many objects.', 'Each object is a separate instance.'],
        ['Example: `Student`', 'Example: `student1`, `student2`'],]), lists: [{definition: <>Simple real-world analogy:
        <ul>
            <li><b>Class: House</b> (The blueprint defining the structure and features of a house.)</li>
            <li><b>Object: Actual house</b> (A constructed instance based on the blueprint.)</li>
            <li>A single blueprint can be used to construct multiple houses. Similarly, one Java class can be used to create multiple objects.</li>
        </ul></>}]
}, TD('Advantages of Using Classes and Objects', [
    '**Code Reusability** – A class can be used to create multiple objects without rewriting the same structure.',
    '**Organization** – Related data and methods are grouped together.',
    '**Encapsulation** – Data can be protected through access modifiers and controlled methods.',
    '**Maintainability** – Programs are easier to modify and update.',
    '**Modularity** – Large programs can be divided into smaller, manageable classes.',
    '**Scalability** – New objects and classes can be added as program requirements grow.'
]), links([
    '[Oracle Java Tutorials – Classes and Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/index.html?utm_source=chatgpt.com) – Covers class declarations, fields, methods, constructors, and object creation.',
    '[Oracle – Summary of Creating and Using Classes and Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/summaryclasses.html?utm_source=chatgpt.com) – Explains class structure, static and instance members, and object references.',
    '[Oracle – Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/objects.html?utm_source=chatgpt.com) – Discusses objects and how they interact through methods.',
    '[Oracle – Creating Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/objectcreation.html?utm_source=chatgpt.com) – Explains declaration, instantiation, and initialization.',
    '[Dev.java – Object-Oriented Programming](https://dev.java/learn/language/oop/classes/?utm_source=chatgpt.com) – Explains object state, behavior, and encapsulation.',
    '[Oracle – Object-Oriented Programming Concepts](https://docs.oracle.com/javase/tutorial/java/concepts/index.html?utm_source=chatgpt.com) – Introduces classes, objects, inheritance, and interfaces.'
])]
/*
## **17. Conclusion**
Java classes and objects are fundamental concepts of object-oriented programming. A class acts as a blueprint that defines the attributes and methods of its objects, while an object is an actual instance created from that class.
Through constructors, programmers can initialize objects with specific values. Through methods, objects can perform different actions. The `this` keyword helps identify the current object, while access modifiers control access to class members.
Understanding these concepts provides the foundation for more advanced Java topics, including **encapsulation, inheritance, polymorphism, and abstraction**.
**Recommended next topic:** Java's four pillars of Object-Oriented Programming (OOP), with definitions, syntax, components, examples, outputs, and explanations.
*/