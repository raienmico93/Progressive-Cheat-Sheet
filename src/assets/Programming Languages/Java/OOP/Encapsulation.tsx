import { type Components } from "../../../../components/Documentation"
import { code, codeExample, java, keyTakeways, links, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaEncapsulation: Components[] = [TD('What is Java Encapsulation?', [
    '**Java Encapsulation** is one of the four fundamental principles of Object-Oriented Programming (OOP). ',
    'It refers to the process of **binding data (variables) and the methods that operate on that data into a single unit (class), while restricting direct access to the internal data of that class.**',
    <>In Java, encapsulation is commonly implemented by:<ol>
        <li>Declaring class variables or fields as `private`.</li>
        <li>Providing `public` getter methods to retrieve private data.</li>
        <li>Providing `public` setter methods to modify private data in a controlled manner.</li>
    </ol></>,
    '**Simple explanation:** Encapsulation protects the data inside a class by preventing other classes from directly accessing or modifying its private variables. Instead, they must use methods provided by the class.',
    <>Other definitions<ol>
        <li><b>Data hiding:</b> Restricting direct access to an object's internal data using access modifiers such as `private`.</li>
        <li><b>Getter (Accessor):</b> A method used to retrieve the value of a private variable.</li>
        <li><b>Setter (Mutator):</b> A method used to modify the value of a private variable.</li>
        <li><b>Access control:</b> Determining which classes or parts of a program can access particular variables and methods.</li>
    </ol></>,
    'Java Encapsulation is an important OOP principle that combines data and methods within a class while controlling access to the internal data.'
]), TD('Purpose of Java Encapsulation', [ // Encapsulation is used to:
    '**Protect data:** Prevents unauthorized direct access to class variables.',
    '**Control data modification:** Allows developers to validate values before changing them.',
    '**Improve security:** Restricts access to sensitive information within an object.',
    '**Improve maintainability:** Internal implementation can be changed without necessarily affecting other classes.',
    '**Increase flexibility:** Developers can decide which variables can be read or modified.',
    '**Promote reusability:** Creates organized classes with clearly defined responsibilities.'
]), {
    ...TDE('Basic Syntax of Java Encapsulation', '', {
        ...syntax(`public class ClassName {\n
\t// Private variables
\tprivate DataType variableName;\n
\t// Getter method
\tpublic DataType getVariableName() {
\t\treturn variableName;
\t}\n
\t// Setter method
\tpublic void setVariableName(DataType variableName) {
\t\tthis.variableName = variableName;
\t}
}`, [
        '**`public`** - Access modifier that allows access from other classes, subject to class accessibility.',
        '**`class`** - Keyword used to declare a class.',
        '**`ClassName`** - Name of the class.',
        '**`private`** - Access modifier that restricts direct access to the declaring class.',
        '**`DataType`** - Specifies the type of data, such as `String`, `int`, or `double`.',
        '**`variableName`** - Name of the private variable or field.',
        '**`getVariableName()`** - Getter method that retrieves the variable\'s value.',
        '**`setVariableName()`** - Setter method that changes the variable\'s value.',
        '**`return`** - Sends a value back to the method caller.',
        '**`void`** - Indicates that the method does not return a value.',
        '**`this`** - Refers to the current object.',
        ], 'General syntax')
    })
}, TDList('Important Components of Encapsulation', '', [
    TDSCOE(
        'A. Private Variables', 'Private variables are class fields that can only be accessed directly within the class where they are declared.', 
        `private DataType variableName;`, 
        code('private String name;\nprivate int age;', [
            '`private` restricts direct access.',
            '`String` specifies that `name` stores text.',
            '`int` specifies that `age` stores an integer.',
            '`name` and `age` are the private fields.'
        ]), '', 'Other classes cannot directly access these fields.'
    ), TDSCOE(
        'B. Getter Method', 'A getter is a method used to retrieve or read the value of a private variable. It is also called an **accessor method**.', 
        `public DataType getVariableName() {\n    return variableName;\n}`, 
        code(`public String getName() {\n    return name;\n}`, [
            '`public` allows other accessible classes to call the method.',
            '`String` specifies the return type.',
            '`getName()` is the getter method.',
            '`return name` returns the current value of the private `name` variable.'
        ]), 'John'
    ), TDSCOE(
        'C. Setter Method', 'A setter is a method used to assign or modify the value of a private variable. It is also called a **mutator method**.', 
        `public void setVariableName(DataType variableName) {\n    this.variableName = variableName;\n}`, 
        code(`public void setName(String name) {\n    this.name = name;\n}`, [
            '`public` allows other accessible classes to call the method.',
            '`void` means the method does not return a value.',
            '`setName()` is the setter method.',
            '`String name` is the parameter that receives the new value.',
            '`this.name` refers to the object\'s field.',
            '`name` refers to the method parameter.',
        ]), 'The statement `this.name = name;` assigns the parameter\'s value to the object\'s private field.'
    )
]), TDList('Java Encapsulation Examples', '', [
    TDSCOE('Basic Encapsulation Using Getters and Setters', '**Scenario:** Create a `Student` class that stores a student\'s name and age. Use getter and setter methods to access and modify the private variables.', '',
        code(java(`Student student = new Student();\n
\t\tstudent.setName("John");
\t\tstudent.setAge(20);\n
\t\tSystem.out.println("Student Name: " + student.getName());
\t\tSystem.out.println("Student Age: " + student.getAge());`, `class Student {
\tprivate String name;
\tprivate int age;\n
\t// Setter for name
\tpublic void setName(String name) {
\t\tthis.name = name;
\t}\n
\t// Getter for name
\tpublic String getName() {
\t\treturn name;
\t}\n
\t// Setter for age
\tpublic void setAge(int age) {
\t\tthis.age = age;
\t}\n
\t// Getter for age
\tpublic int getAge() {
\t\treturn age;
\t}
}`), [
        '`class Student` creates a class named Student.',
        '`private String name` declares a private variable for the student\'s name.',
        '`private int age` declares a private variable for the student\'s age.',
        '`setName()` assigns a value to the private name variable.',
        '`getName()` retrieves the student\'s name.',
        '`setAge()` assigns a value to the private age variable.',
        '`getAge()` retrieves the student\'s age.',
        '`Student student = new Student();` creates a Student object.',
        '`student.setName("John")` assigns John to the student\'s name.',
        '`student.setAge(20)` assigns 20 to the student\'s age.',
        '`System.out.println()` displays the retrieved values.'
        ]), `Student Name: John\nStudent Age: 20`, '**Important concept:** The `Main` class cannot directly access the private `name` and `age` variables. It must use the public getter and setter methods.'
    ), TDSCOE('Encapsulation with Data Validation', [
        '**Scenario:** Create an `Employee` class that stores an employee\'s salary. The salary must not be negative.',
        'This example demonstrates how encapsulation controls the values assigned to private variables.'
    ], '',
        code(java(`Employee employee = new Employee();\n
\t\temployee.setSalary(25000);\n\t\tSystem.out.println("Salary: " + employee.getSalary());\n
\t\temployee.setSalary(-5000);\n\t\tSystem.out.println("Salary: " + employee.getSalary());`, `class Employee {
\tprivate double salary;\n
\t// Setter with validation
\tpublic void setSalary(double salary) {\n
\t\tif (salary >= 0) {
\t\t\tthis.salary = salary;
\t\t} else {
\t\t\tSystem.out.println("Invalid salary!");
\t\t}
\t}\n
\t// Getter
\tpublic double getSalary() {
\t\treturn salary;
\t}
}`), [
        '`private double salary` declares a private variable that stores the employee\'s salary.',
        '`setSalary(double salary)` receives the salary value.',
        '`if (salary >= 0)` checks whether the salary is non-negative.',
        '`this.salary = salary` updates the private variable if the condition is true.',
        '`else` executes when the submitted salary is negative.',
        '`System.out.println("Invalid salary!")` displays an error message.',
        '`getSalary()` retrieves the current salary.'
    ]), `Salary: 25000.0\nInvalid salary!\nSalary: 25000.0`, [
        '**Why is the output still 25000.0 after submitting -5000?**',
        'Because the setter rejects the negative value. The original salary remains unchanged.',
        'This demonstrates one of the most important advantages of encapsulation: **controlling how data is modified.**'
    ]
    ), TDSCOE('Encapsulation with Multiple Private Variables', '**Scenario:** Create a `Person` class that stores a person\'s name, age, and address.', '',
        java(`Person person = new Person();\n
\t\tperson.setName("Raien");
\t\tperson.setAge(20);
\t\tperson.setAddress("Angeles City");\n
\t\tSystem.out.println("Name: " + person.getName());
\t\tSystem.out.println("Age: " + person.getAge());
\t\tSystem.out.println("Address: " + person.getAddress());`, `class Person {\n
\tprivate String name;
\tprivate int age;
\tprivate String address;\n
\tpublic void setName(String name) {
\t\tthis.name = name;
\t}\n
\tpublic String getName() {
\t\treturn name;
\t}\n
\tpublic void setAge(int age) {
\t\tthis.age = age;
\t}\n
\tpublic int getAge() {
\t    return age;
\t}\n
\tpublic void setAddress(String address) {
\t\tthis.address = address;
\t}\n
\tpublic String getAddress() {
\t\treturn address;
\t}
}`), `Name: Raien\nAge: 21\nAddress: Angeles City`, [
            'This example demonstrates that one class can encapsulate multiple private variables.',
            'Each private variable has its own getter and setter method. The `Main` class accesses the information through these public methods rather than directly accessing the private variables.'
        ]
    ), TDSCOE('Encapsulation Without a Setter (Read-Only Data)', '**Scenario:** Create a `Product` class that stores a product ID. The product ID can be retrieved but cannot be changed through a public setter.', '',
        java(`Product product = new Product();\n
        System.out.println("Product ID: " + product.getProductId());`, `class Product {
    private int productId = 101;\n
    public int getProductId() {
        return productId;
    }
}`), `Product ID: 101`, [
            '`private int productId = 101` creates a private field with an initial value.',
            '`getProductId()` allows other classes to retrieve the value.',
            'No public setter is provided, so other classes cannot change the field through the class\'s public interface.',
            'The product ID is effectively read-only through the available public methods.',
            '**Important:** Encapsulation does not require every private variable to have both a getter and a setter. Developers can provide only the methods that are necessary.'
        ]
    )
]), {
    ...TDE('Access Modifiers in Java', [
        'Access modifiers are keywords that determine the visibility and accessibility of classes, variables, constructors, and methods.',
        'They are important in implementing encapsulation because they control which parts of a program can access particular members.',
        'Default access means package-private access.',
        'For `protected`, subclasses in other packages can access inherited protected members under Java\'s subclass access rules.'
    ], {
        codeExamples: [
            code(`private String name;`, 'Only code within the declaring class can directly access the variable.', 'A. Private'),
            code(`public void display() {\n\tSystem.out.println("Hello!");\n}`, 'The method can be accessed from other classes when the declaring class is accessible.', 'B. Public'),
            code(`protected int age;`, 'The variable is accessible within its package and through the applicable subclass access rules.', 'C. Protected'),
            code(`int number;`, 'When no access modifier is specified, the variable has package-private access.', 'D. Default'),
        ], explanation: '**Relationship to encapsulation:** Private fields combined with carefully selected public methods are a common approach to protecting and controlling object data.'
    }), ...table(
        ['Access modifier', 'Same class', 'Same package', 'Subclass in another package', 'Other packages'],
        [['`private`', 'Yes', 'No', 'No', 'No'],
        ['Default (no modifier)', 'Yes', 'Yes', 'No*', 'No'],
        ['`protected`', 'Yes', 'Yes', 'Yes**', 'No'],
        ['`public`', 'Yes', 'Yes', 'Yes', 'Yes']], '', 'Four access levels'
    )
}, {
    title: 'Difference Between Getter and Setter Methods', examples: [
        {description: 'Getter', ...codeExample(`public String getName() {\n    return name;\n}`), ...outputExample(`John`, '', 'Output when called')},
        {description: 'Setter', ...codeExample(`public void setName(String name) {\n    this.name = name;\n}`), ...outputExample(`student.setName("John");`, '', 'Example of calling the setter'),
            explanation: 'The setter assigns the value `John` to the private name field. The getter then retrieves that value.'
        },
    ], ...table(
        ['Getter', 'Setter'],
        [["Retrieves a variable's value.", "Modifies a variable's value."],
        ['Also called an accessor.', 'Also called a mutator.'],
        ['Usually returns a value.', 'Usually uses `void` as its return type.'],
        ['Usually does not require a parameter.', 'Usually accepts a parameter.'],
        ['Uses the `get` naming convention.', 'Uses the `set` naming convention.']]
    )
}, TDList('Advantages and Disadvantages of Java Encapsulation', '', [
    TD('Advantages', [
        '**Data protection:** Prevents direct access to private variables from other classes.',
        '**Data validation:** Allows developers to check values before accepting them.',
        '**Better security:** Limits access to internal object information.',
        '**Flexibility:** Allows controlled changes to the internal implementation.',
        '**Maintainability:** Makes programs easier to update and manage.',
        '**Reusability:** Encourages organized and reusable classes.',
        '**Read-only or write-only access:** Developers can choose which access methods to provide.'
    ]), TD('Disadvantages', [
        '**Additional code:** Writing getter and setter methods can increase the amount of code.',
        '**More method calls:** Accessing private variables requires calling methods instead of accessing fields directly.',
        '**Development time:** Creating and maintaining access methods may take additional time.',
        '**Poor implementation:** Providing unrestricted setters can weaken the intended data protection.',
    ]) 
]), {
    ...TD('Java Encapsulation Cheat Sheet', 'This section summarizes the most important syntax used in Java encapsulation.'), ...table(
        ['Concept', 'Syntax', 'Purpose'],
        [['Private variable', '`private String name;`', 'Restricts direct access.'],
        ['Public variable', '`public String name;`', 'Allows public access.'],
        ['Getter', '`public String getName()`', 'Retrieves a value.'],
        ['Setter', '`public void setName(String name)`', 'Changes a value.'],
        ['Return statement', '`return name;`', 'Returns a value.'],
        ['This keyword', '`this.name = name;`', "Refers to the current object's field."],
        ['Object creation', '`Student s = new Student();`', 'Creates an object.'],
        ['Calling setter', '`s.setName("John");`', 'Assigns a value.'],
        ['Calling getter', '`s.getName();`', 'Retrieves a value.'],
        ['Validation', '`if (age >= 18)`', 'Checks whether a value meets a condition.'],]
    )
}, {
    ...TD('Difference Between Encapsulation and Data Hiding', 'These concepts are related but are not exactly the same.'), ...table(
        ['Encapsulation', 'Data Hiding'],
        [['Bundles data and related methods into a class.', 'Restricts direct access to internal data.'],
        ["Focuses on organizing and controlling an object's state and behavior.", 'Focuses on restricting visibility and access.'],
        ['Commonly implemented using classes and access modifiers.', 'Commonly implemented using `private` fields and controlled methods.'],
        ['Provides a controlled interface for interacting with an object.', 'Prevents unwanted direct manipulation of internal data.']]
    ), example: {
        ...codeExample(`class Student {\n\tprivate String name;\n\n\tpublic String getName() {\n\t\treturn name;\n\t}\n\n\tpublic void setName(String name) {\n\t\tthis.name = name;\n\t}\n}`, [
            'Encapsulation: The `Student` class combines the `name` field and its related methods.',
            'Data hiding: The `private` keyword prevents other classes from directly accessing `name`.'
        ])
    }
}, keyTakeways([ // Remember these essential points:
    'Encapsulation protects the internal data of a class.', 'The `private` keyword restricts direct access to variables.', 'Getters retrieve private variable values.',
    'Setters modify private variable values.', 'The `this` keyword refers to the current object\'s instance.', 'Validation inside setters helps prevent invalid data.',
    'Encapsulation does not require every variable to have both a getter and setter.', 'Access modifiers determine the visibility of class members.', 'Encapsulation improves code organization, maintainability, and flexibility.',
    'Data hiding is an important part of implementing encapsulation.'
]), links([
    '[Oracle – Java Overview and Encapsulation](https://docs.oracle.com/en/database/oracle/oracle-database/26/jjdev/Java-overview.html?source=:so:ch:or:dg::::+:ow:lp:cpo::::RC_CORP231202P00004:DMO400323615\&utm_source=chatgpt.com) — Explains encapsulation as a fundamental OOP principle.',
    '[Oracle – Declaring Member Variables](https://docs.oracle.com/javase/tutorial/java/javaOO/variables.html?utm_source=chatgpt.com) — Discusses Java fields and access modifiers.',
    '[W3Schools – Java Encapsulation](https://www.w3schools.com/java/java_encapsulation.asp?utm_source=chatgpt.com) — Provides beginner-friendly getter and setter examples.',
    '[LaunchCode – Java Encapsulation](https://education.launchcode.org/java-web-development/chapters/classes/encapsulation.html?utm_source=chatgpt.com) — Explains properties, getters, setters, and data control.',
])]
