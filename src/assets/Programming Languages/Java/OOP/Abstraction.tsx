import { type Components } from "../../../../components/Documentation"
import { code, codeExample, codeSyntax, java, keyTakeways, links, outputExample, syntax, table, TD, TDE, TDList } from "../../../../components/Reusable"

export const JavaAbstraction: Components[] = [TD('What is Java Abstraction?', [
    '**Java Abstraction** is one of the four fundamental principles of Object-Oriented Programming (OOP). It refers to the process of **hiding implementation details and displaying only the essential features or functionalities of an object**.',
    'In simple terms, abstraction allows programmers to focus on *what an object does* rather than *how it does it*.',
    'For example, when using an ATM, a user can withdraw money by following the instructions displayed on the screen without needing to understand the internal processes that verify the account, check the balance, and process the transaction.',
    'The same concept applies to Java programming: users interact with accessible methods while the implementation details remain inside the class.',
    '**According to Oracle:** Abstraction provides a simplified representation of something potentially complex, allowing users to work with essential features without needing to understand every implementation detail.',
    <>Main purpose of abstraction<ul>
        <li>Reduces code complexity.</li><li>Hides unnecessary implementation details.</li><li>Improves code organization.</li>
        <li>Encourages code reusability.</li><li>Makes programs easier to maintain.</li><li>Establishes common structures for related classes.</li>
    </ul></>, <>Java supports abstraction primarily through two mechanisms:<ol> {/* Ways to Achieve Abstraction in Java */}
        <li>Abstract Class<ul>
        <li>Uses the `abstract` keyword to define a class that can contain abstract methods and implemented methods.</li>
        </ul></li>
        <li>Interface<ul>
        <li>Uses the `interface` keyword to define a contract that implementing classes agree to follow.</li>
        <li>Both mechanisms allow programmers to define common behaviors while leaving specific implementations to other classes.</li>
        </ul></li>
    </ol></>
]), TDList('Abstract Class', [
        'An **abstract class** is a class declared using the `abstract` keyword. It serves as a blueprint for other classes and cannot be instantiated directly.',
        <>An abstract class can contain:<ul>
            <li>Abstract methods (methods without implementation).</li>
            <li>Concrete methods (methods with implementation).</li>
            <li>Variables or fields.</li><li>Constructors.</li><li>Static methods.</li>
        </ul></>, 'An abstract class can have zero or more abstract methods. '
    ], [
        TDE('A. Abstract Class Syntax', '', {
            ...syntax(`abstract class ClassName {\n\t// Variables\n\n\t// Abstract method\n\tabstract void methodName();\n\n\t// Concrete method\n\tvoid anotherMethod() {\n\t\t// Statements\n\t}\n}`, [
            '**`abstract`** - Keyword used to declare an abstract class.',
            '**`class`** - Keyword used to declare a class.',
            '**`ClassName`** - Name of the abstract class.',
            '**`abstract void`** - Declares a method without an implementation.',
            '**`methodName()`** - Name of the abstract method.',
            '**`void`** - Indicates that the method does not return a value.',
            '**`anotherMethod()`** - Example of a concrete method.',
            '**`{ }`** - Contains the class or method body.'
            ])
        }), TDE('B. Abstract Method', 'An abstract method is a method declared without an implementation or method body. It defines what a subclass must implement.', {
            ...syntax(`abstract returnType methodName(parameters);`),
            ...codeExample(`abstract void sound();`, [
            '`abstract` declares the method as abstract.',
            '`void` specifies that it returns no value.',
            '`sound()` is the method name.',
            'The semicolon indicates that the method has no implementation.'
            ]), explanation: 'A concrete subclass must implement the inherited abstract method unless that subclass is also declared abstract.'
        }), TDE('C. Concrete Method', 'A concrete method is a method that has a complete implementation or method body.', {
            ...syntax(`returnType methodName(parameters) {\n\t// Statements\n}`),
            ...codeExample(`void eat() {\n\tSystem.out.println("Eating food...");\n}`), 
            ...outputExample(`Eating food...`),
            explanation: 'Unlike an abstract method, a concrete method contains statements inside its curly braces that determine what the method does.'
        })
    ]
), TDE('Abstract Class Example with Output', '**Scenario:** Create a program that represents different animals. All animals can eat, but each animal produces a different sound.', [{
    description: 'Using an Abstract Class',
    ...codeExample(java(`Dog dog = new Dog();\n\t\tCat cat = new Cat();\n\n\t\tdog.sound();\n\t\tdog.eat();\n\n\t\tcat.sound();\n\t\tcat.eat();`, 
        `abstract class Animal {\n\t// Abstract method\n\tabstract void sound();\n\n\t// Concrete method\n\tvoid eat() {\n\t\tSystem.out.println("Animals eat food.");\n\t}\n}\n
class Dog extends Animal {\n\t// Implementing abstract method\n\tvoid sound() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}\n
class Cat extends Animal {\n\t// Implementing abstract method\n\tvoid sound() {\n\t\tSystem.out.println("Cat meows.");\n\t}\n}`), [
    '`abstract class Animal` declares Animal as an abstract class.',
    '`abstract void sound()` declares a method without implementation.',
    '`void eat()` defines a concrete method shared by the subclasses.',
    '`class Dog extends Animal` inherits the Animal class.',
    '`class Cat extends Animal` also inherits the Animal class.',
    'Both Dog and Cat implement their own versions of `sound()`.',
    '`Dog dog = new Dog()` creates a Dog object.',
    '`Cat cat = new Cat()` creates a Cat object.',
    'Calling `sound()` produces different outputs depending on the object.',
    'Calling `eat()` executes the inherited concrete method.'
    ]), ...outputExample(`Dog barks.\nAnimals eat food.\nCat meows.\nAnimals eat food.`),
    explanation: '**Important concept:** The abstract class defines the common structure, while the subclasses provide their own implementations of the abstract behavior.'
    }, {description: 'Abstract Class with Variables and Constructors',
    ...codeExample(java(`Car car = new Car("Toyota");\n\n\t\tcar.displayBrand();\n\t\tcar.start();`, 
        `abstract class Vehicle {\n\tString brand;\n\n\tVehicle(String brand) {\n\t\tthis.brand = brand;\n\t}\n\n\tabstract void start();\n\n\tvoid displayBrand() {\n\t\tSystem.out.println("Brand: " + brand);\n\t}\n}\n
class Car extends Vehicle {\n\tCar(String brand) {\n\t\tsuper(brand);\n\t}\n\n\tvoid start() {\n\t\tSystem.out.println("Car engine started.");\n\t}\n}`), [
    '`String brand` declares a variable inside the abstract class.',
    '`Vehicle(String brand)` is the constructor.',
    '`this.brand = brand` assigns the constructor parameter to the instance variable.',
    '`abstract void start()` requires subclasses to provide an implementation.',
    '`super(brand)` calls the parent class constructor.',
    '`displayBrand()` is a concrete method inherited by Car.',
    '`start()` provides the specific behavior of the Car class.'
    ]), ...outputExample(`Brand: Toyota\nCar engine started.`),
    explanation: '**Important:** Abstract classes can have constructors even though they cannot be instantiated directly. Their constructors execute when a concrete subclass object is created.'
    }
]), TDE('Interface', [
        'An **interface** in Java is a reference type that defines a contract containing behaviors that implementing classes must provide.',
        'It is another primary mechanism for achieving abstraction.',
        'An interface is declared using the `interface` keyword. Classes use the `implements` keyword to implement an interface.',
        <>An interface:<ul>
        <li>Cannot be instantiated directly.</li><li>Can declare abstract methods.</li><li>Can contain constants.</li>
        <li>Can contain default methods.</li><li>Can contain static methods.</li><li>Can be implemented by multiple classes.</li>
        <li>Can be implemented by one class alongside other interfaces.</li>
        </ul></>,
        'Interface abstract methods are implicitly `public` and `abstract`, so these modifiers are usually omitted.'
    ], [{
        syntaxes: [
            codeSyntax(`interface InterfaceName {\n\t// Abstract method\n\tvoid methodName();\n}`, [
            '**`interface`** - Keyword used to declare an interface.',
            '**`InterfaceName`** - Name of the interface.',
            '**`void`** - Return type of the method.',
            '**`methodName()`** - Method that implementing classes must provide.',
            '**`;`** - Ends the abstract method declaration.',
            '**`{ }`** - Contains the interface members.'
            ], 'A. Interface Syntax'),
            codeSyntax(`class ClassName implements InterfaceName {\n\tpublic void methodName() {\n\t\t// Implementation\n\t}\n}`, [
            '**`class`** - Declares a class.',
            '**`ClassName`** - Name of the implementing class.',
            '**`implements`** - Keyword used to implement an interface.',
            '**`InterfaceName`** - Name of the interface being implemented.',
            '**`public void`** - Implements the interface method with public accessibility.',
            '**`{ }`** - Contains the method implementation.'
            ], 'B. Implementing an Interface'),
        ], description: 'Using an Interface: Create an interface called Animal that defines a sound method. Different animals implement the method differently.',
        ...codeExample(java(`Dog dog = new Dog();\n\t\tCat cat = new Cat();\n\n\t\tdog.sound();\n\t\tcat.sound();`, `interface Animal {\n\tvoid sound();\n}\n
class Dog implements Animal {\n\tpublic void sound() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}\n
class Cat implements Animal {\n\tpublic void sound() {\n\t\tSystem.out.println("Cat meows.");\n\t}\n}`), [
        '`interface Animal` declares an interface.',
        '`void sound()` defines the required behavior.',
        '`class Dog implements Animal` implements the Animal interface.',
        '`class Cat implements Animal` also implements the Animal interface.',
        'Both classes provide their own `sound()` implementation.',
        'The `main()` method creates objects of Dog and Cat.',
        'Calling `sound()` executes the implementation belonging to each object.'
        ]), ...outputExample(`Dog barks.\nCat meows.`,'**Important:** Interface methods that are abstract must be implemented as `public` methods because interface methods are implicitly public.')
    }, {
        description: 'One Class Implementing Multiple Interfaces: A smartphone can perform two functions: take pictures and play music.',
        ...codeExample(java(`Smartphone phone = new Smartphone();\n\n\t\tphone.takePicture();\n\t\tphone.playMusic();`, `interface Camera {\n\tvoid takePicture();\n}\n
interface MusicPlayer {\n\tvoid playMusic();\n}\n
class Smartphone implements Camera, MusicPlayer {\n\tpublic void takePicture() {\n\t\tSystem.out.println("Taking a picture.");\n\t}\t\n\tpublic void playMusic() {\n\t\tSystem.out.println("Playing music.");\n\t}\n}`), [
        '`interface Camera` defines the picture-taking behavior.',
        '`interface MusicPlayer` defines the music-playing behavior.',
        '`implements Camera, MusicPlayer` allows Smartphone to implement both interfaces.',
        '`takePicture()` implements the Camera method.',
        '`playMusic()` implements the MusicPlayer method.',
        '`phone` is an object of Smartphone that can perform both behaviors.'
        ]), ...outputExample(`Taking a picture.\nPlaying music.`, 'This demonstrates how Java supports implementing multiple interfaces in a single class.')
    }]
), {
    ...TD('Abstract Class vs. Interface', 'Although both are used to achieve abstraction, they have different characteristics.'), ...table(
    ["Feature", "Abstract Class", "Interface"],
    [["Declaration", "abstract class", "interface"],
    ["Inheritance keyword", "extends", "implements"],
    ["Instantiation", "Cannot be instantiated directly", "Cannot be instantiated directly"],
    ["Abstract methods", "Supported", "Supported"],
    ["Concrete methods", "Supported", "Supported through default, static, and other permitted method forms"],
    ["Instance variables", "Supported", "Not supported"],
    ["Constants", "Supported", "Fields are implicitly public static final"],
    ["Constructors", "Supported", "Not supported"],
    ["Multiple inheritance", "A class can extend only one class", "A class can implement multiple interfaces"],
    ["Access modifiers", "Supports different access modifiers", "Abstract interface methods are implicitly public"]], [
    <ul>When should you use each?
    <li>Use an abstract class when:<ul>
    <li>Several related classes share common properties.</li>
    <li>You want to provide common method implementations.</li>
    <li>You need instance variables or constructors.</li>
    <li>You want subclasses to inherit shared functionality.</li></ul></li>
    <li><ul>Use an interface when:
    <li>Different classes need to follow the same behavioral contract.</li>
    <li>Classes do not necessarily share a common parent class.</li>
    <li>You need a class to implement multiple behavioral contracts.</li>
    <li>You want to separate behavior from class inheritance.</li></ul></li>
    </ul>
    ])
}, {
    title: 'Important Java Abstraction Rules', ...table(["Rule", "Explanation"],
    [["1. Abstract classes cannot be instantiated.", "You cannot directly create an object using new with an abstract class."],
    ["2. Abstract classes can contain concrete methods.", "They can have methods with complete implementations."],
    ["3. Abstract classes can have zero abstract methods.", "Declaring a class abstract does not require declaring an abstract method."],
    ["4. Abstract methods have no method body.", "They end with a semicolon."],
    ["5. A class containing an abstract method must be abstract.", "A normal class cannot declare an abstract method."],
    ["6. Concrete subclasses must implement inherited abstract methods.", "Otherwise, the subclass must also be abstract."],
    ["7. Interfaces cannot be instantiated.", "They must be implemented by classes."],
    ["8. A class can implement multiple interfaces.", "Separate interface names using commas."],
    ["9. Interface abstract methods are implicitly public.", "Implementations must provide public access."],
    ["10. An abstract class can have a constructor.", "The constructor runs during subclass object creation."]])
}, TDList('Common Errors in Java Abstraction', 'Understanding common mistakes helps prevent compilation errors.', [
        TDE('A. Creating an Object from an Abstract Class', '', [{
            codeExamples: [
                code(java(`Animal animal = new Animal();`, `abstract class Animal {\n\tabstract void sound();\n}`), [
                    '**Expected result:** Compilation Error',
                    'An abstract class cannot be instantiated directly because it is incomplete and may contain methods without implementations.'
                ], 'Incorrect code'),
                code(java(`Animal animal = new Dog();\n\t\tanimal.sound();`, `abstract class Animal {\n\tabstract void sound();\n}\n
class Dog extends Animal {\n\tpublic void sound() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}`), '', 'Correct code'), 
            ], ...outputExample(`Dog barks.`, 'The object is created from the concrete Dog class, while the reference variable uses the abstract Animal type.')
        }]), TDE('B. Forgetting to Implement an Abstract Method', '', [{
            codeExamples: [
                code(`abstract class Animal {\n\tabstract void sound();\n}\n\nclass Dog extends Animal { }`, [
                    '**Expected result:** Compilation Error',
                    'Dog is a concrete class, so it must implement the inherited abstract `sound()` method.'
                ], 'Incorrect code'),
                code(`class Dog extends Animal {\n\tvoid sound() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}`, '', 'Corrected Code'),
            ],
        }]), TDE('C. Using the Wrong Access Modifier When Implementing an Interface', '', [{
            codeExamples: [
                code(java(`interface Animal {\n\tvoid sound();\n}\n\nclass Dog implements Animal {\n\tvoid sound() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}`, ``), [
                    '**Expected result:** Compilation Error',
                    'Interface abstract methods are implicitly public. The implementing method cannot reduce the visibility of the inherited method.'
                ], 'Incorrect code'),
                code(`class Dog implements Animal {\n\tpublic void sound() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}`, '', 'Correct code'),
            ]
        }]), 
    ]
), {
    ...TD('Quick Java Abstraction Cheat Sheet', 'This section summarizes the most important syntax for quick reference.'), ...table(
    ["Concept", "Syntax"],
    [["Abstract class", "abstract class Animal { }"],
    ["Abstract method", "abstract void sound();"],
    ["Concrete method", "void eat() { }"],
    ["Inherit abstract class", "class Dog extends Animal { }"],
    ["Interface", "interface Animal { }"],
    ["Interface method", "void sound();"],
    ["Implement interface", "class Dog implements Animal { }"],
    ["Multiple interfaces", "class Phone implements Camera, MusicPlayer { }"],
    ["Abstract class reference", "Animal animal = new Dog();"],
    ["Method overriding", "@Override public void sound() { }"]])
}, {
    title: 'Important keywords', ...table(
    ["Keyword", "Purpose"],
    [["abstract", "Declares an abstract class or method."],
    ["class", "Declares a class."],
    ["interface", "Declares an interface."],
    ["extends", "Inherits a class or extends an interface."],
    ["implements", "Implements an interface."],
    ["public", "Makes a member accessible from other classes, subject to Java access rules."],
    ["@Override", "Indicates that a method overrides or implements an inherited method."],
    ["new", "Creates an object of a concrete class."]])
}, {
    ...TD('Real-World Applications of Java Abstraction', 'Abstraction is commonly used in software development.'), definitions: [
    '**ATM Systems:** Users can withdraw money without knowing the internal banking processes.',
    '**Vehicle Systems:** Drivers operate a vehicle using controls without needing to understand the engine\'s internal implementation.',
    '**Smartphone Applications:** Users interact with application features without needing to understand the internal source code.',
    '**Payment Systems:** Applications can use a common payment interface while different payment providers implement their own processing mechanisms.'
    ]
}, keyTakeways([
    'Abstraction is an OOP principle that hides implementation details and exposes essential functionality.',
    'Java achieves abstraction primarily through abstract classes and interfaces.',
    'An abstract class is declared using the `abstract` keyword.',
    'An abstract class cannot be instantiated directly.',
    'An abstract method has no implementation.',
    'A concrete method contains an implementation.',
    'Concrete subclasses must implement inherited abstract methods.',
    'An interface defines a behavioral contract.',
    'The `implements` keyword allows a class to implement an interface.',
    'A class can implement multiple interfaces.',
    'Abstract classes are useful for sharing common state and behavior.',
    'Interfaces are useful for defining common behaviors across different classes.'
]), links([
    '[Oracle Java Tutorials – Abstract Methods and Classes](https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html?utm_source=chatgpt.com) — Explains abstract classes, abstract methods, and their differences from interfaces.',
    '[Oracle Java Tutorials – Defining an Interface](https://docs.oracle.com/javase/tutorial/java/IandI/interfaceDef.html?utm_source=chatgpt.com) — Explains interface syntax, declarations, and implementations.',
    '[Java Language Specification – Classes](https://docs.oracle.com/javase/specs/jls/se26/html/jls-8.html?utm_source=chatgpt.com) — Provides the formal language rules for abstract classes and methods.',
    '[Java Language Specification – Interfaces](https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-9.html?utm_source=chatgpt.com) — Provides the formal rules for Java interfaces.',
    '[Oracle Java Glossary](https://education.oracle.com/file/general/5096_Glossary%20of%20Java%20terms.pdf?utm_source=chatgpt.com#page=1) — Provides a definition of abstraction and related Java terminology.'
])]
