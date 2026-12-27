import { type Components } from "../../../../components/Documentation"

export const JSJson: Components[] = [
    {
        title: 'What is JavaScript JSON?', definitions: [
            '**JSON (JavaScript Object Notation)** is a lightweight data-interchange format used to store, organize, and exchange data between different applications, systems, and programming languages.',
            'JSON is based on JavaScript object syntax, but it is a language-independent data format. It is commonly used in web development, APIs, databases, and server-client communication.'
        ], example: {codeExample: {code: `{
    "name": "John",
    "age": 20,
    "email": "john@gmail.com",
    "isStudent": true
}`, explanations: [
            '`"name"` is a property or key.',
            '`"John"` is the value assigned to the property.',
            '`"age"` stores a numeric value.',
            '`"email"` stores a string.',
            '`"isStudent"` stores a Boolean value.'
        ]}, explanation: 'JSON organizes related information into a structured format that applications can easily process.'}
    }, {
        title: 'Definition of JavaScript JSON', definitions: [
            'JavaScript provides a built-in `JSON` object that contains methods for converting JavaScript data into JSON strings and converting JSON strings back into JavaScript values.',
            <ol>The two most important methods are:
                <li>`JSON.stringify()` – Converts a JavaScript value into a JSON string.</li>
                <li>`JSON.parse()` – Converts a JSON string into a JavaScript value.</li>
            </ol>
        ], lists: [{header: 'How JavaScript JSON works', examples: [{
            description: '**JavaScript Object** - A structured JavaScript value',
            codeExample: {code: `{ name: "John", age: 20 }`}
        }, {
            description: 'JSON.stringify() - Serialization',
            codeExample: {description: 'JSON String - Text representation of the data', 
                code: `{ "name": "John", "age": 20 }`}
        }, {
            description: 'JSON.parse() - Deserialization',
            codeExample: {description: 'JavaScript Object - Data converted back into a JavaScript value', 
                code: `{ name: "John", age: 20 }`}
        }]}]
    }, {
        title: 'JSON Syntax and Components', definition: 'JSON follows a specific syntax for organizing data.', lists: [
            {
                title: 'A. JSON Object', definition: 'An object is a collection of key-value pairs enclosed in curly braces `{ }`.', example: {
                    syntax: {codeSyntax: `{
    "key": "value"
}`, explanations: [
                        '**`{ }`** - Defines the beginning and end of an object.',
                        '**`"key"`** - Property name used to identify data.',
                        '**`:`** - Separates the key from its value.',
                        '**`"value"`** - Data assigned to the key.',
                        '**`,`** - Separates multiple key-value pairs.'
                    ]}, codeExample: {code: `{
    "name": "John",
    "age": 20,
    "course": "BSIT"
}`},
                    outputExample: {outputCode: `name: John
age: 20
course: BSIT`}, 
                    explanation: 'The JSON object contains three properties: `name`, `age`, and `course`. Each property has its corresponding value.'
                }
            }, {
                title: 'B. JSON Array', definition: 'An array is an ordered collection of values enclosed in square brackets `[ ]`.', example: {
                    syntax: {codeSyntax: `[ "value1", "value2", "value3" ]`, explanations: [
                        '**`[ ]`** - Defines the beginning and end of an array.',
                        '**Values** - Data stored inside the array.',
                        '**`,`** - Separates individual values.',
                        '**Index ** - Position of an element, starting at 0 when accessed in JavaScript.'
                    ]}, codeExample: {code: `const fruits = [ "Apple", "Banana", "Orange" ];

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);`},
                    outputExample: {outputCode: `Apple\nBanana\nOrange`}, explanations: [
                        '`fruits` stores the array.',
                        '`fruits[0]` retrieves the first element.',
                        '`fruits[1]` retrieves the second element.',
                        '`fruits[2]` retrieves the third element.'
                    ]
                }
            }, {
                title: 'C. JSON Data Types', definition: 'JSON supports six categories of values: strings, numbers, Booleans, objects, arrays, and null.', 
                example: {
                    codeExample: {code: `{
    "name": "John",
    "age": 20,
    "isStudent": true,
    "address": null,
    "subjects": ["JavaScript", "PHP", "HTML"],
    "contact": {
        "email": "john@gmail.com"
    }
}`},
                    explanation: 'This example demonstrates all six JSON value categories in one object. It also shows that objects and arrays can be nested inside other objects.'
                }, table: {
                    th: ['Data type', 'Description', 'Example'], td: [
                        ['String', 'Text enclosed in double quotation marks.', '`"John"`'],
                        ['Number', 'Numeric value.', '`20`'],
                        ['Boolean', 'True or false value.', '`true`'],
                        ['Object', 'Collection of key-value pairs.', '`{"name":"John"}`'],
                        ['Array', 'Ordered collection of values.', '`[1, 2, 3]`'],
                        ['Null', 'Represents an intentional absence of a value.', '`null`']
                    ]
                }
            }
        ]
    }, {
        title: 'Important JavaScript JSON Methods', lists: [
            {
                title: 'A. `JSON.stringify()`', definitions: [
                    'The `JSON.stringify()` method converts a JavaScript value, such as an object or array, into a JSON-formatted string.', 'It converts JavaScript Object to JSON String'
                ], examples: [{
                    syntaxes: [
                        {codeSyntax: `JSON.stringify(value);`, explanations: [
                            '**`JSON`** - Built-in JavaScript JSON object.',
                            '**`stringify()`** - Method that converts a value into a JSON string.',
                        ]}, {description: 'Syntax with optional parameters', codeSyntax: `JSON.stringify(value, replacer, space);`, explanations: [
                            '**`value`** - JavaScript value to be converted.',
                            '**`replacer`** - Optional function or array that determines which values or properties are included or modified.',
                            '**`space`** - Optional number or string that controls indentation and formatting.'
                        ]},
                    ], description: 'Basic conversion', 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

const jsonData = JSON.stringify(student);

console.log(jsonData);`},
                    outputExample: {outputCode: `{"name":"John","age":20,"course":"BSIT"}`}, explanations: [
                        '`student` contains a JavaScript object.',
                        '`JSON.stringify(student)` converts the object into a JSON string.',
                        '`jsonData` stores the converted string.',
                        '`console.log()` displays the result.'
                    ]
                }, {
                    description: 'Conversion with indentation', 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

const jsonData = JSON.stringify(student, null, 4);

console.log(jsonData);`},
                    outputExample: {outputCode: `{
    "name": "John",
    "age": 20,
    "course": "BSIT"
}`}, 
                    explanations: [
                        '`student` is the value being converted.',
                        '`null` means no custom replacer is provided.',
                        '`4` specifies four spaces of indentation.',
                        'The resulting JSON string is formatted for easier reading.'
                    ]
                }, {
                    description: 'Using a replacer array', 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT",
    section: "A"
};

const jsonData = JSON.stringify(
    student,
    ["name", "course"],
    4
);

console.log(jsonData);`},
                    outputExample: {outputCode: `{
    "name": "John",
    "course": "BSIT"
}`}, 
                    explanation: 'The replacer array specifies which properties should be included in the resulting JSON string. Only `name` and `course` are included.'
                }]
            }, {
                title: 'B. `JSON.parse()`', definitions: [
                    'The `JSON.parse()` method converts a valid JSON string into a JavaScript value, such as an object, array, string, number, Boolean, or null.',
                    'Convert JSON String to JavaScript Object'
                ], examples: [{
                    syntaxes: [
                        {codeSyntax: `JSON.parse(text);`},
                        {description: 'Syntax with an optional parameter', codeSyntax: `JSON.parse(text, reviver);`, explanations: [
                            '**`text`** - Valid JSON string to be converted.',
                            '**`reviver`** - Optional function that transforms values during parsing.'
                        ]}
                    ], description: 'Basic conversion', codeExample: {code: `const jsonData = '{"name":"John","age":20,"course":"BSIT"}';

const student = JSON.parse(jsonData);

console.log(student);`},
                    outputExample: {outputCode: `{
    name: "John",
    age: 20,
    course: "BSIT"
}`}, 
                    explanations: [
                        '`jsonData` contains a JSON string.',
                        '`JSON.parse(jsonData)` converts the JSON string into a JavaScript object.',
                        '`student` stores the converted object.',
                        '`console.log()` displays the resulting object.'
                    ]
                }, {
                    description: 'Accessing parsed object properties', 
                    codeExample: {code: `const jsonData = '{"name":"John","age":20}';

const student = JSON.parse(jsonData);

console.log(student.name);
console.log(student.age);`},
                    outputExample: {outputCode: `John\n20`}, 
                    explanations: [
                        '`JSON.parse()` converts the string into an object.',
                        '`student.name` retrieves the name property.',
                        '`student.age` retrieves the age property.'
                    ]
                }, {
                    description: 'Using a reviver function', 
                    codeExample: {code: `const jsonData = '{"name":"John","age":20}';

const student = JSON.parse(jsonData, (key, value) => {
    if (key === "age") {
        return value + 1;
    }
    return value;
});

console.log(student);`},
                    outputExample: {outputCode: `{\n    name: "John",\n    age: 21\n}`, explanations: [
                        '`key` represents the property name being processed.',
                        '`value` represents its corresponding value.',
                        'The `if` statement checks whether the property is `age`.',
                        '`value + 1` increases the age by one.',
                        '`return value` preserves all other values.'
                    ]}, explanation: 'The reviver function allows developers to transform values while parsing JSON.'
                }]
            }
        ]
    }, {
        title: 'Accessing JSON Data in JavaScript', definition: 'After converting JSON into a JavaScript object, you can access its properties using dot notation or bracket notation.', lists: [
            {
                title: 'A. Dot Notation', definition: 'Dot notation accesses an object\'s property using its property name after a period.', example: {
                    syntax: {codeSyntax: `objectName.propertyName;`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

console.log(student.name);
console.log(student.course);`},
                    outputExample: {outputCode: `John\nBSIT`}, explanations: [
                        '`student.name` retrieves the value of `name`.',
                        '`student.course` retrieves the value of `course`.'
                    ]
                }
            }, {
                title: 'B. Bracket Notation', definition: 'Bracket notation accesses an object\'s property by placing its property name inside square brackets.', example: {
                    syntax: {codeSyntax: `objectName["propertyName"];`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

console.log(student["name"]);
console.log(student["age"]);`},
                    outputExample: {outputCode: `John\n20`}, 
                    explanation: 'Bracket notation is useful when property names contain spaces or when property names are stored in variables.'
                }
            }, {
                title: 'C. Accessing Nested JSON Objects', definition: 'Nested objects are objects stored inside another object. Their properties can be accessed by chaining property names.', example: {
                    codeExample: {code: `const student = {
    name: "John",
    contact: {
        email: "john@gmail.com",
        phone: "09123456789"
    }
};

console.log(student.contact.email);
console.log(student.contact.phone);`},
                    outputExample: {outputCode: `john@gmail.com\n09123456789`}, explanations: [
                        '`student.contact` accesses the nested object.',
                        '`.email` retrieves the email address.',
                        '`.phone` retrieves the phone number.'
                    ]
                }
            }, {
                title: 'D. Accessing JSON Arrays', definition: 'Array elements can be retrieved using their numerical index.', example: {
                    codeExample: {code: `const student = {
    name: "John",
    subjects: ["JavaScript", "PHP", "HTML"]
};

console.log(student.subjects[0]);
console.log(student.subjects[1]);
console.log(student.subjects[2]);`},
                    outputExample: {outputCode: `JavaScript\nPHP\nHTML`}, 
                    explanation: 'The `subjects` property contains an array. Its elements are accessed using indexes beginning at zero.'
                }
            }
        ]
    }, {
        title: 'Looping Through JSON Data', definition: 'JavaScript provides loops that allow developers to process multiple objects and values.', lists: [
            {
                title: 'A. `for...in` Loop – Iterate Through Object Properties', definition: 'The `for...in` loop iterates over an object\'s enumerable property keys.', example: {
                    syntax: {codeSyntax: `for (let key in objectName) {
    // Statements
}`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

for (let key in student) {
    console.log(key + ": " + student[key]);
}`},
                    outputExample: {outputCode: `name: John\nage: 20\ncourse: BSIT`}, explanations: [
                        '`key` represents the current property name.',
                        '`student[key]` retrieves the corresponding value.',
                        'The loop repeats until all enumerable properties have been processed.'
                    ]
                }
            }, {
                title: 'B. `for...of` Loop – Iterate Through Array Values', definition: 'The `for...of` loop iterates through the values of an iterable object, such as an array.', example: {
                    syntax: {codeSyntax: `for (let item of arrayName) {
    // Statements
}`}, 
                    codeExample: {code: `const fruits = ["Apple", "Banana", "Orange"];

for (let fruit of fruits) {
    console.log(fruit);
}`},
                    outputExample: {outputCode: `Apple\nBanana\nOrange`}, explanations: [
                        '`fruit` represents the current array element.',
                        '`for...of` retrieves each value in order.',
                        'The loop displays every fruit in the array.'
                    ]
                }
            }, {
                title: 'C. `forEach()` – Execute a Function for Each Array Element', definition: 'The `forEach()` method executes a callback function once for each element in an array.', example: {
                    syntax: {codeSyntax: `arrayName.forEach(function(item) {
    // Statements
});`}, 
                    codeExample: {code: `const students = [
    { name: "John", age: 20 },
    { name: "Mary", age: 21 },
    { name: "Peter", age: 19 }
];

students.forEach(function(student) {
    console.log(student.name);
});`},
                    outputExample: {outputCode: `John\nMary\nPeter`}, explanations: [
                        '`students` contains an array of student objects.',
                        '`forEach()` processes each object.',
                        '`student.name` retrieves the name of the current student.',
                        'The callback executes once for each array element.'
                    ]
                }
            }
        ]
    }, {
        title: 'JSON in API Communication', definitions: [
            'JSON is commonly used to exchange information between a client and a server through an API (Application Programming Interface).',
            'For example, a website can request student information from a server, receive the response in JSON format, and display the information to users.'
        ], examples: [{
            description: 'Fetch JSON Data from an API', syntax: {codeSyntax: `fetch(url)
    .then(response => response.json())
    .then(data => {
        // Process the JSON data
    })
    .catch(error => {
        // Handle errors
    });`, explanations: [
                '**`fetch()`** - Sends an HTTP request to a specified URL.',
                '**`url`** - Address of the API endpoint.',
                '**`.then()`** - Processes the result of a Promise.',
                '**`response`** - Represents the HTTP response.',
                '**`response.json()`** - Reads and parses the response body as JSON.',
                '**`data`** - Contains the parsed JavaScript value.',
                '**`.catch()`** - Handles errors occurring during the Promise chain.'
            ]}, codeExample: {code: `fetch("https://jsonplaceholder.typicode.com/users/1")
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
    });`}, 
            outputExample: {outputCode: `Leanne Graham\nSincere@april.biz`, explanations: [
                '`fetch()` sends a GET request to the API.',
                '`response.ok` checks whether the HTTP response indicates success.',
                '`response.json()` converts the response body into a JavaScript value.',
                '`data.name` retrieves the user\'s name.',
                '`data.email` retrieves the user\'s email.',
                '`catch()` handles errors.'
            ]}, explanation: 'The example uses the JSONPlaceholder demonstration API. The output represents its sample user data.'
        }, {
            description: '**Alternative: Using Async/Await**: JavaScript also supports `async` and `await` for handling asynchronous API requests.', 
            codeExample: {code: `async function getUser() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();

        console.log(data.name);
        console.log(data.email);

    } catch (error) {
        console.log(error.message);
    }
}

getUser();`},
            outputExample: {outputCode: `Leanne Graham\nSincere@april.biz`}, explanations: [
                '`async` declares an asynchronous function.',
                '`await` waits for a Promise to settle before proceeding.',
                '`try` contains the statements that may produce an error.',
                '`catch` handles errors if an operation fails.'
            ]
        }]
    }, {
        title: 'JSON Syntax Rules and Restrictions', definition: 'JSON follows strict formatting rules. Incorrect syntax can cause parsing errors.', table: {
            th: ['Rule', 'Correct syntax', 'Incorrect syntax'], td: [
                ['Double quotes for keys', '`"name": "John"`', "`'name': 'John'`"],
                ['Double quotes for strings', '`"John"`', "`'John'`"],
                ['Key-value separator', '`"age": 20`', '`"age" = 20`'],
                ['Comma between properties', '`"name": "John", "age": 20`', 'Missing comma'],
                ['No trailing comma', '`{"name":"John"}`', '`{"name":"John",}`'],
                ['Boolean values', '`true`, `false`', '`"true"`, `"false"` when Boolean values are intended'],
                ['Null value', '`null`', '`undefined`']
            ]
        }, lists: [{examples: [
            {
                description: 'Example of Invalid JSON', codeExample: {code: `{\n    'name': 'John',\n    "age": 20,\n}`},
                outputExample: {outputCode: `SyntaxError`}, explanation: <ol>The JSON is invalid because:
                    <li>The `name` key uses single quotation marks.</li>
                    <li>The string `John` uses single quotation marks.</li>
                    <li>There is a trailing comma after the last property.</li>
                </ol>
            }, {
                description: 'Correct JSON', codeExample: {code: `{\n    "name": "John",\n    "age": 20\n}`},
                explanation: '**Output:** A valid JSON object that can be processed using `JSON.parse()`.'
            }
        ]}]
    }, {
        title: 'Difference Between JSON and JavaScript Objects', definition: 'JSON and JavaScript objects look similar, but they are not the same.', table: {
            th: ['Comparison', 'JSON', 'JavaScript Object'], td: [
                ['Definition', 'Data-interchange format', 'JavaScript data structure'],
                ['Purpose', 'Store and exchange structured data', 'Store and manipulate data'],
                ['Property names', 'Must use double quotes', 'Quotes are usually optional for valid identifier names'],
                ['String values', 'Must use double quotes', 'Single, double, or template quotes are allowed'],
                ['Functions', 'Not supported', 'Supported'],
                ['`undefined`', 'Not supported', 'Supported'],
                ['Comments', 'Not supported', 'Supported in JavaScript source code'],
                ['Trailing commas', 'Not allowed', 'Allowed in object literals'],
                ['Conversion', 'Uses `JSON.stringify()` and `JSON.parse()`', 'Can be directly manipulated in JavaScript']
            ]
        }, lists: [{example: {
            codeExamples: [
                {description: 'JSON example', code: `{\n    "name": "John",\n    "age": 20\n}`},
                {description: 'JavaScript object example', code: `const student = {
    name: "John",
    age: 20,

    greet: function() {
        console.log("Hello!");
    }
};

student.greet();`},
            ], outputExample: {outputCode: `Hello!`},
            explanation: 'The JavaScript object contains a function called `greet()`. JSON does not support functions as data values.'
        }}]
    }, {
        title: 'JavaScript JSON Cheat Sheet', definition: 'This section summarizes the most important syntax for quick reference.', table: {
            th: ['Method / Syntax', 'Purpose'], td: [
                ['`JSON.stringify(obj)`', 'Convert object into JSON string'],
                ['`JSON.stringify(obj, null, 2)`', 'Convert object into formatted JSON string'],
                ['`JSON.stringify(obj, ["name"])`', 'Include selected properties'],
                ['`JSON.parse(jsonString)`', 'Convert JSON string into JavaScript value'],
                ['`JSON.parse(jsonString, reviver)`', 'Convert JSON string and transform values'],
                ['`object.property`', 'Access object property'],
                ['`object["property"]`', 'Access property using bracket notation'],
                ['`array[index]`', 'Access array element'],
                ['`object.nested.property`', 'Access nested object property'],
                ['`for...in`', 'Iterate through object property keys'],
                ['`for...of`', 'Iterate through iterable values'],
                ['`array.forEach()`', 'Execute a callback for each array element'],
                ['`fetch(url)`', 'Send an HTTP request'],
                ['`response.json()`', 'Parse an HTTP response body as JSON']
            ]
        }
    }, {
        title: 'Complete JavaScript JSON Example', definition: '**Scenario:** A student information system stores student records in JavaScript, converts the records into JSON, and retrieves the information again.', lists: [
            {
                header: 'Step 1: Create a JavaScript object', example: {
                    codeExample: {code: `const student = {
    id: 101,
    name: "John",
    age: 20,
    course: "BSIT",
    subjects: ["JavaScript", "PHP", "HTML"]
};`}
                }
            }, {
                header: 'Step 2: Convert the object into JSON', example: {
                    codeExample: {code: `const jsonData = JSON.stringify(student, null, 4);

console.log(jsonData);`},
                    outputExample: {outputCode: `{
    "id": 101,
    "name": "John",
    "age": 20,
    "course": "BSIT",
    "subjects": [
        "JavaScript",
        "PHP",
        "HTML"
    ]
}`}, 
                }
            }, {
                header: 'Step 3: Parse the JSON string', example: {
                    codeExample: {code: `const parsedStudent = JSON.parse(jsonData);\n\nconsole.log(parsedStudent);`},
                    outputExample: {outputCode: `{
    id: 101,
    name: "John",
    age: 20,
    course: "BSIT",
    subjects: ["JavaScript", "PHP", "HTML"]
}`}
                }
            }, {
                header: 'Step 4: Access specific information', example: {
                    codeExample: {code: `console.log("Student Name: " + parsedStudent.name);
console.log("Age: " + parsedStudent.age);
console.log("Course: " + parsedStudent.course);`},
                    outputExample: {outputCode: `Student Name: John\nAge: 20\nCourse: BSIT`}
                }
            }, {
                header: 'Step 5: Display all subjects', example: {
                    codeExample: {code: `parsedStudent.subjects.forEach(function(subject) {
    console.log(subject);
});`},
                    outputExample: {outputCode: `JavaScript\nPHP\nHTML`}, 
                    explanation: <ol>This example demonstrates the complete JSON process:
                        <li>A JavaScript object stores student information.</li>
                        <li>`JSON.stringify()` converts the object into a JSON string.</li>
                        <li>`JSON.parse()` converts the JSON string back into a JavaScript object.</li>
                        <li>Dot notation retrieves individual properties.</li>
                        <li>`forEach()` processes the subjects stored in the array.</li>
                    </ol>
                }
            }
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'JSON stands for JavaScript Object Notation.',
            'JSON is a lightweight format for storing and exchanging structured data.',
            'JSON objects use curly braces `{ }`.',
            'JSON arrays use square brackets `[ ]`.',
            'JSON uses key-value pairs to organize information.',
            'JSON supports strings, numbers, Booleans, objects, arrays, and null.',
            '`JSON.stringify()` converts JavaScript values into JSON strings.',
            '`JSON.parse()` converts JSON strings into JavaScript values.',
            'Dot notation and bracket notation retrieve object properties.',
            'Loops allow developers to process JSON-derived objects and arrays.',
            'JSON is commonly used in API communication.',
            'JSON syntax requires double quotes for property names and string values.'
        ]
    }, {
        title: 'References', references: [
            '[JSON – JavaScript | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON?utm_source=chatgpt.com) — JSON definition, data types, syntax, and structure.',
            '[JSON.stringify() | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify?utm_source=chatgpt.com) — Serialization syntax, parameters, and examples.',
            '[JSON.parse() | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse?utm_source=chatgpt.com) — Parsing syntax, reviver functions, and examples.'
        ]
    }
];