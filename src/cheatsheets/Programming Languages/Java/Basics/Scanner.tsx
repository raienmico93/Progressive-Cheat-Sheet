import { type Components } from "../../../../components/Documentation"
import { codeSyntax, TDE } from "../../../../components/Reusable"

export const JavaScanner: Components[] = [TDE('What is Java Scanner?', [
    'The **Scanner class** in Java is a built-in class used to read and retrieve input from different sources, such as keyboard input, files, and strings.',
    <>It belongs to the `java.util` package and provides methods for reading different data types, including:<ul>
        <li>String</li><li>Integer (`int`)</li><li>Double (`double`)</li><li>Float (`float`)</li>
        <li>Long (`long`)</li><li>Boolean (`boolean`)</li><li>Short (`short`)</li><li>Byte (`byte`)</li>
    </ul></>,
    'The Scanner class divides input into smaller pieces called **tokens**. By default, tokens are separated by whitespace characters, such as spaces, tabs, and newlines.',
    'It also provides methods for reading an entire line of text.',
    '**Main purpose:** The Scanner class allows Java programs to accept user input and use that information in program operations.'], {
        syntaxes: [ // **Java Scanner Syntax** Before using Scanner, you must import the Scanner class.
            codeSyntax(``, [
                '',
                '',
                '',
                ''
            ], ''), codeSyntax(``, [
                '',
                '',
                '',
                ''
            ], ''), codeSyntax(``, [
                '',
                '',
                '',
                ''
            ], ''), 
        ]
    }
)]
/*
## 

### **A. Import syntax**

```java
import java.util.Scanner;
```

| `import`    | Java keyword used to access a class from a package. |
| `java.util` | Package containing utility classes.                 |
| `Scanner`   | Name of the class being imported.                   |
| `;`         | Terminates the statement.                           |

### **B. Scanner object declaration syntax**

```java
Scanner sc = new Scanner(System.in);
```

**Components:**

| Component   | Description                                                 |
| ----------- | ----------------------------------------------------------- |
| `Scanner`   | Data type or class name.                                    |
| `sc`        | Variable name that holds the Scanner object.                |
| `new`       | Keyword used to create an object.                           |
| `Scanner()` | Constructor used to initialize the Scanner object.          |
| `System.in` | Standard input stream, usually connected to keyboard input. |
| `;`         | Terminates the statement.                                   |

**Explanation:**

This statement creates a Scanner object named `sc`, which allows the program to receive input from the keyboard.

### **C. General syntax**

```java
Scanner variableName = new Scanner(System.in);

dataType variableName = scannerObject.inputMethod();
```

Example:

```java
Scanner sc = new Scanner(System.in);

String name = sc.nextLine();
```

The program creates a Scanner object and uses `nextLine()` to read a line of text.

## **3. Common Java Scanner Methods**

The following methods are commonly used when accepting user input.

### **A.&#x20;**`next()`**&#x20;– Read a Single Word**

**Definition:** Reads the next token from the input and returns it as a String. It stops reading at whitespace.

**Syntax:**

```java
scannerObject.next();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = sc.next();

        System.out.println("Hello, " + name);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
John Smith
```

**Output:**

```plaintext
Enter your name: John
Hello, John
```

**Explanation:**

- `next()` reads only the next token.
- Since whitespace separates tokens, it reads `John` and leaves `Smith` unread.
- The variable `name` stores `John`.
- `println()` displays the greeting.

### **B.&#x20;**`nextLine()`**&#x20;– Read an Entire Line**

**Definition:** Reads the remaining text on the current line and returns it as a String, including spaces.

**Syntax:**

```java
scannerObject.nextLine();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your full name: ");
        String name = sc.nextLine();

        System.out.println("Your name is " + name);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
John Smith
```

**Output:**

```plaintext
Enter your full name: John Smith
Your name is John Smith
```

**Explanation:**

Unlike `next()`, the `nextLine()` method reads the entire line, including spaces between words.

### **C.&#x20;**`nextInt()`**&#x20;– Read an Integer**

**Definition:** Reads the next input token and converts it into an integer value.

**Syntax:**

```java
int variableName = scannerObject.nextInt();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your age: ");
        int age = sc.nextInt();

        System.out.println("Your age is " + age);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
18
```

**Output:**

```plaintext
Enter your age: 18
Your age is 18
```

**Explanation:**

- `int` declares an integer variable.
- `nextInt()` retrieves the entered integer.
- The value `18` is stored in `age`.
- `println()` displays the stored value.

### **D.&#x20;**`nextDouble()`**&#x20;– Read a Decimal Number**

**Definition:** Reads the next input token and converts it into a double-precision decimal number.

**Syntax:**

```java
double variableName = scannerObject.nextDouble();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your grade: ");
        double grade = sc.nextDouble();

        System.out.println("Your grade is " + grade);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
95.75
```

**Output:**

```plaintext
Enter your grade: 95.75
Your grade is 95.75
```

**Explanation:**

- `double` declares a variable that can store decimal numbers.
- `nextDouble()` reads the decimal input.
- The value `95.75` is stored in `grade`.

### **E.&#x20;**`nextFloat()`**&#x20;– Read a Float Number**

**Definition:** Reads the next input token and converts it into a single-precision floating-point number.

**Syntax:**

```java
float variableName = scannerObject.nextFloat();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a price: ");
        float price = sc.nextFloat();

        System.out.println("Price: " + price);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
49.99
```

**Output:**

```plaintext
Enter a price: 49.99
Price: 49.99
```

**Explanation:**

The `nextFloat()` method reads a decimal number and stores it in a `float` variable.

### **F.&#x20;**`nextBoolean()`**&#x20;– Read a Boolean Value**

**Definition:** Reads the next input token and converts it into a Boolean value (`true` or `false`).

**Syntax:**

```java
boolean variableName = scannerObject.nextBoolean();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Are you a student? ");
        boolean student = sc.nextBoolean();

        System.out.println("Student: " + student);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
true
```

**Output:**

```plaintext
Are you a student? true
Student: true
```

**Explanation:**

- `boolean` declares a variable that stores either `true` or `false`.
- `nextBoolean()` reads the Boolean input.
- The entered value is stored in `student`.

### **G.&#x20;**`nextLong()`**&#x20;– Read a Long Integer**

**Definition:** Reads the next input token and converts it into a 64-bit integer (`long`).

**Syntax:**

```java
long variableName = scannerObject.nextLong();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        long number = sc.nextLong();

        System.out.println("Number: " + number);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
9876543210
```

**Output:**

```plaintext
Enter a number: 9876543210
Number: 9876543210
```

**Explanation:**

The `nextLong()` method reads a whole number and stores it in a `long` variable. It supports a larger range of integer values than `int`.

### **H.&#x20;**`nextShort()`**&#x20;– Read a Short Integer**

**Definition:** Reads the next input token and converts it into a 16-bit integer (`short`).

**Syntax:**

```java
short variableName = scannerObject.nextShort();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        short number = sc.nextShort();

        System.out.println("Number: " + number);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
100
```

**Output:**

```plaintext
Enter a number: 100
Number: 100
```

**Explanation:**

The `nextShort()` method reads an integer that must fit within the range of the Java `short` data type (-32,768 to 32,767).

### **I.&#x20;**`nextByte()`**&#x20;– Read a Byte Integer**

**Definition:** Reads the next input token and converts it into an 8-bit integer (`byte`).

**Syntax:**

```java
byte variableName = scannerObject.nextByte();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        byte number = sc.nextByte();

        System.out.println("Number: " + number);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
100
```

**Output:**

```plaintext
Enter a number: 100
Number: 100
```

**Explanation:**

The `nextByte()` method reads an integer within the range of the Java `byte` data type (-128 to 127).

## **4. Scanner Checking Methods**

These methods check whether the next input is available or whether it matches a particular data type.

### **A.&#x20;**`hasNext()`**&#x20;– Check for Available Input**

**Definition:** Checks whether another token is available in the input.

**Syntax:**

```java
scannerObject.hasNext();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a word: ");
        boolean result = sc.hasNext();

        System.out.println("Input available: " + result);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
Hello
```

**Output:**

```plaintext
Enter a word: Hello
Input available: true
```

**Explanation:**

The `hasNext()` method returns `true` when another token is available. Otherwise, it returns `false` when the input source has no more tokens.

### **B.&#x20;**`hasNextInt()`**&#x20;– Check for an Integer**

**Definition:** Checks whether the next input token can be interpreted as an integer.

**Syntax:**

```java
scannerObject.hasNextInt();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        boolean result = sc.hasNextInt();

        System.out.println("Is integer: " + result);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
25
```

**Output:**

```plaintext
Enter a number: 25
Is integer: true
```

**Explanation:**

The `hasNextInt()` method checks whether the next token is a valid integer without consuming that token.

### **C.&#x20;**`hasNextDouble()`**&#x20;– Check for a Double**

**Definition:** Checks whether the next input token can be interpreted as a double value.

**Syntax:**

```java
scannerObject.hasNextDouble();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a decimal: ");
        boolean result = sc.hasNextDouble();

        System.out.println("Is decimal: " + result);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
85.50
```

**Output:**

```plaintext
Enter a decimal: 85.50
Is decimal: true
```

**Explanation:**

The `hasNextDouble()` method checks whether the next token can be converted into a double value.

### **D.&#x20;**`hasNextLine()`**&#x20;– Check for Another Line**

**Definition:** Checks whether another line of input is available.

**Syntax:**

```java
scannerObject.hasNextLine();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a sentence: ");
        boolean result = sc.hasNextLine();

        System.out.println("Line available: " + result);

        sc.close();
    }
}
```

**Sample input:**

```plaintext
Java Programming
```

**Output:**

```plaintext
Enter a sentence: Java Programming
Line available: true
```

**Explanation:**

The `hasNextLine()` method checks whether another line is available without consuming that line.

## **5. Other Important Scanner Methods**

### **A.&#x20;**`close()`**&#x20;– Close the Scanner**

**Definition:** Closes the Scanner object and its underlying input source if that source is also closeable.

**Syntax:**

```java
scannerObject.close();
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("Scanner created.");

        sc.close();

        System.out.println("Scanner closed.");
    }
}
```

**Output:**

```plaintext
Scanner created.
Scanner closed.
```

**Explanation:**

The `close()` method releases resources associated with the Scanner. Closing a Scanner connected to `System.in` also closes the standard input stream, so avoid doing this if other parts of the program still need keyboard input.

### **B.&#x20;**`useDelimiter()`**&#x20;– Change the Input Separator**

**Definition:** Changes the pattern used by Scanner to separate input tokens.

**Syntax:**

```java
scannerObject.useDelimiter("pattern");
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner("John,20,Student");

        sc.useDelimiter(",");

        System.out.println(sc.next());
        System.out.println(sc.next());
        System.out.println(sc.next());

        sc.close();
    }
}
```

**Output:**

```plaintext
John
20
Student
```

**Explanation:**

By default, Scanner separates tokens using whitespace. The `useDelimiter(",")` method changes the separator to a comma.

### **C.&#x20;**`skip()`**&#x20;– Skip Matching Input**

**Definition:** Skips input that matches a specified regular expression pattern.

**Syntax:**

```java
scannerObject.skip("pattern");
```

**Example:**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner("ABC123");

        sc.skip("ABC");

        System.out.println(sc.next());

        sc.close();
    }
}
```

**Output:**

```plaintext
123
```

**Explanation:**

The `skip("ABC")` method skips the characters matching `ABC`. The remaining token is `123`.

## **6. Java Scanner Methods Cheat Sheet**

This table summarizes the most useful Scanner methods.

| Method            | Purpose                  | Return type |
| ----------------- | ------------------------ | ----------- |
| `next()`          | Reads one token          | `String`    |
| `nextLine()`      | Reads a line             | `String`    |
| `nextInt()`       | Reads an integer         | `int`       |
| `nextDouble()`    | Reads a decimal number   | `double`    |
| `nextFloat()`     | Reads a float number     | `float`     |
| `nextBoolean()`   | Reads a Boolean          | `boolean`   |
| `nextLong()`      | Reads a long integer     | `long`      |
| `nextShort()`     | Reads a short integer    | `short`     |
| `nextByte()`      | Reads a byte integer     | `byte`      |
| `hasNext()`       | Checks for another token | `boolean`   |
| `hasNextLine()`   | Checks for another line  | `boolean`   |
| `hasNextInt()`    | Checks for an integer    | `boolean`   |
| `hasNextDouble()` | Checks for a double      | `boolean`   |
| `close()`         | Closes Scanner           | `void`      |
| `useDelimiter()`  | Changes token separator  | `Scanner`   |
| `skip()`          | Skips matching input     | `Scanner`   |

[image](https://www.google.com/s2/favicons?domain=https://docs.oracle.com\&sz=32)

docs.oracle.com+1

## **7. Differences Between Common Scanner Methods**

Some Scanner methods have similar functions but produce different results.

| Methods                          | Difference                                                                                   |
| -------------------------------- | -------------------------------------------------------------------------------------------- |
| `next()` vs. `nextLine()`        | `next()` reads one token; `nextLine()` reads an entire line.                                 |
| `nextInt()` vs. `nextDouble()`   | `nextInt()` reads whole numbers; `nextDouble()` reads decimal or whole numeric values.       |
| `nextFloat()` vs. `nextDouble()` | Both read decimal values, but they use different precision.                                  |
| `hasNext()` vs. `next()`         | `hasNext()` checks for a token; `next()` retrieves it.                                       |
| `hasNextInt()` vs. `nextInt()`   | `hasNextInt()` checks whether a token is an integer; `nextInt()` retrieves it as an integer. |
| `hasNextLine()` vs. `nextLine()` | `hasNextLine()` checks for another line; `nextLine()` reads it.                              |
| `close()` vs. `useDelimiter()`   | `close()` closes Scanner; `useDelimiter()` changes how input is separated.                   |

## **8. Complete Java Scanner Example**

**Scenario:** Create a simple program that asks the user to enter their name, age, and grade, then displays the information.

### **Step 1: Complete Java program**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        // Create Scanner object
        Scanner sc = new Scanner(System.in);

        // Ask for user's name
        System.out.print("Enter your name: ");
        String name = sc.nextLine();

        // Ask for user's age
        System.out.print("Enter your age: ");
        int age = sc.nextInt();

        // Ask for user's grade
        System.out.print("Enter your grade: ");
        double grade = sc.nextDouble();

        // Display information
        System.out.println("\n--- USER INFORMATION ---");
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Grade: " + grade);

        // Close Scanner
        sc.close();
    }
}
```

### **Step 2: Sample input**

```plaintext
Enter your name: John Smith
Enter your age: 18
Enter your grade: 95.75
```

### **Step 3: Expected output**

**Console output**

Successful execution

Enter your name: John Smith\
Enter your age: 18\
Enter your grade: 95.75\
\
\--- USER INFORMATION ---\
Name: John Smith\
Age: 18\
Grade: 95.75

### **Step 4: Explanation of the program**

1. `import java.util.Scanner;` imports the Scanner class.
2. `Scanner sc = new Scanner(System.in);` creates a Scanner object.
3. `nextLine()` reads the user's complete name.
4. `nextInt()` reads the user's age as an integer.
5. `nextDouble()` reads the user's grade as a decimal number.
6. `System.out.println()` displays the collected information.
7. `sc.close()` closes the Scanner object.

The program demonstrates how Scanner accepts different data types and stores them in variables for later use.

## **9. Important Notes and Common Errors**

### **A. Difference between&#x20;**`next()`**&#x20;and&#x20;**`nextLine()`

One common beginner mistake is assuming that both methods read an entire sentence.

```java
String name = sc.next();
```

Input:

```plaintext
John Smith
```

Output:

```plaintext
John
```

However:

```java
String name = sc.nextLine();
```

Input:

```plaintext
John Smith
```

Output:

```plaintext
John Smith
```

### **B. The&#x20;**`nextInt()`**&#x20;and&#x20;**`nextLine()`**&#x20;issue**

When using `nextInt()` followed by `nextLine()`, the newline remaining after the integer input can cause `nextLine()` to return an empty string.

**Problematic example:**

```java
int age = sc.nextInt();
String name = sc.nextLine();
```

**Corrected example:**

```java
int age = sc.nextInt();
sc.nextLine(); // Consume remaining newline

String name = sc.nextLine();
```

**Explanation:**

The additional `nextLine()` consumes the leftover line ending so that the following `nextLine()` can read the user's actual text.

### **C. InputMismatchException**

**Definition:** An exception that occurs when the entered input does not match the expected data type.

Example:

```java
int age = sc.nextInt();
```

If the user enters:

```plaintext
John
```

The program throws:

```plaintext
InputMismatchException
```

**Explanation:**

The `nextInt()` method expects an integer, but the user entered text. Therefore, Scanner cannot convert the token into an integer.

You can prevent this by checking the input first:

```java
if (sc.hasNextInt()) {
    int age = sc.nextInt();
    System.out.println("Age: " + age);
} else {
    System.out.println("Invalid input.");
}
```

## **10. References and Further Reading**

The following official documentation provides additional information about Java Scanner:

1. [Oracle Java 26 – Scanner Class API](https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Scanner.html?utm_source=chatgpt.com) – Class definition, constructors, methods, and examples.
2. [Oracle Java 17 – Scanner Class API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Scanner.html?utm_source=chatgpt.com) – Scanner documentation for Java 17.
3. [Oracle Java 22 – Scanner Class API](https://docs.oracle.com/en/java/javase/22/docs/api/java.base/java/util/Scanner.html?utm_source=chatgpt.com) – Additional Scanner functionality and examples.

**Research conclusion:**

The Java Scanner class is an important input-handling tool that allows programs to receive information from users and other input sources. Its methods make it possible to read different data types, check input validity, separate tokens, and process complete lines of text.
Understanding Scanner is essential when learning Java fundamentals, particularly variables, data types, conditional statements, loops, and user interaction.

*/