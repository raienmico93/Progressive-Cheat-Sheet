import { type Components } from "../../../../components/Documentation"
import { code, codeExample, codeSyntax, java, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaSealedTypes: Components[] = [TDE('What are Java Sealed Types?', [
    '**Java Sealed Types** are classes and interfaces that restrict which other classes or interfaces are allowed to extend or implement them.',
    'They provide developers with greater control over inheritance by explicitly specifying which types are permitted to become subclasses or subinterfaces.',
    'Sealed classes and interfaces were introduced as a permanent feature in **Java 17**, through JEP 409.',
    <>Main purpose:<ul>
        <li>Control class inheritance.</li>
        <li>Restrict which classes can extend a parent class.</li>
        <li>Restrict which classes can implement an interface.</li>
        <li>Create more predictable class hierarchies.</li>
        <li>Improve code organization and maintainability.</li>
        <li>Support exhaustive pattern matching when used with suitable switch constructs.</li>
    </ul></>, // Simple explanation
    'Normally, a Java class can be extended by other classes, provided the class is accessible and not declared `final`.',
    'With sealed classes, the developer explicitly identifies which classes are allowed to inherit from the parent class.',
    'For example, a `Vehicle` class may permit only `Car`, `Motorcycle`, and `Truck` to extend it.'
], {
    ...outputExample(`+--------------------------------------------------+
|                     Vehicle                      |
|                 [sealed class]                   |
+--------------------------------------------------+
                         |
                         v
               Permitted subclasses
                         |
      +------------------+-------------------+
      |                  |                   |
      v                  v                   v
+-----------+      +------------+      +- ---------+
|    Car    |      | Motorcycle |      |   Truck   |
|  [final]  |      |  [final]   |      |  [final]  |
+-----------+      +------------+      +- ---------+`, 'Only the three permitted classes can directly extend Vehicle.')
}), {
    ...TD('Java Sealed Types Keywords', 'Java uses three important keywords to control inheritance in sealed type hierarchies.'), ...table(
    ['Keyword', 'Definition', 'Purpose'],
    [['`sealed`', 'Declares a restricted class or interface.', 'Limits permitted subclasses or subinterfaces.'],
    ['`permits`', 'Specifies the allowed direct subclasses or subinterfaces.', 'Identifies which types may inherit or implement the sealed type.'],
    ['`final`', 'Prevents a class from being extended further.', 'Ends inheritance at that class.'],
    ['`non-sealed`', 'Removes the inheritance restriction for a permitted subclass.', 'Allows further unrestricted inheritance.']],
    '**Important:** Every direct subclass of a sealed class must explicitly declare one of three inheritance modifiers: `final`, `sealed`, or `non-sealed`.')
}, TDSCOE('Syntax of Java Sealed Classes', 'A sealed class is a class that restricts which classes are allowed to directly inherit from it.', 
    codeSyntax(`public sealed class ParentClass permits ChildClass1, ChildClass2, ChildClass3 {\n    // Fields and methods\n}`, [
        '**`public`** - Access modifier that makes the class accessible from other packages, subject to module accessibility.',
        '**`sealed`** - Declares the class as a sealed class.',
        '**`class`** - Declares a Java class.',
        '**`ParentClass`** - Name of the parent class.',
        '**`permits`** - Specifies the permitted direct subclasses.',
        '**`ChildClass1`** - First permitted subclass.',
        '**`ChildClass2`** - Second permitted subclass.',
        '**`ChildClass3`** - Third permitted subclass.',
        '**`{ }`** - Contains the class body, including fields and methods.'
    ]), [ // Basic sealed class
        code(`public sealed class Vehicle\n\tpermits Car, Motorcycle {\n\n\tpublic void start() {\n\t\tSystem.out.println("Vehicle started.");\n\t}\n}`, '', 'Vehicle.java'),
        code(`public final class Car extends Vehicle { }`, '', 'Car.java'),
        code(`public final class Motorcycle extends Vehicle { }`, '', 'Motorcycle.java'),
        code(java(`Vehicle car = new Car();\n\t\tVehicle motorcycle = new Motorcycle();\n\n\t\tcar.start();\n\t\tmotorcycle.start();`), '', 'Main.java'),
    ], output(`Vehicle started.\nVehicle started.`, [
        '`Vehicle` is declared as a sealed class.',
        '`permits Car, Motorcycle` allows only `Car` and `Motorcycle` to directly extend `Vehicle`.',
        '`Car` and `Motorcycle` use the `final` keyword, preventing further inheritance.',
        'Both objects are assigned to variables of type `Vehicle`.',
        'Calling `start()` executes the inherited method from `Vehicle`.'
    ]), '**Important:** If another class attempts to extend `Vehicle` without being listed in its permitted subclasses, the Java compiler produces an error.'
), TDSCOE('Syntax of Java Sealed Interfaces', [
    'A sealed interface is an interface that restricts which classes can implement it and which interfaces can extend it.',
    'Unlike an ordinary interface, which is generally open to implementation by other accessible classes, a sealed interface defines an explicit set of permitted direct implementations and extensions.'
    ], codeSyntax(`public sealed interface InterfaceName permits Class1, Class2, Class3 {\n    // Abstract methods\n}`, [ // Basic sealed interface
        '**`public`** - Makes the interface accessible outside its package, subject to module accessibility.',
        '**`sealed`** - Declares the interface as sealed.',
        '**`interface`** - Declares an interface.',
        '**`InterfaceName`** - Name of the interface.',
        '**`permits`** - Specifies permitted direct implementations or extensions.',
        '**`Class1`** - First permitted implementing class or extending interface.',
        '**`Class2`** - Second permitted implementing class or extending interface.',
        '**`Class3`** - Third permitted implementing class or extending interface.',
        '**`{ }`** - Contains interface members, such as method declarations.'
    ]), [
        code(`public sealed interface Payment permits Cash, Card {\n\tvoid process();\n}`, '', 'Payment.java'),
        code(`public final class Cash implements Payment {\n\tpublic void process() {\n\t\tSystem.out.println("Cash payment processed.");\n\t}\n}`, '', 'Cash.java'),
        code(`public final class Card implements Payment {\n\tpublic void process() {\n\t\tSystem.out.println("Card payment processed.");\n\t}\n}`, '', 'Card.java'),
        code(java(`Payment payment1 = new Cash();\n\t\tPayment payment2 = new Card();\n\n\t\tpayment1.process();\n\t\tpayment2.process();`), '', 'Main.java'),
    ], output(`Cash payment processed.\nCard payment processed.`, [
        '`Payment` is declared as a sealed interface.',
        '`permits Cash, Card` restricts direct implementations to those two classes.',
        'Both classes implement `Payment`.',
        'Both classes declare themselves `final`.',
        'The `process()` method is implemented differently in each class.',
        'The program demonstrates polymorphism through the `Payment` interface.'
    ]), '**Key difference:** A sealed class uses `extends` for class inheritance, while a sealed interface can be implemented using `implements` or extended using `extends`.'
), TDList('Three Types of Permitted Subclasses', ['One of the most important rules of Java Sealed Types is that every direct permitted subclass must choose how inheritance will continue.', 'There are three possible modifiers:'], [
    TDSCOE('A. `final` – Prevent Further Inheritance', 'The `final` keyword prevents a class from being extended by another class.', 
        `public final class ChildClass extends ParentClass {\n\t// Class body\n}`, 
        java(`Animal animal = new Dog();\n\n\t\tSystem.out.println("Dog is an Animal.");`, `sealed class Animal permits Dog { }\n\nfinal class Dog extends Animal { }`),
        `Dog is an Animal.`, [
            '`Animal` is a sealed class.',
            '`Dog` is a permitted subclass.',
            '`final` prevents another class from extending `Dog`.',
            'Therefore, the inheritance hierarchy ends at `Dog`.'
        ]
    ), TDSCOE('B. `non-sealed` – Allow Further Inheritance', 'The `non-sealed` keyword removes the inheritance restriction from a permitted subclass, allowing other classes to extend it freely.', 
        `public non-sealed class ChildClass extends ParentClass {\n\t// Class body\n}`, 
        java(`Animal animal = new GoldenRetriever();\n\n\t\tSystem.out.println("Golden Retriever is an Animal.");`, `sealed class Animal permits Dog { }\n\nnon-sealed class Dog extends Animal { }\n\nclass GoldenRetriever extends Dog { }`),
        output(`Golden Retriever is an Animal.`, [
            '`Animal` restricts its direct subclasses to `Dog`.',
            '`Dog` is declared `non-sealed`, allowing unrestricted inheritance.',
            '`GoldenRetriever` extends `Dog`.',
            '`GoldenRetriever` is indirectly a subclass of `Animal`.'
        ]), '**Important:** `GoldenRetriever` does not need to appear in the `permits` clause because it directly extends `Dog`, not `Animal`.'
    ), TDSCOE('C. `sealed` – Continue Restricted Inheritance', 'The `sealed` keyword allows a permitted subclass to maintain inheritance restrictions by specifying its own permitted subclasses.', 
        `public sealed class ChildClass\n\textends ParentClass\n\tpermits GrandchildClass1, GrandchildClass2 {\n\t// Class body\n}`, 
        java(`Animal animal = new Puppy();\n\n\t\tSystem.out.println("Puppy is an Animal.");`, `sealed class Animal permits Dog { }\n\nsealed class Dog extends Animal permits Puppy { }\n\nfinal class Puppy extends Dog { }`),
        `Puppy is an Animal.`, [
            '`Animal` permits only `Dog`.',
            '`Dog` is also sealed and permits only `Puppy`.',
            '`Puppy` is final, so inheritance stops there.',
            'This creates a controlled, multi-level inheritance hierarchy.'
        ]
    ), {title: 'Comparison of the three modifiers', ...table(
    ['Modifier', 'Allows inheritance?', 'Restricts further subclasses?'],
    [['`final`', 'No', 'Yes, completely'],
    ['`non-sealed`', 'Yes', 'No'],
    ['`sealed`', 'Yes', 'Yes, through another `permits` clause']], [ // Inheritance behavior
        '**final:** Inheritance stops',
        '**non-sealed:** Open inheritance',
        '**sealed:** Restricted inheritance'
    ])}
]), TDSCOE('Omitting the `permits` Clause', [
    'Java allows developers to omit the `permits` clause if all permitted subclasses or subinterfaces are declared in the same source file as the sealed type.',
    'The compiler can determine the permitted types from the declarations in that file.'], 
    `public sealed class ParentClass { }\n\nfinal class ChildClass1 extends ParentClass { }\n\nfinal class ChildClass2 extends ParentClass { }`, 
    java(`Shape shape1 = new Circle();\n\t\tShape shape2 = new Square();\n\n\t\tSystem.out.println("Circle created.");\n\t\tSystem.out.println("Square created.");`, 
        `sealed class Shape { }\n\nfinal class Circle extends Shape { }\n\nfinal class Square extends Shape { }`),
    `Circle created.\nSquare created.`, [
        '`Shape` is sealed.',
        '`Circle` and `Square` are declared in the same source file.',
        'Java automatically recognizes them as the permitted direct subclasses.',
        'Therefore, an explicit `permits` clause is unnecessary.'
    ]
), {
    ...TD('Rules and Restrictions of Java Sealed Types', 'Java imposes specific rules to maintain a valid sealed inheritance hierarchy.'),
    ...table(
    ['Rule', 'Explanation'],
    [['Permitted subclasses must be accessible.', 'The compiler must be able to access the permitted types.'],
    ['Direct inheritance must be specified.', 'A permitted class must directly extend the sealed class.'],
    ['Direct implementations must be specified.', 'A class directly implementing a sealed interface must be permitted.'],
    ['Same module or package requirement.', 'In a named module, permitted types must belong to the same module. In an unnamed module, they must belong to the same package.'],
    ['A permitted subclass must choose an inheritance modifier.', 'It must be `final`, `sealed`, or `non-sealed`.'],
    ['`permits` requires `sealed`.', 'You cannot use a `permits` clause on an ordinary non-sealed class or interface.']]),
    lists: [{examples: [{
        description: 'Example of an invalid sealed class',
        codeExamples: [
            code(`sealed class Animal permits Dog { }\n\nclass Dog extends Animal { }`, [
                'Output: Compilation error',
                '`Dog` extends a sealed class but does not declare itself as `final`, `sealed`, or `non-sealed`.'
            ]), code(`final class Dog extends Animal { }`, '', 'A valid implementation would be')
        ]
    }, {
        description: 'Another invalid example',
        ...codeExample(`sealed class Animal permits Dog { }\n\nfinal class Dog extends Animal { }\n\nclass Cat extends Animal { }`, '', ''), 
        ...outputExample(`Compilation error`, '`Cat` is not listed in the `permits` clause. Therefore, it cannot directly extend `Animal`.')
    }]}]
}, TDE('Checking Whether a Class Is Sealed', [
    'Java provides the `isSealed()` method through the `java.lang.Class` API.',
    '`isSealed()` determines whether a class or interface is declared as sealed.' 
    ], [{
        ...syntax(`ClassName.class.isSealed();`), 
        ...codeExample(java(`System.out.println(Animal.class.isSealed());\n\t\tSystem.out.println(Dog.class.isSealed());`, `sealed class Animal permits Dog { }\n\nfinal class Dog extends Animal { }`)),
        ...outputExample(`true\nfalse`, [
            '`Animal.class.isSealed()` returns `true` because `Animal` is sealed.',
            '`Dog.class.isSealed()` returns `false` because `Dog` is a final class, not a sealed class.'
        ])
    }, {
        description: 'Retrieving permitted subclasses: Java also provides the `getPermittedSubclasses()` method.',
        ...syntax(`ClassName.class.getPermittedSubclasses();`),
        ...codeExample(java(`Class<?>[] subclasses = Animal.class.getPermittedSubclasses();\n
        for (Class<?> subclass : subclasses) {
            System.out.println(subclass.getSimpleName());
        }`, `sealed class Animal permits Dog, Cat { }\n\nfinal class Dog extends Animal { }\n\nfinal class Cat extends Animal { }`)),
        ...outputExample(`Dog\nCat`, [
            '`getPermittedSubclasses()` retrieves the permitted direct subclasses.',
            '`Class<?>[]` stores the returned class objects in an array.',
            '`getSimpleName()` retrieves each class\'s simple name.',
            'The loop displays the names of the permitted subclasses.'
        ])
    }]
), TDSCOE('Java Sealed Types with Pattern Matching', [
    'Pattern matching allows Java to check an object\'s type and work with that object in a more concise way.',
    'When combined with sealed types, pattern matching can make switch expressions exhaustive because the compiler knows the permitted types in the inheritance hierarchy.',
    'This example uses **Java 21 or later**, where pattern matching for switch is a permanent language feature.'
    ], ``, 
    java(`Shape circle = new Circle(5);\n\t\tShape rectangle = new Rectangle(4, 6);\n
\t\tSystem.out.println(describe(circle));
\t\tSystem.out.println(describe(rectangle));`, `sealed interface Shape permits Circle, Rectangle { }\n\nrecord Circle(double radius) implements Shape { }\n\nrecord Rectangle(double width, double height) implements Shape { }`,
        `static String describe(Shape shape) {\n
\t\treturn switch (shape) {\n
\t\t\tcase Circle c ->
\t\t\t    "Circle with radius " + c.radius();\n
\t\t\tcase Rectangle r ->
\t\t\t\t"Rectangle with area "
\t\t\t\t+ (r.width() * r.height());
\t\t};
\t}`),
    output(`Circle with radius 5.0\nRectangle with area 24.0`, [
        '`Shape` is a sealed interface.',
        '`permits Circle, Rectangle` specifies the permitted implementations.',
        '`Circle` and `Rectangle` are records. Records are implicitly final.',
        '`switch (shape)` evaluates the object\'s actual type.',
        '`case Circle c` matches a Circle object and assigns it to `c`.',
        '`case Rectangle r` matches a Rectangle object and assigns it to `r`.',
        'The switch expression returns a description of the object.'
    ]), '**Important:** The compiler can determine that the switch covers all permitted types. Therefore, a `default` case is unnecessary in this example.'
), {
    ...TD('Differences Between Sealed, Final, Abstract, and Ordinary Classes', 'These Java class declarations have different purposes.'), ...table(
    ['Type', 'Definition', 'Can be extended?'],
    [['Ordinary class', 'A regular class without inheritance restrictions.', 'Yes'],
    ['Abstract class', 'A class that cannot be instantiated directly.', 'Yes'],
    ['Final class', 'A class that cannot be extended.', 'No'],
    ['Sealed class', 'A class that restricts which classes can extend it.', 'Yes, by permitted classes']]), lists: [{example: {
        ...codeExample(`class Animal {\n\t// Ordinary class\n}\n
abstract class Mammal {\n\t// Abstract class\n}\n
final class Bird {\n\t// Final class\n}\n
sealed class Vehicle permits Car {\n\t// Sealed class\n}\n
final class Car extends Vehicle { }`, [
            '`Animal` can be extended by accessible classes.',
            '`Mammal` cannot be instantiated directly but can be extended.',
            '`Bird` cannot be extended.',
            '`Vehicle` can only be directly extended by its permitted subclass, `Car`.'
        ])
    }}]
}, {
    ...TD('Java Sealed Types Quick Reference', 'This is the summary of the most important syntax and keywords.'), ...table(
    ['Feature', 'Syntax', 'Purpose'],
    [['Sealed class', '`sealed class A permits B {}`', 'Restricts inheritance'],
    ['Sealed interface', '`sealed interface A permits B {}`', 'Restricts implementation and extension'],
    ['Permitted subclass', '`final class B extends A {}`', 'Implements an allowed inheritance relationship'],
    ['Final subclass', '`final class B extends A {}`', 'Stops further inheritance'],
    ['Sealed subclass', '`sealed class B extends A permits C {}`', 'Continues restricted inheritance'],
    ['Non-sealed subclass', '`non-sealed class B extends A {}`', 'Opens inheritance'],
    ['Check sealed status', '`A.class.isSealed()`', 'Checks whether a type is sealed'],
    ['Retrieve permitted subclasses', '`A.class.getPermittedSubclasses()`', 'Retrieves permitted direct subclasses']])
}, TD('Advantages of Java Sealed Types', [
    '**Controlled inheritance:** Developers decide which classes can inherit from a parent class.',
    '**Improved security of class design:** Prevents unauthorized extensions of a sealed hierarchy.',
    '**Better maintainability:** Makes relationships between classes easier to understand.',
    '**Predictable class hierarchies:** Defines a known set of permitted direct subclasses.',
    '**Improved type checking:** Allows the compiler to detect invalid inheritance relationships.',
    '**Better pattern matching:** Supports exhaustive switch expressions when all permitted types are covered.'
]), keyTakeways([
    'Java Sealed Types were introduced as a permanent feature in Java 17.',
    'A sealed class restricts which classes can directly extend it.',
    'A sealed interface restricts which classes can implement it and which interfaces can extend it.',
    '`sealed` declares a restricted type.',
    '`permits` identifies allowed direct subclasses or subinterfaces.',
    '`final` prevents further inheritance.',
    '`non-sealed` allows unrestricted further inheritance.',
    'A permitted subclass can itself be `sealed`.',
    'The `isSealed()` method checks whether a class or interface is sealed.',
    'The `getPermittedSubclasses()` method retrieves permitted direct subclasses.',
    'Sealed types work particularly well with pattern matching and exhaustive switch expressions.'
]), links([
    'Sealed Classes and Interfaces - [Read Oracle Sealed Classes Documentation](https://docs.oracle.com/en/java/javase/17/language/sealed-classes-and-interfaces.html?utm_source=chatgpt.com) - Official explanation, syntax, permitted subclasses, and inheritance rules.',
    'Java 17 Language Changes - [Read Java SE 17 Language Changes](https://docs.oracle.com/en/java/javase/17/language/java-language-changes-release.html?utm_source=chatgpt.com) - Explains the introduction of sealed classes as a permanent Java 17 feature.',
    'Java Virtual Machine Specification - [Read JVM Specification](https://docs.oracle.com/en/java/javase/17/docs/specs/sealed-classes-jvms.html?utm_source=chatgpt.com) - Explains how permitted subclasses are represented in Java class files.',
    'Java Language Specification – Interfaces - [Read Java Interface Specification](https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html?utm_source=chatgpt.com) - Covers permitted direct subclasses and subinterfaces.'
])]
/*
Recommended Java version: Java 21 or later
**Suggested next study topic:** Java Records Cheat Sheet — definitions, syntax, components, constructors, methods, examples, outputs, and explanations.
*/