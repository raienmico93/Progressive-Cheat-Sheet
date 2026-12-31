import { type Components } from "../../../../components/Documentation"
import { code, codeExample, java, links, output, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaSuperKeyword: Components[] = [TDE('What is Java `super` Keyword?', [
    'In Java, the `super`** keyword** is a reference keyword used in inheritance to refer to members of the immediate parent class (superclass).',
    'It allows a subclass (child class) to access or invoke members of its superclass, particularly when those members are overridden or hidden in the subclass.',
    <>The `super` keyword is commonly used for three purposes:<ol>
    <li><b>Accessing superclass variables</b> – Retrieves a variable declared in the parent class when the child class has a variable with the same name.</li>
    <li><b>Calling superclass methods</b> – Invokes an overridden method from the parent class.</li>
    <li><b>Calling superclass constructors</b> – Invokes a constructor of the parent class when creating an object of the child class.</li>
    </ol></>,
    'Java uses `extends` to establish inheritance between a superclass and a subclass.'], {
        ...codeExample(`class Animal {\n\t// Parent class\n}\n\nclass Dog extends Animal {\n\t// Child class\n}`, [
        '`Animal` is the superclass or parent class.',
        '`Dog` is the subclass or child class.',
        '`extends` establishes an inheritance relationship.',
        '`Dog` can use accessible members inherited from `Animal`.'
        ], 'Example of inheritance'), explanation: 'The `super` keyword provides a way to explicitly refer to the immediate superclass.'
    }
), TDE('General Syntax of the `super` Keyword', 'The Java `super` keyword has three commonly used forms.', {
    codeExamples: [
        code(`super.variableName;`, '', 'Accessing a superclass variable'),
        code(`super.methodName();`, '', 'Calling a superclass method'),
        code(`super();\n\nsuper(parameter1, parameter2);`, '', 'Calling a superclass constructor')
    ], explanations: [
        '**`super`** - Keyword that refers to the immediate superclass.',
        '**`.`** - Member access operator.',
        '**`variableName`** - Name of the superclass variable.',
        '**`methodName()`** - Method declared in the superclass.',
        '**`super()`** - Calls the superclass\'s no-argument constructor.',
        '**`parameter1, parameter2`** - Arguments passed to a matching superclass constructor.',
        '**`;`** - Terminates the Java statement.'
    ]
}), TDList('Uses of the Java `super` Keyword', '', [
    TDSCOE('A. `super` for Accessing Parent Class Variables', [
        'The `super` keyword can access a variable declared in the parent class when the child class declares another variable with the same name.',
        'This situation is called **variable hiding** or **field hiding**.'
        ], `super.variableName;`, code(java(`Dog dog = new Dog();\n\n\t\tdog.display();`, `class Animal {\n\tString name = "Animal";\n}\n
class Dog extends Animal {\n\tString name = "Dog";\n\n\tvoid display() {\n\t\tSystem.out.println(name);\n\t\tSystem.out.println(super.name);\n\t}\n}`), [
        'The `Animal` class declares a variable named `name` with the value `"Animal"`.',
        'The `Dog` class inherits from `Animal`.',
        'The `Dog` class declares another variable named `name` with the value `"Dog"`.',
        '`System.out.println(name)` accesses the variable declared in the current `Dog` class.',
        '`System.out.println(super.name)` accesses the variable declared in the parent `Animal` class.'
        ]), `Dog\nAnimal`, [
        '**Important:** The `super` keyword allows the child class to distinguish between its own variable and the hidden variable inherited from its parent class.',
        '**Key concept:** `name` accesses the child variable, while `super.name` accesses the parent variable.'
        ]
    ), TDSCOE('B. `super` for Calling Parent Class Methods', [
        'The `super` keyword can call a method declared in the parent class, especially when that method has been overridden by the child class.',
        'This allows the child class to execute the original parent-class implementation while maintaining its own overridden implementation.'
        ], `super.methodName();`, code(java(`Dog dog = new Dog();\n\n\t\tdog.sound();`, `class Animal {\n\tvoid sound() {\n\t\tSystem.out.println("Animal makes a sound.");\n\t}\n}\n
class Dog extends Animal {\n\t@Override\n\tvoid sound() {\n\t\tsuper.sound();\n\n\t\tSystem.out.println("Dog barks.");\n\t}\n}`), [
        'The `Animal` class defines a method named `sound()`.',
        'The `Dog` class inherits from `Animal`.',
        'The `Dog` class overrides the `sound()` method.',
        '`@Override` indicates that the method overrides an inherited method.',
        '`super.sound()` calls the original `sound()` method from the parent class.',
        '`System.out.println("Dog barks.")` executes the child class\'s implementation.'
        ]), `Animal makes a sound.\nDog barks.`, [
        '**Important:** Without `super.sound()`, calling `dog.sound()` would execute only the overridden method in the `Dog` class.',
        'With `super.sound()`, both the parent and child implementations are executed.'
        ]
    ), TDE('C. `super` for Calling Parent Class Constructors', [
            'The `super` keyword can invoke a constructor of the parent class from a child class constructor.',
            'This is useful when the parent class needs to initialize its variables before the child class performs its own initialization.',
            'There are two common forms: Calling a parent constructor **without** and **with** parameters'
        ], [{description: 'Calling a parent constructor without parameters',
            ...syntax(`super();`), ...codeExample(java(`Dog dog = new Dog();`, `class Animal {\n\tAnimal() {\n\t\tSystem.out.println("Animal constructor called.");\n\t}\n}\n
class Dog extends Animal {\n\tDog() {\n\t\tsuper();\n\n\t\tSystem.out.println("Dog constructor called.");\n\t}\n}`), [
            '`Animal()` is the constructor of the parent class.',
            '`Dog()` is the constructor of the child class.',
            '`super()` invokes the parent class constructor.',
            'The parent constructor executes before the remaining child constructor statements.',
            'The child constructor then executes its own statements.'
            ]), ...outputExample(`Animal constructor called.\nDog constructor called.`),
            explanation: 'This demonstrates **constructor chaining**, where constructors are called through an inheritance hierarchy.'
        }, {description: 'Calling a parent constructor with parameters',
            ...syntax(`super(parameter1, parameter2);`), ...codeExample(java(`Dog dog = new Dog("Buddy", 3);\n\n\t\tdog.display();`, `class Animal {\n\tString name;\n\tint age;\n
\tAnimal(String name, int age) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\n\t\tSystem.out.println("Parent constructor called.");\n\t}\n}\n
class Dog extends Animal {\n\tDog(String name, int age) {\n\t\tsuper(name, age);\n\n\t\tSystem.out.println("Child constructor called.");\n\t}\n\n\tvoid display() {\n\t\tSystem.out.println("Name: " + name);\n\t\tSystem.out.println("Age: " + age);\n\t}\n}`), [
            'The `Animal` class contains two variables: `name` and `age`.',
            'Its constructor accepts two parameters.',
            'The `Dog` constructor receives the same two parameters.',
            '`super(name, age)` passes the values to the parent constructor.',
            'The parent constructor initializes the inherited variables.',
            'The child constructor executes its own statement.',
            '`display()` accesses the initialized variables and displays their values.'
            ]), ...outputExample(`Parent constructor called.\nChild constructor called.\nName: Buddy\nAge: 3`),
            explanation: '**Important:** The arguments passed to `super()` must match an accessible constructor in the parent class.'
        }]
    )
]), {
    title: 'Comparison of the Three Uses of `super`', ...table(
    ["Usage", "Syntax", "Purpose"],
    [["Parent variable", "super.name;", "Accesses a parent variable."],
    ["Parent method", "super.display();", "Calls a parent method."],
    ["Parent constructor", "super();", "Calls a parent constructor."],
    ["Parameterized constructor", "super(\"John\", 20);", "Calls a matching parent constructor with arguments."]], 
    <>The main difference is what the `super` keyword accesses:<ul>
    <li>`super.variableName` accesses a superclass field.</li>
    <li>`super.methodName()` invokes a superclass method.</li>
    <li>`super()` invokes a superclass constructor.</li>
    </ul></>)
}, TDSCOE('Complete Example Using All Three Forms of `super`', 'The following example demonstrates accessing a parent variable, calling a parent method, and invoking a parent constructor in one Java program.', ``,
    code(java(`Student student = new Student("John");\n\t\tstudent.display();`, `class Person {
    String name = "Person";

    Person(String name) {
        System.out.println("Person constructor called.");
    }

    void display() {
        System.out.println("This is the Person class.");
    }
}

class Student extends Person {
    String name = "Student";

    Student(String name) {
        super(name);
        System.out.println("Student constructor called.");
    }

    void display() {
        System.out.println("Child variable: " + name);
        System.out.println("Parent variable: " + super.name);
        super.display();
        System.out.println("This is the Student class.");
    }
}`), [
        '**`extends Person`** - Establishes inheritance between `Student` and `Person`.',
        '**`super(name)`** - Calls the parameterized constructor of `Person`.',
        '**`name`** - Accesses the variable declared in `Student`.',
        '**`super.name`** - Accesses the variable declared in `Person`.',
        '**`super.display()`** - Calls the `display()` method of `Person`.',
        '**`student.display()`** - Executes the overridden `display()` method of `Student`'
    ]), output(`Person constructor called.\nStudent constructor called.\nChild variable: Student\nParent variable: Person\nThis is the Person class.\nThis is the Student class.`, [
    'The `main()` method creates a `Student` object.', // Execution sequence:
    'The `Student` constructor calls `super(name)`.',
    'The `Person` constructor executes first.',
    'The remaining statements in the `Student` constructor execute.',
    'The `display()` method of `Student` is called.',
    'The child variable is displayed.',
    'The parent variable is displayed using `super.name`.',
    'The parent method executes using `super.display()`.',
    'The remaining child method statement executes.'
    ]),
), {
    ...TD('Rules and Important Notes When Using `super`', 'The following rules should be remembered when working with Java inheritance.'), definitions: [
        '**Requires inheritance** - `super` is used in a class that has a superclass.',
        '**Refers to immediate parent** - It refers to the direct superclass, not an arbitrary ancestor.',
        '**Cannot access private members directly** - Private superclass fields and methods cannot be accessed directly through `super`.',
        '**Used in instance contexts** - Ordinary `super` member access cannot be used inside a static method.',
        '**Constructor invocation** - `super()` invokes a superclass constructor.',
        '**Constructor matching** - The arguments must match an accessible superclass constructor.',
        '**Constructor execution** - The superclass constructor executes before the remaining subclass constructor body.',
        '**Method overriding** - `super.methodName()` invokes the superclass implementation rather than the overriding implementation in the current class.',
        '**Field hiding** - `super.variableName` accesses an accessible superclass field hidden by a subclass field.',
        '** Constructor inheritance ** - Constructors are not inherited by subclasses.'
    ], example: {description: 'Important: What happens if `super()` is omitted?',
        ...codeExample(java(`Dog dog = new Dog();`, `class Animal {
    Animal() {
        System.out.println("Animal created.");
    }
}

class Dog extends Animal {
    Dog() {
        System.out.println("Dog created.");
    }
}`)),
        ...outputExample(`Animal created.\nDog created.`, [
        'Even though the `Dog` constructor does not explicitly contain `super()`, Java automatically inserts an implicit no-argument superclass constructor invocation when applicable.',
        'However, if the parent class does not have an accessible no-argument constructor, the child constructor must explicitly invoke an appropriate superclass constructor.'
        ]), explanation: '**Additional constructor note:** In traditional Java constructor syntax, an explicit `super()` call must be the first statement. Java 25 introduced flexible constructor bodies, which allow certain restricted statements before the superclass constructor invocation.'
    }
}, {
    ...TDSCOE('Difference Between `this` and `super`', 'Both `this` and `super` are Java keywords used in object-oriented programming, but they serve different purposes.', ``,
        java(`Child obj = new Child();\n\n\t\tobj.display();`, `class Parent {
    String name = "Parent";
}

class Child extends Parent {
    String name = "Child";

    void display() {
        System.out.println(this.name);
        System.out.println(super.name);
    }
}`),
        `Child\nParent`, [
        '`this.name` accesses the variable in the current `Child` object.',
        '`super.name` accesses the hidden variable declared in `Parent`.'
        ]
    ), ...table(
    ["this", "super"],
    [["Refers to the current object.", "Refers to the current object's immediate superclass implementation or members."],
    ["Accesses current class variables.", "Accesses superclass variables."],
    ["Calls current class methods.", "Calls superclass methods."],
    ["this() calls another constructor in the same class.", "super() calls a constructor in the parent class."],
    ["Used to distinguish instance variables from parameters.", "Used to distinguish inherited fields from hidden child fields."]])
}, {
    title: 'Common Mistakes When Using `super`', ...table(
    ["Incorrect usage", "Reason"],
    [["Using super() outside a constructor", "Constructor invocation syntax is only valid in a constructor."],
    ["Using super in a static method", "Ordinary superclass instance-member access requires an instance context."],
    ["Calling a nonexistent parent constructor", "The specified constructor must exist and be accessible."],
    ["Accessing super.privateVariable", "Private members cannot be directly accessed by a subclass."],
    ["Using super without a superclass", "A class must have a superclass to use ordinary superclass references."]]),
    lists: [{example: {
        description: 'Example of an incorrect usage',
        ...codeExample(`class Animal {\n\tprivate String name = "Animal";\n}\n\nclass Dog extends Animal {\n\tvoid display() {\n\t\tSystem.out.println(super.name);\n\t}\n}`),
        ...outputExample(`Compilation Error`, 'The variable `name` is declared `private` in `Animal`. Therefore, the `Dog` subclass cannot directly access it using `super.name`.')
    }}]
}, TDE('Quick Java `super` Keyword Cheat Sheet', 'Java `super` Quick Reference', {
    codeExamples: [
        code(`super.name;`, 'Accesses an inherited field hidden by a child field.', 'Access parent variable'),
        code(`super.display();`, 'Invokes the parent implementation of a method.', 'Call parent method'),
        code(`super();`, 'Invokes the no-argument parent constructor.', 'Call parent constructor'),
        code(`super(name, age);`, 'Call parameterized parent constructor', 'Passes arguments to a matching parent constructor.'),
        code(`class Child extends Parent { }`, 'Establishes the superclass-subclass relationship required for ordinary `super` usage.', 'Establish inheritance')
    ]
}), TD('Summary and Key Takeaways', [
    'The Java `super` keyword is an important concept in object-oriented programming, particularly in inheritance.',
    <>Remember these three main purposes:<ol>
        <li><b>Accessing parent variables:</b> Use `super.variableName` to access a superclass field.</li>
        <li><b>Calling parent methods:</b> Use `super.methodName()` to invoke a superclass method implementation.</li>
        <li><b>Calling parent constructors:</b> Use `super()` or `super(arguments)` to invoke a superclass constructor.</li>
    </ol></>, 'Understanding `super` helps programmers avoid confusion when parent and child classes have members with the same names, reuse existing methods, and initialize inherited properties properly.'
]), links([
    '[Oracle Java Tutorials – Using the Keyword super](https://docs.oracle.com/javase/tutorial/java/IandI/super.html?utm_source=chatgpt.com) — Covers superclass variables, overridden methods, and constructors.',
    '[Oracle Java Tutorials – Inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html?utm_source=chatgpt.com) — Explains superclass and subclass relationships.',
    '[Java Language Specification – Classes](https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-8.html?utm_source=chatgpt.com) — Covers constructor invocation rules.',
    '[Java Language Specification – Expressions](https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-15.html?utm_source=chatgpt.com) — Explains superclass member access and method invocation.'
])]
