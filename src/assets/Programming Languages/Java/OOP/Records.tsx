import { type Components } from "../../../../components/Documentation"
import { code, codeExample, codeSyntax, java, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaRecords: Components[] = [TDE('What are Java Records?', [
    'A **Java Record** is a special type of class introduced in **Java 14 as a preview feature** and officially released in **Java 16**. It provides a concise way to declare classes that primarily store data.',
    <>Records automatically generate commonly needed methods, such as:<ul><li>Constructor</li><li>Accessor methods</li><li>`equals()`</li><li>`hashCode()`</li><li>`toString()`</li></ul></>,
    'Instead of manually writing these methods, developers can declare a record with its components, and Java generates the corresponding implementations.',
    '**Purpose:** Java Records reduce boilerplate code, improve readability, and provide a convenient way to represent immutable data.'], {
        description: 'Example of a regular class versus a record', 
        codeExamples: [
            code(`public class Student {\n\tprivate final String name;\n\tprivate final int age;\n
\tpublic Student(String name, int age) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\t}\n
\tpublic String getName() {\n\t\treturn name;\n\t}\n
\tpublic int getAge() {\n\t\treturn age;\n\t}\n}`, '', 'Using a regular Java class'),
            code(`public record Student(String name, int age) { }`, '', 'Using a Java Record')
        ], explanation: 'Both examples represent a student with a name and age. However, the record requires significantly less code because Java automatically generates the constructor, accessors, and standard object methods.'
    }
), TDE('Basic Java Record Syntax and Example', '', [{
    ...syntax(`public record RecordName(\n\tDataType component1,\n\tDataType component2,\n\tDataType component3\n) {\n\t// Optional record body\n}`, [
        '**`public`** - Access modifier that allows the record to be accessed from other classes, subject to package and module accessibility.',
        '**`record`** - Keyword used to declare a Java Record.',
        '**`RecordName`** - Name of the record.',
        '**`DataType`** - Type of data stored in a component.',
        '**`component1`** - Name of the first record component.',
        '**`component2`** - Name of the second record component.',
        '**`()`** - Contains the record components.',
        '**`{}`** - Contains optional constructors, methods, and other permitted declarations.'
    ]), explanation: '**Important:** Record component names must be unique within the record, and a record cannot extend another class because all records implicitly extend `java.lang.Record`.'
    }, {
        codeExamples: [
            code(`public record Student(String name, int age) { }`),
            code(java(`Student student = new Student("John", 20);

        System.out.println(student.name());
        System.out.println(student.age());`), '', 'Creating and using the record')
        ], ...outputExample(`John\n20`, [
            '`Student` declares a record.',
            '`String name` defines a component that stores the student\'s name.',
            '`int age` defines a component that stores the student\'s age.',
            '`new Student("John", 20)` creates a record instance.',
            '`student.name()` retrieves the name.',
            '`student.age()` retrieves the age.'
        ]), explanation: 'Notice that Java Records use accessor methods named after their components, not the conventional `getName()` and `getAge()` methods.'
    }
]), {
    ...TDE('Automatically Generated Record Methods', 'One of the main advantages of Java Records is that the compiler automatically provides several methods.', 
        {...codeExample(`public record Student(String name, int age) { }`, '', 'Consider the following record')}), lists: [
        TDSCOE('A. Accessor Methods', 'Accessor methods retrieve the values of individual record components.', 
            `recordObject.componentName();`, java(`Student student = new Student("John", 20);\n\n\t\tSystem.out.println(student.name());\n\t\tSystem.out.println(student.age());`),
            `John\n20`, [
                'Java automatically generates public accessor methods for each record component.',
                'For `name`, Java generates `name()`. For `age`, Java generates `age()`.',
                'Unlike ordinary Java classes, records do not automatically use the `get` prefix.',
            ]
        ), TDSCOE('B. `toString()` – Convert a Record into a String', 'Returns a string representation of the record containing its component names and values.', 
            `recordObject.toString();`, java(`Student student = new Student("John", 20);\n\n\t\tSystem.out.println(student.toString());`),
            `Student[name=John, age=20]`, [
                'Java automatically generates the `toString()` method. It displays the record name and its component values.',
                'You do not need to manually create this method.'
            ]
        ), TDSCOE('C. `equals()` – Compare Record Objects', 'Determines whether two record objects are equal based on their record type and component values.', 
            `object1.equals(object2);`, java(`Student student1 = new Student("John", 20);\n\t\tStudent student2 = new Student("John", 20);\n\t\tStudent student3 = new Student("Peter", 21);\n
\t\tSystem.out.println(student1.equals(student2));\n\t\tSystem.out.println(student1.equals(student3));`),
            `true\nfalse`, [
                '`student1` and `student2` have the same record type and component values, so they are equal.',
                '`student1` and `student3` have different component values, so they are not equal.',
                'Unlike the default `equals()` behavior of an ordinary Java class, a record automatically compares its component values.',
            ]
        ), TDSCOE('D. `hashCode()` – Generate a Hash Code', 'Returns a hash code calculated from the record\'s component values.', 
            `recordObject.hashCode();`, java(`Student student1 = new Student("John", 20);\n\t\tStudent student2 = new Student("John", 20);\n\n\t\tSystem.out.println(student1.hashCode() == student2.hashCode());`),
            `true`, [
                'Because both records contain equal component values, they produce equal hash codes.',
                'This method is useful when records are stored in hash-based collections, such as `HashSet` and `HashMap`.',
                '**Important:** Equal objects must have equal hash codes, but different objects can sometimes have the same hash code.'
            ]
        )
    ]
}, TDList('Java Record Constructors', ['A constructor initializes the values of a record\'s components.', 'Java Records support different constructor approaches.'], [
    TDSCOE('Canonical Constructor', 'The canonical constructor is the constructor whose parameters correspond exactly to all the components declared in the record header, in the same order and with the same types.', 
        `public record RecordName(String name, int age) {
    public RecordName(String name, int age) {
        this.name = name;
        this.age = age;
    }
}`, java(`Student student = new Student("John", 20);\n
        System.out.println(student.name());
        System.out.println(student.age());`, `public record Student(String name, int age) {
    public Student(String name, int age) {
        this.name = name;
        this.age = age;
    }
}`),
        output(`John\n20`, [
            '`Student(String name, int age)` is the canonical constructor.',
            '`this.name = name` assigns the parameter to the record component.',
            '`this.age = age` assigns the age parameter to the record component.',
        ]), 'The canonical constructor can be written explicitly, or Java can generate it automatically.'
    ), TDSCOE('Compact Constructor', 'A compact constructor is a shorter form of the canonical constructor. It allows developers to validate or normalize component values without explicitly declaring constructor parameters or assigning them to fields.', 
        `public record RecordName(String name, int age) {
    public RecordName {
        // Validation or normalization
    }
}`, java(`Student student = new Student("John", 20);\n\n\t\tSystem.out.println(student);`, 
    `public record Student(String name, int age) {
    public Student {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException(
                "Name cannot be empty"
            );
        }

        if (age < 0) {
            throw new IllegalArgumentException(
                "Age cannot be negative"
            );
        }
    }
}`),
        output(`Student[name=John, age=20]`, [
            'The compact constructor validates the submitted values.',
            'It rejects an empty name.',
            'It rejects a negative age.',
            'Java automatically assigns the constructor parameters to the record components after the compact constructor completes normally.'
        ]), 'You do not need to write `this.name = name` or `this.age = age` in a compact constructor.'
    ), TDSCOE('Custom (Overloaded) Constructor', [
        'An overloaded constructor is an additional constructor with a different parameter list from the canonical constructor.',
        'In a record, an additional non-canonical constructor must delegate to another constructor, normally the canonical constructor, using `this()`.'
    ], `public record RecordName(String name, int age) {\n\tpublic RecordName(String name) {\n\t\tthis(name, 18);\n\t}\n}`, 
        java(`Student student = new Student("John");\n\n\t\tSystem.out.println(student.name());\n\t\tSystem.out.println(student.age());`, 
        `public record Student(String name, int age) {\n\tpublic Student(String name) {\n\t\tthis(name, 18);\n\t}\n}`),
        output(`John\n18`, [
            '`Student(String name)` is the overloaded constructor.',
            '`this(name, 18)` calls the canonical constructor.',
            'The name is supplied by the user.',
            'The age is automatically assigned the value `18` by this constructor.'
        ])
    ), table(
    ['Constructor', 'Main purpose'],
    [['Canonical', 'Initializes all record components.'],
    ['Compact', 'Validates or normalizes component values.'],
    ['Overloaded', 'Provides an alternative way to create a record instance.']], '', 'Constructor comparison')
]), TDSCOE('Custom Methods Inside Java Records', [
    'Java Records can contain custom methods that perform operations using their components.',
    'Although records are designed primarily to store data, they can also contain methods for processing that data.'
    ], `public record RecordName(DataType component) {\n\tpublic ReturnType methodName() {\n\t\t// Statements\n\t}\n}`, 
    java(`Student student = new Student("John", 20);\n\n\t\tSystem.out.println(student.getDetails());`, 
        `public record Student(String name, int age) {\n\tpublic String getDetails() {\n\t\treturn name + " is " + age + " years old.";\n\t}\n}`),
    output(`John is 20 years old.`, [
        '`getDetails()` is a custom method.',
        '`name` and `age` refer to the record components.',
        'The method combines the component values into a sentence.',
        'The method returns a `String`.'
    ]), '**Important:** Custom methods can be added to records, but you cannot declare additional non-static instance fields beyond the record components.'
), TDSCOE('Generic Java Records', 'A Generic Record is a record that uses type parameters, allowing it to store different data types while maintaining compile-time type safety.', 
    codeSyntax(`public record RecordName<T>(T component) { }`, [
        '**`T`** - Generic type parameter.',
        '**`RecordName`** - Name of the record.',
        '**`T component`** - Component that stores a value of the specified type.'
    ]), java(`Box<String> stringBox = new Box<>("Hello");\n\t\tBox<Integer> integerBox = new Box<>(100);\n\n\t\tSystem.out.println(stringBox.value());\n\t\tSystem.out.println(integerBox.value());`, 
        `public record Box<T>(T value) { }`),
    output(`Hello\n100`, [
        '`Box<T>` declares a generic record.',
        '`Box<String>` creates a record that stores a String.',
        '`Box<Integer>` creates a record that stores an Integer.',
        '`value()` retrieves the stored value.'
    ]), 'Generic records are useful when creating reusable data structures that can hold different types of values.'
), TDSCOE('Java Records Implementing Interfaces', [
    'A Java Record can implement one or more interfaces, allowing it to provide implementations of methods declared in those interfaces.',
    'However, a record cannot extend another class because it already implicitly extends `java.lang.Record`.'
    ], 
    `public record RecordName(DataType component)\n\timplements InterfaceName {\n\n\t// Implement interface methods\n}`, 
    java(`Student student = new Student("John", 20);\n\n\t\tstudent.print();`, `interface Printable {\n\tvoid print();\n}\n
public record Student(String name, int age) implements Printable {\n\n\t@Override\n\tpublic void print() {\n\t\tSystem.out.println(name + " - " + age);\n\t}\n}`),
    output(`John - 20`, [
        '`Printable` defines a method named `print()`.',
        '`Student` implements the `Printable` interface.',
        '`@Override` indicates that the method implements an interface method.',
        '`print()` displays the student\'s information.'
    ]), 'This allows records to participate in interface-based programming and polymorphism.'
), TDSCOE('Static Fields and Static Methods in Records', 'Java Records can contain static fields and static methods. These belong to the record class rather than individual record objects.', 
    `public record RecordName(DataType component) {
    public static final DataType CONSTANT = value;\n
    public static ReturnType methodName() {
        // Statements
    }
}`, java(`System.out.println(Student.SCHOOL);\n\t\tSystem.out.println(Student.getSchool());`, `public record Student(String name, int age) {
    public static final String SCHOOL = "ABC University";\n\n\tpublic static String getSchool() {\n\t\treturn SCHOOL;\n\t}\n}`),
    output(`ABC University\nABC University`, [
        '`static final` declares a class-level constant.',
        '`SCHOOL` stores the school\'s name.',
        '`getSchool()` is a static method.',
        '`Student.SCHOOL` accesses the constant without creating a record object.',
        '`Student.getSchool()` calls the static method directly.'
    ])
), TDE('Immutability in Java Records', [
    'Immutability means that an object\'s state cannot be changed after its construction.',
    'Java Records are designed to be **shallowly immutable**. Their component fields are automatically declared `private final`.',
    'This means that you cannot reassign a record component after the object has been constructed.'
    ], [{
        ...codeExample(java(`Student student = new Student("John", 20);\n\n\t\tSystem.out.println(student.name());\n\n\t\t// student.name = "Peter";`, 
            `public record Student(String name, int age) { }`)),
        ...outputExample(`John`, 'The component `name` cannot be reassigned because its underlying field is final.')
    }, {description: 'For example, this statement would produce a compilation error',
        ...codeExample(`student.name = "Peter";`, 'Records do not provide setter methods automatically.')
    }, {
        description: 'Important distinction: Shallow immutability',
        codeExamples: [
            code(`import java.util.List;\n\npublic record Team(List<String> members) { }`, 'If a record contains a mutable object, such as an array or a list, the reference cannot be reassigned, but the referenced object\'s contents may still be modified.'),
            code(`Team team = new Team(\n\tnew java.util.ArrayList<>(List.of("John", "Peter"))\n);\n
team.members().add("Mary");\n
System.out.println(team.members());`, 'The following operation is possible'),
        ], ...outputExample(`[John, Peter, Mary]`, [
            'The record\'s component reference remains unchanged, but the underlying list is modified.',
            'If deep immutability is required, use immutable or defensive copies of mutable components.'
        ])
    }]
), {
    ...TD('Important Rules and Restrictions of Java Records', 'Java Records have specific language restrictions.'), ...table(
    ['Rule', 'Explanation'],
    [['Records are implicitly final.', 'They cannot be extended by another class.'],
    ['Records extend `java.lang.Record`.', 'They cannot explicitly extend another class.'],
    ['Record components are final.', 'Their references cannot be reassigned after construction.'],
    ['Records cannot declare additional instance fields.', 'Instance state must be represented by record components.'],
    ['Records can implement interfaces.', 'They can implement one or more interfaces.'],
    ['Records can contain methods.', 'Custom instance and static methods are allowed.'],
    ['Records can contain constructors.', 'Canonical, compact, and overloaded constructors are supported.'],
    ['Records can be generic.', 'They can use type parameters.'],
    ['Records can be nested.', 'They can be declared inside other classes.']])
}, {
    ...TD('Java Records Quick Reference Cheat Sheet', 'Common syntax and methods at a glance.'), ...table(
    ['Feature', 'Syntax'],
    [['Declare a record', '`record Student(String name, int age) {}`'],
    ['Create an object', '`new Student("John", 20)`'],
    ['Access a component', '`student.name()`'],
    ['Access another component', '`student.age()`'],
    ['Convert to string', '`student.toString()`'],
    ['Compare objects', '`student1.equals(student2)`'],
    ['Generate hash code', '`student.hashCode()`'],
    ['Canonical constructor', '`Student(String name, int age) { ... }`'],
    ['Compact constructor', '`Student { ... }`'],
    ['Overloaded constructor', '`Student(String name) { this(name, 18); }`'],
    ['Custom method', '`public String getDetails() { ... }`'],
    ['Generic record', '`record Box<T>(T value) {}`'],
    ['Implement interface', '`record Student(String name) implements Printable {}`'],
    ['Static constant', '`static final String SCHOOL = "ABC";`'],
    ['Static method', '`static String getSchool() { ... }`']]
)
}, {
    title: 'Difference Between Java Classes and Java Records', ...table(
    ['Feature', 'Regular Java Class', 'Java Record'],
    [['Declaration', '`class Student`', '`record Student`'],
    ['Constructor', 'Usually manually declared', 'Automatically generated'],
    ['Fields', 'Can declare instance fields', 'Uses declared record components'],
    ['Accessors', 'Usually manually created', 'Automatically generated'],
    ['Getters', 'Commonly use `getName()`', 'Uses `name()`'],
    ['Setters', 'Can be created', 'Cannot reassign record components'],
    ['`equals()`', 'Can be overridden', 'Automatically generated'],
    ['`hashCode()`', 'Can be overridden', 'Automatically generated'],
    ['`toString()`', 'Can be overridden', 'Automatically generated'],
    ['Inheritance', 'Can extend an eligible class', 'Cannot extend another class'],
    ['Interfaces', 'Can implement interfaces', 'Can implement interfaces'],
    ['Methods', 'Supported', 'Supported'],
    ['Primary purpose', 'General-purpose object modeling', 'Data representation']])
}, TDSCOE('Complete Java Record Example', 'This example combines record declaration, constructors, accessor methods, custom methods, and automatically generated methods.', 
    ``, [
        code(`public record Student(String name, int age) {
    // Compact constructor
    public Student {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException(
                "Name cannot be empty"
            );
        }

        if (age < 0) {
            throw new IllegalArgumentException(
                "Age cannot be negative"
            );
        }
    }

    // Custom method
    public String getDetails() {
        return "Name: " + name + ", Age: " + age;
    }
}`, '', 'Student.java'),
        code(java(`// Create record objects
        Student student1 = new Student("John", 20);
        Student student2 = new Student("John", 20);
        Student student3 = new Student("Peter", 21);

        // Accessor methods
        System.out.println(student1.name());
        System.out.println(student1.age());

        // Custom method
        System.out.println(student1.getDetails());

        // Automatically generated toString()
        System.out.println(student1);

        // Automatically generated equals()
        System.out.println(student1.equals(student2));
        System.out.println(student1.equals(student3));

        // Automatically generated hashCode()
        System.out.println(
            student1.hashCode() == student2.hashCode()
        );`), '', 'Main.java')
    ],
    output(`John\n20\nName: John, Age: 20\nStudent[name=John, age=20]\ntrue\nfalse\ntrue`, [
    '**`John`** - Retrieved through `name()`.',
    '**`20`** - Retrieved through `age()`.',
    '**`Name: John, Age: 20`** - Returned by the custom `getDetails()` method.',
    '**`Student[name=John, age=20]`** - Generated by `toString()`.',
    '**`true`** - The first two records have equal component values.',
    '**`false`** - The first and third records have different component values.',
    '**`true`** - Equal record objects have equal hash codes.'
    ])
), keyTakeways([
    'Java Records were introduced in Java 14 as a preview feature.',
    'Java Records became a permanent language feature in Java 16.',
    'Records are special classes designed primarily for storing data.',
    'The `record` keyword declares a record.',
    'Record components define the data stored in a record.',
    'Java automatically generates a canonical constructor.',
    'Accessor methods retrieve component values.',
    '`toString()` displays the record\'s contents.',
    '`equals()` compares record objects based on component values.',
    '`hashCode()` generates a hash code based on component values.',
    'Records support canonical, compact, and overloaded constructors.',
    'Records can contain custom methods and static members.',
    'Records can implement interfaces and use generics.',
    'Records are shallowly immutable because their component fields are final.',
    'Records cannot extend other classes or declare additional instance fields.',
]), links([
    'Java Record Classes - [Oracle – Record Classes Documentation](https://docs.oracle.com/en/java/javase/24/language/records.html?utm_source=chatgpt.com) - Explains record declarations, components, constructors, and automatically generated methods.',
    'Java Record API - [Oracle – java.lang.Record API](https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Record.html?utm_source=chatgpt.com) - Explains the base class of all Java Records.',
    'Java Language Specification – Record Classes - [Oracle – Java Record Language Specification](https://docs.oracle.com/en/java/javase/16/docs/specs/records-jls.html?utm_source=chatgpt.com) - Provides the formal language rules governing record declarations and behavior.',
    'JEP 395 – Records - [OpenJDK – Records](https://openjdk.org/jeps/395?utm_source=chatgpt.com) - Explains the design goals and introduction of records as a permanent Java feature.'
])]
/*
Compatibility note: Java Records are supported without preview flags starting with JDK 16. The examples in this guide use standard Java record syntax.
**Recommended next topic:** Java Enums Cheat Sheet — definitions, syntax, constructors, methods, examples, outputs, and explanations.
*/