import { type Components } from "../../../../components/Documentation"

export const JSClasses: Components[] = [{
    title: '', definitions: []
}]
/* 
# **JavaScript Classes – Research and Comprehensive Cheat Sheet**

## **1. Definition of JavaScript Classes**

A **JavaScript Class** is a template or blueprint used to create objects. It defines the properties (data) and methods (functions) that objects created from the class can have.
Classes help developers organize code, reuse functionality, and represent real-world entities in programming.
JavaScript classes were introduced in **ECMAScript 2015 (ES6)**. They provide a more structured syntax for working with JavaScript's prototype-based object system.


### **Example of a real-world concept**

Consider a `Student` class.

A student may have the following properties:

- Name
- Age
- Course

A student may also perform the following actions:

- Introduce themselves
- Study
- Display their information

In JavaScript, these properties and actions can be grouped inside one class.

## **2. Basic JavaScript Class Syntax**

**General syntax:**

```
class ClassName {

    constructor(parameter1, parameter2) {
        this.property1 = parameter1;
        this.property2 = parameter2;
    }

    methodName() {
        // Statements
    }

}
```

### **Components of the syntax**

| Component                  | Definition                                      |
| -------------------------- | ----------------------------------------------- |
| `class`                    | Keyword used to declare a class.                |
| `ClassName`                | Name assigned to the class.                     |
| `{ }`                      | Defines the class body.                         |
| `constructor()`            | Special method used to initialize a new object. |
| `parameter1`, `parameter2` | Values received when an object is created.      |
| `this`                     | Refers to the current object instance.          |
| `property1`, `property2`   | Object properties that store data.              |
| `methodName()`             | Defines a function belonging to the class.      |

## **3. Creating a Class and an Object**

### **Definition**

An **object** is an instance of a class. It contains data and can use the methods defined by its class.

To create an object from a class, JavaScript uses the `new` keyword.

### **Syntax**

```
const objectName = new ClassName(arguments);
```

### **Components**

| Component    | Definition                                     |
| ------------ | ---------------------------------------------- |
| `const`      | Declares a variable that cannot be reassigned. |
| `objectName` | Variable that stores the created object.       |
| `new`        | Creates a new object instance.                 |
| `ClassName`  | Name of the class being instantiated.          |
| `arguments`  | Values passed to the constructor.              |

### **Example**

```
class Student {

    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

}

const student1 = new Student("John", 20);

console.log(student1);
```

**Output:**

```
Student { name: 'John', age: 20 }
```

**Explanation:**

1. `class Student` creates a class named `Student`.
2. `constructor(name, age)` receives two values.
3. `this.name = name` assigns the name to the object.
4. `this.age = age` assigns the age to the object.
5. `new Student("John", 20)` creates a new Student object.
6. `console.log()` displays the object.

The resulting object contains two properties: `name` and `age`.

## **4. Constructor in JavaScript**

### **Definition**

A **constructor** is a special method inside a class that automatically executes when a new object is created.

Its primary purpose is to initialize the properties of an object.

A class can have only one constructor method.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1



### **Syntax**

```
class ClassName {

    constructor(parameter1, parameter2) {

        this.property1 = parameter1;
        this.property2 = parameter2;

    }

}
```

### **Example**

```
class Car {

    constructor(brand, color) {
        this.brand = brand;
        this.color = color;
    }

}

const car1 = new Car("Toyota", "Black");

console.log(car1.brand);
console.log(car1.color);
```

**Output:**

```
Toyota
Black
```

**Explanation:**

- `constructor(brand, color)` initializes the car's properties.
- `this.brand` stores the car's brand.
- `this.color` stores the car's color.
- `new Car("Toyota", "Black")` creates a car object.
- `car1.brand` accesses the brand property.
- `car1.color` accesses the color property.

The constructor automatically runs when `car1` is created.

## **5. Properties in JavaScript Classes**

### **Definition**

**Properties** are variables or data values associated with an object. They describe the characteristics or attributes of an object.

For example, a `Student` object may have a name, age, and course.

### **Syntax**

```
class ClassName {

    propertyName = value;

}
```

Properties can also be initialized through a constructor.

### **Example**

```
class Student {

    name = "John";
    age = 20;
    course = "BSIT";

}

const student1 = new Student();

console.log(student1.name);
console.log(student1.age);
console.log(student1.course);
```

**Output:**

```
John
20
BSIT
```

**Explanation:**

- `name = "John"` assigns a default name.
- `age = 20` assigns a default age.
- `course = "BSIT"` assigns a default course.
- `new Student()` creates a Student object.
- The dot (`.`) operator accesses individual object properties.

Each newly created Student object receives its own instance properties.

## **6. Methods in JavaScript Classes**

### **Definition**

A **method** is a function defined inside a class that describes an action or behavior that an object can perform.

Methods can access the object's properties using the `this` keyword.

### **Syntax**

```
class ClassName {

    methodName() {

        // Statements

    }

}
```

To call a method:

```
objectName.methodName();
```

### **Example**

```
class Student {

    constructor(name) {
        this.name = name;
    }

    introduce() {
        console.log("My name is " + this.name);
    }

}

const student1 = new Student("John");

student1.introduce();
```

**Output:**

```
My name is John
```

**Explanation:**

1. The `Student` class is created.
2. The constructor receives the student's name.
3. The `introduce()` method defines the student's behavior.
4. `this.name` accesses the name property.
5. `student1.introduce()` calls the method.
6. The student's name is displayed.

## **7. Multiple Objects from One Class**

### **Definition**

JavaScript allows developers to create multiple objects using the same class. Each object follows the structure defined by the class but can contain different property values.

### **Syntax**

```
const object1 = new ClassName(value1);
const object2 = new ClassName(value2);
```

### **Example**

```
class Student {

    constructor(name, course) {
        this.name = name;
        this.course = course;
    }

    displayInfo() {
        console.log(this.name + " - " + this.course);
    }

}

const student1 = new Student("John", "BSIT");
const student2 = new Student("Mary", "BSCS");
const student3 = new Student("Peter", "BSHM");

student1.displayInfo();
student2.displayInfo();
student3.displayInfo();
```

**Output:**

```
John - BSIT
Mary - BSCS
Peter - BSHM
```

**Explanation:**

- One `Student` class is used to create three objects.
- Each object receives different constructor arguments.
- Each object has its own `name` and `course`.
- All three objects can use the same `displayInfo()` method.

This demonstrates code reusability because the developer does not need to create a separate class for every student.

## **8. Static Methods in JavaScript**

### **Definition**

A **static method** is a method that belongs to the class itself rather than to individual objects created from the class.

Static methods are commonly used for utility operations that do not require individual object properties.

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+1



### **Syntax**

```
class ClassName {

    static methodName() {

        // Statements

    }

}
```

To call a static method:

```
ClassName.methodName();
```

### **Example**

```
class Calculator {

    static add(a, b) {

        return a + b;

    }

}

console.log(Calculator.add(10, 5));
```

**Output:**

```
15
```

**Explanation:**

1. `class Calculator` creates the class.
2. `static` declares a method that belongs to the class.
3. `add(a, b)` receives two numbers.
4. `return a + b` returns their sum.
5. `Calculator.add(10, 5)` calls the method directly through the class name.

**Important:** You do not need to create an object using `new` to call a static method.

## **9. Static Properties in JavaScript**

### **Definition**

A **static property** is a property associated directly with a class instead of individual instances.

It is useful for storing information shared by the class.

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+1



### **Syntax**

```
class ClassName {

    static propertyName = value;

}
```

To access a static property:

```
ClassName.propertyName;
```

### **Example**

```
class School {

    static schoolName = "ABC University";

}

console.log(School.schoolName);
```

**Output:**

```
ABC University
```

**Explanation:**

- `static schoolName` declares a static property.
- `"ABC University"` is its assigned value.
- `School.schoolName` accesses the property directly through the class.

Unlike ordinary instance properties, static properties are not automatically available through individual objects.

## **10. Inheritance in JavaScript Classes**

### **Definition**

**Inheritance** is a feature that allows one class to acquire the properties and methods of another class.

It promotes code reuse and allows developers to create specialized classes based on existing classes.

In JavaScript, inheritance is implemented using the `extends` keyword.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1



### **Syntax**

```
class ParentClass {

    // Parent properties and methods

}

class ChildClass extends ParentClass {

    // Additional properties and methods

}
```

### **Components**

| Component     | Definition                                   |
| ------------- | -------------------------------------------- |
| `ParentClass` | Original class whose features are inherited. |
| `ChildClass`  | Class that inherits from the parent.         |
| `extends`     | Keyword used to establish inheritance.       |
| `{ }`         | Contains the child class body.               |

### **Example**

```
class Animal {

    eat() {
        console.log("This animal eats food.");
    }

}

class Dog extends Animal {

    bark() {
        console.log("The dog barks.");
    }

}

const dog1 = new Dog();

dog1.eat();
dog1.bark();
```

**Output:**

```
This animal eats food.
The dog barks.
```

**Explanation:**

1. `Animal` is the parent class.
2. `Dog` is the child class.
3. `extends Animal` allows `Dog` to inherit the `eat()` method.
4. `bark()` is an additional method belonging to `Dog`.
5. `new Dog()` creates a Dog object.
6. `dog1.eat()` calls the inherited method.
7. `dog1.bark()` calls the child's own method.

The Dog class can use both its own methods and the inherited methods of Animal.

## **11. The `super` Keyword**

### **Definition**

The `super` keyword is used to access the parent class's constructor and methods from within a child class.

When a child class defines its own constructor, it must call `super()` before accessing `this`.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1



### **Syntax**

```
class ChildClass extends ParentClass {

    constructor(parameter) {

        super(arguments);

        // Additional initialization

    }

}
```

### **Example**

```
class Person {

    constructor(name) {
        this.name = name;
    }

}

class Student extends Person {

    constructor(name, course) {

        super(name);

        this.course = course;

    }

}

const student1 = new Student("John", "BSIT");

console.log(student1.name);
console.log(student1.course);
```

**Output:**

```
John
BSIT
```

**Explanation:**

- `Person` is the parent class.
- `Student` inherits from `Person`.
- `super(name)` calls the parent constructor.
- `this.course = course` initializes an additional property.
- `new Student("John", "BSIT")` creates a student object.

The parent constructor initializes `name`, while the child constructor initializes `course`.

### **Using `super` to call a parent method**

```
class Animal {

    introduce() {
        console.log("I am an animal.");
    }

}

class Dog extends Animal {

    introduce() {
        super.introduce();

        console.log("I am a dog.");
    }

}

const dog1 = new Dog();

dog1.introduce();
```

**Output:**

```
I am an animal.
I am a dog.
```

**Explanation:**

`super.introduce()` calls the parent's `introduce()` method before executing the child's additional statement.

## **12. Encapsulation and Private Properties**

### **Definition**

**Encapsulation** is an object-oriented programming concept that combines data and methods within a class while controlling access to internal information.

JavaScript supports private class fields and methods using the `#` symbol. These private elements can only be accessed within the class where they are declared.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1



### **Syntax**

```
class ClassName {

    #privateProperty = value;

    methodName() {

        return this.#privateProperty;

    }

}
```

### **Example**

```
class BankAccount {

    #balance = 1000;

    getBalance() {

        return this.#balance;

    }

}

const account1 = new BankAccount();

console.log(account1.getBalance());
```

**Output:**

```
1000
```

**Explanation:**

1. `#balance` declares a private property.
2. `#balance = 1000` initializes its value.
3. `getBalance()` provides a public method to access the private property.
4. `account1.getBalance()` returns the balance.

The private property cannot be accessed directly outside the class.

For example:

```
console.log(account1.#balance);
```

This produces a `SyntaxError` because private fields cannot be referenced directly outside their declaring class.

## **13. Getters in JavaScript Classes**

### **Definition**

A **getter** is a special method used to retrieve or access a property value.

It allows a method to be accessed like an ordinary property without using parentheses.

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+1



### **Syntax**

```
class ClassName {

    get propertyName() {

        return value;

    }

}
```

### **Example**

```
class Student {

    constructor(name) {
        this.name = name;
    }

    get studentName() {

        return this.name;

    }

}

const student1 = new Student("John");

console.log(student1.studentName);
```

**Output:**

```
John
```

**Explanation:**

- `get` defines a getter.
- `studentName` is the getter's name.
- `return this.name` returns the student's name.
- `student1.studentName` accesses the getter without parentheses.

## **14. Setters in JavaScript Classes**

### **Definition**

A **setter** is a special method used to assign or update the value of a property.

It allows developers to perform additional operations when a property is changed.

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+1



### **Syntax**

```
class ClassName {

    set propertyName(value) {

        // Assign or process value

    }

}
```

### **Example**

```
class Student {

    constructor(name) {
        this.name = name;
    }

    set studentName(newName) {

        this.name = newName;

    }

}

const student1 = new Student("John");

student1.studentName = "Mary";

console.log(student1.name);
```

**Output:**

```
Mary
```

**Explanation:**

1. The constructor initially assigns `"John"` to `name`.
2. The setter `studentName` receives `"Mary"`.
3. `this.name = newName` updates the name.
4. `console.log()` displays the updated value.

**Important distinction:**

| Getter                                      | Setter                                    |
| ------------------------------------------- | ----------------------------------------- |
| Uses `get`.                                 | Uses `set`.                               |
| Retrieves a value.                          | Assigns or updates a value.               |
| Does not require parentheses when accessed. | Is triggered through property assignment. |

## **15. Class Expressions**

### **Definition**

A **class expression** is another way of defining a JavaScript class by assigning it to a variable.

Unlike a class declaration, a class expression is commonly assigned to a variable or used as part of another expression.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1



### **Syntax**

```
const ClassName = class {

    constructor() {

        // Initialization

    }

};
```

### **Example**

```
const Student = class {

    constructor(name) {
        this.name = name;
    }

    introduce() {
        console.log("My name is " + this.name);
    }

};

const student1 = new Student("John");

student1.introduce();
```

**Output:**

```
My name is John
```

**Explanation:**

- `const Student` declares a variable.
- `class` creates the class expression.
- The constructor initializes the name.
- `introduce()` defines the object's behavior.
- `new Student("John")` creates the object.

**Difference between class declaration and class expression:**

| Class declaration                            | Class expression                                 |
| -------------------------------------------- | ------------------------------------------------ |
| `class Student { }`                          | `const Student = class { };`                     |
| Declares a class directly.                   | Assigns a class to a variable.                   |
| Commonly used for regular class definitions. | Useful when a class is treated as an expression. |

## **16. Instance Methods vs. Static Methods**

These two types of methods differ in how they are accessed.

| Instance method                                | Static method                                                   |
| ---------------------------------------------- | --------------------------------------------------------------- |
| Belongs to an object instance.                 | Belongs to the class itself.                                    |
| Does not use the `static` keyword.             | Uses the `static` keyword.                                      |
| Requires an object to call it.                 | Can be called directly using the class name.                    |
| Can access instance properties through `this`. | Does not automatically have access to an instance's properties. |

### **Example**

```
class Student {

    constructor(name) {
        this.name = name;
    }

    introduce() {
        console.log("Hello, " + this.name);
    }

    static school() {
        console.log("ABC University");
    }

}

const student1 = new Student("John");

// Instance method
student1.introduce();

// Static method
Student.school();
```

**Output:**

```
Hello, John
ABC University
```

**Explanation:**

- `introduce()` is an instance method called through `student1`.
- `school()` is a static method called through `Student`.
- Both methods belong to the same class but have different access requirements.

## **17. Complete JavaScript Classes Example**

**Scenario:** Create a Student Management example using classes, constructors, properties, methods, and multiple objects.

### **JavaScript code**

```
class Student {

    constructor(name, age, course) {

        this.name = name;
        this.age = age;
        this.course = course;

    }

    introduce() {

        console.log("Student Information");
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
        console.log("Course: " + this.course);

    }

    static schoolName() {

        return "ABC University";

    }

}

// Create student objects

const student1 = new Student(
    "John",
    20,
    "BSIT"
);

const student2 = new Student(
    "Mary",
    21,
    "BSCS"
);

// Display student information

student1.introduce();

console.log("");

student2.introduce();

// Display school name

console.log("");

console.log("School: " + Student.schoolName());
```

### **Expected output**

```
Student Information
Name: John
Age: 20
Course: BSIT

Student Information
Name: Mary
Age: 21
Course: BSCS

School: ABC University
```

### **Explanation**

1. **Class declaration:** `class Student` creates a blueprint for student objects.
2. **Constructor:** Receives the name, age, and course.
3. **Properties:** Stores the student's information using `this`.
4. **Instance method:** `introduce()` displays the information of a particular student.
5. **Static method:** `schoolName()` returns the school's name.
6. **Object creation:** `new Student()` creates individual student objects.
7. **Method invocation:** `student1.introduce()` and `student2.introduce()` display each student's information.
8. **Static method invocation:** `Student.schoolName()` accesses the static method directly through the class.

This example demonstrates how JavaScript classes organize related information and functionality into reusable structures.

## **18. JavaScript Classes Syntax Cheat Sheet**

This table summarizes the most important class-related syntax.

| Concept            | Syntax                     | Purpose                         |
| ------------------ | -------------------------- | ------------------------------- |
| Class declaration  | `class Student { }`        | Creates a class.                |
| Constructor        | `constructor(name) { }`    | Initializes objects.            |
| Property           | `this.name = name`         | Stores object data.             |
| Class field        | `name = "John"`            | Declares an instance property.  |
| Object creation    | `new Student()`            | Creates an object.              |
| Access property    | `student.name`             | Retrieves a property.           |
| Instance method    | `display() { }`            | Defines object behavior.        |
| Call method        | `student.display()`        | Executes an instance method.    |
| Static method      | `static display() { }`     | Defines a class-level method.   |
| Static property    | `static school = "ABC"`    | Defines a class-level property. |
| Inheritance        | `class Dog extends Animal` | Inherits from another class.    |
| Parent constructor | `super(name)`              | Calls the parent constructor.   |
| Parent method      | `super.display()`          | Calls a parent method.          |
| Private property   | `#balance = 1000`          | Declares a private field.       |
| Getter             | `get name() { }`           | Retrieves a property value.     |
| Setter             | `set name(value) { }`      | Updates a property value.       |
| Class expression   | `const A = class { }`      | Assigns a class to a variable.  |

## **19. Important JavaScript Class Concepts**

JavaScript classes are closely related to the four fundamental principles of Object-Oriented Programming (OOP).

**1. Encapsulation**

Combining data and methods in one class while controlling access to internal data.

Example: Private properties using `#balance`.

**2. Inheritance**

Allowing a child class to reuse properties and methods from a parent class.

Example: `class Dog extends Animal`.

**3. Polymorphism**

Allowing different classes to provide their own implementations of the same method.

Example:

```
class Animal {
    sound() {
        console.log("Animal sound");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Bark!");
    }
}

class Cat extends Animal {
    sound() {
        console.log("Meow!");
    }
}

new Dog().sound();
new Cat().sound();
```

Output:

```
Bark!
Meow!
```

**4. Abstraction**

Hiding implementation details and exposing only the necessary functionality.

Example: A user calls `car.start()` without needing to know all the internal operations involved in starting the car.

*Note:* JavaScript does not have a dedicated `abstract class` keyword. Abstraction is implemented through class design, interfaces through conventions or TypeScript, and controlled access to implementation details.

## **20. Key Takeaways**

1. A class is a blueprint for creating objects.
2. An object is an instance of a class.
3. The `class` keyword declares a class.
4. The `constructor()` method initializes an object.
5. The `this` keyword refers to the current object instance.
6. Properties store information about an object.
7. Methods define the actions an object can perform.
8. The `new` keyword creates an object instance.
9. The `static` keyword defines class-level properties and methods.
10. The `extends` keyword enables inheritance.
11. The `super` keyword accesses parent class constructors and methods.
12. The `#` symbol declares private class elements.
13. Getters retrieve property values, while setters update them.
14. JavaScript classes use the prototype-based inheritance system underneath their syntax.

## **21. References and Further Reading**

These official learning resources provide additional explanations and examples:

1. [MDN – JavaScript Class Declaration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class?utm_source=chatgpt.com) – Class declaration, syntax, and behavior.
2. [MDN – Classes in JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Classes_in_JavaScript?utm_source=chatgpt.com) – Constructors, inheritance, and private fields.
3. [MDN – JavaScript Classes Reference](https://github.com/mdn/content/blob/main/files/en-us/web/javascript/reference/classes/index.md?plain=1\&utm_source=chatgpt.com) – Class components, methods, fields, and static members.
4. [MDN – JavaScript Constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/constructor?utm_source=chatgpt.com) – Constructor syntax and initialization.
5. [MDN – Private Elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements?utm_source=chatgpt.com) – Private properties and methods.
6. [MDN – Inheritance and the Prototype Chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain?utm_source=chatgpt.com) – How JavaScript inheritance works.
*/