import { type Components } from "../../../../components/Documentation"

export const JSAsynchronous: Components[] = [
    {
        title: ''
    }
]

/*
# **JavaScript Asynchronous Programming – Research and Cheat Sheet**

## **1. Definition of JavaScript Asynchronous Programming**

**Asynchronous JavaScript** is a programming technique that allows JavaScript to start a task that may take time to complete without stopping the execution of other code that does not depend on that task.

It allows applications to remain responsive while performing operations such as:

- Retrieving data from a server.
- Loading images and other resources.
- Reading files.
- Communicating with APIs.
- Performing database operations.
- Waiting for a timer.
- Handling user interactions.

**Example scenario:**

Imagine a website retrieving user information from a server. Instead of freezing the entire application while waiting for the server, JavaScript can continue executing other instructions and process the returned information when it becomes available.

According to MDN, asynchronous programming enables an application to remain responsive while potentially long-running operations are being completed.


## **2. Synchronous vs. Asynchronous JavaScript**

JavaScript code can execute synchronously or asynchronously.

### **A. Synchronous JavaScript**

**Definition:** Synchronous programming executes instructions sequentially. Each operation must finish before the next instruction executes.

**Syntax:**

```
statement1;
statement2;
statement3;
```

**Example:**

```
console.log("First");
console.log("Second");
console.log("Third");
```

**Output:**

```
First
Second
Third
```

**Explanation:**

1. JavaScript executes the first `console.log()`.
2. It executes the second `console.log()`.
3. It executes the third `console.log()`.

The instructions execute in their written order.

### **B. Asynchronous JavaScript**

**Definition:** Asynchronous programming allows certain operations to complete later while JavaScript continues executing other available instructions.

**Syntax:**

```
asynchronousOperation();

console.log("Other instruction");
```

**Example:**

```
console.log("First");

setTimeout(() => {
    console.log("Second");
}, 2000);

console.log("Third");
```

**Output:**

```
First
Third
Second
```

**Explanation:**

1. `"First"` is displayed immediately.
2. `setTimeout()` schedules a callback to execute after approximately 2 seconds.
3. JavaScript continues executing and displays `"Third"`.
4. After the timer expires and the callback can run, `"Second"` is displayed.

This demonstrates that asynchronous operations do not necessarily execute in the same order in which they appear in the source code.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1



### **Comparison**

| Synchronous                                                    | Asynchronous                                                       |
| -------------------------------------------------------------- | ------------------------------------------------------------------ |
| Executes sequentially.                                         | Allows deferred operations.                                        |
| Each instruction waits for the previous instruction to finish. | Unrelated instructions can continue executing.                     |
| Can block execution during long operations.                    | Helps prevent waiting operations from blocking the main thread.    |
| Easier to understand for simple sequences.                     | Useful for network requests, timers, and other delayed operations. |

## **3. Main Components of Asynchronous JavaScript**

JavaScript has several important components and concepts that make asynchronous programming possible.

## **Asynchronous JavaScript components**

**1. Callbacks** - Functions passed to another function to be executed later or when an event occurs.
**2. Promises** - Objects representing the eventual success or failure of an asynchronous operation.
**3. Async and Await** - Keywords that simplify writing and managing Promise-based operations.
**4. Event Loop** - Coordinates the execution of queued callbacks and asynchronous jobs.

## **4. Types and Methods of Asynchronous JavaScript**

### **A. Callback Function**

**Definition:** A callback is a function passed as an argument to another function. The receiving function calls the callback when a particular operation or event occurs.

Callbacks are commonly used in asynchronous operations, such as timers and event handling.

**Syntax:**

```
function functionName(callback) {
    callback();
}

functionName(function() {
    // Statements to execute
});
```

**Components:**

**`functionName`** - Function that receives the callback.
**`callback`** - Parameter that represents another function.
**`callback()`** - Executes the passed function.
**`function()`** - Defines the callback function.

**Example:**

```
function greet(callback) {
    console.log("Hello!");

    callback();
}

function sayWelcome() {
    console.log("Welcome to JavaScript!");
}

greet(sayWelcome);
```

**Output:**

```
Hello!
Welcome to JavaScript!
```

**Explanation:**

1. `greet()` receives `sayWelcome` as its callback.
2. It displays `"Hello!"`.
3. It calls `callback()`, which executes `sayWelcome()`.
4. `"Welcome to JavaScript!"` is displayed.

**Asynchronous callback example:**

```
console.log("Start");

setTimeout(function() {
    console.log("Callback executed!");
}, 2000);

console.log("End");
```

**Output:**

```
Start
End
Callback executed!
```

**Explanation:**

The `setTimeout()` function schedules the callback to run after approximately 2 seconds. JavaScript continues executing the remaining instructions while the timer is waiting.

**Important:** Not all callbacks are asynchronous. A callback can also execute immediately and synchronously, as demonstrated in the first example.

### **B. Promise**

**Definition:** A Promise is a JavaScript object that represents the eventual completion or failure of an asynchronous operation.

A Promise allows developers to handle results that may not be available immediately.

**Syntax:**

```
let promise = new Promise(function(resolve, reject) {
    // Asynchronous operation

    if (/* operation successful /) {
        resolve("Success");
    } else {
        reject("Error");
    }
});
```

**Components:**

| Component                   | Description                                              |
| --------------------------- | -------------------------------------------------------- |
| `new Promise()`             | Creates a new Promise object.                            |
| `function(resolve, reject)` | Executor function that runs when the Promise is created. |
| `resolve()`                 | Fulfills the Promise with a result.                      |
| `reject()`                  | Rejects the Promise with a reason or error.              |
| `promise`                   | Variable that stores the Promise object.                 |

#### **Three states of a Promise**

A Promise has three possible states:

**1. Pending**

Waiting

The asynchronous operation has not completed yet.

**2. Fulfilled**

Successful

The operation completed successfully.

**3. Rejected**

Failed

The operation failed or encountered an error.

#### **Example 1: Creating a fulfilled Promise**

```
const myPromise = new Promise(function(resolve, reject) {
    resolve("Operation successful!");
});

myPromise.then(function(result) {
    console.log(result);
});
```

**Output:**

```
Operation successful!
```

**Explanation:**

1. `new Promise()` creates a Promise.
2. `resolve()` fulfills the Promise.
3. `.then()` handles the fulfilled result.
4. `console.log(result)` displays the returned message.

#### **Example 2: Creating a rejected Promise**

```
const myPromise = new Promise(function(resolve, reject) {
    reject("Operation failed!");
});

myPromise.catch(function(error) {
    console.log(error);
});
```

**Output:**

```
Operation failed!
```

**Explanation:**

1. The Promise is created.
2. `reject()` changes its state to rejected.
3. `.catch()` handles the rejection.
4. The error message is displayed.

### **C. Promise Methods**

JavaScript provides several methods for handling Promise results.

#### **1. `.then()` – Handle Successful Results**

**Definition:** The `.then()` method registers a callback that executes when a Promise is fulfilled.

**Syntax:**

```
promise.then(function(result) {
    // Handle successful result
});
```

**Example:**

```
const promise = Promise.resolve("Data received!");

promise.then(function(result) {
    console.log(result);
});
```

**Output:**

```
Data received!
```

**Explanation:**

`Promise.resolve()` creates an already-fulfilled Promise. The `.then()` method receives its fulfillment value and displays it.

#### **2. `.catch()` – Handle Errors**

**Definition:** The `.catch()` method handles a rejected Promise or an error propagated through a Promise chain.

**Syntax:**

```
promise.catch(function(error) {
    // Handle error
});
```

**Example:**

```
const promise = Promise.reject("Something went wrong!");

promise.catch(function(error) {
    console.log(error);
});
```

**Output:**

```
Something went wrong!
```

**Explanation:**

`Promise.reject()` creates a rejected Promise. The `.catch()` method receives the rejection reason and handles it.

#### **3. `.finally()` – Execute Cleanup or Final Operations**

**Definition:** The `.finally()` method executes after a Promise settles, regardless of whether it was fulfilled or rejected.

**Syntax:**

```
promise.finally(function() {
    // Final operation
});
```

**Example:**

```
const promise = Promise.resolve("Task completed!");

promise
    .then(function(result) {
        console.log(result);
    })
    .finally(function() {
        console.log("Process finished.");
    });
```

**Output:**

```
Task completed!
Process finished.
```

**Explanation:**

- `.then()` handles the successful result.
- `.finally()` executes after the Promise settles.
- The final operation is performed regardless of success or failure.

#### **Promise methods summary**

| Method       | Purpose                                  |
| ------------ | ---------------------------------------- |
| `.then()`    | Handles fulfillment.                     |
| `.catch()`   | Handles rejection and propagated errors. |
| `.finally()` | Executes after settlement.               |

### **D. Async and Await**

**Definition:** `async` and `await` are JavaScript keywords used to simplify asynchronous programming with Promises.

They allow asynchronous code to be written in a style that resembles synchronous code.

#### **1. `async` keyword**

**Definition:** The `async` keyword declares an asynchronous function. An async function always returns a Promise.

**Syntax:**

```
async function functionName() {
    // Statements
}
```

**Example:**

```
async function greet() {
    return "Hello, JavaScript!";
}

greet().then(function(result) {
    console.log(result);
});
```

**Output:**

```
Hello, JavaScript!
```

**Explanation:**

1. `async` declares an asynchronous function.
2. The function returns `"Hello, JavaScript!"`.
3. JavaScript automatically wraps the returned value in a fulfilled Promise.
4. `.then()` retrieves and displays the result.

#### **2. `await` keyword**

**Definition:** The `await` keyword pauses the execution of its surrounding async function until a Promise settles. If fulfilled, it provides the fulfillment value. If rejected, it throws the rejection reason.

**Syntax:**

```
async function functionName() {
    let result = await promise;
}
```

**Components:**

| Component      | Description                           |
| -------------- | ------------------------------------- |
| `async`        | Declares an asynchronous function.    |
| `functionName` | Name of the function.                 |
| `await`        | Waits for the Promise to settle.      |
| `promise`      | Asynchronous operation being awaited. |
| `result`       | Stores the fulfilled value.           |

**Example:**

```
function getData() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Data successfully loaded!");
        }, 2000);
    });
}

async function displayData() {
    console.log("Loading...");

    let result = await getData();

    console.log(result);
}

displayData();
```

**Output:**

```
Loading...

Data successfully loaded!
```

The second message appears approximately 2 seconds after the first.

**Explanation:**

1. `getData()` creates a Promise.
2. `setTimeout()` schedules the successful result after approximately 2 seconds.
3. `displayData()` is declared using `async`.
4. `await getData()` waits for the Promise's result within `displayData()`.
5. Once fulfilled, the result is stored in `result`.
6. `console.log(result)` displays the returned message.

**Important:** `await` does not freeze the entire JavaScript application. It suspends only the surrounding async function while other JavaScript work can continue.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

### **E. Error Handling with `try...catch`

**Definition:** The `try...catch` statement handles errors that occur during the execution of JavaScript code. It is commonly used with `async` and `await` to handle rejected Promises.

**Syntax:**

```
try {
    // Code that may produce an error
} catch (error) {
    // Handle the error
}
```

**Components:**

| Component | Description                                        |
| --------- | -------------------------------------------------- |
| `try`     | Contains code that may produce an error.           |
| `catch`   | Handles an error if one occurs.                    |
| `error`   | Variable containing the error or rejection reason. |

**Example:**

```
async function getData() {
    try {
        const result = await Promise.reject("Failed to load data!");

        console.log(result);

    } catch (error) {
        console.log(error);
    }
}

getData();
```

**Output:**

```
Failed to load data!
```

**Explanation:**

1. The `try` block executes.
2. `Promise.reject()` creates a rejected Promise.
3. `await` throws the rejection reason.
4. The `catch` block handles the error.
5. The error message is displayed.

**Why is it important?**

Without proper error handling, rejected Promises may cause unhandled rejection warnings or errors. `try...catch` helps applications handle failures more systematically.

### **F. Fetch API**

**Definition:** The Fetch API is a JavaScript interface used to make HTTP requests and retrieve resources from servers.

It returns a Promise that fulfills with a `Response` object when the response is available.

**Syntax:**

```
fetch(url)
    .then(response => response.json())
    .then(data => {
        // Process data
    })
    .catch(error => {
        // Handle errors
    });
```

**Components:**

| Component  | Description                             |
| ---------- | --------------------------------------- |
| `fetch()`  | Sends an HTTP request.                  |
| `url`      | Address of the resource or API.         |
| `response` | Contains the HTTP response information. |
| `.json()`  | Reads and parses a JSON response body.  |
| `data`     | Stores the parsed response data.        |
| `.catch()` | Handles errors in the Promise chain.    |

**Example:**

```
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => {
        if (!response.ok) {
            throw new Error("Request failed");
        }

        return response.json();
    })
    .then(data => {
        console.log(data.name);
        console.log(data.email);
    })
    .catch(error => {
        console.log(error.message);
    });
```

**Expected output:**

```
Leanne Graham
Sincere@april.biz
```

**Explanation:**

1. `fetch()` sends a GET request to the API.
2. The first `.then()` receives the response.
3. `response.ok` checks whether the HTTP status indicates success.
4. `response.json()` converts the response body into JavaScript data.
5. The next `.then()` accesses the returned object's properties.
6. `.catch()` handles errors.

Note that `fetch()` does not automatically reject a Promise for HTTP error statuses such as 404 or 500. That is why checking `response.ok` is important.

### **G. Promise Combinators**

**Definition:** Promise combinators are built-in JavaScript methods that allow developers to manage multiple Promises together.

There are four important Promise combinators.

#### **1. `Promise.all()`

**Definition:** Waits for all supplied Promises to fulfill. If any Promise rejects, the returned Promise rejects.

**Syntax:**

```
Promise.all([promise1, promise2, promise3])
    .then(results => {
        // Process all results
    })
    .catch(error => {
        // Handle rejection
    });
```

**Example:**

```
const promise1 = Promise.resolve("Apple");
const promise2 = Promise.resolve("Banana");
const promise3 = Promise.resolve("Orange");

Promise.all([promise1, promise2, promise3])
    .then(results => {
        console.log(results);
    });
```

**Output:**

```
["Apple", "Banana", "Orange"]
```

**Explanation:**

All three Promises fulfill successfully. `Promise.all()` collects their results into an array, preserving their original order.

#### **2. `Promise.allSettled()`

**Definition:** Waits for all supplied Promises to settle, regardless of whether they fulfill or reject.

**Syntax:**

```
Promise.allSettled([promise1, promise2])
    .then(results => {
        // Process results
    });
```

**Example:**

```
const promise1 = Promise.resolve("Success");
const promise2 = Promise.reject("Failed");

Promise.allSettled([promise1, promise2])
    .then(results => {
        console.log(results);
    });
```

**Output:**

```
[
    { status: "fulfilled", value: "Success" },
    { status: "rejected", reason: "Failed" }
]
```

**Explanation:**

- The first Promise fulfills.
- The second Promise rejects.
- `Promise.allSettled()` waits for both outcomes and returns their individual statuses.

#### **3. `Promise.race()`

**Definition:** Returns a Promise that settles with the outcome of the first supplied Promise to settle.

**Syntax:**

```
Promise.race([promise1, promise2])
    .then(result => {
        // Process first settled result
    })
    .catch(error => {
        // Handle rejection
    });
```

**Example:**

```
const promise1 = new Promise(resolve => {
    setTimeout(() => resolve("First"), 1000);
});

const promise2 = new Promise(resolve => {
    setTimeout(() => resolve("Second"), 2000);
});

Promise.race([promise1, promise2])
    .then(result => {
        console.log(result);
    });
```

**Output:**

```
First
```

**Explanation:**

The first Promise settles after approximately 1 second. Therefore, `"First"` becomes the result of `Promise.race()`.

#### **4. `Promise.any()`

**Definition:** Returns a Promise that fulfills with the first fulfilled result among the supplied Promises. It rejects with an `AggregateError` if all supplied Promises reject.

**Syntax:**

```
Promise.any([promise1, promise2])
    .then(result => {
        // Process first fulfilled result
    })
    .catch(error => {
        // Handle all rejections
    });
```

**Example:**

```
const promise1 = Promise.reject("Failed");

const promise2 = new Promise(resolve => {
    setTimeout(() => resolve("Successful"), 1000);
});

Promise.any([promise1, promise2])
    .then(result => {
        console.log(result);
    });
```

**Output:**

```
Successful
```

**Explanation:**

The first Promise rejects, but `Promise.any()` continues waiting for another Promise to fulfill. The second Promise fulfills, so `"Successful"` is returned.

#### **Promise combinators summary**

| Method                 | Purpose                                           |
| ---------------------- | ------------------------------------------------- |
| `Promise.all()`        | Waits for all Promises to fulfill.                |
| `Promise.allSettled()` | Waits for all Promises to settle.                 |
| `Promise.race()`       | Returns the outcome of the first settled Promise. |
| `Promise.any()`        | Returns the first fulfilled result.               |

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

## **5. JavaScript Event Loop**

**Definition:** The Event Loop is a mechanism that coordinates the execution of JavaScript code and the processing of queued asynchronous callbacks.

It allows JavaScript to handle asynchronous operations without blocking the main execution thread while waiting for those operations.

### **Main components of the Event Loop**

| Component               | Definition                                                             |
| ----------------------- | ---------------------------------------------------------------------- |
| Call Stack              | Keeps track of currently executing functions.                          |
| Web APIs / Runtime APIs | Provide asynchronous capabilities such as timers and network requests. |
| Task Queue              | Holds callbacks waiting to be executed, such as timer callbacks.       |
| Microtask Queue         | Holds Promise reaction callbacks and other microtasks.                 |
| Event Loop              | Coordinates when queued work can execute.                              |

### **How the Event Loop works**

**1. Call Stack**

Executes synchronous JavaScript instructions.

**2. Web APIs / Runtime**

Handles asynchronous operations such as timers and network requests.

**Microtask Queue**

Promise callbacks

**Task Queue**

Timer callbacks

**3. Event Loop**

Coordinates queued work when the call stack is available. Microtasks are processed before the next task.

### **Event Loop Example**

```
console.log("First");

setTimeout(() => {
    console.log("Second");
}, 0);

Promise.resolve().then(() => {
    console.log("Third");
});

console.log("Fourth");
```

**Output:**

```
First
Fourth
Third
Second
```

**Explanation:**

1. `"First"` executes immediately.
2. `setTimeout()` schedules a callback in the task queue.
3. `Promise.resolve().then()` schedules a callback in the microtask queue.
4. `"Fourth"` executes immediately.
5. After synchronous execution finishes, the microtask queue is processed.
6. `"Third"` executes.
7. The timer callback becomes eligible to execute, and `"Second"` is displayed.

**Important concept:** Promise callbacks are processed as microtasks, while `setTimeout()` callbacks are processed as tasks. Microtasks are processed before the next task is taken from the task queue.

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

## **6. Quick JavaScript Asynchronous Cheat Sheet**

This table summarizes the important syntax and methods discussed in this research.

| Concept                | Syntax                                 | Purpose                                      |
| ---------------------- | -------------------------------------- | -------------------------------------------- |
| Callback               | `callback()`                           | Executes a passed function.                  |
| `setTimeout()`         | `setTimeout(fn, 2000)`                 | Schedules a callback after a delay.          |
| Promise                | `new Promise((resolve, reject) => {})` | Creates a Promise.                           |
| Resolve                | `resolve(value)`                       | Fulfills a Promise.                          |
| Reject                 | `reject(error)`                        | Rejects a Promise.                           |
| `.then()`              | `promise.then(callback)`               | Handles fulfillment.                         |
| `.catch()`             | `promise.catch(callback)`              | Handles rejection.                           |
| `.finally()`           | `promise.finally(callback)`            | Executes after settlement.                   |
| `async`                | `async function name() {}`             | Declares an async function.                  |
| `await`                | `await promise`                        | Waits for a Promise inside an async context. |
| `try...catch`          | `try {} catch(error) {}`               | Handles errors.                              |
| `fetch()`              | `fetch(url)`                           | Sends an HTTP request.                       |
| `Promise.all()`        | `Promise.all([...])`                   | Waits for all to fulfill.                    |
| `Promise.allSettled()` | `Promise.allSettled([...])`            | Waits for all to settle.                     |
| `Promise.race()`       | `Promise.race([...])`                  | Returns the first settled outcome.           |
| `Promise.any()`        | `Promise.any([...])`                   | Returns the first fulfilled result.          |

## **7. Comparison of Asynchronous JavaScript Techniques**

| Technique   | Main purpose                                    | Error handling                                         |
| ----------- | ----------------------------------------------- | ------------------------------------------------------ |
| Callbacks   | Execute a function after an event or operation. | Often uses error-first callback patterns.              |
| Promises    | Manage asynchronous results.                    | `.catch()`                                             |
| Async/Await | Simplify Promise-based code.                    | `try...catch`                                          |
| Fetch API   | Communicate with servers.                       | `.catch()` or `try...catch` plus HTTP status checking. |

**Recommended learning order:**

1. Understand synchronous and asynchronous execution.
2. Learn callback functions.
3. Understand Promises and their three states.
4. Practice `.then()`, `.catch()`, and `.finally()`.
5. Learn `async` and `await`.
6. Practice `try...catch`.
7. Learn Fetch API.
8. Understand the Event Loop and Promise combinators.

## **8. Complete Practical Example: Asynchronous Student Data Retrieval**

**Scenario:** A program retrieves student information asynchronously and displays the result.

**JavaScript code:**

```
function getStudent() {
    return new Promise(function(resolve, reject) {

        setTimeout(function() {

            const student = {
                id: 1,
                name: "John",
                course: "BS Information Technology"
            };

            resolve(student);

        }, 2000);
    });
}

async function displayStudent() {

    try {
        console.log("Loading student information...");

        const data = await getStudent();

        console.log("Student ID:", data.id);
        console.log("Student Name:", data.name);
        console.log("Course:", data.course);

    } catch (error) {
        console.log("Error:", error);
    }
}

displayStudent();
```

**Expected output:**

**Console output**

Success

Loading student information...\
\
Student ID: 1\
\
Student Name: John\
\
Course: BS Information Technology

Student information appears approximately 2 seconds after the loading message.

**Explanation:**

1. `getStudent()` creates a Promise.
2. `setTimeout()` simulates a delayed operation.
3. The `student` object contains the information to be returned.
4. `resolve(student)` fulfills the Promise with the student object.
5. `displayStudent()` is an asynchronous function.
6. `await getStudent()` waits for the student information.
7. The returned object is stored in `data`.
8. The program accesses the object's properties using dot notation.
9. `try...catch` provides error handling.

This example combines Promises, callbacks, `setTimeout()`, async/await, and error handling in one application.

## **9. Key Takeaways**

1. Asynchronous JavaScript allows operations to complete without unnecessarily blocking other code.
2. Synchronous JavaScript executes instructions sequentially.
3. Callback functions are passed to other functions for later execution or event handling.
4. Promises represent the eventual result of asynchronous operations.
5. Promises have three states: pending, fulfilled, and rejected.
6. `.then()` handles successful results.
7. `.catch()` handles errors and rejected Promises.
8. `.finally()` executes after a Promise settles.
9. `async` declares a function that returns a Promise.
10. `await` waits for a Promise to settle inside an async function or a JavaScript module.
11. `try...catch` handles errors.
12. Fetch API retrieves resources from servers.
13. Promise combinators manage multiple asynchronous operations.
14. The Event Loop coordinates synchronous execution and queued asynchronous work.

## **10. References and Further Reading**

The following are reliable documentation and learning resources for JavaScript asynchronous programming.

1. [MDN – Introducing Asynchronous JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Introducing?utm_source=chatgpt.com) — Introduction, definitions, and synchronous versus asynchronous execution.
2. [MDN – Using Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises?utm_source=chatgpt.com) — Promise syntax, methods, combinators, and execution order.
3. [MDN – How to Use Promises](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises?utm_source=chatgpt.com) — Practical Promise and async/await examples.
4. [MDN – JavaScript Execution Model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model?utm_source=chatgpt.com) — Call stack, job queues, and Event Loop.
5. [MDN – setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout?utm_source=chatgpt.com) — Timer syntax and asynchronous callbacks.
6. [MDN – await Operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await?utm_source=chatgpt.com) — Await syntax, behavior, and return values.

Research note: Examples are illustrative and use standard modern JavaScript syntax. Actual asynchronous timing depends on the runtime environment.

**Suggested next study topic:** JavaScript Fetch API and CRUD operations (GET, POST, PUT, PATCH, and DELETE), including API request syntax, components, practical examples, and expected JSON outputs. This builds directly on Promises and async/await.
]*/