import { type Components } from "../../../../components/Documentation"
import { code, codeExample, codeSyntax, java, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaInheritance: Components[] = [TDE('What is Java Inheritance?', [
    '**Java Inheritance** is one of the four fundamental principles of Object-Oriented Programming (OOP). It is a mechanism that allows one class to acquire the fields (attributes) and methods (behaviors) of another class.',
    'Inheritance allows programmers to reuse existing code, reduce code duplication, and create relationships between classes.',
    'In Java, inheritance is implemented primarily using the `extends` keyword.',
    <>Example of the concept: Consider a general class called `Animal` and two specialized classes called `Dog` and `Cat`.<ul>
        <li>`Animal` is the parent class.</li>
        <li>`Dog` and `Cat` are child classes.</li>
        <li>Both child classes can inherit common properties and behaviors from `Animal`.</li>
        <li>Each child class can also have its own unique methods and properties.</li>
    </ul></>
], {
    ...outputExample(`         Animal 
        (Parent)
    (eat() · sleep())
          / \\
         /   \\
        /     \\ 
       /       \\
      /         \\
    Dog          Cat
  (bark())     (meow())`, ['Dog and Cat inherit the common behaviors of Animal.', '**Important:** Java inheritance follows an *IS-A relationship*. For example, a Dog IS-A Animal.'])
}), {
    title: 'Important Terms and Definitions', ...table(
        ['Term', 'Definition'],
        [['Inheritance', 'Mechanism for acquiring fields and methods from another class.'],
        ['Superclass', 'The parent class from which another class inherits.'],
        ['Subclass', 'The child class that inherits from another class.'],
        ['Parent class', 'Another name for superclass.'],
        ['Child class', 'Another name for subclass.'],
        ['`extends`', 'Keyword used to inherit from a class.'],
        ['`super`', 'Keyword used to refer to the immediate parent class.'],
        ['Method overriding', 'Redefining an inherited instance method in a subclass.'],
        ['Constructor', 'Special class member used to initialize objects; constructors are not inherited.'],
        ['`final`', 'Keyword that can prevent a class from being extended or a method from being overridden.'],]
    )
}, TDSCOE(
    'Basic Java Inheritance Syntax', 'The `extends` keyword establishes an inheritance relationship between a subclass and a superclass.', 
    codeSyntax(`class ParentClass {\n\t// Fields\n\t// Methods\n}\n
class ChildClass extends ParentClass {\n\t// Additional fields\n\t// Additional methods\n}`, [
        '**`class`** - Keyword used to declare a class.',
        '**`ParentClass`** - Name of the superclass.',
        '**`{ }`** - Contains the class members.',
        '**`ChildClass`** - Name of the subclass.',
        '**`extends`** - Establishes inheritance.',
        '**Additional fields** - Properties unique to the child class.',
        '**Additional methods** - Behaviors unique to the child class.'
    ]), code(java(`Dog myDog = new Dog();\n\n\t\tmyDog.eat();\n\t\tmyDog.bark();`, `class Animal {\n\tvoid eat() {\n\t\tSystem.out.println("Animal is eating.");\n\t}\n}\n
class Dog extends Animal {\n\tvoid bark() {\n\t\tSystem.out.println("Dog is barking.");\n\t}\n}`), [
        '`Animal` is the superclass containing the `eat()` method.',
        '`Dog` extends `Animal`, so it inherits the `eat()` method.',
        '`Dog` also declares its own `bark()` method.',
        '`new Dog()` creates an object of the Dog class.',
        '`myDog.eat()` calls the inherited method.',
        '`myDog.bark()` calls the method declared in Dog.'
    ]), `Animal is eating.\nDog is barking.`, 'The example demonstrates code reuse because the Dog class can use the `eat()` method without declaring it again.'
), TDList('Types of Java Inheritance', 'Java commonly discusses five inheritance structures. Four can be implemented through class inheritance, while multiple inheritance of type is supported through interfaces rather than multiple parent classes.', [
    TDSCOE('A. Single Inheritance', 'Single inheritance occurs when one child class inherits from only one parent class.', [
            codeSyntax(`Parent Class A\n      |\n      |\nChild Class B`, '', 'Structure'),
            codeSyntax(`class A {\n\t// Parent members\n}\n\nclass B extends A {\n\t// Child members\n}`, '', 'Syntax'),
        ], code(java(`Student s = new Student();\n\n\t\ts.introduce();\n\t\ts.study();`, `class Person {\n\tvoid introduce() {\n\t\tSystem.out.println("I am a person.");\n\t}\n}\n
class Student extends Person {\n\tvoid study() {\n\t\tSystem.out.println("I am studying.");\n\t}\n}`), [
            '`Person` is the parent class.', '`Student` is the child class.',
            '`Student` inherits `introduce()` from `Person`.', '`Student` has its own `study()` method.'
        ]), `I am a person.\nI am studying.`, 'This is single inheritance because Student directly inherits from only one class.'
    ), TDSCOE('B. Multilevel Inheritance', 'Multilevel inheritance occurs when a class inherits from another child class, creating a chain of inheritance.', [
            codeSyntax(` Class A (Grandparent)
        |
        |
   Class B (Parent)
        |
        |
   Class C (Child)`, '', 'Structure'),
            codeSyntax(`class A {\n\t// Members\n}\n\nclass B extends A {\n\t// Members\n}\n\nclass C extends B {\n\t// Members\n}`, '', 'Syntax'),
        ], code(java(`Dog d = new Dog();\n\n\t\td.eat();\n\t\td.walk();\n\t\td.bark();`, `class Animal {\n\tvoid eat() {\n\t\tSystem.out.println("Animal eats.");\n\t}\n}\n
class Mammal extends Animal {\n\tvoid walk() {\n\t\tSystem.out.println("Mammal walks.");\n\t}\n}\n
class Dog extends Mammal {\n\tvoid bark() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}`), [
            '`Animal` is the grandparent class.', '`Mammal` inherits from `Animal`.', '`Dog` inherits from `Mammal`.',
            'The Dog object can access the accessible inherited methods from both its parent and grandparent.'
        ]), `Animal eats.\nMammal walks.\nDog barks.`, 'This is multilevel inheritance because the classes form a chain.'
    ), TDSCOE('C. Hierarchical Inheritance', 'Hierarchical inheritance occurs when two or more child classes inherit from the same parent class.', [
            codeSyntax(`  Parent Class A
      /    \\
     /      \\ 
    /        \\
Child B     Child C`, '', 'Structure'),
            codeSyntax(`class A {\n\t// Parent members\n}\n\nclass B extends A {\n\t// Child B members\n}\n\nclass C extends A {\n\t// Child C members\n}`, '', 'Syntax'),
        ], code(java(`Dog d = new Dog();\n\t\tCat c = new Cat();\n\n\t\td.eat();\n\t\td.bark();\n\n\t\tc.eat();\n\t\tc.meow();`, `class Animal {
\tvoid eat() {\n\t\tSystem.out.println("Animal eats.");\n\t}\n}\n
class Dog extends Animal {\n\tvoid bark() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}\n
class Cat extends Animal {\n\tvoid meow() {\n\t\tSystem.out.println("Cat meows.");\n\t}\n}`), [
            '`Animal` is the common parent class.',
            '`Dog` and `Cat` independently inherit from `Animal`.',
            'Both child classes can use the `eat()` method.',
            'Each child class has its own specialized behavior.'
        ]), `Animal eats.\nDog barks.\nAnimal eats.\nCat meows.`, 'This is hierarchical inheritance because multiple child classes share one parent class.'
    ), TDSCOE('D. Multiple Inheritance Through Interfaces', [
        'Multiple inheritance means obtaining features or contracts from more than one parent type.',
        'Java does not allow a class to extend two or more classes. However, Java supports multiple inheritance of type through interfaces.'
    ], [
            codeSyntax(`interface A {\n\tvoid methodA();\n}\n
interface B {\n\tvoid methodB();\n}\n\nclass C implements A, B {
\tpublic void methodA() {\n\t\t// Implementation\n\t}\n
\tpublic void methodB() {\n\t\t// Implementation\n\t}\n}`, '', 'Syntax'),
        ], code(java(`Machine m = new Machine();\n\n\t\tm.print();\n\t\tm.scan();`, `interface Printable {
    void print();
}\n
interface Scannable {
    void scan();
}\n
class Machine implements Printable, Scannable {
    public void print() {
        System.out.println("Printing document.");
    }\n
    public void scan() {
        System.out.println("Scanning document.");
    }
}`), [
            '`Printable` declares the `print()` method.', '`Scannable` declares the `scan()` method.', '`Machine` implements both interfaces.',
            '`Machine` provides implementations for both methods.', 'The object can execute both behaviors.'
        ]), `Printing document.\nScanning document.`, 'This demonstrates how Java allows a class to implement multiple interfaces.'
    ), TDSCOE('E. Hybrid Inheritance', [
        'Hybrid inheritance is a combination of two or more inheritance structures, such as hierarchical and multiple inheritance.',
        'Java can implement hybrid inheritance using a combination of class inheritance and interfaces.',
        'A conceptual combination of class inheritance and interface implementation.'
    ], '', code(java(`Dog d = new Dog();\n\t\tCat c = new Cat();\n\n\t\td.eat();\n\t\td.play();\n\n\t\tc.eat();\n\t\tc.play();`, `class Animal {
    void eat() {
        System.out.println("Animal eats.");
    }
}\n
interface Pet {
    void play();
}\n
class Dog extends Animal implements Pet {
    public void play() {
        System.out.println("Dog plays.");
    }
}\n
class Cat extends Animal implements Pet {
    public void play() {
        System.out.println("Cat plays.");
    }
}`), [
            '`Animal` is the superclass.',
            '`Dog` and `Cat` both extend `Animal`.',
            'Both classes implement the `Pet` interface.',
            'The example combines hierarchical inheritance with multiple interface implementation.'
        ]), `Animal eats.\nDog plays.\nAnimal eats.\nCat plays.`, '**Important distinction:** Hybrid inheritance is possible in Java through interfaces, but a class cannot extend multiple classes.'
    )
]), {
    ...TDList('The `super` Keyword in Java Inheritance', [
        'The `super` keyword refers to the immediate superclass of the current object. ',
        'It allows a subclass to access accessible superclass members and invoke superclass constructors.',
        'There are three commonly taught uses of `super`.'
    ], [
        TDSCOE(`A. Accessing the Parent Class Variable`, '', 'super.variableName;', 
            java(`Child c = new Child();\n\t\tc.display();`, `class Parent {
    String name = "Parent";
}

class Child extends Parent {
    String name = "Child";

    void display() {
        System.out.println(name);
        System.out.println(super.name);
    }
}`), 'Child\nParent', [
            '`name` accesses the variable declared in the Child class.',
            '`super.name` accesses the variable declared in the Parent class.',
            'Both variables have the same name, but `super` identifies the parent version.'
        ]), TDSCOE(`B. Calling the Parent Class Method`, '', 'super.methodName();', 
            java(`Dog d = new Dog();\n\t\td.sound();`, `class Animal {
    void sound() {
        System.out.println("Animal makes a sound.");
    }
}

class Dog extends Animal {
    void sound() {
        super.sound();
        System.out.println("Dog barks.");
    }
}`), 'Animal makes a sound.\nDog barks.', [
            '`sound()` in Dog overrides the inherited method.',
            '`super.sound()` calls the superclass implementation.',
            'The second print statement executes the Dog-specific behavior.'
        ]), TDSCOE(`C. Calling the Parent Class Constructor`, '`super()` invokes a constructor of the immediate superclass.', [
            codeSyntax(`super();`),
            codeSyntax(`super(arguments);`, '', 'Or, when the parent constructor requires arguments')
        ], 
            java(`Student s = new Student();`, `class Person {
    Person() {
        System.out.println("Person constructor.");
    }
}\n
class Student extends Person {
    Student() {
        super();
        System.out.println("Student constructor.");
    }
}`), output('Person constructor.\nStudent constructor.', [
            'A Student object is created.', 'The Student constructor invokes `super()`.',
            'The Person constructor executes first.', 'The Student constructor continues executing.',
        ]), `**Important rule:** An explicit \`super()\` constructor call must be the first statement in a constructor. If no superclass constructor is explicitly invoked, Java inserts an implicit no-argument superclass constructor call when applicable.`), 
    ])
}, TDSCOE(`Method Overriding in Java Inheritance`, [
    'Method overriding occurs when a subclass provides its own implementation of an instance method already defined in its superclass.',
    'It allows a child class to customize or change inherited behavior.'
    ], codeSyntax(`class Parent {
    void methodName() {
        // Parent implementation
    }
}

class Child extends Parent {
    @Override
    void methodName() {
        // Child implementation
    }
}`, [
        '**`Parent`** - Superclass containing the original method.',
        '**`Child extends Parent`** - Subclass inheriting the superclass.',
        '**`@Override`** - Annotation indicating that a method overrides an inherited method.',
        '**`void`** - Return type of the method.',
        '**`methodName()`** - Method being overridden.',
        '**Method body** - Contains the subclass\'s new implementation.'
    ]), 
    java(`Animal a = new Animal();
\t\tCat c = new Cat();\n
\t\ta.sound();
\t\tc.sound();`, `class Animal {
    void sound() {
        System.out.println("Animal makes a sound.");
    }
}

class Cat extends Animal {

    @Override
    void sound() {
        System.out.println("Cat meows.");
    }
}`), output('Animal makes a sound.\nCat meows.', [
    '`Animal` defines the original `sound()` method.',
    '`Cat` inherits from Animal.',
    '`Cat` overrides `sound()` with its own implementation.',
    '`a.sound()` executes the original Animal method.',
    '`c.sound()` executes the overridden Cat method.'], '**Important:** Method overriding is an important part of runtime polymorphism in Java.'
)), TDE(`Constructor and Inheritance`, 'A constructor is a special member of a class used to initialize an object. Constructors are not inherited by subclasses, but a subclass constructor can invoke a superclass constructor using `super()`.', [{
    ...syntax(`class Parent {\n\tParent() {\n\t\t// Parent constructor\n\t}\n}\n\nclass Child extends Parent {\n\tChild() {\n\t\tsuper();\n\t\t// Child constructor\n\t}\n}`), 
    ...codeExample( java(`Manager m = new Manager();`, `class Employee {\n    Employee() {\n        System.out.println("Employee created.");\n    }\n}\n\nclass Manager extends Employee {\n    Manager() {\n        System.out.println("Manager created.");\n    }\n}`)), 
    ...outputExample('Employee created.\nManager created.', [
    'When a Manager object is created, Java first executes the superclass constructor. After that, it executes the Manager constructor.',
    'Even though `super()` is not explicitly written, Java automatically inserts a no-argument superclass constructor invocation because the superclass has an accessible no-argument constructor.']),
    description: 'Constructor with Parameters', 
    ...codeExample(java(`Student s = new Student("John", 20);\n\t\ts.display();`, `class Person {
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

    void display() {
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
    }
}`)),
    ...outputExample(`Name: John\nAge: 20`, [
        '`Person(String name)` initializes the name.',
        '`Student(String name, int age)` receives two arguments.',
        '`super(name)` passes the name to the parent constructor.',
        '`this.age = age` initializes the Student\'s age.',
        '`display()` displays the inherited and child-class data.'
    ])
}]
), {
    ...TDSCOE(`Access Modifiers in Java Inheritance`, 'Access modifiers control the visibility and accessibility of class members. They determine which inherited fields and methods a subclass can access.', 
        '', java(`Child c = new Child();\n\t\tc.display();`, `class Parent {
    public String name = "John";
    protected int age = 20;
    String city = "Manila";
    private String password = "12345";
}

class Child extends Parent {
    void display() {

        System.out.println(name);
        System.out.println(age);
        System.out.println(city);

        // System.out.println(password);
    }
}`), output('John\n20\nManila', [
        '`public name` is accessible.',
        '`protected age` is accessible because Child inherits from Parent.',
        '`city` has default access and is accessible because both classes are in the same package.',
        '`private password` cannot be accessed directly from Child.'
    ]), '**Important:** A private member is not directly accessible in a subclass. The superclass can provide public or protected methods to access or modify private data.'), 
    ...table(
    [ "Modifier", "Same class", "Same package", "Subclass in another package", "Other classes"],
    [["public", "Yes", "Yes", "Yes", "Yes"],
    ["protected", "Yes", "Yes", "Yes*", "No"],
    ["Default (no modifier)", "Yes", "Yes", "No", "No"],
    ["private", "Yes", "No", "No", "No"]], '*Protected members are accessible in a subclass in another package through the applicable inheritance access rules, not through arbitrary superclass instances.', 
    'Java has four commonly discussed access levels.')
}, TDList('The `final` Keyword in Inheritance', [
    'The `final` keyword restricts modification or extension, depending on where it is used.',
    'There are three important applications.'], [
    TDSCOE(`A. Final Class`, 'A final class cannot be inherited by another class.', `final class Parent {\n    // Class members\n}`, 
        `final class Animal {
    void eat() {
        System.out.println("Animal eats.");
    }
}\n
// This would cause a compilation error:
// class Dog extends Animal { }`, 'Compilation error if Dog extends Animal.', 
        'The Animal class is declared `final`, so another class cannot extend it.'), 
        TDSCOE(`B. Final Method`, 'A final method cannot be overridden by a subclass.', `class Parent {\n    final void display() {\n        // Method implementation\n    }\n}`, 
        java(`Child c = new Child();\n\t\tc.display();`, `class Parent {
    final void display() {
        System.out.println("Parent method.");
    }
}

class Child extends Parent {
    // Cannot override display()
}`), 'Parent method.', 'The Child class inherits the final `display()` method and can use it, but cannot override it.'), 
    TDSCOE(`C. Final Variable`, 'A final variable cannot be reassigned after initialization.', `final int number = 10;`, 
        java(`Parent p = new Parent();\n\n\t\tSystem.out.println(p.number);`, `class Parent {\n\tfinal int number = 10;\n}`), 
        '10', 'The variable `number` has a fixed value of 10. Attempting to assign a different value to it causes a compilation error.'
    ), 
]), TDSCOE(`Abstract Classes and Inheritance`, [
    'An abstract class is a class declared with the `abstract` keyword. It cannot be instantiated directly and is commonly used as a superclass for related classes.',
    <>An abstract class can contain:<ul><li>Abstract methods (methods without a body).</li><li>Concrete methods (methods with a body).</li><li>Variables.</li><li>Constructors.</li></ul></>
    ], `abstract class Parent {
    abstract void methodName();

    void display() {
        // Concrete method
    }
}

class Child extends Parent {
    @Override
    void methodName() {
        // Implementation of abstract method
    }
}`, 
    java(`Rectangle r = new Rectangle();\n\n\t\tr.display();\n\t\tr.calculateArea();`, `abstract class Shape {
    abstract void calculateArea();

    void display() {
        System.out.println("Calculating shape area.");
    }
}

class Rectangle extends Shape {
    int length = 5;
    int width = 4;

    @Override
    void calculateArea() {
        int area = length * width;

        System.out.println("Area: " + area);
    }
}`), output('Calculating shape area.\nArea: 20', [
        '`Shape` is an abstract superclass.',
        '`calculateArea()` is an abstract method.',
        '`display()` is a concrete method.',
        '`Rectangle` inherits from Shape.',
        'Rectangle provides an implementation of `calculateArea()`.',
        'The Rectangle object can execute both methods.'
    ]), '**Important:** A concrete subclass must implement all inherited abstract methods unless it is also declared abstract.'
), {...TDSCOE('The `Object` Class in Java Inheritance', [
    '`Object` is the root superclass of the Java class hierarchy. Every Java class ultimately inherits from `java.lang.Object`, either directly or indirectly.',
    'Even if a programmer does not explicitly use `extends`, a class implicitly extends Object unless it has another superclass.'
    ], '', 
    java(`Student s = new Student();\n\n\t\tSystem.out.println(s.toString());`, `class Student {\n\tString name = "John";\n}`), 'Student@5acf9800', [
        '`Student` implicitly inherits from `Object`.',
        '`toString()` is an inherited method from Object.',
        'The default implementation returns a string containing the class name and an object hash-code representation.',
        'The exact output varies between executions and environments.'
    ]
), ...table(
    ["Method", "Purpose"],
    [["toString()", "Returns a string representation of an object."],
    ["equals()", "Compares objects for equality."],
    ["hashCode()", "Returns an integer hash code for an object."],
    ["getClass()", "Returns the runtime class of an object."],
    ["clone()", "Creates a field-by-field copy when cloning is supported."],
    ["notify()", "Wakes one thread waiting on an object's monitor."],
    ["notifyAll()", "Wakes all threads waiting on an object's monitor."],
    ["wait()", "Causes a thread to wait on an object's monitor."]], '', 'Common methods inherited from Object')
}, {
    ...TD('Java Inheritance Syntax Cheat Sheet', 'This is a quick reference for the most important inheritance-related syntax.'), ...table(
    ["Concept", "Syntax", "Purpose"],
    [["Class inheritance", "class B extends A {}", "B inherits from A."],
    ["Interface implementation", "class A implements B {}", "A implements interface B."],
    ["Multiple interfaces", "class C implements A, B {}", "Implements multiple interfaces."],
    ["Parent variable", "super.variable", "Accesses parent variable."],
    ["Parent method", "super.method()", "Calls parent method."],
    ["Parent constructor", "super()", "Calls parent constructor."],
    ["Method overriding", "@Override", "Marks an overridden method."],
    ["Abstract class", "abstract class A {}", "Declares an abstract class."],
    ["Abstract method", "abstract void display();", "Declares a method without a body."],
    ["Final class", "final class A {}", "Prevents inheritance."],
    ["Final method", "final void display() {}", "Prevents overriding."],
    ["Object creation", "B obj = new B();", "Creates an object of B."]])
}, TDList('Advantages and Disadvantages of Java Inheritance', '', [{
    ...TD('Advantages', 'Inheritance provides several benefits in object-oriented programming.'), ...table(
    ["Advantage", "Explanation"],
    [["Code reusability", "Child classes can reuse inherited methods and fields."],
    ["Reduced code duplication", "Common code can be written once in the parent class."],
    ["Extensibility", "Child classes can add their own methods and properties."],
    ["Method overriding", "Child classes can customize inherited behavior."],
    ["Polymorphism", "Parent references can refer to child objects, allowing runtime method dispatch."],
    ["Maintainability", "Shared functionality can be maintained in a common superclass."],
    ["Organization", "Classes can be arranged into logical hierarchies."]])
    }, {
    ...TD('Disadvantages of Java Inheritance', ''), ...table(
    ["Disadvantage", "Explanation"],
    [["Tight coupling", "Child classes depend on their parent classes."],
    ["Complex hierarchies", "Too many inheritance levels can make code difficult to understand."],
    ["Limited class inheritance", "A Java class can directly extend only one class."],
    ["Unwanted inherited behavior", "A subclass may inherit methods it does not actually need."],
    ["Changes in parent classes", "Changes to a superclass can affect its subclasses."],
    ["Reduced flexibility", "Inheritance may be unsuitable when classes do not have a genuine IS-A relationship."]],
    '**Programming principle:** Use inheritance when there is a genuine IS-A relationship. Otherwise, consider composition, where one class contains or uses an object of another class.')
    }
]), {
    ...TD('Differences Between Inheritance and Other OOP Concepts', 'These are the four fundamental principles of Object-Oriented Programming.'), ...table(
    ["Concept", "Definition", "Main purpose"],
    [["Inheritance", "One class acquires accessible members from another class.", "Code reuse"],
    ["Encapsulation", "Bundles data and methods while controlling access.", "Data protection"],
    ["Polymorphism", "Allows objects to exhibit different behaviors through a common type.", "Flexibility"],
    ["Abstraction", "Hides implementation details and exposes essential behavior.", "Simplification"]])
}, keyTakeways([
    'Inheritance allows one class to acquire accessible members from another class.',
    'The `extends` keyword is used for class inheritance.',
    'The parent class is called the superclass.',
    'The child class is called the subclass.',
    'Java supports single, multilevel, and hierarchical class inheritance.',
    'Java does not support multiple inheritance through classes.',
    'Multiple interfaces can be implemented using `implements`.',
    'The `super` keyword accesses superclass members and constructors.',
    'Method overriding allows subclasses to customize inherited methods.',
    'Constructors are not inherited.',
    'The `final` keyword can prevent class inheritance and method overriding.',
    'Abstract classes provide a foundation for specialized subclasses.',
    'All Java classes ultimately inherit from the `Object` class.'
]),links([
    '**Oracle Java Tutorials – Inheritance:** [Inheritance in Java](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html?utm_source=chatgpt.com)',
    '**Oracle – What Is Inheritance?:** [Object-Oriented Programming Concepts](https://docs.oracle.com/javase/tutorial/java/concepts/inheritance.html?utm_source=chatgpt.com)',
    '**Oracle – Summary of Inheritance:** [Inheritance Summary](https://docs.oracle.com/javase/tutorial/java/IandI/summaryinherit.html?utm_source=chatgpt.com)',
    '**Oracle – Implementing Interfaces:** [Java Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/usinginterface.html?utm_source=chatgpt.com)',
    '**Dev.java – Classes and Inheritance:** [Modern Java Learning Resources](https://dev.java/learn/language/oop/classes/?utm_source=chatgpt.com)'
])]
/*
*Note: The Oracle Java Tutorials provide foundational explanations and examples. Consult current Java documentation when working with newer language features.*
**Recommended next study topic:** Java Polymorphism, including method overloading, method overriding, compile-time polymorphism, runtime polymorphism, syntax, examples, and outputs.
*/