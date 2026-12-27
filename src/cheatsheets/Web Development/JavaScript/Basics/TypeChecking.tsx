import { type Components } from "../../../../components/Documentation"

export const JSTypeChecking: Components[] = [
    {
        title: ''
    }
]

/* 
# **JavaScript Type Checking – Research and Cheat Sheet**

## **1. Definition of JavaScript Type Checking**

**JavaScript Type Checking** is the process of determining the data type of a value or variable to identify what kind of data it contains and ensure that it is handled appropriately in a program.

JavaScript is a **dynamically typed programming language**, meaning variables can hold values of different data types during program execution without explicitly declaring their types.

For example:

```
let value = 100;

value = "Hello";

value = true;
```

**Output:**

```
100
Hello
true
```

**Explanation:**

- Initially, `value` contains a number.
- It is then reassigned a string.
- Finally, it is reassigned a Boolean value.
- JavaScript allows these changes because it is dynamically typed.

Type checking is useful for:

- Identifying the data type of a variable.
- Preventing unexpected operations.
- Checking whether a value is a string, number, Boolean, object, or another type.
- Making conditional decisions based on data types.
- Improving program reliability.

## **2. JavaScript Data Types**

Before learning type checking, it is important to understand JavaScript's data types.

JavaScript has two main categories of data types: **Primitive** and **Non-Primitive**.

### **A. Primitive Data Types**

Primitive data types represent individual values.

| Data type | Definition                                                             | Example        |
| --------- | ---------------------------------------------------------------------- | -------------- |
| String    | Represents text.                                                       | `"Hello"`      |
| Number    | Represents integers and decimal numbers.                               | `25`, `3.14`   |
| BigInt    | Represents integers beyond the safe Number integer range.              | `123n`         |
| Boolean   | Represents true or false values.                                       | `true`         |
| Undefined | Represents a variable that has been declared but not assigned a value. | `undefined`    |
| Null      | Represents an intentional absence of a value.                          | `null`         |
| Symbol    | Represents a unique identifier.                                        | `Symbol("id")` |

### **B. Non-Primitive Data Types**

Non-primitive values are objects that can contain properties, methods, or collections of data.

| Data type | Definition                              | Example               |
| --------- | --------------------------------------- | --------------------- |
| Object    | Stores data in key-value pairs.         | `{name: "John"}`      |
| Array     | Stores an ordered collection of values. | `[10, 20, 30]`        |
| Function  | Represents reusable executable code.    | `function greet() {}` |
| Date      | Represents dates and times.             | `new Date()`          |

**Important:** Arrays, dates, and many other complex values are technically objects in JavaScript. Functions are also objects, although `typeof` identifies them separately as `"function"`.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1



## **3. JavaScript Type Checking Methods**

JavaScript provides several operators and methods for checking data types.

The most commonly used are:

1. `typeof` operator
2. `instanceof` operator
3. `Array.isArray()` method
4. `Object.prototype.toString.call()` method
5. `===` strict equality operator for checking specific values such as `null`

## **A. `typeof` Operator**

Most commonly used

**Definition:**

The `typeof` operator determines the data type of a given value or variable and returns the result as a string.

**Syntax:**

```
typeof variable;
```

Or:

```
typeof(value);
```

**Components:**

| Component  | Description                             |
| ---------- | --------------------------------------- |
| `typeof`   | Operator used to determine a data type. |
| `variable` | The variable or value being checked.    |
| `;`        | Terminates the JavaScript statement.    |

**Example 1: Checking a String**

```
let name = "John";

console.log(typeof name);
```

**Output:**

```
string
```

**Explanation:**

- `name` contains the text `"John"`.
- `typeof` checks the type of `name`.
- JavaScript returns `"string"` because the value is text.

**Example 2: Checking a Number**

```
let age = 20;

console.log(typeof age);
```

**Output:**

```
number
```

**Explanation:**

The variable `age` contains a numeric value. Therefore, `typeof` returns `"number"`.

**Example 3: Checking a Boolean**

```
let isStudent = true;

console.log(typeof isStudent);
```

**Output:**

```
boolean
```

**Explanation:**

The variable contains `true`, which is a Boolean value.

**Example 4: Checking an Undefined Value**

```
let address;

console.log(typeof address);
```

**Output:**

```
undefined
```

**Explanation:**

The variable `address` has been declared but has not been assigned a value. Therefore, its type is `"undefined"`.

**Example 5: Checking an Object**

```
let student = {
    name: "John",
    age: 20
};

console.log(typeof student);
```

**Output:**

```
object
```

**Explanation:**

The variable `student` contains an object with two properties: `name` and `age`. The `typeof` operator identifies it as an object.

**Example 6: Checking an Array**

```
let numbers = [10, 20, 30];

console.log(typeof numbers);
```

**Output:**

```
object
```

**Explanation:**

Although `numbers` is an array, JavaScript returns `"object"` because arrays are a type of object. Use `Array.isArray()` to identify arrays specifically.

**Example 7: Checking a Function**

```
function greet() {
    console.log("Hello!");
}

console.log(typeof greet);
```

**Output:**

```
function
```

**Explanation:**

The `typeof` operator returns `"function"` because `greet` is a function.

### **Summary of `typeof` Results**

| JavaScript value | `typeof` result |
| ---------------- | --------------- |
| `"Hello"`        | `"string"`      |
| `100`            | `"number"`      |
| `true`           | `"boolean"`     |
| `undefined`      | `"undefined"`   |
| `null`           | `"object"`      |
| `123n`           | `"bigint"`      |
| `Symbol("id")`   | `"symbol"`      |
| `{}`             | `"object"`      |
| `[]`             | `"object"`      |
| `function() {}`  | `"function"`    |

**Important note:** `typeof null` returns `"object"`. This is a longstanding JavaScript behavior, not an indication that `null` is actually an object.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1



## **B. `instanceof` Operator**

**Definition:**

The `instanceof` operator checks whether an object belongs to a particular constructor or class by examining its prototype chain.

It returns a Boolean result:

- `true` – The object passes the instance check.
- `false` – The object does not pass the instance check.

**Syntax:**

```
object instanceof Constructor;
```

**Components:**

| Component     | Description                                     |
| ------------- | ----------------------------------------------- |
| `object`      | The object being checked.                       |
| `instanceof`  | Operator used to check object membership.       |
| `Constructor` | The constructor or class being checked against. |
| `;`           | Terminates the statement.                       |

**Example 1: Checking an Array**

```
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits instanceof Array);
```

**Output:**

```
true
```

**Explanation:**

- `fruits` is an array created using array literal syntax.
- `Array` is the built-in array constructor.
- `instanceof` checks the object's prototype chain.
- The result is `true` because `fruits` is an instance of `Array`.

**Example 2: Checking an Object**

```
let student = {
    name: "John",
    age: 20
};

console.log(student instanceof Object);
```

**Output:**

```
true
```

**Explanation:**

The `student` variable contains an object. Therefore, it passes the `Object` instance check.

**Example 3: Checking a Date**

```
let today = new Date();

console.log(today instanceof Date);
```

**Output:**

```
true
```

**Explanation:**

- `new Date()` creates a Date object.
- `Date` is the constructor being checked.
- The result is `true` because `today` is an instance of `Date`.

**Example 4: Checking a String**

```
let name = "John";

console.log(name instanceof String);
```

**Output:**

```
false
```

**Explanation:**

The variable `name` contains a primitive string, not a String object created using `new String()`. Therefore, the result is `false`.

**Example 5: Checking a Custom Class**

```
class Student {
    constructor(name) {
        this.name = name;
    }
}

let student1 = new Student("John");

console.log(student1 instanceof Student);
console.log(student1 instanceof Object);
```

**Output:**

```
true
true
```

**Explanation:**

- `Student` defines a class.
- `new Student("John")` creates an instance of that class.
- `student1 instanceof Student` returns `true`.
- `student1 instanceof Object` also returns `true` because the Student class inherits from Object through its prototype chain.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN

## **C. `Array.isArray()` Method**

Recommended for array checking

**Definition:**

`Array.isArray()` is a built-in JavaScript method that determines whether a given value is an array.

It returns:

- `true` – The value is an array.
- `false` – The value is not an array.

**Syntax:**

```
Array.isArray(value);
```

**Components:**

| Component   | Description                                     |
| ----------- | ----------------------------------------------- |
| `Array`     | Built-in JavaScript array object.               |
| `isArray()` | Method that checks whether a value is an array. |
| `value`     | The variable or value being checked.            |
| `;`         | Terminates the statement.                       |

**Example 1: Checking an Array**

```
let numbers = [10, 20, 30];

console.log(Array.isArray(numbers));
```

**Output:**

```
true
```

**Explanation:**

The variable `numbers` contains an array. Therefore, `Array.isArray()` returns `true`.

**Example 2: Checking an Object**

```
let student = {
    name: "John",
    age: 20
};

console.log(Array.isArray(student));
```

**Output:**

```
false
```

**Explanation:**

The variable `student` contains an ordinary object, not an array. Therefore, the result is `false`.

**Example 3: Checking a String**

```
let name = "John";

console.log(Array.isArray(name));
```

**Output:**

```
false
```

**Explanation:**

A string is a primitive data type, not an array.

**Example 4: Checking Multiple Values**

```
console.log(Array.isArray([1, 2, 3]));
console.log(Array.isArray("Hello"));
console.log(Array.isArray({}));
console.log(Array.isArray([]));
```

**Output:**

```
true
false
false
true
```

**Explanation:**

- `[1, 2, 3]` is an array.
- `"Hello"` is a string.
- `{}` is an object.
- is an empty array.

Only the first and fourth values are arrays.

**Important:** `Array.isArray()` is generally preferred over `instanceof Array` because it also works correctly with arrays originating from different JavaScript execution environments, such as iframes.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1



## **D. `Object.prototype.toString.call()` Method**

**Definition:**

`Object.prototype.toString.call()` is a JavaScript technique that identifies the internal object tag of a value. It can provide more specific information about certain built-in objects than `typeof`.

**Syntax:**

```
Object.prototype.toString.call(value);
```

**Components:**

| Component   | Description                                                           |
| ----------- | --------------------------------------------------------------------- |
| `Object`    | Built-in JavaScript object constructor.                               |
| `prototype` | Contains methods shared through the object prototype chain.           |
| `toString`  | Method that returns a string representation of the object's type tag. |
| `call()`    | Executes the method with the specified value as its `this` value.     |
| `value`     | The variable or value being checked.                                  |

**Example 1: Checking an Array**

```
let numbers = [10, 20, 30];

console.log(Object.prototype.toString.call(numbers));
```

**Output:**

```
[object Array]
```

**Explanation:**

The method identifies the array's internal tag and returns `[object Array]`.

**Example 2: Checking a String**

```
let name = "John";

console.log(Object.prototype.toString.call(name));
```

**Output:**

```
[object String]
```

**Explanation:**

The method identifies the value as a string and returns `[object String]`.

**Example 3: Checking a Date**

```
let today = new Date();

console.log(Object.prototype.toString.call(today));
```

**Output:**

```
[object Date]
```

**Explanation:**

The method identifies `today` as a Date object.

**Example 4: Checking an Object**

```
let student = {
    name: "John"
};

console.log(Object.prototype.toString.call(student));
```

**Output:**

```
[object Object]
```

**Explanation:**

The method identifies the value as an ordinary object.

**Important:** This method is useful for certain type-inspection tasks, but its result can be customized through `Symbol.toStringTag`. It should not be treated as a universal security or type-validation mechanism.

## **E. Strict Equality Operator (**`===`**)**

**Definition:**

The strict equality operator (`===`) checks whether two values are equal in both value and data type without performing automatic type conversion.

It can be used for checking whether a variable contains a particular value, such as `null`.

**Syntax:**

```
value === expectedValue;
```

**Components:**

| Component       | Description                          |
| --------------- | ------------------------------------ |
| `value`         | The variable or value being checked. |
| `===`           | Strict equality operator.            |
| `expectedValue` | The value being compared against.    |
| `;`             | Terminates the statement.            |

**Example 1: Checking for Null**

```
let data = null;

console.log(data === null);
```

**Output:**

```
true
```

**Explanation:**

The variable `data` contains `null`. Since both sides have the same value and type, the result is `true`.

**Example 2: Comparing a Number and String**

```
let age = 20;

console.log(age === "20");
```

**Output:**

```
false
```

**Explanation:**

- `age` contains a number.
- `"20"` is a string.
- Even though both represent the same numeric characters, they have different data types.
- Therefore, strict equality returns `false`.

**Example 3: Comparing Two Numbers**

```
let firstNumber = 100;
let secondNumber = 100;

console.log(firstNumber === secondNumber);
```

**Output:**

```
true
```

**Explanation:**

Both variables contain the same numeric value and data type. Therefore, the result is `true`.

## **4. Comparison of JavaScript Type Checking Methods**

The following table summarizes the differences between the five methods discussed.

| Method                             | Purpose                                                     | Return value |
| ---------------------------------- | ----------------------------------------------------------- | ------------ |
| `typeof`                           | Checks the basic data type.                                 | String       |
| `instanceof`                       | Checks whether an object belongs to a constructor or class. | Boolean      |
| `Array.isArray()`                  | Checks whether a value is an array.                         | Boolean      |
| `Object.prototype.toString.call()` | Identifies an object's internal type tag.                   | String       |
| `===`                              | Checks strict equality between values.                      | Boolean      |

### **When should each method be used?**

| Situation                       | Recommended method                 | Example                                |
| ------------------------------- | ---------------------------------- | -------------------------------------- |
| Checking a string               | `typeof`                           | `typeof name === "string"`             |
| Checking a number               | `typeof`                           | `typeof age === "number"`              |
| Checking a Boolean              | `typeof`                           | `typeof active === "boolean"`          |
| Checking an array               | `Array.isArray()`                  | `Array.isArray(numbers)`               |
| Checking a Date object          | `instanceof`                       | `today instanceof Date`                |
| Checking a custom class         | `instanceof`                       | `student instanceof Student`           |
| Checking for null               | `===`                              | `data === null`                        |
| Inspecting an object's type tag | `Object.prototype.toString.call()` | `Object.prototype.toString.call(data)` |

## **5. Important JavaScript Type Checking Examples**

Here is a combined example that demonstrates different type-checking techniques in one program.

**Example:**

```
let name = "John";
let age = 20;
let isStudent = true;
let subjects = ["Math", "Science"];
let student = {
    name: "John",
    age: 20
};

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);

console.log(Array.isArray(subjects));

console.log(student instanceof Object);

console.log(student === null);
```

**Output:**

```
string
number
boolean
true
true
false
```

**Explanation:**

1. `typeof name` returns `string` because the value is text.
2. `typeof age` returns `number` because the value is numeric.
3. `typeof isStudent` returns `boolean` because the value is true.
4. `Array.isArray(subjects)` returns `true` because `subjects` is an array.
5. `student instanceof Object` returns `true` because `student` is an object.
6. `student === null` returns `false` because `student` contains an object, not null.

## **6. Common Mistakes in JavaScript Type Checking**

Understanding common mistakes helps prevent incorrect results in JavaScript programs.

### **Mistake 1: Using `typeof` to check an array**

**Incorrect approach:**

```
let numbers = [1, 2, 3];

console.log(typeof numbers === "array");
```

**Output:**

```
false
```

**Explanation:**

JavaScript identifies arrays as objects when using `typeof`. It does not return `"array"`.

**Correct approach:**

```
console.log(Array.isArray(numbers));
```

**Output:**

```
true
```

### **Mistake 2: Assuming `null` has a typeof result of `"null"`

**Incorrect approach:**

```
let data = null;

console.log(typeof data === "null");
```

**Output:**

```
false
```

**Explanation:**

JavaScript returns `"object"` when `typeof` is used on `null`.

**Correct approach:**

```
console.log(data === null);
```

**Output:**

```
true
```

### **Mistake 3: Confusing a Number with a String**

**Example:**

```
let age = 20;

console.log(typeof age);
console.log(typeof "20");
```

**Output:**

```
number
string
```

**Explanation:**

The value `20` is a number, while `"20"` is a string because it is enclosed in quotation marks.

### **Mistake 4: Confusing `instanceof` with `typeof`

**Example:**

```
let name = "John";

console.log(typeof name);
console.log(name instanceof String);
```

**Output:**

```
string
false
```

**Explanation:**

`typeof` identifies the primitive string correctly. However, `instanceof String` returns false because `name` is not a String object created using the String constructor.

## **7. JavaScript Type Checking Cheat Sheet**

## **Quick syntax reference**

Copy-ready JavaScript type-checking expressions

**String**

true / false

Copy

typeof value === "string"

**Number**

true / false

Copy

typeof value === "number"

**Boolean**

true / false

Copy

typeof value === "boolean"

**Undefined**

true / false

Copy

typeof value === "undefined"

**BigInt**

true / false

Copy

typeof value === "bigint"

**Symbol**

true / false

Copy

typeof value === "symbol"

**Function**

true / false

Copy

typeof value === "function"

**Null**

true / false

Copy

value === null

**Array**

true / false

Copy

Array.isArray(value)

**Object**

true / false

Copy

value instanceof Object

**Date**

true / false

Copy

value instanceof Date

**Custom class**

true / false

Copy

value instanceof Student

## **8. Key Takeaways**

1. JavaScript type checking determines the data type of a variable or value.
2. JavaScript is dynamically typed, so a variable can hold values of different types.
3. The `typeof` operator checks basic data types and returns a string.
4. The `instanceof` operator checks whether an object belongs to a particular constructor or class.
5. `Array.isArray()` specifically determines whether a value is an array.
6. `Object.prototype.toString.call()` provides an object's internal type tag.
7. The `===` operator compares values without automatic type conversion.
8. `typeof null` returns `"object"`, which is a longstanding JavaScript quirk.
9. Arrays are technically objects, so `typeof []` returns `"object"`.
10. Choosing the appropriate type-checking method helps prevent errors and improves program reliability.

## **9. References and Further Reading**

The following references provide additional technical explanations and examples:

1. [MDN – typeof Operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof?utm_source=chatgpt.com) — Explains the syntax, return values, and behavior of `typeof`.
2. [MDN – instanceof Operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof?utm_source=chatgpt.com) — Explains object instance checking and prototype chains.
3. [MDN – Array.isArray()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray?utm_source=chatgpt.com) — Explains how to determine whether a value is an array.
4. [MDN – JavaScript Language Overview](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Language_overview?utm_source=chatgpt.com) — Discusses JavaScript data types and language fundamentals.
*/