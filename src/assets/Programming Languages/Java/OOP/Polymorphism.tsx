import { type Components } from "../../../../components/Documentation"
import { codeExample, codeSyntax, java, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const TypeCastingReference: Components[] = [
    TDSCOE('A. Upcasting', ['Upcasting is the process of assigning a subclass object to a superclass reference.', 'It is allowed automatically in Java.'], 
        `Parent reference = new Child();`, 
        java(`Animal animal = new Dog();\n\t\tanimal.eat();`, 
        `class Animal {\n\tvoid eat() {\n\t\tSystem.out.println("Animal is eating.");\n\t}\n}\t\nclass Dog extends Animal {\n\tvoid bark() {\n\t\tSystem.out.println("Dog is barking.");\n\t}\n}`),
        output(`Animal is eating.`, [
            '`Dog` inherits from `Animal`.',
            '`new Dog()` creates a Dog object.',
            '`Animal animal` stores the Dog object using a parent reference.',
            'This assignment is called upcasting.'
        ]), 'Although the actual object is a Dog, the reference type determines which members are accessible directly. Overridden instance methods still use runtime dispatch.'
    ), TDSCOE('B. Downcasting', [
            'Downcasting is the process of converting a superclass reference into a subclass reference.',
            'Unlike upcasting, downcasting requires an explicit cast and is only safe when the referenced object is actually an instance of the target subclass.'
        ], `Child reference = (Child) parentReference;`, 
        java(`Animal animal = new Dog();\n\n\t\tDog dog = (Dog) animal;\n\n\t\tdog.bark();`, 
            `class Animal {\n\tvoid eat() {\n\t\tSystem.out.println("Animal is eating.");\n\t}\n}\n\nclass Dog extends Animal {\n\tvoid bark() {\n\t\tSystem.out.println("Dog is barking.");\n\t}\n}`),
        output(`Dog is barking.`, [
            '`Animal animal = new Dog();` performs upcasting.',
            '`(Dog) animal` converts the reference back to the Dog type.',
            '`dog.bark()` accesses the subclass-specific method.',
            'The program works because the actual object is a Dog.'
        ]), '**Important:** An invalid downcast causes a `ClassCastException` at runtime. Use `instanceof` to check the object\'s type before casting.'
    )
]

export const JavaPolymorphism: Components[] = [TD('What is Java Polymorphism?', [
    <><b>Polymorphism</b> is one of the four fundamental principles of Object-Oriented Programming (OOP). The term comes from two Greek words:<ul><li><b>Poly</b> – Many</li><li><b>Morph</b> – Forms</li></ul></>,
    'Therefore, polymorphism means **many forms**.',
    'In Java, polymorphism is the ability of a method, object, or reference variable to represent different behaviors or forms depending on the context in which it is used.',
    'It allows programmers to use a common method name or parent-class reference while performing different operations depending on the actual object or arguments involved.',
    <>Consider a person who can perform different roles:<ul><li>As a student, the person studies.</li><li>As an employee, the person works.</li><li>As an athlete, the person plays sports.</li></ul></>,
    'The same person has different roles depending on the situation.',
    'Similarly, Java polymorphism allows a common interface or method to exhibit different behaviors.',
    <>Main purpose of polymorphism:<ul>
    <li>Promotes code reusability.</li>
    <li>Improves flexibility.</li>
    <li>Reduces code duplication.</li>
    <li>Makes programs easier to maintain and extend.</li>
    <li>Allows different objects to be handled using a common reference type.</li>
    </ul></>
]), {
    ...TD(`Types of Java Polymorphism`, [
        '**1. Compile-Time Polymorphism** (Static polymorphism) - Achieved through method overloading. The compiler determines which method to call based on the arguments.',
        '**2. Runtime Polymorphism** (Dynamic polymorphism) - Achieved through method overriding. The actual object\'s class determines which overridden method executes at runtime.'
    ]), definition: 'Java commonly implements polymorphism through two mechanisms:', ...table(
    ["Compile-Time", "Runtime"],
    [["Method overloading", "Method overriding"], ["Static binding", "Dynamic binding"], ["Resolved by compiler", "Resolved during execution"], ["Same method name, different parameters", "Same method signature in parent and child classes"]]), 
    lists: [
    TDE('Compile-Time Polymorphism (Method Overloading)', [
            '**Method Overloading** is a type of polymorphism in which multiple methods within the same class have the same name but different parameter lists.',
            <>The methods can differ in:<ol><li>Number of parameters.</li><li>Data types of parameters.</li><li>Order of parameter data types.</li></ol></>,
            'The Java compiler determines which overloaded method to execute based on the arguments supplied during the method call.',
            <>Important rules of Method Overloading<ul>
            <li>Methods must have the same name.</li>
            <li>Methods must have different parameter lists.</li>
            <li>Methods may have different return types, provided their parameter lists distinguish them.</li>
            <li>Changing only the return type does not constitute valid overloading.</li>
            <li>Methods may have different access modifiers.</li>
            </ul></>
        ], [{...syntax(`class ClassName {\n\n\treturnType methodName(dataType parame1) {\n\t\t// Statement\n\t}\n
\treturnType methodName(dataType param1,\n\t\t\t\t\t\t  dataType param2) {\n\t\t// Statement\n\t}\n}`, [
        '**`class`** - Declares a Java class.',
        '**`ClassName`** - Name of the class.',
        '**`returnType`** - Type of value returned by the method.',
        '**`methodName`** - Name shared by overloaded methods.',
        '**`dataType`** - Specifies the parameter\'s data type.',
        '**`param`** - Variable that receives an argument.',
        '**`{ }`** - Contains the method implementation.'
        ]), description: 'Method Overloading by Number of Parameters', 
        ...codeExample(java(`Calculator calc = new Calculator();\n\n\t\tSystem.out.println(calc.add(5, 10));\n\t\tSystem.out.println(calc.add(5, 10, 15));`, ``, 
            `int add(int a, int b) {\n\t\treturn a + b;\n\t}\n\n\tint add(int a, int b, int c) {\n\t\treturn a + b + c;\n\t}`, 'Calculator')),
        ...outputExample(`15\n30`, [
            'The `Calculator` class contains two methods named `add()`.',
            'The first `add()` method accepts two integer parameters.',
            'The second `add()` method accepts three integer parameters.',
            '`calc.add(5, 10)` calls the first method because it receives two arguments.',
            '`calc.add(5, 10, 15)` calls the second method because it receives three arguments.',
            'Both methods perform addition but accept different numbers of arguments.'
        ]), explanation: 'This demonstrates compile-time polymorphism because the compiler selects the appropriate overloaded method.'
        }, {
            description: 'Method Overloading by Data Type', 
            ...codeExample(java(`Display obj = new Display();\n\n\t\tobj.show(100);\n\t\tobj.show("Hello Java");`, ``, 
            `void show(int number) {\n\t\tSystem.out.println("Integer: " + number);\n\t}\n\n\tvoid show(String text) {\n\t\tSystem.out.println("String: " + text);\n\t}`, 'Display')),
            ...outputExample(`Integer: 100\nString: Hello Java`, [
                'The `show()` method is declared twice.',
                'The first method accepts an `int` parameter.',
                'The second method accepts a `String` parameter.',
                '`obj.show(100)` invokes the integer version.',
                '`obj.show("Hello Java")` invokes the String version.'
            ]), explanation: 'The compiler identifies which method to execute based on the argument\'s data type.'
        }, {
            description: 'Method Overloading by Order of Parameters', 
            ...codeExample(java(`Student s = new Student();\n
\t\ts.display("John", 20);
\t\ts.display(21, "Mark");`, ``, `void display(String name, int age) {
        System.out.println(name + " - " + age);
    }\n
    void display(int age, String name) {
        System.out.println(age + " - " + name);
    }`, 'Student')),
            ...outputExample(`John - 20\n21 - Mark`, [
                <>The two methods have the same name and number of parameters, but their parameter order is different.<ul>
                    <li>First method: `String, int`</li><li>Second method: `int, String`</li>
                </ul></>,
                'Java identifies the correct method based on the order and types of the arguments.'
            ]), 
        }, {
            description: 'Invalid example',
            ...codeExample(`int calculate(int a) {\n    return a;\n}\ndouble calculate(int a) {\n    return a * 2.0;\n}`, 
                'This produces a compilation error because the methods have identical parameter lists. Changing only the return type is insufficient.')
        }]
    ), TDE('Runtime Polymorphism (Method Overriding)', [
            '**Method Overriding** is a type of polymorphism in which a subclass provides its own implementation of a method already defined in its superclass.',
            'The overridden method has the same name and compatible method signature as the inherited method.',
            'When the method is called through a superclass reference, Java determines which implementation to execute based on the actual object being referenced at runtime.',
            <>Important rules of Method Overriding<ul>
                <li>The subclass must inherit from a superclass or implement an interface.</li>
                <li>The overriding method must have the same method name and parameter types.</li>
                <li>The return type must be the same or a compatible covariant return type.</li>
                <li>The overriding method cannot have a more restrictive access modifier.</li>
                <li>`private` methods cannot be overridden.</li>
                <li>`final` methods cannot be overridden.</li>
                <li>`static` methods are hidden rather than overridden.</li>
                <li>The `@Override` annotation is recommended because it helps identify incorrect overriding declarations.</li>
            </ul></>
        ], [{
            ...syntax(`class Parent {\n\tvoid methodName() {\n\t\t// Parent implementation\n\t}\n}\n
class Child extends Parent {\n\t@Override\n\tvoid methodName() {\n\t\t// Child implementation\n\t}\n}`, [
            '**`Parent`** - Superclass or parent class.',
            '**`Child`** - Subclass or child class.',
            '**`extends`** - Establishes inheritance between classes.',
            '**`@Override`** - Annotation indicating that a method overrides an inherited method.',
            '**`methodName()`** - Method being overridden.',
            '**`void`** - Indicates that the method does not return a value.',
            '**`{ }`** - Contains the method implementation.'
            ]), description: 'Method Overriding Using Inheritance', 
            ...codeExample(java(`Dog dog = new Dog();\n\t\tdog.makeSound();`, `class Animal {\n\tvoid makeSound() {\n\t\tSystem.out.println("Animal makes a sound.");\n\t}\n}\n
class Dog extends Animal {\n\t@Override\n\tvoid makeSound() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}`)),
            ...outputExample(`Dog barks.`, [
                '`Animal` is the parent class.',
                '`Dog` inherits from `Animal` using `extends`.',
                'The parent class defines the `makeSound()` method.',
                'The child class overrides `makeSound()` with its own implementation.',
                'A `Dog` object is created.',
                'Calling `dog.makeSound()` executes the overridden method in the `Dog` class.'
            ]), explanation: 'The child class provides its own behavior instead of using the parent\'s implementation.'
        }, {description: 'Runtime Polymorphism Using a Parent Reference', 
            ...codeExample(java(`Animal animal;\n
\t\tanimal = new Dog();
\t\tanimal.makeSound();\n
\t\tanimal = new Cat();
\t\tanimal.makeSound();`, `class Animal {\n\tvoid makeSound() {\n\t\tSystem.out.println("Animal makes a sound.");\n\t}\n}\n
class Dog extends Animal {\n\t@Override\n\tvoid makeSound() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}\n
class Cat extends Animal {\n\t@Override\n\tvoid makeSound() {\n\t\tSystem.out.println("Cat meows.");\n\t}\n}`), 'This example demonstrates the most important feature of runtime polymorphism.'),
            ...outputExample(`Dog barks.\nCat meows.`, [
                '`Animal` is the superclass.',
                '`Dog` and `Cat` are subclasses of `Animal`.',
                'Both subclasses override the `makeSound()` method.',
                '`Animal animal;` declares a reference variable of type `Animal`.',
                '`animal = new Dog();` makes the reference point to a Dog object.',
                '`animal.makeSound();` executes the Dog implementation.',
                '`animal = new Cat();` makes the same reference point to a Cat object.',
                '`animal.makeSound();` now executes the Cat implementation.'
            ]), explanation: '**Important concept:** The reference variable remains of type `Animal`, but the executed method changes depending on the actual object. This is called **Dynamic Method Dispatch**.'
        }, {description: 'Runtime Polymorphism Using Multiple Subclasses', 
            ...codeExample(java(`Shape shape;\n\n\t\tshape = new Circle();\n\t\tshape.draw();\n\n\t\tshape = new Rectangle();\n\t\tshape.draw();\n\n\t\tshape = new Triangle();\n\t\tshape.draw();`, 
            `class Shape {\n\tvoid draw() {\n\t\tSystem.out.println("Drawing a shape.");\n\t}\n}\n
class Circle extends Shape {\n\t@Override\n\tvoid draw() {\n\t\tSystem.out.println("Drawing a circle.");\n\t}\n}\n
class Rectangle extends Shape {\n\t@Override\n\tvoid draw() {\n\t\tSystem.out.println("Drawing a rectangle.");\n\t}\n}\n
class Triangle extends Shape {\n\t@Override\n\tvoid draw() {\n\t\tSystem.out.println("Drawing a triangle.");\n\t}\n}`)),
            ...outputExample(`Drawing a circle.\nDrawing a rectangle.\nDrawing a triangle.`, [
                '`Shape` is the superclass.',
                '`Circle`, `Rectangle`, and `Triangle` inherit from `Shape`.',
                'Each subclass provides its own implementation of `draw()`.',
                'The same reference variable, `shape`, refers to different objects.',
                'Each method call executes the implementation corresponding to the actual object.'
            ]), explanation: 'This makes the program flexible because new shape classes can be introduced without changing the general way the objects are handled.'
        }]
    )
]}, TDSCOE('Dynamic Method Dispatch', [
        '**Dynamic Method Dispatch** is the mechanism Java uses to determine which overridden method should execute at runtime.',
        'It occurs when a superclass reference variable refers to a subclass object and invokes an overridden instance method.'
    ], codeSyntax(`Parent reference;\n\nreference = new Child();\n\nreference.methodName();`, [
        '**`Parent`** - Declared reference type.',
        '**`reference`** - Reference variable.',
        '**`new Child()`** - Creates a child-class object.',
        '**`methodName()`** - Calls the overridden method.',
        '**Runtime** - Determines the implementation based on the actual object.'
    ]), java(`Vehicle vehicle;\n\n\t\tvehicle = new Car();\n\t\tvehicle.start();\n\n\t\tvehicle = new Motorcycle();\n\t\tvehicle.start();`, 
        `class Vehicle {\n\tvoid start() {\n\t\tSystem.out.println("Vehicle is starting.");\n\t}\n}\n
class Car extends Vehicle {\n\t@Override\n\tvoid start() {\n\t\tSystem.out.println("Car starts with a key.");\n\t}\n\n
class Motorcycle extends Vehicle {\n\t@Override\n\tvoid start() {\n\t\tSystem.out.println("Motorcycle starts with a button.");\n\t}\n}`),
    output(`Car starts with a key.\nMotorcycle starts with a button.`, [
        'The `vehicle` reference is declared using the `Vehicle` class. However, it refers to different subclass objects.',
        <>Java determines which overridden `start()` implementation to execute when the method is called.<ul>
        <li>If the object is `Car`, the Car method executes.</li>
        <li>If the object is `Motorcycle`, the Motorcycle method executes.</li>
        </ul></>,
        'This is why runtime polymorphism is also called dynamic binding or late binding.'
    ])
), TDSCOE('Polymorphism Using Interfaces', [
        'An **interface** is a reference type in Java that defines a contract that implementing classes must follow.',
        'Polymorphism can be achieved when multiple classes implement the same interface and provide their own implementations of its methods.',
        'A variable declared using an interface type can refer to objects of different implementing classes.'
    ], codeSyntax(`interface InterfaceName {\n\tvoid methodName();\n}\n\nclass ClassName implements InterfaceName {\n\t@Override\n\tpublic void methodName() {\n\t\t// Implementation\n\t}\n}`, [
        '**`interface`** - Declares an interface.',
        '**`InterfaceName`** - Name of the interface.',
        '**`void`** - Return type of the method.',
        '**`methodName()`** - Method declared in the interface.',
        '**`class`** - Declares a class.',
        '**`implements`** - Indicates that a class implements an interface.',
        '**`public`** - Provides the required public implementation.',
        '**`@Override`** - Indicates implementation of the interface method.'
    ]), java(
        `Payment payment;\n\n\t\tpayment = new Cash();\n\t\tpayment.pay();\n\n\t\tpayment = new Card();\n\t\tpayment.pay();`, 
        `interface Payment {\n\tvoid pay();\n}\n\nclass Cash implements Payment {\n\t@Override\n\tpublic void pay() {\n\t\tSystem.out.println("Payment using cash.");\n\t}\n}\n
class Card implements Payment {\n\t@Override\n\tpublic void pay() {\n\t\tSystem.out.println("Payment using card.");\n\t}\n}`),
    output(`Payment using cash.\nPayment using card.`, [
        '`Payment` defines the `pay()` method.',
        '`Cash` implements the `Payment` interface.',
        '`Card` also implements the `Payment` interface.',
        'Both classes provide their own implementation of `pay()`.',
        'The `payment` variable uses the interface as its reference type.',
        'The same reference can point to different implementing objects.',
        'Java executes the appropriate implementation based on the actual object.'
    ]), '**Key point:** Interfaces allow unrelated classes to share a common reference type and provide different behaviors.'
), TDSCOE('Polymorphism Using Abstract Classes', [
        'An **abstract class** is a class declared using the `abstract` keyword. It cannot be instantiated directly and can contain both abstract methods (methods without implementation) and concrete methods (methods with implementation).',
        'Polymorphism occurs when subclasses extend an abstract class and provide their own implementations of its abstract methods.'
    ], codeSyntax(`abstract class Parent {\n\tabstract void methodName();\n}\n\nclass Child extends Parent {\n\t@Override\n\tvoid methodName() {\n\t\t// Implementation\n\t}\n}`, [
        '**`abstract`** - Declares an abstract class or method.',
        '**`Parent`** - Abstract superclass.',
        '**`abstract void`** - Declares a method without a body.',
        '**`extends`** - Establishes inheritance.',
        '**`Child`** - Subclass that inherits the abstract class.',
        '**`@Override`** - Indicates an overridden method.'
    ]), java(`Employee employee;\n\n\t\temployee = new Teacher();\n\t\temployee.work();\n\n\t\temployee = new Programmer();\n\t\temployee.work();`, 
        `abstract class Employee {\n\tabstract void work();\n}\n\nclass Teacher extends Employee {\n\t@Override\n\tvoid work() {\n\t\tSystem.out.println("Teacher is teaching.");\n\t}\n}\n
class Programmer extends Employee {\n\t@Override\n\tvoid work() {\n\t\tSystem.out.println("Programmer is coding.");\n\t}\n}`),
    output(`Teacher is teaching.\nProgrammer is coding.`, [
        '`Employee` is an abstract class.',
        '`work()` is an abstract method without an implementation.',
        '`Teacher` and `Programmer` inherit from `Employee`.',
        'Both subclasses implement the `work()` method differently.',
        'The `employee` reference can refer to either subclass object.',
        'The appropriate implementation executes at runtime.'
    ])
), TDList('Upcasting and Downcasting in Polymorphism', 'These concepts are related to inheritance and are useful when working with polymorphic references.', TypeCastingReference), {
    title: 'Comparison of Java Polymorphism Concepts', ...table(
    ["Concept", "Method Overloading", "Method Overriding"],
    [["Type", "Compile-time", "Runtime"],
    ["Also called", "Static polymorphism", "Dynamic polymorphism"],
    ["Method name", "Same", "Same"],
    ["Parameters", "Different", "Same signature"],
    ["Inheritance", "Not required", "Required for class overriding"],
    ["Return type", "May differ if parameters differ", "Must be compatible"],
    ["Binding", "Static binding", "Dynamic binding"],
    ["Main purpose", "Multiple ways to call a method", "Different implementations of a method"]])
}, {
    title: 'Java Polymorphism Cheat Sheet – Quick Syntax Reference', ...table(
    ["Concept", "Syntax"],
    [["Method overloading", "void display(int a)"],
    ["Overloading with different types", "void display(String a)"],
    ["Overloading with different parameters", "void display(int a, int b)"],
    ["Method overriding", "@Override void display()"],
    ["Inheritance", "class Child extends Parent"],
    ["Runtime polymorphism", "Parent obj = new Child()"],
    ["Dynamic method dispatch", "obj.display()"],
    ["Interface", "interface MyInterface { }"],
    ["Implementing an interface", "class A implements MyInterface"],
    ["Abstract class", "abstract class Parent { }"],
    ["Abstract method", "abstract void display();"],
    ["Upcasting", "Parent obj = new Child()"],
    ["Downcasting", "Child obj = (Child) parentObj"],
    ["Type checking", "obj instanceof Child"]])
}, TDList('Advantages and Disadvantages of Polymorphism', '', [
    TD('Advantages', [
    '**Code Reusability** – Common code can work with multiple object types.',
    '**Flexibility** – A single reference can represent different subclass objects.',
    '**Maintainability** – Different implementations can be modified independently.',
    '**Extensibility** – New subclasses can be added without rewriting existing general-purpose code.',
    '**Reduced Code Duplication** – Common behavior can be defined in parent classes or interfaces.'
    ]), TD('Disadvantages', [
    '**Complexity** – Understanding method execution can be difficult when multiple classes override the same method.',
    '**Debugging Difficulty** – Runtime method selection may make it harder to trace program execution.',
    '**Type Restrictions** – A parent reference cannot directly access subclass-specific methods without an appropriate type check and cast.',
    '**Potential Runtime Errors** – Incorrect downcasting can cause a `ClassCastException`.'
    ])
]), TDSCOE('Complete Java Polymorphism Example', 'This final example combines method overloading, method overriding, and runtime polymorphism.', '',
    java(`// Runtime polymorphism\n\t\tAnimal animal;\n\n\t\tanimal = new Dog();\n\t\tanimal.sound();\n\n\t\tanimal = new Cat();\n\t\tanimal.sound();\n
\t\t// Compile-time polymorphism\n\t\tanimal.eat("fish");\n\t\tanimal.eat("meat", 2);`, 
        `class Animal {
\tvoid sound() {\n\t\tSystem.out.println("Animal makes a sound.");\n\t}\n
\tvoid eat(String food) {\n\t\tSystem.out.println("Animal eats " + food);\n\t}\n
\tvoid eat(String food, int quantity) {\n\t\tSystem.out.println("Animal eats " + quantity + " " + food);\n\t}\n}\n
class Dog extends Animal {\n\t@Override\n\tvoid sound() {\n\t\tSystem.out.println("Dog barks.");\n\t}\n}\n
class Cat extends Animal {\n\t@Override\n\tvoid sound() {\n\t\tSystem.out.println("Cat meows.");\n\t}\n}`), 
    output(`Dog barks.\nCat meows.\nAnimal eats fish\nAnimal eats 2 meat`, [
        '**`Animal animal` ** - Declares a parent-class reference.',
        '**`new Dog()`** - Creates a Dog object.',
        '**`animal.sound()`** - Executes the Dog\'s overridden method.',
        '**`new Cat()`** - Creates a Cat object.',
        '**`animal.sound()`** - Executes the Cat\'s overridden method.',
        '**`eat("fish")`** - Calls the one-parameter overloaded method.',
        '**`eat("meat", 2)`** - Calls the two-parameter overloaded method.'
    ]), <>This example demonstrates two forms of polymorphism:<ul>
        <li><b>Runtime polymorphism:</b> The `sound()` method behaves differently depending on the actual object.</li>
        <li><b>Compile-time polymorphism:</b> The `eat()` method is selected based on the number and types of arguments.</li>
    </ul></>
), keyTakeways([
    'Polymorphism means many forms.',
    'It is one of the four fundamental principles of OOP.',
    'Java supports compile-time and runtime polymorphism.',
    'Method overloading implements compile-time polymorphism.',
    'Method overriding implements runtime polymorphism.',
    'Method overloading uses the same method name with different parameter lists.',
    'Method overriding allows subclasses to provide their own implementations of inherited methods.',
    'Dynamic Method Dispatch determines which overridden method executes at runtime.',
    'Interfaces and abstract classes support polymorphic programming.',
    'Upcasting assigns a subclass object to a superclass reference.',
    'Downcasting converts a superclass reference to a subclass reference.',
    'Polymorphism improves flexibility, extensibility, and code reusability.'
]), links([
    '[Java Language Specification – Method Overloading](https://docs.oracle.com/en/java/javase/26/docs/specs/jls26.pdf?utm_source=chatgpt.com#page=330) – Official Java rules for overloaded methods.',
    '[Java Language Specification – Interfaces](https://docs.oracle.com/en/java/javase/26/docs/specs/jls26.pdf?utm_source=chatgpt.com#page=386) – Interface declarations and polymorphic behavior.',
    '[freeCodeCamp – Polymorphism in Java](https://www.freecodecamp.org/news/polymorphism-in-java-tutorial-with-object-oriented-programming-example-code?utm_source=chatgpt.com) – Practical explanations and examples of overriding.',
    '[Java Polymorphism – Learning Curriculum](https://github.com/learn-co-curriculum/java-polymorphism?utm_source=chatgpt.com) – Compile-time and runtime polymorphism examples.',
    '[Object-Oriented Programming with Java – Polymorphism](https://sercankulcu.github.io/files/java/notes/Chapter_04_04_Polymorphism_Lecture_Notes.html?utm_source=chatgpt.com) – Additional explanations of dynamic method dispatch.'
])]
