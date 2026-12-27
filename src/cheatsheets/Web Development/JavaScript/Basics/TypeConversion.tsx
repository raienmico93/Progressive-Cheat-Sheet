import { type Components } from "../../../../components/Documentation"

export const JSTypeConversion: Components[] = [
    {
        title: ''
    }
]

/* 
# **JavaScript Type Conversion – Research and Cheat Sheet**

## **1. Definition of JavaScript Type Conversion**

**JavaScript Type Conversion** is the process of changing a value from one data type into another data type.

It allows JavaScript to transform values so they can be used in operations, calculations, comparisons, and other programming tasks.

For example, a number can be converted into a string, a string can be converted into a number, and a value can be converted into a Boolean.

**Example:**

```
let number = 100;

let text = String(number);

console.log(text);
console.log(typeof text);
```

**Output:**

```
100
string
```

**Explanation:**

- `number` contains the numeric value `100`.
- `String(number)` converts the number into a string.
- `text` stores the converted value.
- `console.log()` displays the value.
- `typeof` identifies the data type of a value.

JavaScript Type Conversion is generally divided into two main categories:

1. Explicit Type Conversion (Type Casting)
2. Implicit Type Conversion (Type Coercion)

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+2

## **2. Types of JavaScript Type Conversion**

### **A. Explicit Type Conversion (Type Casting)**

**Definition:** Explicit Type Conversion is the process of manually converting a value from one data type into another using JavaScript functions or operators.

The programmer decides when and how the conversion happens.

**General syntax:**

```
DataType(value);
```

**Components:**

| Component  | Description                                                        |
| ---------- | ------------------------------------------------------------------ |
| `DataType` | The conversion function, such as `String`, `Number`, or `Boolean`. |
| `value`    | The original value that needs to be converted.                     |
| `()`       | Parentheses containing the value to convert.                       |

**Example:**

```
let age = 18;

let convertedAge = String(age);

console.log(convertedAge);
console.log(typeof convertedAge);
```

**Output:**

```
18
string
```

**Explanation:**

The `String()` function explicitly converts the numeric value `18` into a string. The `typeof` operator confirms that the converted value is a string.

### **B. Implicit Type Conversion (Type Coercion)**

**Definition:** Implicit Type Conversion is the automatic conversion of a value from one data type into another by JavaScript during an operation.

Unlike explicit conversion, the programmer does not directly call a conversion function.

**General syntax:**

```
value1 operator value2;
```

**Components:**

| Component  | Description                             |
| ---------- | --------------------------------------- |
| `value1`   | First value involved in the operation.  |
| `operator` | Operator that performs the operation.   |
| `value2`   | Second value involved in the operation. |

**Example:**

```
let number = 10;
let text = "5";

let result = number + text;

console.log(result);
console.log(typeof result);
```

**Output:**

```
105
string
```

**Explanation:**

- `number` contains the numeric value `10`.
- `text` contains the string `"5"`.
- The `+` operator encounters a string.
- JavaScript converts the number `10` into a string.
- The two strings are concatenated, producing `"105"`.

**Important:** The `+` operator can perform either addition or string concatenation, depending on the operands' types.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

## **3. JavaScript Explicit Type Conversion Methods**

The following are the most commonly used functions for explicit type conversion.

### **A. `String()` – Convert to String**

**Definition:** The `String()` function converts a given value into a string data type.

**Syntax:**

```
String(value);
```

**Components:**

- `String` – Built-in JavaScript conversion function.
- `value` – The value to be converted.
- `()` – Holds the value being passed to the function.

**Example 1: Convert a Number into a String**

```
let age = 21;

let result = String(age);

console.log(result);
console.log(typeof result);
```

**Output:**

```
21
string
```

**Explanation:**

The numeric value `21` is converted into the string `"21"`. The `typeof` operator confirms the resulting data type.

**Example 2: Convert a Boolean into a String**

```
let isStudent = true;

let result = String(isStudent);

console.log(result);
console.log(typeof result);
```

**Output:**

```
true
string
```

**Explanation:**

The Boolean value `true` is converted into the string `"true"`.

### **B. `Number()` – Convert to Number**

**Definition:** The `Number()` function converts a given value into a numeric data type.

**Syntax:**

```
Number(value);
```

**Components:**

- `Number` – Built-in JavaScript conversion function.
- `value` – The value to be converted.
- `()` – Holds the value being passed to the function.

**Example 1: Convert a String into a Number**

```
let price = "500";

let result = Number(price);

console.log(result);
console.log(typeof result);
```

**Output:**

```
500
number
```

**Explanation:**

The string `"500"` is converted into the numeric value `500`. This allows the value to be used in mathematical calculations.

**Example 2: Convert a Boolean into a Number**

```
let value1 = true;
let value2 = false;

console.log(Number(value1));
console.log(Number(value2));
```

**Output:**

```
1
0
```

**Explanation:**

JavaScript converts Boolean values according to these rules:

- `true` becomes `1`.
- `false` becomes `0`.

**Example 3: Convert an Invalid Numeric String**

```
let value = "Hello";

let result = Number(value);

console.log(result);
```

**Output:**

```
NaN
```

**Explanation:**

The string `"Hello"` cannot be converted into a valid number. Therefore, JavaScript returns `NaN`, which means Not-a-Number.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN

### **C. `Boolean()` – Convert to Boolean**

**Definition:** The `Boolean()` function converts a value into a Boolean data type, which can only be `true` or `false`.

**Syntax:**

```
Boolean(value);
```

**Components:**

- `Boolean` – Built-in JavaScript conversion function.
- `value` – The value to be converted.
- `()` – Holds the value being passed to the function.

**Example 1: Convert a Number into a Boolean**

```
let value1 = 1;
let value2 = 0;

console.log(Boolean(value1));
console.log(Boolean(value2));
```

**Output:**

```
true
false
```

**Explanation:**

- A nonzero number such as `1` becomes `true`.
- The number `0` becomes `false`.

**Example 2: Convert Strings into Boolean Values**

```
let value1 = "Hello";
let value2 = "";

console.log(Boolean(value1));
console.log(Boolean(value2));
```

**Output:**

```
true
false
```

**Explanation:**

- A non-empty string becomes `true`.
- An empty string becomes `false`.

**Important:** Even `"false"` becomes `true` because it is a non-empty string.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN

### **D. `parseInt()` – Convert a String into an Integer**

**Definition:** The `parseInt()` function converts a value into an integer by reading the numeric portion of the value from left to right.

It stops parsing when it encounters a character that cannot be part of the integer.

**Syntax:**

```
parseInt(string, radix);
```

**Components:**

| Component  | Description                                             |
| ---------- | ------------------------------------------------------- |
| `parseInt` | Built-in JavaScript function for parsing integers.      |
| `string`   | The value to be parsed.                                 |
| `radix`    | Optional number base, usually `10` for decimal numbers. |

**Example 1: Convert a Numeric String into an Integer**

```
let value = "250";

let result = parseInt(value, 10);

console.log(result);
console.log(typeof result);
```

**Output:**

```
250
number
```

**Explanation:**

The `parseInt()` function converts the string `"250"` into the integer `250`. The radix `10` specifies that the value uses the decimal number system.

**Example 2: Convert a Decimal String into an Integer**

```
let value = "25.75";

let result = parseInt(value, 10);

console.log(result);
```

**Output:**

```
25
```

**Explanation:**

The `parseInt()` function reads the integer portion and stops when it encounters the decimal point. Therefore, the result is `25`, not `25.75`.

**Example 3: Extract an Integer from Text**

```
let value = "150px";

let result = parseInt(value, 10);

console.log(result);
```

**Output:**

```
150
```

**Explanation:**

JavaScript reads the numeric portion of the string and stops when it encounters the letters `px`.

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

MDN

### **E. `parseFloat()` – Convert a String into a Floating-Point Number**

**Definition:** The `parseFloat()` function converts a value into a floating-point number, allowing decimal values to be retained.

**Syntax:**

```
parseFloat(string);
```

**Components:**

- `parseFloat` – Built-in JavaScript function for parsing decimal numbers.
- `string` – The value to be parsed.
- `()` – Holds the value passed to the function.

**Example 1: Convert a Decimal String**

```
let price = "99.50";

let result = parseFloat(price);

console.log(result);
console.log(typeof result);
```

**Output:**

```
99.5
number
```

**Explanation:**

The string `"99.50"` is converted into a numeric value. JavaScript displays the number as `99.5` because trailing zeros after the decimal point are not significant in its numeric representation.

**Example 2: Extract a Decimal from Text**

```
let value = "12.75kg";

let result = parseFloat(value);

console.log(result);
```

**Output:**

```
12.75
```

**Explanation:**

The `parseFloat()` function reads the numeric portion, including the decimal point, and stops when it encounters the letter `k`.

**Example 3: Compare `parseInt()` and `parseFloat()`

```
let value = "45.89";

console.log(parseInt(value, 10));
console.log(parseFloat(value));
```

**Output:**

```
45
45.89
```

**Explanation:**

- `parseInt()` extracts the integer portion.
- `parseFloat()` preserves the decimal portion.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

### **F. Unary Plus (**`+`**) – Convert to Number**

**Definition:** The unary plus operator converts a value into a number. It is a shorter alternative to using `Number()` for most ordinary conversions.

**Syntax:**

```
+value;
```

**Components:**

- `+` – Unary plus operator.
- `value` – The value to be converted.

**Example 1: Convert a String into a Number**

```
let age = "20";

let result = +age;

console.log(result);
console.log(typeof result);
```

**Output:**

```
20
number
```

**Explanation:**

The unary plus operator converts the string `"20"` into the number `20`.

**Example 2: Perform Mathematical Addition**

```
let number1 = "10";
let number2 = "5";

let result = +number1 + +number2;

console.log(result);
```

**Output:**

```
15
```

**Explanation:**

The unary plus operator converts both strings into numbers before the addition takes place.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

## **4. JavaScript Implicit Type Conversion Examples**

Implicit conversion happens automatically when JavaScript encounters operations involving different data types.

### **A. String Conversion Using the `+` Operator**

**Definition:** JavaScript automatically converts a numeric value into a string when the `+` operator performs string concatenation.

**Syntax:**

```
value1 + value2;
```

**Example:**

```
let number = 10;
let text = "20";

let result = number + text;

console.log(result);
console.log(typeof result);
```

**Output:**

```
1020
string
```

**Explanation:**

JavaScript converts the number `10` into the string `"10"` and joins it with `"20"`. The result is the string `"1020"`.

### **B. Number Conversion Using the `-` Operator**

**Definition:** JavaScript automatically converts numeric strings into numbers when performing subtraction.

**Syntax:**

```
value1 - value2;
```

**Example:**

```
let number1 = "50";
let number2 = "20";

let result = number1 - number2;

console.log(result);
console.log(typeof result);
```

**Output:**

```
30
number
```

**Explanation:**

JavaScript converts both strings into numbers before performing subtraction. The result is the number `30`.

### **C. Number Conversion Using the `*` Operator**

**Definition:** JavaScript automatically converts compatible string values into numbers when performing multiplication.

**Syntax:**

```
value1 * value2;
```

**Example:**

```
let number1 = "5";
let number2 = "4";

let result = number1 * number2;

console.log(result);
```

**Output:**

```
20
```

**Explanation:**

JavaScript converts `"5"` and `"4"` into numeric values and multiplies them.

### **D. Number Conversion Using the `/` Operator**

**Definition:** JavaScript automatically converts compatible string values into numbers when performing division.

**Syntax:**

```
value1 / value2;
```

**Example:**

```
let number1 = "100";
let number2 = "5";

let result = number1 / number2;

console.log(result);
```

**Output:**

```
20
```

**Explanation:**

JavaScript converts both strings into numbers and divides `100` by `5`.

### **E. Boolean Conversion in Conditional Statements**

**Definition:** JavaScript automatically converts a value into a Boolean when it is evaluated in a conditional expression.

**Syntax:**

```
if (value) {
    // Statements
}
```

**Example:**

```
let username = "John";

if (username) {
    console.log("Username exists.");
} else {
    console.log("Username is empty.");
}
```

**Output:**

```
Username exists.
```

**Explanation:**

The string `"John"` is non-empty, so JavaScript treats it as `true`. Therefore, the first block of the conditional statement executes.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

## **5. JavaScript Truthy and Falsy Values**

**Definition:** Truthy and falsy values describe how JavaScript evaluates values when they are converted into Boolean values.

- **Truthy:** Values that evaluate to `true`.
- **Falsy:** Values that evaluate to `false`.

### **A. Falsy Values**

The following are the main JavaScript falsy values:

| Value       | Boolean conversion |
| ----------- | ------------------ |
| `false`     | `false`            |
| `0`         | `false`            |
| `-0`        | `false`            |
| `0n`        | `false`            |
| `""`        | `false`            |
| `null`      | `false`            |
| `undefined` | `false`            |
| `NaN`       | `false`            |

**Example:**

```
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));
```

**Output:**

```
false
false
false
false
false
```

**Explanation:**

All the values in this example are falsy. Therefore, the `Boolean()` function converts each one into `false`.

### **B. Truthy Values**

Examples of JavaScript truthy values include:

| Value     | Boolean conversion |
| --------- | ------------------ |
| `1`       | `true`             |
| `-1`      | `true`             |
| `"Hello"` | `true`             |
| `"false"` | `true`             |
| `"0"`     | `true`             |
| `[]`      | `true`             |
| `{}`      | `true`             |
| `true`    | `true`             |

**Example:**

```
console.log(Boolean(1));
console.log(Boolean("Hello"));
console.log(Boolean("false"));
console.log(Boolean([]));
console.log(Boolean({}));
```

**Output:**

```
true
true
true
true
true
```

**Explanation:**

These values are truthy because they are not among JavaScript's falsy values.

**Important reminder:** An empty array `[]` and an empty object `{}` are both truthy in JavaScript.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN

## **6. Comparison of JavaScript Type Conversion Methods**

This table summarizes the common explicit conversion functions and operators.

| Method         | Purpose                   | Example                | Output  |
| -------------- | ------------------------- | ---------------------- | ------- |
| `String()`     | Converts into string      | `String(100)`          | `"100"` |
| `Number()`     | Converts into number      | `Number("50")`         | `50`    |
| `Boolean()`    | Converts into Boolean     | `Boolean(1)`           | `true`  |
| `parseInt()`   | Extracts an integer       | `parseInt("12.8", 10)` | `12`    |
| `parseFloat()` | Extracts a decimal number | `parseFloat("12.8")`   | `12.8`  |
| Unary `+`      | Converts into number      | `+"25"`                | `25`    |

## **7. Important JavaScript Type Conversion Results**

The following examples show how JavaScript converts different values.

### **A. Number Conversion Reference**

Using `Number()`:

| Original value | Converted value |
| -------------- | --------------- |
| `"100"`        | `100`           |
| `"25.5"`       | `25.5`          |
| `""`           | `0`             |
| `"Hello"`      | `NaN`           |
| `true`         | `1`             |
| `false`        | `0`             |
| `null`         | `0`             |
| `undefined`    | `NaN`           |

### **B. String Conversion Reference**

Using `String()`:

| Original value | Converted value |
| -------------- | --------------- |
| `100`          | `"100"`         |
| `25.5`         | `"25.5"`        |
| `true`         | `"true"`        |
| `false`        | `"false"`       |
| `null`         | `"null"`        |
| `undefined`    | `"undefined"`   |

### **C. Boolean Conversion Reference**

Using `Boolean()`:

| Original value | Converted value |
| -------------- | --------------- |
| `1`            | `true`          |
| `0`            | `false`         |
| `"Hello"`      | `true`          |
| `""`           | `false`         |
| `null`         | `false`         |
| `undefined`    | `false`         |
| `[]`           | `true`          |
| `{}`           | `true`          |

**Explanation:** These tables are useful references when determining what data type and value JavaScript will produce after conversion.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

## **8. Common Mistakes and Important Reminders**

### **A. Confusing String Concatenation with Addition**

```
let result1 = "10" + 5;
let result2 = "10" - 5;

console.log(result1);
console.log(result2);
```

**Output:**

```
105
5
```

**Explanation:**

- `+` performs string concatenation because one operand is a string.
- `-` converts the string into a number and performs subtraction.

### **B. Confusing `parseInt()` with `Number()`

```
console.log(parseInt("25.75", 10));
console.log(Number("25.75"));
```

**Output:**

```
25
25.75
```

**Explanation:**

`parseInt()` extracts the integer portion, while `Number()` converts the entire valid numeric string, preserving its decimal value.

### **C. Understanding `NaN`

```
let result = Number("Apple");

console.log(result);
console.log(Number.isNaN(result));
```

**Output:**

```
NaN
true
```

**Explanation:**

- `Number("Apple")` produces `NaN` because the string cannot represent a valid number.
- `Number.isNaN()` checks whether a value is actually `NaN`.

### **D. Understanding `null` and `undefined`

```
console.log(Number(null));
console.log(Number(undefined));
```

**Output:**

```
0
NaN
```

**Explanation:**

- `null` represents an intentional absence of a value and converts to `0` when using `Number()`.
- `undefined` represents an unassigned or missing value and converts to `NaN`.

## **9. Complete JavaScript Type Conversion Example**

**Scenario:** A student has a score stored as a string. The program converts the score into a number, calculates the total, and checks whether the student passed.

**JavaScript code:**

```
// Original values
let math = "85";
let science = "90";
let english = "80";

// Convert strings into numbers
let mathScore = Number(math);
let scienceScore = Number(science);
let englishScore = Number(english);

// Calculate total and average
let total = mathScore + scienceScore + englishScore;
let average = total / 3;

// Check passing status
let passed = average >= 75;

// Display results
console.log("Total:", total);
console.log("Average:", average);
console.log("Passed:", passed);
console.log("Data Type:", typeof total);
```

**Expected output:**

```
Total: 255
Average: 85
Passed: true
Data Type: number
```

**Explanation:**

1. The original scores are stored as strings.
2. `Number()` converts each score into a numeric value.
3. The `+` operator calculates the total.
4. The `/` operator calculates the average.
5. The `>=` operator checks whether the average is at least 75.
6. The comparison produces `true` because the average is 85.
7. `typeof` confirms that the total is a number.

This example demonstrates how type conversion is used in practical JavaScript calculations.

## **10. JavaScript Type Conversion Cheat Sheet**

## **Quick syntax reference**

**Explicit conversion**

```
String(value);
Number(value);
Boolean(value);
parseInt(value, 10);
parseFloat(value);
+value;
```

**Implicit conversion**

```
"Hello " + 10;  // "Hello 10"
"10" - 5;       // 5
"10" * 5;       // 50
"10" / 2;       // 5

if ("Hello") {
    console.log("Truthy");
}
```

**Check data types**

```
typeof value;

Number.isNaN(value);
```

**Remember**

- `String()` converts to a string.
- `Number()` converts to a number.
- `Boolean()` converts to true or false.
- `parseInt()` extracts an integer.
- `parseFloat()` extracts a decimal number.
- Unary `+` converts to a number.
- JavaScript can automatically convert values during operations.

## **11. Key Takeaways**

1. Type Conversion changes a value from one data type into another.
2. Explicit Type Conversion is performed manually by the programmer.
3. Implicit Type Conversion happens automatically in JavaScript.
4. `String()` converts values into strings.
5. `Number()` converts values into numbers.
6. `Boolean()` converts values into Boolean values.
7. `parseInt()` extracts integer values from strings.
8. `parseFloat()` extracts floating-point numbers from strings.
9. The unary plus operator (`+`) can convert strings into numbers.
10. Truthy and falsy values determine how JavaScript evaluates values in conditional statements.
11. `NaN` represents a value that is not a valid number.
12. Understanding type conversion helps prevent unexpected results in JavaScript calculations and comparisons.

## **12. References and Further Reading**

The following references are from the Mozilla Developer Network (MDN), a widely used JavaScript documentation resource.

1. [Type Coercion – MDN](https://developer.mozilla.org/en-US/docs/Glossary/Type_coercion?utm_source=chatgpt.com) — Definition and differences between type conversion and coercion.
2. [JavaScript Data Types and Data Structures – MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures?utm_source=chatgpt.com) — JavaScript data types and conversion rules.
3. [Grammar and Types – MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types?utm_source=chatgpt.com) — JavaScript data types and conversion examples.
4. [Number – MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number?utm_source=chatgpt.com) — Number conversion rules.
5. [parseFloat() – MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseFloat?utm_source=chatgpt.com) — Decimal number conversion.
6. [parseInt() – MDN](https://learn.microsoft.com/en-us/scripting/javascript/reference/parseint-function-javascript?utm_source=chatgpt.com) — Integer conversion and radix.
7. [JavaScript Language Overview – MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Language_overview?utm_source=chatgpt.com) — Truthy and falsy values.
*/