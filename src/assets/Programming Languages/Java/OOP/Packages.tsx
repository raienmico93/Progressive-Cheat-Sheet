import { type Components } from "../../../../components/Documentation"
import { TD } from "../../../../components/Reusable"

export const JavaPackages: Components[] = [TD('', [
    '',
    ''
])]
/*
# **Java Packages – Complete Research and Cheat Sheet**

## **1. Definition of Java Packages**

A **Java Package** is a mechanism used to group related classes, interfaces, enumerations (enums), and other Java types into an organized namespace.

It helps programmers organize Java programs, avoid naming conflicts, control access to classes and members, and make code easier to maintain and reuse.

In simple terms, a Java package works like a folder that groups related Java files together.

**Example:**

```java
java.util
java.io
java.lang
java.awt
```

These are examples of built-in Java packages.

According to Oracle's Java documentation, packages provide two important functions:

1. **Namespace management** – Prevents naming conflicts between classes with the same name.
2. **Access protection** – Helps control which classes and members can be accessed from outside a package. 

   [image](https://www.google.com/s2/favicons?domain=https://docs.oracle.com\&sz=32)

   Oracle Docs+1



## **2. Importance and Uses of Java Packages**

Java packages are useful for the following reasons:

| Purpose                | Explanation                                                         |
| ---------------------- | ------------------------------------------------------------------- |
| Code organization      | Groups related classes and interfaces together.                     |
| Avoid naming conflicts | Allows classes with identical names to exist in different packages. |
| Code reusability       | Makes classes available for use in other parts of a program.        |
| Access protection      | Helps control access to classes and their members.                  |
| Maintainability        | Makes large applications easier to manage and update.               |
| Modularity             | Separates program components according to their functions.          |

**Example of avoiding naming conflicts:**

Imagine two programmers create a class named `Student`.

```java
school.Student
college.Student
```

Although both classes have the same name, they belong to different packages.

Java identifies them using their fully qualified names:

```java
school.Student
college.Student
```

Therefore, they can coexist without creating a naming conflict. 

[image](https://www.google.com/s2/favicons?domain=https://docs.oracle.com\&sz=32)

Oracle Docs+1



## **3. Types of Java Packages**

Java packages are commonly classified into two main types:

## **Types of Java Packages**

**Java Packages**

**1. Built-in Packages**

Provided by the Java platform

**2. User-defined Packages**

Created by programmers

### **A. Built-in Packages (Predefined Packages)**

**Definition:** Built-in packages are packages provided by the Java platform that contain ready-made classes, interfaces, and other types for performing common programming tasks.

Programmers can import and use these packages instead of creating every functionality from scratch.

**Common built-in packages:**

| Package     | Description                              | Example classes                  |
| ----------- | ---------------------------------------- | -------------------------------- |
| `java.lang` | Fundamental Java functionality           | `String`, `Math`, `System`       |
| `java.util` | Utility classes and collections          | `Scanner`, `ArrayList`, `Random` |
| `java.io`   | Input and output operations              | `File`, `FileReader`             |
| `java.net`  | Networking operations                    | `URL`, `Socket`                  |
| `java.awt`  | Graphical user interface and graphics    | `Button`, `Frame`                |
| `java.time` | Date and time operations                 | `LocalDate`, `LocalTime`         |
| `java.sql`  | Database connectivity and SQL operations | `Connection`, `ResultSet`        |

**Example: Using a built-in package**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = input.nextLine();

        System.out.println("Hello, " + name);

        input.close();
    }
}
```

**Sample input:**

```plaintext
Enter your name: John
```

**Output:**

```plaintext
Hello, John
```

**Explanation:**

1. `import java.util.Scanner;` imports the Scanner class from the `java.util` package.
2. `Scanner input` creates a Scanner object.
3. `System.in` allows the program to receive keyboard input.
4. `nextLine()` reads the user's entered text.
5. `System.out.println()` displays the greeting.
6. `input.close()` closes the Scanner.

**Important note:** The `java.lang` package is automatically available to Java programs, so it normally does not need to be imported explicitly. 

[image](https://www.google.com/s2/favicons?domain=https://docs.oracle.com\&sz=32)

Oracle Docs+1



### **B. User-defined Packages**

**Definition:** User-defined packages are packages created by programmers to organize their own classes, interfaces, and other Java types.

They are useful when developing applications that contain multiple classes or when separating program functionality into different components.

**Examples of user-defined package names:**

```java
package school;
package student;
package banking;
package com.example.library;
```

**Example:**

A programmer creates a package named `student` containing a class named `Student`.

```java
package student;

public class Student {

    public void display() {
        System.out.println("Welcome to Java Packages!");
    }
}
```

Another Java file can import and use the `Student` class.

```java
import student.Student;

public class Main {

    public static void main(String[] args) {

        Student s = new Student();

        s.display();
    }
}
```

**Output:**

```plaintext
Welcome to Java Packages!
```

**Explanation:**

- `package student;` declares that the `Student` class belongs to the `student` package.
- `public class Student` declares a publicly accessible class.
- `import student.Student;` imports the class into the `Main` program.
- `Student s = new Student();` creates an object.
- `s.display();` calls the method inside the imported class.

The two Java files should be organized in the corresponding package directory, as shown later in this research.

## **4. Java Package Declaration**

**Definition:** A package declaration is a statement that specifies which package a Java class or interface belongs to.

It uses the `package` keyword and must appear before import declarations and type declarations in a traditional Java source file.

### **Syntax**

```java
package package_name;
```

**Components:**

| Component      | Description                                  |
| -------------- | -------------------------------------------- |
| `package`      | Java keyword used to declare a package.      |
| `package_name` | Name of the package where the class belongs. |
| `;`            | Terminates the package declaration.          |

### **Example**

```java
package school;

public class Student {

    public static void main(String[] args) {
        System.out.println("This is the Student class.");
    }
}
```

**Output:**

```plaintext
This is the Student class.
```

**Explanation:**

- `package school;` places the class in the `school` package.
- `public class Student` declares the class.
- `main()` is the program's entry point.
- `System.out.println()` displays the message.

**Important:** The package declaration must match the intended package structure. For example, `package school;` normally corresponds to a directory named `school`.

## **5. Java Import Statement**

**Definition:** An import statement allows a Java program to use classes and interfaces from another package without repeatedly writing their fully qualified names.

The `import` keyword is used to access types from other packages.

There are several ways to use import statements.

### **A. Single-Type Import**

**Definition:** Imports one specific class or interface from another package.

**Syntax:**

```java
import package_name.class_name;
```

**Components:**

| Component      | Description                    |
| -------------- | ------------------------------ |
| `import`       | Keyword used to import a type. |
| `package_name` | Package containing the class.  |
| `class_name`   | Name of the specific class.    |
| `;`            | Ends the import statement.     |

**Example:**

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);

        System.out.println("Java Package Example");

        input.close();
    }
}
```

**Output:**

```plaintext
Java Package Example
```

**Explanation:**

The program imports only the `Scanner` class from `java.util`. It can then use `Scanner` directly without writing `java.util.Scanner` every time.

### **B. Importing an Entire Package**

**Definition:** Imports all accessible types directly contained in a specified package using the wildcard symbol (`*`).

**Syntax:**

```java
import package_name.*;
```

**Components:**

| Component      | Description                                                          |
| -------------- | -------------------------------------------------------------------- |
| `import`       | Import keyword.                                                      |
| `package_name` | Name of the package.                                                 |
| `.`            | Separates the package name from the wildcard.                        |
| `*`            | Wildcard representing all accessible types directly in that package. |
| `;`            | Ends the statement.                                                  |

**Example:**

```java
import java.util.*;

public class Main {

    public static void main(String[] args) {

        ArrayList<String> names = new ArrayList<>();

        names.add("John");
        names.add("Mary");
        names.add("Peter");

        System.out.println(names);
    }
}
```

**Output:**

```plaintext
[John, Mary, Peter]
```

**Explanation:**

1. `import java.util.*;` makes the accessible types in `java.util` available by their simple names.
2. `ArrayList<String>` creates a list that stores String values.
3. `add()` inserts elements into the list.
4. `System.out.println(names)` displays the contents.

**Important:** The wildcard does not automatically import classes from subpackages. For example, importing `java.util.*` does not import types from `java.util.concurrent`. 

[image](https://www.google.com/s2/favicons?domain=https://docs.oracle.com\&sz=32)

Oracle Docs+1



### **C. Fully Qualified Class Name**

**Definition:** A fully qualified class name identifies a class by combining its complete package name and class name.

This approach allows a programmer to use a class without writing an import statement.

**Syntax:**

```java
package_name.class_name objectName =
    new package_name.class_name();
```

**Example:**

```java
public class Main {

    public static void main(String[] args) {

        java.util.Scanner input =
            new java.util.Scanner(System.in);

        System.out.print("Enter your age: ");

        int age = input.nextInt();

        System.out.println("Your age is " + age);

        input.close();
    }
}
```

**Sample input:**

```plaintext
Enter your age: 18
```

**Output:**

```plaintext
Your age is 18
```

**Explanation:**

- `java.util.Scanner` identifies the Scanner class using its complete package name.
- No import statement is needed.
- `new java.util.Scanner(System.in)` creates a Scanner object.
- `nextInt()` reads an integer entered by the user.

### **D. Static Import**

**Definition:** A static import allows a Java program to access static members of another class without specifying the class name each time.

**Syntax:**

```java
import static package_name.class_name.member_name;
```

To import all accessible static members:

```java
import static package_name.class_name.*;
```

**Example:**

```java
import static java.lang.Math.PI;
import static java.lang.Math.sqrt;

public class Main {

    public static void main(String[] args) {

        double result = sqrt(25);

        System.out.println("PI = " + PI);
        System.out.println("Square root = " + result);
    }
}
```

**Output:**

```plaintext
PI = 3.141592653589793
Square root = 5.0
```

**Explanation:**

1. `import static java.lang.Math.PI;` imports the static constant `PI`.
2. `import static java.lang.Math.sqrt;` imports the static method `sqrt()`.
3. `sqrt(25)` calculates the square root of 25.
4. `PI` and `sqrt()` can be accessed without writing `Math.PI` and `Math.sqrt()`.

## **6. Components of a Java Package Program**

A Java program that uses packages commonly contains the following components:

| Component           | Description                                                 |
| ------------------- | ----------------------------------------------------------- |
| Package declaration | Specifies the package to which the class belongs.           |
| Import statement    | Allows the use of types from other packages.                |
| Class declaration   | Defines a class inside the package.                         |
| Access modifier     | Controls accessibility, such as `public` or default access. |
| Constructor         | Initializes objects when they are created.                  |
| Methods             | Define the operations performed by the class.               |
| Main method         | Entry point of a conventional standalone Java application.  |
| Object creation     | Creates an instance of a class using `new`.                 |

### **General Java Package Program Structure**

```java
// 1. Package declaration
package package_name;

// 2. Import statement
import another_package.class_name;

// 3. Class declaration
public class ClassName {

    // 4. Constructor
    public ClassName() {

    }

    // 5. Method
    public void display() {
        System.out.println("Hello Java!");
    }

    // 6. Main method
    public static void main(String[] args) {

        // 7. Object creation
        ClassName obj = new ClassName();

        obj.display();
    }
}
```

**Output:**

```plaintext
Hello Java!
```

**Explanation:**

The program declares a package, imports another type, defines a class, creates an object, and calls a method to display a message.

Note that not every Java source file needs every component. For example, a class does not need a constructor explicitly written if Java can provide a default constructor, and a library class does not necessarily need a `main()` method.

## **7. Java Package Naming Conventions**

Java package names follow conventions that improve readability and reduce naming conflicts.

| Convention                                  | Example               |
| ------------------------------------------- | --------------------- |
| Use lowercase letters                       | `student`             |
| Use meaningful names                        | `schoolmanagement`    |
| Use reverse-domain naming for organizations | `com.example.student` |
| Separate package levels with periods        | `com.example.school`  |
| Avoid spaces and special characters         | `studentrecords`      |

**Example of a hierarchical package name:**

```java
package com.example.school.student;
```

**Components:**

- `com` – Common organizational naming prefix.
- `example` – Organization or domain identifier.
- `school` – Application or project category.
- `student` – Specific package or functional area.

Reverse-domain naming helps organizations create globally distinctive package names. 

[image](https://www.google.com/s2/favicons?domain=https://docs.oracle.com\&sz=32)

Oracle Docs+1



## **8. Java Package Directory Structure**

Java packages are normally represented by corresponding directory structures.

**Example:**

Suppose a program contains a package named `school` and a class named `Student`.

The directory structure is:

```plaintext
JavaProject/
│
├── school/
│   └── Student.java
│
└── Main.java
```

**Student.java**

```java
package school;

public class Student {

    public void display() {
        System.out.println("Welcome, Student!");
    }
}
```

**Main.java**

```java
import school.Student;

public class Main {

    public static void main(String[] args) {

        Student student = new Student();

        student.display();
    }
}
```

**Output:**

```plaintext
Welcome, Student!
```

**Explanation:**

1. The `school` directory contains the `Student.java` source file.
2. `package school;` identifies the package.
3. `import school.Student;` makes the class available to `Main`.
4. `new Student()` creates an instance of the class.
5. `display()` executes the method defined in `Student`.

### **How to Compile and Run**

Open the terminal in the `JavaProject` directory.

**Step 1: Compile**

```bash
javac -d . school/Student.java Main.java
```

The `-d .` option tells the compiler to place generated class files in the current directory structure.

**Step 2: Run**

```bash
java Main
```

**Output:**

```plaintext
Welcome, Student!
```

## **9. Access Modifiers in Java Packages**

**Definition:** Access modifiers are keywords that determine whether classes, methods, constructors, and variables can be accessed from other classes or packages.

Java has four commonly discussed access levels.

| Access modifier       | Same class | Same package | Different package (subclass) | Different package (non-subclass) |
| --------------------- | ---------- | ------------ | ---------------------------- | -------------------------------- |
| `public`              | Yes        | Yes          | Yes                          | Yes                              |
| `protected`           | Yes        | Yes          | Yes\*                        | No                               |
| Default (no modifier) | Yes        | Yes          | No                           | No                               |
| `private`             | Yes        | No           | No                           | No                               |

\*Protected members in another package are accessible to subclasses under Java's protected-access rules, subject to additional restrictions.

### **Example: Default Access Modifier**

**Student.java**

```java
package school;

class Student {

    void display() {
        System.out.println("Student Information");
    }
}
```

**Main.java**

```java
package school;

public class Main {

    public static void main(String[] args) {

        Student s = new Student();

        s.display();
    }
}
```

**Output:**

```plaintext
Student Information
```

**Explanation:**

- Both classes belong to the `school` package.
- `Student` has no explicit access modifier, so it has package-private access.
- `display()` also has package-private access.
- `Main` can access both because it belongs to the same package.

If `Main` were placed in another package, it could not directly access this package-private class.

## **10. Java Subpackages**

**Definition:** A subpackage is a package that is organized under another package using a hierarchical naming structure.

It helps organize related classes into smaller groups.

**Example:**

```java
package school.student;
```

Here:

- `school` is the parent package.
- `student` is the subpackage.

### **Directory structure**

```plaintext
JavaProject/
│
└── school/
    │
    ├── School.java
    │
    └── student/
        └── Student.java
```

**Student.java**

```java
package school.student;

public class Student {

    public void display() {
        System.out.println("Student Subpackage");
    }
}
```

**Main.java**

```java
import school.student.Student;

public class Main {

    public static void main(String[] args) {

        Student s = new Student();

        s.display();
    }
}
```

**Output:**

```plaintext
Student Subpackage
```

**Explanation:**

- `school.student` identifies the subpackage.
- The `Student` class belongs to that subpackage.
- The import statement specifies the complete package and class name.
- The program creates a `Student` object and calls its `display()` method.

**Important:** A subpackage is a separate package, not automatically part of its parent package. For example, importing `school.*` does not automatically import classes in `school.student`.

## **11. Difference Between Built-in and User-defined Packages**

| Built-in Packages                               | User-defined Packages                                      |
| ----------------------------------------------- | ---------------------------------------------------------- |
| Provided by the Java platform.                  | Created by programmers.                                    |
| Contain ready-made classes and interfaces.      | Contain programmer-created classes and interfaces.         |
| Used for common programming tasks.              | Used to organize application-specific functionality.       |
| Examples: `java.util`, `java.io`.               | Examples: `school`, `banking`, `student`.                  |
| Usually do not require manual package creation. | Require package declarations when creating named packages. |

## **12. Difference Between `package` and `import`

These two keywords are essential when working with Java packages, but they have different purposes.

| `package`                                           | `import`                                              |
| --------------------------------------------------- | ----------------------------------------------------- |
| Declares which package a class belongs to.          | Allows a program to use types from another package.   |
| Uses the `package` keyword.                         | Uses the `import` keyword.                            |
| Normally appears at the beginning of a source file. | Appears after the package declaration, if one exists. |
| Example: `package school;`                          | Example: `import java.util.Scanner;`                  |

**Example:**

```java
package school;

import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);

        System.out.println("Java Packages");

        input.close();
    }
}
```

**Output:**

```plaintext
Java Packages
```

**Explanation:**

The `package` statement identifies where the class belongs, while the `import` statement makes the Scanner class available for use.

## **13. Java Packages Cheat Sheet**

This is a quick-reference table of the most important package-related syntax.

| Feature                | Syntax                             | Purpose                                                                         |
| ---------------------- | ---------------------------------- | ------------------------------------------------------------------------------- |
| Package declaration    | `package school;`                  | Declare a package.                                                              |
| Single import          | `import java.util.Scanner;`        | Import one class.                                                               |
| Wildcard import        | `import java.util.*;`              | Import accessible types in a package.                                           |
| Static import          | `import static java.lang.Math.PI;` | Import a static member.                                                         |
| Fully qualified name   | `java.util.Scanner`                | Identify a class using its complete name.                                       |
| User-defined package   | `package student;`                 | Create a named package.                                                         |
| Subpackage             | `package school.student;`          | Declare a hierarchical package.                                                 |
| Package-private access | `class Student {}`                 | Restrict class access to the same package.                                      |
| Public class           | `public class Student {}`          | Allow access to the class from other packages, subject to module accessibility. |
| Compile package        | `javac -d . Main.java`             | Compile and place class files in package directories.                           |

## **14. Summary and Key Takeaways**

Java packages are an important feature of Java programming because they provide organization, reusability, namespace management, and access protection.

The most important concepts to remember are:

1. A package groups related Java classes and interfaces.
2. Java has built-in and user-defined packages.
3. The `package` keyword declares a package.
4. The `import` keyword allows the use of types from other packages.
5. The wildcard `*` imports accessible types directly within a package.
6. Fully qualified names identify classes using their complete package names.
7. Static imports allow direct access to static members.
8. Subpackages organize classes using hierarchical package names.
9. Access modifiers determine the visibility of classes and their members.
10. Java package directory structures normally correspond to package names.

## **15. References and Further Reading**

The following references support the concepts and examples in this research.

1. **Oracle – Creating and Using Packages:** [Official Java Packages Tutorial](https://docs.oracle.com/javase/tutorial/java/package/packages.html?utm_source=chatgpt.com)
2. **Oracle – Using Package Members:** [Importing Classes and Packages](https://docs.oracle.com/javase/tutorial/java/package/usepkgs.html?utm_source=chatgpt.com)
3. **Oracle – Summary of Packages:** [Java Package Syntax and Rules](https://docs.oracle.com/javase/tutorial/java/package/summary-package.html?utm_source=chatgpt.com)
4. **Oracle – Java Language Specification, Chapter 7:** [Packages and Modules](https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-7.html?utm_source=chatgpt.com)
5. **Oracle – Java Package API:** [Java Package Class Documentation](https://docs.oracle.com/en/java/javase/20/docs/api/java.base/java/lang/Package.html?utm_source=chatgpt.com)

**Suggested next topic:** Java Access Modifiers (`public`, `private`, `protected`, and default), which are closely related to package access and visibility.
*/