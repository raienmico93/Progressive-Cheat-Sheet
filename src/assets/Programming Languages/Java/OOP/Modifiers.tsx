import { type Components } from "../../../../components/Documentation"
import { code, codeExample, java, keyTakeways, links, output, outputExample, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

const ACCESS = '**`[access]` (Access Modifier)** - Controls class accessibility.'
const NON_ACCESS = '**`[non_access]` (Non Access Modifier)** - Defines additional class characteristics.'

export const JavaModifiers: Components[] = [TD('What are Java Modifiers?', [
    'In Java, **modifiers** are special keywords used in class, method, variable, and constructor declarations to define or control their properties and behavior.',
    <>Modifiers determine important characteristics of Java program elements, such as:<ul>
    <li><b>Accessibility:</b> Determines where a class, method, or variable can be accessed.</li>
    <li><b>Inheritance:</b> Controls whether a class or method can be inherited or overridden.</li>
    <li><b>Object creation:</b> Determines whether a class can be instantiated.</li>
    <li><b>Memory and ownership:</b> Determines whether a member belongs to a class or an individual object.</li>
    <li><b>Data modification:</b> Controls whether a variable's value can be changed.</li>
    <li><b>Thread behavior:</b> Helps control how methods and variables behave in multithreaded programs.</li>
    </ul></>,
    'Java modifiers are generally classified into two major categories:',
    <>Types of Java Modifiers<ol>
        <li><b>Access Modifiers:</b> Control the accessibility of classes, methods, constructors, and variables.<ul>
            <li>`public`</li><li>`protected`</li><li>`private`</li><li>Default (no modifier)</li>
        </ul></li>
        <li><b>Non-Access Modifiers:</b> Control other characteristics and behaviors of program elements.<ul>
            <li>`static`</li><li>`final`</li><li>`abstract`</li><li>`synchronized`</li><li>`volatile`</li>
            <li>`transient`</li><li>`native`</li><li>`strictfp`</li><li>`default` (interface methods)</li><li>`sealed` and `non-sealed`</li>
        </ul></li>
    </ol></>
]), TDE('General Java Modifier Syntax', 'Modifiers are written before the declaration of a class, method, variable, or constructor.', [{
        description: 'A. Class Modifier Syntax', codeExamples: [
            code(`[access] [non_access] class ClassName {\n\t// Class body\n}`, [
            ACCESS, NON_ACCESS,
            '**`class`** - Keyword used to declare a class.',
            '**`ClassName`** - Name of the class.',
            '**`{ }`** - Contains the class members and statements.'
            ]), code(`public final class Student {\n    // Class body\n}`, [
            '`public` allows the class to be accessed from other packages.',
            '`final` prevents the class from being extended.',
            '`class` declares a Java class.',
            '`Student` is the class name.'])
        ]
    }, {description: 'B. Method Modifier Syntax', codeExamples: [
            code(`[access] [non_access]\nreturnType methodName(parameters) {\n\t// Method body\n}`), 
            code(`public static void display() {\n\tSystem.out.println("Hello Java!");\n}`, [
            '`public` makes the method accessible from other classes, subject to class accessibility.',
            '`static` allows the method to be called without creating an object.',
            '`void` indicates that the method does not return a value.',
            '`display()` is the method name.',
            '`System.out.println()` displays the message.'])
        ]
    }, {description: 'C. Variable Modifier Syntax', codeExamples: [
            code(`[access] [non_access] dataType variableName;`), 
            code(`private static final double PI = 3.14159;`, [
            '`private` restricts access to the declaring class.',
            '`static` makes the variable belong to the class.',
            '`final` prevents reassignment.',
            '`double` specifies the data type.',
            '`PI` is the variable name.'])
        ]
    }]
), TDList('Access Modifiers in Java', 'Access modifiers are keywords that determine the visibility or accessibility of Java classes, methods, constructors, and variables.', [
    TDSCOE('A. `public` Modifier', 'The `public` modifier allows a class or class member to be accessed from any class, provided the declaring class itself is accessible.', 
        `public dataType variableName;\n\npublic returnType methodName() {\n    // Statements\n}`, 
        code(java(`Student student = new Student();
        student.display();`, '', `public String name = "John";\n\n\tpublic void display() {\n\t\tSystem.out.println(name);\n\t}`, 'Student'), [
            '`public class Student` declares a publicly accessible class.',
            '`public String name` allows the name variable to be accessed from other classes.',
            '`public void display()` declares a publicly accessible method.',
            '`student.display()` calls the method using an object.'
        ]), `John`, 'The `public` modifier provides the widest access level.'
    ), TDSCOE('B. `private` Modifier', 'The `private` modifier restricts access to a member so that it can only be accessed directly within the class where it is declared.', 
        `private dataType variableName;\n\nprivate returnType methodName() {\n    // Statements\n}`, 
        code(java(`Student student = new Student();\n\t\tstudent.display();`, ``, `private String name = "John";\n\n\tprivate void display() {\n\t\tSystem.out.println(name);\n\t}`, 'Student'), [
            '`private String name` restricts direct access to the variable.',
            '`private void display()` restricts direct access to the method.',
            'Both can still be accessed inside their declaring class.',
            'The `main()` method can call `display()` because it belongs to the same class.'
        ]), `John`, '**Important:** Attempting to access `name` directly from another class causes a compilation error.'
    ), TDSCOE('C. `protected` Modifier', 'The `protected` modifier allows access within the same package and also allows access from subclasses in other packages, subject to Java\'s inheritance access rules.', 
        `protected dataType variableName;\n\nprotected returnType methodName() {\n    // Statements\n}`, 
        code(java(`Dog dog = new Dog();\n\t\tdog.sound();`, `class Animal {
    protected void sound() {\n\t\tSystem.out.println("Animal makes a sound.");\n\t}\n}`), [
            '`protected void sound()` declares a protected method.',
            '`extends Animal` makes `Dog` a subclass of `Animal`.',
            'The `Dog` class inherits the accessible `sound()` method.',
            '`dog.sound()` calls the inherited method.'
        ]), `Animal makes a sound.`, 'The `protected` modifier is particularly useful when implementing inheritance.'
    ), TDSCOE('D. Default Access Modifier (Package-Private)', 'Default access, also called package-private access, occurs when no access modifier is specified. It allows a class member to be accessed by classes within the same package but not by unrelated classes in other packages.', 
        `dataType variableName;\n\nreturnType methodName() {\n    // Statements\n}`, 
        code(java(`Student student = new Student();\n\t\tstudent.display();`, `class Student {\n\tString name = "John";\n\n\tvoid display() {\n\t\tSystem.out.println(name);\n\t}\n}`), [
            '`class Student` has no explicit access modifier.',
            '`String name` has default access.',
            '`void display()` also has default access.',
            '`Main` can access these members because both classes are in the same package.'
        ]), `John`, '**Important:** Default access is not the same as the `default` keyword used in interface methods.'
    ), {title: 'Access Modifier Comparison', ...table(
    ["Modifier", "Same class", "Same package", "Subclass in another package", "Unrelated class in another package"],
    [["public", "Yes", "Yes", "Yes", "Yes"],
    ["protected", "Yes", "Yes", "Yes*", "No"],
    ["Default", "Yes", "Yes", "No", "No"],
    ["private", "Yes", "No", "No", "No"]], [
        'Protected access across packages is subject to Java\'s subclass-reference rules.',
        '**Important class declaration rule:** For top-level classes, only `public` and package-private access are allowed. `private` and `protected` are available for nested class declarations, not ordinary top-level classes.'
    ])}
]), TDList('Non-Access Modifiers in Java', 'Non-access modifiers are keywords that control characteristics of classes, methods, variables, and other declarations without primarily determining their accessibility.', [
    TDSCOE('A. `static` Modifier', [
    'The `static` modifier indicates that a variable or method belongs to the class rather than to individual objects.',
    'It is commonly used for shared variables, utility methods, and the Java `main()` method.'], 
        `static dataType variableName;\n\nstatic returnType methodName() {\n\t// Statements\n}`, 
        code(java(`Student.display();`, ``, `static String school = "ABC University";\n\n\tpublic static void display() {\n\t\tSystem.out.println(school);\n\t}`, 'Student'), [
        '`static String school` creates a class variable shared by all Student objects.',
        '`static void display()` declares a class method.',
        '`Student.display()` calls the method using the class name.',
        'No object needs to be created to call this static method.'
        ]), `ABC University`
    ), TDSCOE('B. `final` Modifier', [
        'The `final` modifier prevents further modification, depending on where it is applied.',
        'It can be applied to variables, methods, and classes.'
    ], `final dataType variableName = value;\n\nfinal returnType methodName() {\n\t// Statements\n}\n\nfinal class ClassName {\n\t// Class body\n}`, 
        java(`Student student = new Student();\n\n\t\tSystem.out.println(student.age);`, ``, `final int age = 20;`, 'Student'), 
        output(`20`, [
        '`final int age = 20` declares a final variable.',
        'Its value cannot be reassigned after initialization.',
        '`student.age` retrieves the value.',
        'The output is `20`.'
        ]), <>Three common uses of `final`:<ul>
            <li><b>Final variable:</b> Prevents reassignment.</li>
            <li><b>Final method:</b> Prevents overriding in subclasses.</li>
            <li><b>Final class:</b> Prevents inheritance.</li>
        </ul></>
    ), TDSCOE('C. `abstract` Modifier', [
        'The `abstract` modifier indicates that a class or method is incomplete and intended to be implemented or extended by subclasses.',
        'An abstract class cannot be instantiated directly. An abstract method has no method body and must be implemented by a concrete subclass.'
    ], `abstract class ClassName {\n\tabstract returnType methodName();\n}`, 
        code(java(`Dog dog = new Dog();\n\n\t\tdog.sound();`, `abstract class Animal {\n    abstract void sound();\n}`, 
        `@Override\n    void sound() {\n        System.out.println("Dog barks.");\n    }`, 'Dog extends Animal'), [
        '`abstract class Animal` declares an abstract class.',
        '`abstract void sound()` declares a method without an implementation.',
        '`Dog extends Animal` inherits the abstract class.',
        '`Dog` implements the `sound()` method.',
        '`@Override` indicates that the subclass provides an implementation of the inherited method.'
        ]), `Dog barks.`, '**Important:** A concrete subclass must implement inherited abstract methods unless the subclass is also declared abstract.'
    ), TDSCOE('D. `synchronized` Modifier', [
        'The `synchronized` modifier controls access to a method or block of code by multiple threads. It uses an object\'s monitor lock or, for static synchronized methods, the class monitor.',
        'It helps prevent multiple threads from executing the same synchronized section under the same lock simultaneously.'
    ], `synchronized returnType methodName() {\n\t// Statements\n}`, 
        code(java(`Counter counter = new Counter();\n\n\t\tcounter.display();`, ``, `synchronized void display() {
\t\tSystem.out.println("Synchronized method");
\t}`, 'Counter'), [
            '- `synchronized void display()` declares a synchronized instance method.',
            '- The method acquires the object\'s monitor before execution.',
            '- Other threads must acquire the same monitor before entering another synchronized section protected by that lock.',
            '- `counter.display()` calls the method.'
        ]), `Synchronized method`, 'This example demonstrates the syntax, while the locking benefit becomes relevant when multiple threads access shared resources.'
    ), TDSCOE('E. `volatile` Modifier', [
        'The `volatile` modifier is used with instance or static variables to ensure that reads and writes follow Java\'s volatile memory visibility rules across threads.',
        'It ensures that a thread\'s read of a volatile variable observes the latest volatile write according to the Java Memory Model.'
    ], `volatile dataType variableName;`, 
        code(java(`SharedData data = new SharedData();\n\t\tSystem.out.println(data.running);\n\n\t\tdata.running = false;\n\t\tSystem.out.println(data.running);`, ``, `volatile boolean running = true;`, 'SharedData'), [
            '`volatile boolean running` declares a volatile Boolean variable.',
            'Its initial value is `true`.',
            'The first print statement displays `true`.',
            'The variable is changed to `false`.',
            'The second print statement displays `false`.'
        ]), `true\nfalse`, '**Important:** `volatile` provides visibility guarantees, but it does not make compound operations such as `count++` atomic.'
    ), TDSCOE('F. `transient` Modifier', [
        'The `transient` modifier indicates that an instance variable should be excluded from the default serialization process.',
        'Serialization converts an object\'s state into a byte stream.'
    ], `transient dataType variableName;`, 
        code(java(`Student student = new Student();\n\n\t\tSystem.out.println(student.name);\n\t\tSystem.out.println(student.password);`, `import java.io.*;`, `String name = "John";
    transient String password = "12345";`, 'Student implements Serializable'), [
            '`implements Serializable` allows the class to participate in Java serialization.',
            '`String name` is a normal instance variable.',
            '`transient String password` marks the password field as excluded from default serialization.',
            'The two print statements display the values currently stored in the object.'
        ]), `John\n12345`, '**Important:** This example only demonstrates the declaration and does not perform serialization. To observe the effect of `transient`, the object must actually be serialized and deserialized. The deserialized transient field receives its default value unless custom serialization logic restores it.'
    ), TDSCOE('G. `native` Modifier', [
        'The `native` modifier indicates that a method is implemented in a language other than Java, commonly C or C++, through the Java Native Interface (JNI).',
        'A native method has no Java method body.'
    ], `native returnType methodName(parameters);`, 
        code(java(`System.out.println("Native method declared.");`, ``, `public native void display();`, 'NativeExample'), [
            '`native void display()` declares a native method.',
            'The semicolon indicates that the method has no Java implementation body.',
            '`main()` displays a message.',
            'The example does not invoke the native method, so it does not require a native library.'
        ]), `Native method declared.`, '**Important:** Calling a native method requires a compatible native implementation and proper library loading. Otherwise, execution may fail.'
    ), TDSCOE('H. `strictfp` Modifier', [
        'The `strictfp` modifier historically required floating-point expressions to follow strict IEEE 754 floating-point evaluation rules.',
        'It can also be applied to methods.'
    ], `strictfp class ClassName {\n\t// Class body\n}`, 
        code(`public strictfp class MathExample {\n\tpublic static void main(String[] args) {\n\t\tdouble result = 10.0 / 3.0;\n\n\t\tSystem.out.println(result);\n\t}\n}`, [
            '`strictfp` declares a strict floating-point class.',
            '`double` stores a floating-point value.',
            '`10.0 / 3.0` performs floating-point division.',
            '`println()` displays the resulting value.'
        ]), `3.3333333333333335`, '**Important Java version note:** Since Java 17, floating-point expressions always use strict evaluation semantics. Therefore, `strictfp` is no longer necessary and produces a compiler warning when used in relevant declarations.'
    ), TDSCOE('I. `default` Modifier (Interface Methods)', [
        'The `default` keyword allows an interface to provide a method implementation. ',
        'Classes implementing the interface can inherit that implementation without necessarily overriding it.'
    ], `interface InterfaceName {\n\tdefault returnType methodName() {\n\t\t// Method body\n\t}\n}`, 
        code(java(`Dog dog = new Dog();\n\n\t\tdog.sound();`, `interface Animal {
    default void sound() {
        System.out.println("Animal makes a sound.");
    }
}`, ``, 'Dog implements Animal'), [
            '`interface Animal` declares an interface.',
            '`default void sound()` provides a concrete method implementation.',
            '`Dog implements Animal` implements the interface.',
            '`dog.sound()` calls the inherited default method.'
        ]), `Animal makes a sound.`, '**Important:** This `default` keyword is different from default (package-private) access. It is also not an ordinary class or method access modifier.'
    ), TDSCOE('J. `sealed` Modifier', [
        'The `sealed` modifier restricts which classes or interfaces are allowed to directly extend or implement a particular class or interface.',
        'It provides more control over inheritance.'
    ], `public sealed class ClassName\n\tpermits Subclass1, Subclass2 {\n\t// Class body\n}`, 
        code(java(`System.out.println("Sealed class example.");`, `sealed class Animal permits Dog, Cat { }\n\nfinal class Dog extends Animal { }\n\nfinal class Cat extends Animal { }`), [
            '`sealed class Animal` restricts direct subclasses.',
            '`permits Dog, Cat` specifies the permitted subclasses.',
            '`Dog` and `Cat` extend `Animal`.',
            'Both subclasses are declared `final`, meaning they cannot be extended further.',
            '`Main` displays the output.'
        ]), `Sealed class example.`, '**Important:** Sealed classes were finalized in Java 17. Permitted subclasses must follow Java\'s sealed-class rules, including being declared `final`, `sealed`, or `non-sealed`.'
    ), TDSCOE('K. `non-sealed` Modifier', 'The `non-sealed` modifier allows a permitted subclass of a sealed class or interface to be extended freely, removing the inheritance restriction for that subclass.', 
    `non-sealed class ClassName extends SealedClass {\n\t// Class body\n}`, 
    code(java(`Puppy puppy = new Puppy();\n\n\t\tSystem.out.println("Puppy inherits from Dog.");`, `sealed class Animal permits Dog { }\n
non-sealed class Dog extends Animal { }\n\nclass Puppy extends Dog { }`), [
            '`Animal` is a sealed class.',
            '`permits Dog` allows `Dog` to directly extend `Animal`.',
            '`non-sealed class Dog` removes the inheritance restriction on `Dog`.',
            '`Puppy extends Dog` is allowed because `Dog` is non-sealed.',
            'The program displays the message.'
        ]), `Puppy inherits from Dog.`
    )
]), TDList('Java Modifiers Quick Reference Table', 'Use this table as a quick reviewer when studying Java modifiers.', [{
    header: 'A. Access Modifiers', ...table(
    ["Modifier", "Definition / Purpose"],
    [["public", "Accessible from anywhere, subject to class accessibility."],
    ["private", "Accessible only within the declaring class."],
    ["protected", "Accessible within the same package and through inheritance in other packages."],
    ["Default", "Accessible within the same package; no keyword is written."]]), 
    }, {
    header: 'B. Non-Access Modifiers', ...table(
    ["Modifier", "Definition / Purpose"],
    [["static", "Makes a member belong to the class."],
    ["final", "Prevents reassignment, overriding, or inheritance, depending on application."],
    ["abstract", "Declares an incomplete class or method."],
    ["synchronized", "Controls concurrent access through monitor locking."],
    ["volatile", "Provides cross-thread visibility guarantees for a variable."],
    ["transient", "Excludes a field from default serialization."],
    ["native", "Declares a method implemented outside Java."],
    ["strictfp", "Historically enforced strict floating-point semantics; unnecessary since Java 17."],
    ["default", "Provides an implementation for an interface method."],
    ["sealed", "Restricts permitted direct subclasses or implementors."],
    ["non-sealed", "Allows further inheritance from a permitted sealed-type subclass."]])
    }]
), {
    ...TD('Java Modifier Syntax Summary', 'Here are the commonly used syntax patterns.'), ...table(
    ["Modifier", "Syntax"],
    [["public", "public class Student { }"],
    ["private", "private String name;"],
    ["protected", "protected void display() { }"],
    ["Default", "int age;"],
    ["static", "static int count;"],
    ["final", "final int MAX = 100;"],
    ["abstract", "abstract void display();"],
    ["synchronized", "synchronized void display() { }"],
    ["volatile", "volatile boolean running;"],
    ["transient", "transient String password;"],
    ["native", "native void display();"],
    ["strictfp", "strictfp class Calculator { }"],
    ["default", "default void display() { }"],
    ["sealed", "sealed class Animal permits Dog { }"],
    ["non-sealed", "non-sealed class Dog extends Animal { }"]])
}, {
    ...TD('Where Can Java Modifiers Be Applied?', 'Not every modifier can be applied to every Java declaration.'), 
    ...table(
    ["Modifier", "Class", "Method", "Variable / Field", "Constructor"],
    [["public", "Yes*", "Yes", "Yes", "Yes"],
    ["private", "Nested only", "Yes", "Yes", "Yes"],
    ["protected", "Nested only", "Yes", "Yes", "Yes"],
    ["Default access", "Yes", "Yes", "Yes", "Yes"],
    ["static", "Nested class only", "Yes", "Yes", "No"],
    ["final", "Yes", "Yes", "Yes", "No"],
    ["abstract", "Yes", "Yes", "No", "No"],
    ["synchronized", "No", "Yes", "No", "No"],
    ["volatile", "No", "No", "Yes", "No"],
    ["transient", "No", "No", "Yes", "No"],
    ["native", "No", "Yes", "No", "No"],
    ["strictfp", "Yes", "Yes", "No", "No"],
    ["sealed", "Yes", "No", "No", "No"],
    ["non-sealed", "Yes", "No", "No", "No"]], 
    'For ordinary top-level classes, `public` or default access is allowed. Some modifier rules also vary for interfaces, records, enums, and other declaration types.')
}, {
    ...TD('Important Differences Between Java Modifiers', 'Some Java modifiers have similar purposes but behave differently.'), ...table(
    ["Modifiers", "Difference"],
    [["public vs. private", "public allows broad access; private restricts access to the declaring class."],
    ["protected vs. default", "protected supports subclass access across packages; default does not."],
    ["static vs. non-static", "static belongs to the class; non-static members belong to individual objects."],
    ["final vs. abstract", "final prevents certain extensions or changes; abstract requires further implementation or extension."],
    ["final vs. static", "final prevents reassignment; static makes a member belong to the class."],
    ["abstract vs. interface default", "An abstract method has no implementation; a default interface method has one."],
    ["volatile vs. synchronized", "volatile provides visibility guarantees; synchronized provides locking and mutual exclusion."],
    ["transient vs. volatile", "transient affects serialization; volatile affects thread visibility."],
    ["sealed vs. final", "sealed permits selected subclasses; final prevents subclassing."],
    ["sealed vs. non-sealed", "sealed restricts inheritance; non-sealed allows further inheritance."]])
}, {
    ...TDE('Common Java Modifier Restrictions', 'Some combinations of modifiers are not allowed because their purposes conflict.', {
        description: 'Example of an invalid declaration', 
        ...codeExample(`final abstract class Student { }`),
        ...outputExample(`Compilation Error`, 'The `final` modifier prevents a class from being extended, while `abstract` requires a class to be designed for extension. These modifiers conflict.')
    }), ...table(
    ["Invalid combination", "Reason"],
    [["final abstract class", "A class cannot simultaneously prevent inheritance and require subclassing."],
    ["final abstract method", "A method cannot simultaneously prohibit overriding and require implementation."],
    ["private abstract method", "An abstract method must be implemented by a subclass, but a private method is not inherited for overriding."],
    ["static abstract method", "An abstract method cannot be implemented through static method overriding."],
    ["final interface", "Interfaces cannot be declared final."],
    ["synchronized abstract method", "An abstract method has no implementation body to synchronize."],
    ["volatile final field", "A field cannot be both volatile and final."]])
}, TDSCOE('Complete Java Modifiers Example', [
        'The following example combines several commonly used modifiers in one program.',
        '**Scenario:** A student information system that demonstrates public, private, static, final, and protected modifiers.'
    ], ``, code(java(
        `Main student = new Main();\n\n\t\tstudent.displayName();\n\t\tstudent.displayInfo();`, 
        `class Person {\n\tprotected String name = "John";\n\n\tpublic void displayName() {\n\t\tSystem.out.println("Name: " + name);\n\t}\n}`, 
        `private int age = 20;\n\tstatic String school = "ABC University";\n\tfinal String course = "BSIT";\n
\tpublic void displayInfo() {
\t\tSystem.out.println("Name: " + name);
\t\tSystem.out.println("Age: " + age);
\t\tSystem.out.println("School: " + school);
\t\tSystem.out.println("Course: " + course);
\t}`, 'Main extends Person'), [
        '**`class Person`** - Declares a class with default access.',
        '**`protected String name`** - Allows access within the package and through inheritance.',
        '**`public void displayName()`** - Declares a publicly accessible method.',
        '**`public class Main`** - Declares a public class.',
        '**`extends Person`** - Establishes inheritance.',
        '**`private int age`** - Restricts direct access to the age variable.',
        '**`static String school`** - Creates a class variable.',
        '**`final String course`** - Prevents reassignment of the course variable.',
        '**`public void displayInfo()`** - Declares a public instance method.',
        '**`public static void main()`** - Declares the program\'s entry-point method.',
        '**`new Main()`** - Creates a Main object.'
    ]), `Name: John\nName: John\nAge: 20\nSchool: ABC University\nCourse: BSIT`, [
        <>Why does `name` work inside Main?<ul><li>Because `Main` extends `Person`, it inherits the accessible protected member `name`.</li></ul></>,
        <>Why can `age` be accessed in `displayInfo()`**?<ul><li>Because `displayInfo()` belongs to the same class where the private variable `age` is declared.</li></ul></>,
        <>Why can `school` be accessed without an object inside a static method?<ul><li>Because `school` is a static variable belonging to the class.</li></ul></>
    ]
), keyTakeways([
    'Java modifiers are keywords that control the properties and behavior of classes, methods, constructors, and variables.',
    'Access modifiers control accessibility.',
    'Java has four access levels: public, protected, private, and default.',
    'Non-access modifiers control characteristics such as inheritance, object ownership, and thread behavior.',
    '`static` makes a member belong to the class.',
    '`final` prevents reassignment, overriding, or inheritance, depending on its application.',
    '`abstract` is used for incomplete classes and methods.',
    '`synchronized` controls concurrent access using locks.',
    '`volatile` provides memory visibility guarantees between threads.',
    '`transient` excludes fields from default serialization.',
    '`native` declares methods implemented outside Java.',
    '`strictfp` is unnecessary in Java 17 and later.',
    '`sealed` and `non-sealed` control inheritance restrictions.',
    'Not all modifiers can be combined or applied to every declaration.'
]), links([
    '[Java Language Specification – Classes (Chapter 8)](https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-8.html?utm_source=chatgpt.com) – Class declarations, class modifiers, and method modifiers.',
    '[Java Language Specification – Method Declarations](https://docs.oracle.com/javase/specs/jls/se21/jls21.pdf?utm_source=chatgpt.com#page=300) – Method modifiers and abstract methods.',
    '[Java SE 21 – Modifier API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/reflect/Modifier.html?utm_source=chatgpt.com) – Java modifier constants and reflection information.',
    '[Java SE 26 – Modifier API](https://docs.oracle.com/en/java/javase/26/docs/api/java.compiler/javax/lang/model/element/Modifier.html?utm_source=chatgpt.com) – Modifier definitions, including sealed and non-sealed.',
    '[Java Language Specification PDF](https://docs.oracle.com/en/java/javase/26/docs/specs/jls26.pdf?utm_source=chatgpt.com#page=264) – Official Java language specification.'
])]
// Research note: Examples use standard Java syntax. Sealed classes require Java 17 or later. The strictfp discussion reflects Java 17 and later floating-point behavior.