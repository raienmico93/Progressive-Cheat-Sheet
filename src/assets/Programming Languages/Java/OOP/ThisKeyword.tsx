import { type Components } from "../../../../components/Documentation"
import { code, codeExample, java, keyTakeways, links, outputExample, syntax, table, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaThisKeyword: Components[] = [TDE('What is Java `this` Keyword', [
    'In Java, the `this` keyword** is a reference variable that refers to the current object of a class.',
    'It is commonly used inside instance methods and constructors to refer to the current object\'s fields, methods, and other constructors.',
    'In simpler terms, `this` means **the object that is currently executing a method or being constructed**.',
    'According to Java documentation, `this` refers to the object for which an instance method was invoked or the object being constructed.',
    <>Main purposes of the <code>this</code> keyword<ol>
    <li>To refer to the current object's instance variables.</li>
    <li>To distinguish instance variables from local variables and parameters.</li>
    <li>To call another method of the current object.</li>
    <li>To call another constructor within the same class.</li>
    <li>To pass the current object as an argument to another method.</li>
    <li>To return the current object from a method.</li>
    <li>To refer to an enclosing class object using qualified `this` in nested classes.</li>
    </ol></>], {
        ...syntax(`this.variableName;`, [
        '**`this`** - Refers to the current object. ',
        '**`.`** - Member access operator.       ',
        '**`variableName`** - Name of the instance variable.',
        '**`;`** - Terminates the Java statement.'
        ]), ...codeExample(`class Student {\n\tString name;\n\n\tvoid display() {\n\t\tSystem.out.println(this.name);\n\t}\n}`, 
            'The expression `this.name` accesses the `name` instance variable belonging to the current Student object.'
        )
    }
), TDList('Different Uses of the Java `this` Keyword', '', [
    TDSCOE('A. `this` to Refer to Instance Variables', 'The `this` keyword accesses an instance variable of the current object. It is especially useful when a constructor parameter or local variable has the same name as an instance variable.', 
        `this.variableName = value;`, code(java(`Student s1 = new Student("John");
\t\tSystem.out.println(s1.name);`, '', `String name;\n\n\tStudent(String name) {\n\t\tthis.name = name;\n\t}`, 'Student'), [
        '`String name;` declares an instance variable.',
        '`Student(String name)` declares a constructor parameter.',
        '`this.name` refers to the instance variable.',
        '`name` on the right side refers to the constructor parameter.',
        '`this.name = name;` assigns the parameter value to the instance variable.',
        '`new Student("John")` creates a Student object and initializes its name.'
        ]), 'John', '**Important:** Without `this`, the statement `name = name;` would assign the parameter to itself instead of initializing the instance variable.'
    ), TDSCOE('B. `this` to Call a Method', 'The `this` keyword can be used to call another instance method belonging to the current object.', 
        `this.methodName();`, code(java(`Student s1 = new Student();
\t\ts1.show();`, '', `void displayName() {\n\t\tSystem.out.println("My name is John.");\n\t}\n\n\tvoid show() {\n\t\tthis.displayName();\n\t}`, 'Student'), [
        '`displayName()` is an instance method.',
        '`show()` is another instance method.',
        '`this.displayName()` calls the `displayName()` method of the current object.',
        '`s1.show()` executes the `show()` method.'
        ]), 'My name is John.',
        '**Note:** Writing `displayName();` without `this` would also work in this example. The keyword makes the reference to the current object explicit.'
    ), TDSCOE('C. `this()` to Call Another Constructor', 'The `this()` keyword is used to call another constructor within the same class. This technique is called **constructor chaining**.', 
        `this(arguments);`, code(java(`Student s1 = new Student();\n\n\t\ts1.display();`, '', `String name;\n\tint age;\n
\tStudent() {\n\t\tthis("John", 20);\n\t}\n
\tStudent(String name, int age) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\t}\n
\tvoid display() {\n\t\tSystem.out.println("Name: " + name);\n\t\tSystem.out.println("Age: " + age);\n\t}`, 'Student'), [
        '`Student()` is the no-argument constructor.',
        '`this("John", 20)` calls the parameterized constructor.',
        '`Student(String name, int age)` receives the supplied arguments.',
        '`this.name = name` assigns the name to the instance variable.',
        '`this.age = age` assigns the age to the instance variable.',
        '`s1.display()` displays the initialized information.'
        ]), 'Name: John\nAge: 20', <>Important rules:<ul>
        <li>`this()` calls a constructor in the same class.</li>
        <li>It cannot be used as an ordinary method call.</li>
        <li>A constructor cannot directly or indirectly call itself through an endless constructor chain.</li>
        <li>In traditional Java constructor syntax, `this()` must be the first statement in the constructor body.</li></ul></>
    ), TDSCOE('D. `this` to Pass the Current Object as an Argument', 'The `this` keyword can pass the current object as an argument to another method.', 
        `methodName(this);`, code(java(`Student s1 = new Student();\n\n\t\ts1.show();`, '', `void display(Student s) {\n\t\tSystem.out.println("Student object received.");\n\t}\n
\tvoid show() {\n\t\tdisplay(this);\n\t}`, 'Student'), [
        '`display(Student s)` accepts a Student object as a parameter.',
        '`show()` calls the `display()` method.',
        '`display(this)` passes the current Student object.',
        'The parameter `s` receives the reference to that object.'
        ]), 'Student object received.', 'This is useful when one object needs to pass its own reference to another method.'
    ), TDSCOE('E. `this` to Return the Current Object', 'The `this` keyword can return the current object from an instance method.', 
        `return this;`, code(java(`Student s1 = new Student();\n\n\t\ts1.setName("John").display();`, '', `String name;\n
\tStudent setName(String name) {
\t\tthis.name = name;\n
\t\treturn this;
\t}\n
\tvoid display() {
\t\tSystem.out.println("Name: " + name);
\t}`, 'Student'), [
        '`setName()` accepts a name parameter.',
        '`this.name = name` assigns the parameter to the instance variable.',
        '`return this` returns the current Student object.',
        '`.display()` calls the display method on the returned object.'
        ]), 'Name: John',
        'This technique is commonly used in **method chaining**, where multiple method calls are connected in one statement.'
    ), TDSCOE('F. Qualified `this` in Nested Classes', 'Qualified `this` refers to an instance of an enclosing class from inside a nested inner class.', 
        `OuterClassName.this;`, code(java(`Outer outer = new Outer();\n\n\t\tOuter.Inner inner = outer.new Inner();\n\n\t\tinner.display();`, '', 
        `String message = "Outer class";\n
\tclass Inner {
\t\tString message = "Inner class";\n
\t\tvoid display() {
\t\t\tSystem.out.println(this.message);
\t\t\tSystem.out.println(Outer.this.message);
\t\t}
\t}`, 'Outer'), [
        '`this.message` refers to the `message` variable of the Inner object.',
        '`Outer.this.message` refers to the `message` variable of the enclosing Outer object.',
        'Qualified `this` helps distinguish between objects when nested classes have variables with identical names.'
        ]), 'Inner class\nOuter class'
    )
]), {
    title: 'Summary of Java `this` Keyword Syntax', ...table(
    ["Usage", "Syntax", "Purpose"],
    [["Access instance variable", "this.name", "Access current object's variable"],
    ["Assign instance variable", "this.name = name", "Distinguish field from parameter"],
    ["Call instance method", "this.display()", "Call current object's method"],
    ["Call another constructor", "this()", "Call another constructor in the same class"],
    ["Call parameterized constructor", "this(value)", "Pass arguments to another constructor"],
    ["Pass current object", "method(this)", "Send current object as an argument"],
    ["Return current object", "return this;", "Return current object"],
    ["Qualified this", "Outer.this", "Access enclosing class instance"]])
}, TDSCOE('Complete Example: Java `this` Keyword', 'The following program demonstrates multiple uses of `this` in one Java class.', 
    ``, code(java(`Employee emp = new Employee("John", 25);\n\n\t\temp.display();\n\t\temp.show();`, '', `String name;\n\tint age;\n
\t// Constructor\n\tEmployee(String name, int age) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\t}\n
\t// Method\n\tvoid display() {\n\t\tSystem.out.println("Employee Name: " + this.name);\n\t\tSystem.out.println("Employee Age: " + this.age);\n\t}\n
\t// Method that passes the current object\n\tvoid show() {\n\t\tprintEmployee(this);\n\t}\n
\tvoid printEmployee(Employee e) {\n\t\te.display();\n\t}`, 'Employee'), [
    '`Employee(String name, int age)` initializes the Employee object.',
    '`this.name = name` assigns the parameter to the instance variable.',
    '`this.age = age` assigns the age parameter to the instance variable.',
    '`this.name` and `this.age` access the current object\'s fields.',
    '`show()` calls `printEmployee(this)`.',
    '`this` passes the current Employee object to `printEmployee()`.',
    '`e.display()` invokes the display method using the received object reference.',
    'The employee information is displayed twice because `display()` is called directly and again through `show()`.'
    ]), 'Employee Name: John\nEmployee Age: 25\nEmployee Name: John\nEmployee Age: 25'
), TDList('Limitations and Rules of the `this` Keyword', 'There are important rules to remember when using `this` in Java.', [
        TDSCOE('Rule 1: Cannot Use `this` Inside a Static Method', 'The `this` keyword cannot be used directly inside a static method because static methods belong to the class rather than an individual object.', 
        ``, code(java(`display();`, '', `String name = "John";\n\n\tstatic void display() {\n\t\tSystem.out.println(this.name);\n\t}`, 'Student'), '', 'Incorrect example'), 
        'Compilation Error', 'The `display()` method is static. It does not have a current object reference, so `this.name` cannot be accessed.'
    ), TDSCOE('Rule 2: `this` Refers to the Current Object', 'Each object has its own instance variables. Therefore, `this` refers to whichever object is currently executing the instance method.', 
        ``, code(java(`Student s1 = new Student("John");\n\t\tStudent s2 = new Student("Mary");\n\n\t\ts1.display();\n\t\ts2.display();`, '', `String name;\n
\tStudent(String name) {
\t\tthis.name = name;
\t}\n
\tvoid display() {
\t\tSystem.out.println(this.name);
\t}`, 'Student'), [
        '`s1.display()` makes `this` refer to the first Student object.',
        '`s2.display()` makes `this` refer to the second Student object.',
        'Each object maintains its own `name` value.'
        ]), 'John\nMary'
    ), {
        title: 'Rule 3: `this()` and `this` Have Different Purposes', ...table(
        ["this", "this()"],
        [["Refers to the current object.", "Calls another constructor in the same class."],
        ["Accesses instance variables and methods.", "Performs constructor chaining."],
        ["Example: this.name", "Example: this(\"John\")"]])
    }
]), {
    ...TDE('Difference Between `this` and `super`', 'Both keywords are used in Java object-oriented programming, but they have different purposes.', {
        ...codeExample(`class Parent {\n\tString name = "Parent";\n}\n
class Child extends Parent {\n\tString name = "Child";\n\n\tvoid display() {\n\t\tSystem.out.println(this.name);\n\t\tSystem.out.println(super.name);\n\t}\n
\tpublic static void main(String[] args) {\n\t\tChild obj = new Child();\n\t\tobj.display();\n\t}\n}`), ...outputExample(`Child\nParent`, [
    '`this.name` accesses the `name` variable declared in the Child class.',
    '`super.name` accesses the `name` variable inherited from the Parent class.',
    'Both references are used within the same Child object.'
    ]),
    }), ...table(
        ["this keyword", "super keyword"],
        [["Refers to the current object.", "Refers to the immediate parent-class portion of the current object."],
        ["Accesses current-class members.", "Accesses accessible parent-class members."],
        ["Calls another constructor in the same class using this().", "Calls a parent-class constructor using super()."],
        ["Example: this.name", "Example: super.name"],
        ["Example: this.display()", "Example: super.display()"]])
}, TDE('Quick Review Cheat Sheet: Java `this` Keyword at a Glance', [
        '`this` is a reference to the current object.',
        <>Main Purposes<ul>
        <li>Access instance variables.</li><li>Call instance methods.</li><li>Call other constructors.</li>
        <li>Pass the current object.</li><li>Return the current object.</li><li>Access enclosing class instances.</li>
        </ul></>, <>Important Rule<ul>
            <li>Not allowed in static context</li>
            <li>`this` cannot be used directly inside a static method.</li>
        </ul></>
    ], {...syntax(`this.variableName;\nthis.methodName();\nthis();`)}
), keyTakeways([
    'The Java `this` keyword refers to the current object.',
    'It is commonly used to distinguish instance variables from constructor parameters.',
    'It can call other instance methods within the same object.',
    '`this()` allows constructor chaining within the same class.',
    'It can pass the current object as a method argument.',
    'It can return the current object using `return this`.',
    'Qualified `this` accesses an enclosing class instance.',
    'It cannot be used directly in a static method.',
    '`this` and `super` have different purposes in inheritance.'
]), links([
    '[Oracle Java Tutorials – Using the this Keyword](https://docs.oracle.com/javase/tutorial/java/javaOO/thiskey.html?utm_source=chatgpt.com) – Covers instance variables and constructor chaining.',
    '[Dev.java – More on Classes](https://dev.java/learn/language/oop/classes-objects/more-on-classes/?utm_source=chatgpt.com) – Explains the `this` keyword with practical examples.',
    '[Java Language Specification – Expressions, Section 15.8.3](https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-15.html?utm_source=chatgpt.com) – Provides the formal language rules for `this`.',
    '[Java Language Specification – Qualified this](https://docs.oracle.com/javase/specs/jls/se26/html/jls-15.html?utm_source=chatgpt.com) – Explains qualified references to enclosing class instances.'
])]
