import { type Components } from "../../../../components/Documentation"

export const JSES6: Components[] = [
    {
        title: ''
    }
]

/* 
# **JavaScript ES6 Research and Cheat Sheet**

## **1. Definition of JavaScript ES6**

**JavaScript ES6**, also known as **ECMAScript 2015 (ES2015)**, is a major update to the JavaScript programming language released in 2015. It introduced new syntax and programming features that make JavaScript code easier to write, read, organize, and maintain.

ES6 improved JavaScript by introducing features such as:

- `let` and `const` for variable declarations.
- Arrow functions for shorter function syntax.
- Template literals for easier string formatting.
- Destructuring for extracting values from arrays and objects.
- Default parameters for assigning default argument values.
- Rest and spread operators for working with multiple values.
- Classes for object-oriented programming.
- Promises for asynchronous operations.
- Modules for organizing and sharing code.

**Purpose:** ES6 provides modern JavaScript syntax and features that help developers write more organized, reusable, and maintainable programs.

**Important note:** ES6 and ES2015 refer to the same JavaScript standard. ES6+ is a broader informal term that includes ES2015 and later ECMAScript versions.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+2



## **2. ES6 Features, Syntaxes, Examples, and Outputs**

### **A. `let` – Block-Scoped Variable Declaration**

**Definition:** `let` is a keyword used to declare a variable whose value can be reassigned. It is block-scoped, meaning it can only be accessed within the block where it is declared.

**Syntax:**

```
let variableName = value;
```

**Components:**

| Component      | Description                             |
| -------------- | --------------------------------------- |
| `let`          | Keyword used to declare a variable.     |
| `variableName` | Identifier or name of the variable.     |
| `=`            | Assignment operator.                    |
| `value`        | Initial value assigned to the variable. |
| `;`            | Statement terminator.                   |

**Example:**

```
let age = 18;

age = 20;

console.log(age);
```

**Output:**

```
20
```

**Explanation:**

1. `let age = 18` declares a variable named `age`.
2. `age = 20` changes its original value.
3. `console.log(age)` displays the updated value.

**Key point:** Use `let` when a variable needs to be reassigned.

### **B. `const` – Constant Variable Declaration**

**Definition:** `const` is a keyword used to declare a block-scoped variable that cannot be reassigned after initialization.

**Syntax:**

```
const variableName = value;
```

**Components:**

| Component      | Description                             |
| -------------- | --------------------------------------- |
| `const`        | Declares a constant binding.            |
| `variableName` | Name of the variable.                   |
| `=`            | Assignment operator.                    |
| `value`        | Initial value assigned to the variable. |

**Example:**

```
const school = "ABC University";

console.log(school);
```

**Output:**

```
ABC University
```

**Explanation:**

1. `const` declares a variable named `school`.
2. `"ABC University"` is assigned as its initial value.
3. `console.log()` displays the value.

**Key point:** A `const` variable cannot be reassigned. However, if it contains an object or array, its contents can still be modified.

### **C. Arrow Functions – Shorter Function Syntax**

**Definition:** Arrow functions provide a shorter syntax for writing JavaScript functions. They use the arrow symbol `=>` and have lexical `this` behavior.

**Syntax:**

```
const functionName = (parameters) => {
    // statements
};
```

**Components:**

| Component      | Description                         |
| -------------- | ----------------------------------- |
| `const`        | Declares the function variable.     |
| `functionName` | Name of the function.               |
| `=`            | Assigns the function to a variable. |
| `(parameters)` | Values received by the function.    |
| `=>`           | Arrow function operator.            |
| `{ }`          | Contains the function body.         |

**Example:**

```
const greet = (name) => {
    return "Hello, " + name;
};

console.log(greet("John"));
```

**Output:**

```
Hello, John
```

**Explanation:**

1. `greet` is the function name.
2. `name` is the parameter.
3. `=>` defines the arrow function.
4. `return` sends the resulting string back.
5. `greet("John")` calls the function with `"John"` as its argument.

**Shorter syntax:**

```
const add = (a, b) => a + b;

console.log(add(5, 3));
```

**Output:**

```
8
```

The shorter version automatically returns the expression when the function body does not use curly braces.

### **D. Template Literals – String Interpolation**

**Definition:** Template literals allow developers to create strings using backticks and insert variables or expressions directly into strings using `${}`.

**Syntax:**

```
`Text ${variableName}`
```

**Components:**

| Component           | Description                           |
| ------------------- | ------------------------------------- |
| Backticks (`` ` ``) | Enclose the template literal.         |
| `${ }`              | Inserts a variable or expression.     |
| `variableName`      | Value to be inserted into the string. |

**Example:**

```
const name = "John";
const age = 20;

const message = `My name is ${name} and I am ${age} years old.`;

console.log(message);
```

**Output:**

```
My name is John and I am 20 years old.
```

**Explanation:**

1. `name` stores `"John"`.
2. `age` stores `20`.
3. `${name}` inserts the name into the string.
4. `${age}` inserts the age into the string.
5. `console.log()` displays the complete message.

**Key point:** Template literals make string concatenation easier and support multiline strings.

### **E. Destructuring – Extracting Values from Arrays and Objects**

**Definition:** Destructuring is an ES6 feature that allows developers to extract values from arrays or properties from objects and assign them to separate variables.

There are two main types:

**1. Array Destructuring**

**Syntax:**

```
const [variable1, variable2] = arrayName;
```

**Example:**

```
const colors = ["Red", "Blue", "Green"];

const [first, second, third] = colors;

console.log(first);
console.log(second);
console.log(third);
```

**Output:**

```
Red
Blue
Green
```

**Explanation:**

- `colors` contains three array elements.
- `[first, second, third]` extracts the array values according to their positions.
- `first` receives `"Red"`.
- `second` receives `"Blue"`.
- `third` receives `"Green"`.

**2. Object Destructuring**

**Syntax:**

```
const { property1, property2 } = objectName;
```

**Example:**

```
const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

const { name, age, course } = student;

console.log(name);
console.log(age);
console.log(course);
```

**Output:**

```
John
20
BSIT
```

**Explanation:**

- `student` is an object containing three properties.
- `{ name, age, course }` extracts the corresponding property values.
- Each property is assigned to a variable with the same name.

**Key point:** Destructuring reduces the need to repeatedly access individual array elements or object properties.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN



### **F. Default Parameters – Default Function Values**

**Definition:** Default parameters allow developers to assign default values to function parameters when no argument is provided or when the argument is `undefined`.

**Syntax:**

```
function functionName(parameter = defaultValue) {
    // statements
}
```

**Components:**

| Component      | Description                                             |
| -------------- | ------------------------------------------------------- |
| `function`     | Declares a function.                                    |
| `functionName` | Name of the function.                                   |
| `parameter`    | Receives an argument.                                   |
| `=`            | Assigns the default value.                              |
| `defaultValue` | Value used when the argument is omitted or `undefined`. |

**Example:**

```
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}

console.log(greet("John"));
console.log(greet());
```

**Output:**

```
Hello, John!
Hello, Guest!
```

**Explanation:**

1. The function `greet()` accepts a parameter named `name`.
2. `"Guest"` is the default parameter value.
3. When `"John"` is provided, the function uses `"John"`.
4. When no argument is provided, the function uses `"Guest"`.

### **G. Rest Parameters – Collect Multiple Arguments**

**Definition:** Rest parameters allow a function to accept an unlimited number of arguments and collect them into a single array.

**Syntax:**

```
function functionName(...parameterName) {
    // statements
}
```

**Components:**

| Component       | Description                               |
| --------------- | ----------------------------------------- |
| `function`      | Declares a function.                      |
| `functionName`  | Function identifier.                      |
| `...`           | Rest operator in a parameter declaration. |
| `parameterName` | Array containing the received arguments.  |

**Example:**

```
function sum(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log(sum(10, 20, 30, 40));
```

**Output:**

```
100
```

**Explanation:**

1. `...numbers` collects all arguments into an array.
2. The array contains `[10, 20, 30, 40]`.
3. `reduce()` adds all the numbers together.
4. `console.log()` displays the total.

### **H. Spread Operator – Expanding Array or Object Values**

**Definition:** The spread syntax allows developers to expand elements of an iterable, such as an array, or enumerable properties of an object into another array, object, or function call.

**Syntax:**

```
...arrayName
```

**Example:**

```
const numbers = [1, 2, 3];

const newNumbers = [...numbers, 4, 5];

console.log(newNumbers);
```

**Output:**

```
[1, 2, 3, 4, 5]
```

**Explanation:**

1. `numbers` contains three elements.
2. `...numbers` expands the elements of the original array.
3. `4` and `5` are added to the new array.
4. `newNumbers` contains all five elements.

**Key point:** Spread and rest use the same `...` syntax, but their purposes are different.

- Rest collects multiple values.
- Spread expands multiple values.

### **I. Classes – Object-Oriented Programming**

**Definition:** Classes provide a structured way to create objects and define their properties and methods. They serve as templates for creating objects.

**Syntax:**

```
class ClassName {
    constructor(parameters) {
        // initialize properties
    }

    methodName() {
        // statements
    }
}
```

**Components:**

| Component       | Description                                   |
| --------------- | --------------------------------------------- |
| `class`         | Declares a class.                             |
| `ClassName`     | Name of the class.                            |
| `constructor()` | Special method that initializes a new object. |
| `parameters`    | Values passed when creating an object.        |
| `this`          | Refers to the current object instance.        |
| `methodName()`  | Defines an action or behavior of the object.  |

**Example:**

```
class Student {
    constructor(name, course) {
        this.name = name;
        this.course = course;
    }

    introduce() {
        return `I am ${this.name}, taking ${this.course}.`;
    }
}

const student1 = new Student("John", "BSIT");

console.log(student1.introduce());
```

**Output:**

```
I am John, taking BSIT.
```

**Explanation:**

1. `class Student` creates a class named `Student`.
2. `constructor()` initializes the object's properties.
3. `this.name` stores the student's name.
4. `this.course` stores the student's course.
5. `new Student()` creates a new Student object.
6. `introduce()` returns a formatted message.

### **J. Promises – Handling Asynchronous Operations**

**Definition:** A Promise is an object representing the eventual completion or failure of an asynchronous operation.

A Promise has three states:

| State     | Description                           |
| --------- | ------------------------------------- |
| Pending   | The operation has not completed.      |
| Fulfilled | The operation completed successfully. |
| Rejected  | The operation failed.                 |

**Syntax:**

```
const promiseName = new Promise((resolve, reject) => {
    // asynchronous operation
});

promiseName
    .then(result => {
        // successful operation
    })
    .catch(error => {
        // failed operation
    });
```

**Components:**

| Component       | Description                      |
| --------------- | -------------------------------- |
| `new Promise()` | Creates a Promise object.        |
| `resolve`       | Indicates successful completion. |
| `reject`        | Indicates failure.               |
| `.then()`       | Handles successful fulfillment.  |
| `.catch()`      | Handles rejection or errors.     |

**Example:**

```
const myPromise = new Promise((resolve, reject) => {
    resolve("Operation successful!");
});

myPromise
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    });
```

**Output:**

```
Operation successful!
```

**Explanation:**

1. `new Promise()` creates a Promise.
2. `resolve()` fulfills the Promise.
3. `.then()` receives the successful result.
4. `console.log()` displays the result.
5. `.catch()` handles errors if the Promise is rejected.

**Key point:** Promises are useful for operations such as retrieving data from servers and handling asynchronous tasks.

### **K. Modules – Importing and Exporting Code**

**Definition:** Modules allow developers to divide JavaScript programs into separate files and share functions, variables, classes, and other values between them.

Two important module keywords are:

- `export` – Makes code available to other modules.
- `import` – Allows another module to use exported code.

**Syntax:**

Export:

```
export const variableName = value;

export function functionName() {
    // statements
}
```

Import:

```
import { variableName, functionName } from "./filename.js";
```

**Components:**

| Component         | Description                                         |
| ----------------- | --------------------------------------------------- |
| `export`          | Makes a declaration available outside its module.   |
| `import`          | Brings an exported declaration into another module. |
| `{ }`             | Specifies named exports or imports.                 |
| `from`            | Identifies the source module.                       |
| `"./filename.js"` | Path to the JavaScript file.                        |

**Example:**

File 1: `math.js`

```
export function add(a, b) {
    return a + b;
}
```

File 2: `main.js`

```
import { add } from "./math.js";

console.log(add(10, 5));
```

**Output:**

```
15
```

**Explanation:**

1. `math.js` defines an `add()` function.
2. `export` makes the function accessible to other modules.
3. `main.js` imports the function.
4. `add(10, 5)` executes the imported function.
5. The result is `15`.

**Important:** To run this example in a browser, use JavaScript modules through a module script:

```
<script type="module" src="main.js"></script>
```

### **L. `for...of` Loop – Iterating Over Iterable Values**

**Definition:** The `for...of` loop iterates over the values of iterable objects, such as arrays, strings, maps, and sets.

**Syntax:**

```
for (const variable of iterable) {
    // statements
}
```

**Components:**

| Component  | Description                      |
| ---------- | -------------------------------- |
| `for`      | Starts the loop.                 |
| `const`    | Declares the iteration variable. |
| `variable` | Holds the current value.         |
| `of`       | Specifies iteration over values. |
| `iterable` | Collection being traversed.      |
| `{ }`      | Contains the loop statements.    |

**Example:**

```
const fruits = ["Apple", "Banana", "Mango"];

for (const fruit of fruits) {
    console.log(fruit);
}
```

**Output:**

```
Apple
Banana
Mango
```

**Explanation:**

1. `fruits` contains three elements.
2. `for...of` goes through each element.
3. `fruit` receives the current element.
4. `console.log()` displays each fruit.

### **M. `Map` – Key-Value Data Structure**

**Definition:** `Map` is an ES6 built-in object that stores key-value pairs. Unlike ordinary objects, Map allows values of different data types to be used as keys.

**Syntax:**

```
const mapName = new Map();

mapName.set(key, value);
mapName.get(key);
```

**Components:**

| Component   | Description                          |
| ----------- | ------------------------------------ |
| `new Map()` | Creates a Map object.                |
| `.set()`    | Adds or updates a key-value pair.    |
| `.get()`    | Retrieves a value using its key.     |
| `key`       | Identifier used to access the value. |
| `value`     | Information associated with the key. |

**Example:**

```
const student = new Map();

student.set("name", "John");
student.set("age", 20);
student.set("course", "BSIT");

console.log(student.get("name"));
console.log(student.get("age"));
console.log(student.get("course"));
```

**Output:**

```
John
20
BSIT
```

**Explanation:**

1. `new Map()` creates an empty Map.
2. `.set()` inserts three key-value pairs.
3. `.get()` retrieves the values associated with the specified keys.
4. `console.log()` displays the retrieved information.

### **N. `Set` – Collection of Unique Values**

**Definition:** `Set` is an ES6 built-in object that stores unique values. Duplicate values are automatically ignored.

**Syntax:**

```
const setName = new Set();

setName.add(value);
setName.has(value);
setName.delete(value);
```

**Components:**

| Component   | Description                    |
| ----------- | ------------------------------ |
| `new Set()` | Creates a Set object.          |
| `.add()`    | Adds a value.                  |
| `.has()`    | Checks whether a value exists. |
| `.delete()` | Removes a specified value.     |

**Example:**

```
const numbers = new Set();

numbers.add(10);
numbers.add(20);
numbers.add(10);
numbers.add(30);

console.log(numbers);
console.log(numbers.has(20));
```

**Output:**

```
Set(3) {10, 20, 30}

true
```

**Explanation:**

1. `new Set()` creates an empty collection.
2. `.add()` inserts values.
3. The second occurrence of `10` is ignored because Set only stores unique values.
4. `.has(20)` checks whether `20` exists.
5. The result is `true`.

## **3. Additional ES6 Syntax Cheat Sheet**

These are additional ES6 syntax patterns worth remembering.

| Feature                 | Syntax                                 | Purpose                                |
| ----------------------- | -------------------------------------- | -------------------------------------- |
| Object shorthand        | `{ name, age }`                        | Shorter object property declaration.   |
| Computed property names | `{ [key]: value }`                     | Uses an expression as a property name. |
| Default parameters      | `(name = "Guest")`                     | Provides default argument values.      |
| Array destructuring     | `const [a, b] = arr`                   | Extracts array elements.               |
| Object destructuring    | `const { name } = obj`                 | Extracts object properties.            |
| Spread                  | `[...arr]`                             | Expands array elements.                |
| Rest                    | `(...args)`                            | Collects function arguments.           |
| Arrow function          | `(a, b) => a + b`                      | Shorter function syntax.               |
| Template literal        | `` `Hello ${name}` ``                  | Inserts expressions into strings.      |
| Class inheritance       | `class Child extends Parent`           | Creates a subclass.                    |
| Promise                 | `new Promise((resolve, reject) => {})` | Represents asynchronous completion.    |
| Module export           | `export { name }`                      | Shares declarations.                   |
| Module import           | `import { name } from "./file.js"`     | Uses exported declarations.            |
| Map                     | `new Map()`                            | Creates key-value collection.          |
| Set                     | `new Set()`                            | Creates a collection of unique values. |
| For...of                | `for (const x of arr)`                 | Iterates over iterable values.         |

## **4. ES6 Array Methods**

JavaScript ES6 also made working with arrays more convenient. Some frequently used array methods are especially important in modern JavaScript.

Note: These methods are not all new in ES6. For example, `map()`, `filter()`, and `reduce()` existed before ES6, but they are commonly used alongside ES6 syntax.

### **A. `map()` – Transform Array Elements**

**Definition:** Creates a new array by applying a function to every element of an existing array.

**Syntax:**

```
arrayName.map((element) => {
    return expression;
});
```

**Example:**

```
const numbers = [1, 2, 3, 4];

const doubled = numbers.map(num => num * 2);

console.log(doubled);
```

**Output:**

```
[2, 4, 6, 8]
```

**Explanation:** Each number is multiplied by two, and the resulting values are stored in a new array.

### **B. `filter()` – Filter Array Elements**

**Definition:** Creates a new array containing only elements that satisfy a specified condition.

**Syntax:**

```
arrayName.filter((element) => condition);
```

**Example:**

```
const numbers = [10, 15, 20, 25, 30];

const result = numbers.filter(num => num >= 20);

console.log(result);
```

**Output:**

```
[20, 25, 30]
```

**Explanation:** The `filter()` method checks each number and keeps only those greater than or equal to 20.

### **C. `reduce()` – Reduce Array Elements to One Value**

**Definition:** Executes a callback function on array elements to produce a single accumulated result.

**Syntax:**

```
arrayName.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, initialValue);
```

**Example:**

```
const numbers = [10, 20, 30];

const total = numbers.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);
```

**Output:**

```
60
```

**Explanation:**

- `sum` stores the accumulated value.
- `num` represents the current array element.
- `0` is the initial value.
- `reduce()` adds all elements together and returns `60`.

## **5. ES6 vs. Previous JavaScript Syntax**

ES6 introduced more concise ways to write common JavaScript operations.

| Task                      | Traditional JavaScript           | ES6 syntax                       |
| ------------------------- | -------------------------------- | -------------------------------- |
| Variable declaration      | `var name = "John";`             | `let name = "John";`             |
| Constant declaration      | No equivalent constant binding   | `const name = "John";`           |
| Function                  | `function add(a,b){return a+b;}` | `const add = (a,b) => a+b;`      |
| String combination        | `"Hello " + name`                | `` `Hello ${name}` ``            |
| Extract array values      | `arr[0]`, `arr[1]`               | `const [a,b] = arr;`             |
| Extract object properties | `obj.name`                       | `const {name} = obj;`            |
| Default parameter         | Manual condition checking        | `function greet(name = "Guest")` |
| Combine arrays            | `arr1.concat(arr2)`              | `[...arr1, ...arr2]`             |

**Explanation:** ES6 generally reduces repetitive code and provides more readable syntax. However, traditional JavaScript syntax remains valid and is still used in many applications.

## **6. Complete JavaScript ES6 Example**

**Scenario:** A student information program that uses multiple ES6 features.

**Source code:**

```
// 1. Declare variables
const school = "ABC University";
let year = 2;

// 2. Create an object
const student = {
    name: "John",
    course: "BSIT",
    grades: [85, 90, 95]
};

// 3. Object destructuring
const { name, course, grades } = student;

// 4. Arrow function
const calculateAverage = (scores) => {
    return scores.reduce((total, grade) => total + grade, 0)
        / scores.length;
};

// 5. Template literal
const message = `Student: ${name}
Course: ${course}
School: ${school}
Year: ${year}`;

// 6. Calculate average
const average = calculateAverage(grades);

// 7. Display results
console.log(message);
console.log(`Average Grade: ${average}`);
```

**Expected output:**

```
Student: John
Course: BSIT
School: ABC University
Year: 2
Average Grade: 90
```

**Explanation of the program:**

| ES6 feature       | Application in the program                |
| ----------------- | ----------------------------------------- |
| `const`           | Declares school and student information.  |
| `let`             | Declares the year variable.               |
| Object            | Stores student information.               |
| Destructuring     | Extracts name, course, and grades.        |
| Arrow function    | Defines the average calculation function. |
| Template literals | Formats the student information.          |
| `reduce()`        | Calculates the total grades.              |
| `console.log()`   | Displays the results.                     |

This example demonstrates how multiple JavaScript features can work together in a single program.

## **7. Important Distinction: ES6 vs. ES6+**

Some features commonly taught alongside ES6 were introduced in later ECMAScript versions.

| Feature                   | Introduced in |
| ------------------------- | ------------- |
| `let` and `const`         | ES2015 (ES6)  |
| Arrow functions           | ES2015 (ES6)  |
| Template literals         | ES2015 (ES6)  |
| Destructuring             | ES2015 (ES6)  |
| Rest and spread syntax    | ES2015 (ES6)  |
| Classes                   | ES2015 (ES6)  |
| Promises                  | ES2015 (ES6)  |
| Modules                   | ES2015 (ES6)  |
| `async/await`             | ES2017 (ES8)  |
| Optional chaining (`?.`)  | ES2020        |
| Nullish coalescing (`??`) | ES2020        |

**Why is this distinction important?**

ES6 specifically refers to the 2015 standard. ES6+ includes later JavaScript improvements. For academic research, it is important to identify which version introduced a particular feature rather than classifying every modern JavaScript feature as ES6.

For example, `async/await` is often taught together with Promises, but it was introduced in ES2017, not ES6.

## **8. Summary and Key Takeaways**

JavaScript ES6 introduced significant improvements to JavaScript programming.

The most important concepts to remember are:

1. `let` – Declares variables that can be reassigned.
2. `const` – Declares variables that cannot be reassigned.
3. **Arrow functions** – Provide shorter function syntax.
4. **Template literals** – Allow variables and expressions inside strings.
5. **Destructuring** – Extracts values from arrays and objects.
6. **Default parameters** – Provide default function argument values.
7. **Rest parameters** – Collect multiple function arguments.
8. **Spread operator** – Expands elements or properties.
9. **Classes** – Provide a structure for creating objects.
10. **Promises** – Handle asynchronous operations.
11. **Modules** – Organize and share JavaScript code.
12. **Map and Set** – Provide specialized data structures.
13. `for...of` – Iterates over iterable values.
14. `map()`**, `filter()`**, and `reduce()` – Help process and manipulate arrays.

## **9. References and Further Reading**

The following sources provide additional explanations, syntax references, and examples:

1. [MDN – JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide...?utm_source=chatgpt.com) – General JavaScript concepts, functions, objects, classes, promises, and modules.
2. [MDN – JavaScript Language Overview](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Language_overview?utm_source=chatgpt.com) – Variables, functions, data types, and language features.
3. [MDN – Grammar and Types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types?utm_source=chatgpt.com) – Variable declarations, scope, and JavaScript syntax.
4. [MDN – Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring?utm_source=chatgpt.com) – Array and object destructuring syntax.
5. [ES6 Tutorial](https://kdakan.github.io/ES6-Tutorial/?utm_source=chatgpt.com) – Additional ES6 examples and practical exercises.
*/