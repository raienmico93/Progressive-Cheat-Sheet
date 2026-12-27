import { type Components } from "../../../../components/Documentation";

export const PythonClassesAndObjects: Components[] = [
    {
        title: ''
    }
]
/*
# **Python Classes and Objects – Research and Complete Cheat Sheet**

## **1. Introduction to Python Classes and Objects**

Python is an object-oriented programming (OOP) language. Object-oriented programming is a programming approach that organizes code using **classes and objects**.

Classes and objects allow programmers to organize data and functions into reusable structures. They make programs easier to maintain, understand, and expand.

## **2. Definition of Classes and Objects**

### **A. Class**

**Definition:** A class is a blueprint or template used to create objects. It defines the attributes (data) and methods (functions) that objects created from it can have.

A class describes the characteristics and behaviors that its objects can possess.

**Example:**

```
class Student:    name = "John"    age = 20
```

**Explanation:**

- `class` is the keyword used to define a class.
- `Student` is the name of the class.
- `name` and `age` are class attributes.
- The class provides a structure for creating student objects.

### **B. Object**

**Definition:** An object is an instance of a class. It is created using the class and can contain its own data and access the methods defined by that class.

An object represents a specific entity with its own attributes and behaviors.

**Example:**

```
class Student:    name = "John"    age = 20student1 = Student()print(student1.name)print(student1.age)
```

**Output:**

```
John
20
```

**Explanation:**

- `Student` is the class.
- `student1` is an object created from the `Student` class.
- `student1.name` accesses the object's name attribute.
- `student1.age` accesses the object's age attribute.
- `print()` displays the attribute values.

### **C. Relationship Between Classes and Objects**

A class serves as a blueprint, while an object is an actual instance created from that blueprint.

**Real-world example:**

- Class: Car
- Objects: Toyota, Honda, Mitsubishi
- Attributes: Brand, color, model, year
- Methods: Start, stop, accelerate

[Sample Animated Lesson Videos – Imagnica](https://images.openai.com/static-rsc-4/nH8hm5bBC3XjDKK4X7CYd2fsgxvM-D2EqBPvWX4XXHhHvaDwhENYmOWWB0PMCp9Y31V-T3Ds9AI1Q8AbXgd7dfCDznnR1nLim7tNFzbJN69XB7A_AEAHasOb-nS8NckaYqkPyrj6z6ofOqIjH-ICnbeVQf1tqTkN5TYFA4B3lMk?purpose=inline)

[imagnica.com](https://imagnica.com/showcase?utm_source=chatgpt.com)

A single class can create multiple objects, and each object can have different attribute values.

## **3. Basic Python Class Syntax**

**Definition:** Class syntax refers to the structure and rules used to declare a class in Python.

**General syntax:**

```
class ClassName:    attribute1 = value1    attribute2 = value2    def method_name(self):        statement
```

### **Components of the syntax**

| Component     | Definition / Purpose                                    |
| ------------- | ------------------------------------------------------- |
| `class`       | Keyword used to declare a class.                        |
| `ClassName`   | Name assigned to the class.                             |
| `:`           | Indicates the beginning of the class body.              |
| `attribute1`  | Variable that stores class data.                        |
| `def`         | Keyword used to define a function or method.            |
| `method_name` | Name of the method inside the class.                    |
| `self`        | Refers to the current object instance.                  |
| Indentation   | Identifies statements belonging to the class or method. |

**Example:**

```
class Animal:    species = "Mammal"    def describe(self):        print("This is an animal.")
```

**Output:**

```
```

There is no output because the code only defines a class and its method. It does not create an object or call the method.

## **4. Creating Objects in Python**

**Definition:** Creating an object, also called *instantiation*, is the process of producing an instance of a class.

**Syntax:**

```
object_name = ClassName()
```

### **Components**

| Component     | Description                               |
| ------------- | ----------------------------------------- |
| `object_name` | Variable that stores the created object.  |
| `=`           | Assignment operator.                      |
| `ClassName`   | Name of the class being instantiated.     |
| `()`          | Calls the class to create a new instance. |

**Example:**

```
class Student:    name = "John"student1 = Student()print(student1.name)
```

**Output:**

```
John
```

**Explanation:**

1. `class Student:` defines a class.
2. `name = "John"` creates a class attribute.
3. `student1 = Student()` creates an object.
4. `student1.name` accesses the name attribute.
5. `print()` displays the value.

## **5. The `__init__()` Method (Constructor)**

**Definition:** `__init__()` is a special method that automatically runs when a new object is created. It initializes the object's attributes with their starting values.

It is commonly called a constructor, although technically Python's object creation method is `__new__()`, while `__init__()` initializes the newly created object.

**Syntax:**

```
class ClassName:    def __init__(self, parameter1, parameter2):        self.attribute1 = parameter1        self.attribute2 = parameter2
```

### **Components**

| Component         | Description                                 |
| ----------------- | ------------------------------------------- |
| `def`             | Defines a method.                           |
| `__init__`        | Special initialization method.              |
| `self`            | Refers to the current instance.             |
| `parameter1`      | Receives a value when an object is created. |
| `self.attribute1` | Stores data in the current object.          |

### **Example**

```
class Student:    def __init__(self, name, age):        self.name = name        self.age = agestudent1 = Student("John", 20)print(student1.name)print(student1.age)
```

**Output:**

```
John
20
```

**Explanation:**

1. `Student` defines the class.
2. `__init__()` initializes the object's attributes.
3. `self.name = name` assigns the supplied name to the object.
4. `self.age = age` assigns the supplied age to the object.
5. `Student("John", 20)` creates an object and passes two arguments to `__init__()`.
6. `student1.name` and `student1.age` retrieve the stored values.

The `__init__()` method allows different objects to have different initial values.

## **6. Understanding the `self` Keyword**

**Definition:** `self` is a conventional parameter name that refers to the current instance of a class. It allows instance methods to access and modify the attributes and other methods belonging to that particular object.

**Syntax:**

```
class ClassName:    def method_name(self):        self.attribute = value
```

### **Components**

| Component   | Description                     |
| ----------- | ------------------------------- |
| `self`      | Refers to the current object.   |
| `.`         | Attribute access operator.      |
| `attribute` | Name of the object's attribute. |
| `value`     | Data assigned to the attribute. |

### **Example**

```
class Student:    def __init__(self, name):        self.name = name    def introduce(self):        print("My name is", self.name)student1 = Student("John")student1.introduce()
```

**Output:**

```
My name is John
```

**Explanation:**

- `self.name` refers to the name attribute of the current object.
- `introduce()` is an instance method.
- `student1.introduce()` calls the method using the `student1` object.
- Python automatically passes `student1` as the `self` argument.

**Important:** `self` is not a reserved Python keyword. It is a naming convention that Python programmers are expected to follow.

## **7. Attributes in Python Classes**

**Definition:** Attributes are variables associated with a class or an object. They store information or characteristics about the entity represented by the object.

There are two common types of attributes:

### **A. Class Attributes**

**Definition:** Class attributes are variables defined directly inside a class but outside its instance methods. They are shared through the class and can be accessed by its instances.

**Syntax:**

```
class ClassName:    attribute_name = value
```

**Example:**

```
class Student:    school = "ABC University"student1 = Student()student2 = Student()print(student1.school)print(student2.school)
```

**Output:**

```
ABC University
ABC University
```

**Explanation:**

- `school` is a class attribute.
- `student1` and `student2` are objects of the same class.
- Both objects can access the shared class attribute.

### **B. Instance Attributes**

**Definition:** Instance attributes are variables that belong to individual objects. Each object can have its own separate values.

They are commonly defined using `self` inside the `__init__()` method.

**Syntax:**

```
class ClassName:    def __init__(self, parameter):        self.attribute_name = parameter
```

**Example:**

```
class Student:    def __init__(self, name):        self.name = namestudent1 = Student("John")student2 = Student("Mary")print(student1.name)print(student2.name)
```

**Output:**

```
John
Mary
```

**Explanation:**

- `name` is an instance attribute.
- `student1` stores `"John"`.
- `student2` stores `"Mary"`.
- Each object maintains its own name value.

### **Difference Between Class Attributes and Instance Attributes**

| Class Attributes                         | Instance Attributes                      |
| ---------------------------------------- | ---------------------------------------- |
| Belong to the class.                     | Belong to individual objects.            |
| Commonly shared among instances.         | Each instance can have different values. |
| Defined directly inside the class.       | Commonly defined using `self`.           |
| Accessed through the class or instances. | Accessed through individual instances.   |

## **8. Methods in Python Classes**

**Definition:** A method is a function defined inside a class. It describes an action or behavior that an object can perform.

Methods allow objects to interact with and manipulate their attributes.

### **A. Instance Method**

**Definition:** An instance method is a method that operates on a particular object. It receives `self` as its first parameter.

**Syntax:**

```
class ClassName:    def method_name(self):        statement
```

**Example:**

```
class Student:    def study(self):        print("The student is studying.")student1 = Student()student1.study()
```

**Output:**

```
The student is studying.
```

**Explanation:**

- `study()` is an instance method.
- `self` identifies the object that calls the method.
- `student1.study()` executes the method.

### **B. Class Method**

**Definition:** A class method is a method that operates on the class itself rather than a specific object. It uses the `@classmethod` decorator and conventionally receives `cls` as its first parameter.

**Syntax:**

```
class ClassName:    @classmethod    def method_name(cls):        statement
```

**Example:**

```
class Student:    school = "ABC University"    @classmethod    def display_school(cls):        print(cls.school)Student.display_school()
```

**Output:**

```
ABC University
```

**Explanation:**

- `@classmethod` identifies the method as a class method.
- `cls` refers to the class itself.
- `cls.school` accesses the class attribute.
- `Student.display_school()` calls the method through the class.

### **C. Static Method**

**Definition:** A static method is a method that belongs to a class but does not automatically receive an instance or class reference. It uses the `@staticmethod` decorator.

**Syntax:**

```
class ClassName:    @staticmethod    def method_name():        statement
```

**Example:**

```
class Calculator:    @staticmethod    def add(a, b):        return a + bresult = Calculator.add(10, 5)print(result)
```

**Output:**

```
15
```

**Explanation:**

- `@staticmethod` defines a static method.
- `add(a, b)` accepts two ordinary arguments.
- `return a + b` returns their sum.
- `Calculator.add(10, 5)` calls the method through the class.

### **Comparison of Python Methods**

| Method          | First parameter | Decorator       | Main purpose                                                                    |
| --------------- | --------------- | --------------- | ------------------------------------------------------------------------------- |
| Instance method | `self`          | None required   | Works with an individual object.                                                |
| Class method    | `cls`           | `@classmethod`  | Works with class-level data.                                                    |
| Static method   | None required   | `@staticmethod` | Performs a related operation without automatic access to the instance or class. |

## **9. Accessing and Modifying Object Attributes**

**Definition:** Accessing attributes means retrieving the values stored in an object, while modifying attributes means changing their existing values.

### **A. Accessing Attributes**

**Syntax:**

```
object_name.attribute_name
```

**Example:**

```
class Car:    def __init__(self, brand):        self.brand = brandcar1 = Car("Toyota")print(car1.brand)
```

**Output:**

```
Toyota
```

**Explanation:** The dot operator (`.`) accesses the `brand` attribute of `car1`.

### **B. Modifying Attributes**

**Syntax:**

```
object_name.attribute_name = new_value
```

**Example:**

```
class Car:    def __init__(self, brand):        self.brand = brandcar1 = Car("Toyota")car1.brand = "Honda"print(car1.brand)
```

**Output:**

```
Honda
```

**Explanation:**

- Initially, `car1.brand` contains `"Toyota"`.
- The assignment changes the attribute to `"Honda"`.
- `print()` displays the updated value.

### **C. Deleting Attributes**

**Definition:** Deleting an attribute removes that attribute from an object.

**Syntax:**

```
del object_name.attribute_name
```

**Example:**

```
class Student:    def __init__(self):        self.name = "John"student1 = Student()del student1.nameprint(hasattr(student1, "name"))
```

**Output:**

```
False
```

**Explanation:**

- `del student1.name` removes the instance attribute.
- `hasattr()` checks whether the object still has the specified attribute.
- `False` means the attribute no longer exists on the object.

## **10. Creating Multiple Objects from One Class**

**Definition:** Python allows programmers to create multiple objects from a single class. Each object is an independent instance that can store different attribute values.

**Syntax:**

```
object1 = ClassName(value1)object2 = ClassName(value2)object3 = ClassName(value3)
```

### **Example**

```
class Student:    def __init__(self, name, course):        self.name = name        self.course = coursestudent1 = Student("John", "BSIT")student2 = Student("Mary", "BSCS")student3 = Student("Peter", "BSHM")print(student1.name, student1.course)print(student2.name, student2.course)print(student3.name, student3.course)
```

**Output:**

```
John BSIT
Mary BSCS
Peter BSHM
```

**Explanation:**

- `Student` is the class.
- `student1`, `student2`, and `student3` are three different objects.
- Each object receives different values.
- The same class structure is reused to create all three objects.
- Each object maintains its own attributes.

## **11. Checking Objects Using `isinstance()`

**Definition:** `isinstance()` is a built-in Python function that checks whether an object is an instance of a particular class or one of its subclasses.

**Syntax:**

```
isinstance(object_name, ClassName)
```

**Example:**

```
class Student:    passstudent1 = Student()print(isinstance(student1, Student))
```

**Output:**

```
True
```

**Explanation:**

- `student1` is an object created from the `Student` class.
- `isinstance()` checks whether `student1` belongs to the `Student` class.
- It returns `True` because the object is an instance of that class.

If the object does not belong to the specified class, the function returns `False`.

## **12. Complete Python Classes and Objects Example**

**Scenario:** Create a Student Management Program using classes and objects.

The program will store student information and display the student's details and average grade.

### **Step 1. Create the class**

```
class Student:    def __init__(self, name, course, grade):        self.name = name        self.course = course        self.grade = grade    def display_info(self):        print("Student Information")        print("Name:", self.name)        print("Course:", self.course)        print("Grade:", self.grade)    def check_result(self):        if self.grade >= 75:            print("Result: Passed")        else:            print("Result: Failed")
```

### **Step 2. Create objects**

```
student1 = Student("John", "BSIT", 90)student2 = Student("Mary", "BSCS", 85)
```

### **Step 3. Call the methods**

```
student1.display_info()student1.check_result()print()student2.display_info()student2.check_result()
```

### **Complete output**

Program output

```
Student Information
Name: John
Course: BSIT
Grade: 90
Result: Passed

Student Information
Name: Mary
Course: BSCS
Grade: 85
Result: Passed
```

### **Explanation of the program**

| Code                      | Explanation                                  |
| ------------------------- | -------------------------------------------- |
| `class Student:`          | Creates the Student class.                   |
| `__init__()`              | Initializes the student information.         |
| `self.name`               | Stores the student's name.                   |
| `self.course`             | Stores the student's course.                 |
| `self.grade`              | Stores the student's grade.                  |
| `display_info()`          | Displays the student's information.          |
| `check_result()`          | Checks whether the student passed or failed. |
| `student1`                | First object of the Student class.           |
| `student2`                | Second object of the Student class.          |
| `student1.display_info()` | Calls the first object's display method.     |
| `student2.display_info()` | Calls the second object's display method.    |

**Overall explanation:**

The program demonstrates how classes and objects work together. The `Student` class provides the structure, while `student1` and `student2` represent individual students. Each object stores its own information and can execute the methods defined in the class.

## **13. Python Classes and Objects Syntax Cheat Sheet**

This table summarizes the important syntax used in Python classes and objects.

| Concept                   | Syntax                          | Purpose                            |
| ------------------------- | ------------------------------- | ---------------------------------- |
| Class declaration         | `class Student:`                | Defines a class.                   |
| Object creation           | `student1 = Student()`          | Creates an object.                 |
| Constructor / initializer | `def __init__(self):`           | Initializes an object.             |
| Instance attribute        | `self.name = "John"`            | Creates an instance attribute.     |
| Class attribute           | `school = "ABC"`                | Creates a class attribute.         |
| Instance method           | `def display(self):`            | Defines an instance method.        |
| Class method              | `@classmethod`                  | Defines a class method.            |
| Static method             | `@staticmethod`                 | Defines a static method.           |
| Access attribute          | `student1.name`                 | Retrieves an attribute.            |
| Modify attribute          | `student1.name = "Mary"`        | Changes an attribute.              |
| Delete attribute          | `del student1.name`             | Deletes an attribute.              |
| Call method               | `student1.display()`            | Executes an instance method.       |
| Check object type         | `isinstance(student1, Student)` | Checks the object's class.         |
| Return a value            | `return value`                  | Sends a result back to the caller. |

## **14. Advantages of Using Classes and Objects**

1. **Code Reusability** – A class can be used to create multiple objects without repeatedly writing the same code.
2. **Organization** – Related data and functions can be grouped together.
3. **Maintainability** – Programs become easier to update and manage.
4. **Modularity** – Large programs can be divided into smaller, organized components.
5. **Encapsulation** – Data and the methods that operate on it can be grouped within a class.
6. **Scalability** – Classes provide a structure that makes larger applications easier to expand.

## **15. Summary and Key Takeaways**

- A **class** is a blueprint or template for creating objects.
- An **object** is an instance of a class.
- An **attribute** stores information about an object or class.
- A **method** defines an action that an object or class can perform.
- `__init__()` initializes an object's attributes when it is created.
- `self` refers to the current object instance.
- **Class attributes** are associated with the class and commonly shared among its instances.
- **Instance attributes** belong to individual objects.
- `@classmethod` defines a method that receives the class as its first argument.
- `@staticmethod` defines a method that does not automatically receive the instance or class.
- `isinstance()` checks whether an object is an instance of a particular class.

## **16. References and Further Reading**

The following resources provide additional information about Python classes and objects:

1. **Python Official Documentation – Classes:** [Python Tutorial: Classes](https://docs.python.org/3.12/tutorial/classes.html?utm_source=chatgpt.com)
2. **Python Official Documentation – Programming FAQ:** [Python Classes, Objects, and Methods](https://docs.python.org/3/faq/programming.html?highlight=hello+world\&utm_source=chatgpt.com)
3. **OpenStax – Classes and Instances:** [Introduction to Python Programming](https://openstax.org/books/introduction-python-programming/pages/11-2-classes-and-instances?utm_source=chatgpt.com)
4. **Khan Academy – Classes and Objects:** [Python Classes and Objects Video Tutorial](https://www.youtube.com/watch?v=ocWCzDAH5lI\&utm_source=chatgpt.com)

These references cover class definitions, object creation, attributes, methods, and object initialization.


**Recommended next topic:** Python Object-Oriented Programming (OOP) Principles, covering the four major concepts: Encapsulation, Inheritance, Polymorphism, and Abstraction. These concepts build on the classes and objects discussed in this research.
*/