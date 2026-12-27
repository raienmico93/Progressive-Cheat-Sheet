import { type Components } from "../../../../components/Documentation"

export const JSObjects: Components[] = [
    {
        title: 'What is JavaScript Objects?', definitions: [
            'A **JavaScript Object** is a data structure used to store related information in the form of **key-value pairs**.',
            'Each key identifies a property, while its corresponding value stores the information associated with that property.',
            <ul>Objects can store different types of values, including:
                <li>Strings</li>
                <li>Numbers</li>
                <li>Booleans</li>
                <li>Arrays</li>
                <li>Other objects</li>
                <li>Functions</li>
                <li>`null`</li>
            </ul>,
            'Objects are useful for organizing related information into one structured variable instead of declaring multiple separate variables.'
        ], example: {
            syntax: {
                description: 'JavaScript objects are commonly created using **Object Literal Syntax**',
                codeSyntax: `const objectName = {
    property1: value1,
    property2: value2,
    property3: value3
};`,
                explanations: [
                    '**`const`** - Declares a variable whose binding cannot be reassigned.',
                    '**`objectName`** - Name of the object variable.',
                    '**`=`** - Assignment operator.',
                    '**`{ }`** - Curly braces that define the object literal.',
                    '**`property1`** - Name or key of an object property.',
                    '**`:`** - Separates a property key from its value.',
                    '**`value1`** - Data assigned to the property.',
                    '**`,`** - Separates properties.',
                    '**`;`** - Ends the JavaScript statement.'
                ]
            }, codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT",
    isEnrolled: true
};`, explanations: [
                <ul>The `student` object contains four properties:
                    <li>`name` stores `"John"`.</li>
                    <li>`age` stores `20`.</li>
                    <li>`course` stores `"BSIT"`.</li>
                    <li>`isEnrolled` stores `true`.</li>
                </ul>,
                'All four properties belong to one object named `student`.'
            ]}, explanation: '**Important:** Object properties are generally written as key-value pairs. Property keys are strings or Symbols, although string keys can be written without quotation marks when they are valid identifiers.'
        }
    }, {
        title: 'Creating JavaScript Objects', definition: 'There are several ways to create objects in JavaScript.', lists: [
            {
                title: 'A. Object Literal', definition: 'Creates an object directly by specifying its properties and values inside curly braces.', example: {
                    syntax: {codeSyntax: `const objectName = {
    key: value
};`}, 
                    codeExample: {code: `const car = {
    brand: "Toyota",
    model: "Vios",
    year: 2024
};

console.log(car);`},
                    outputExample: {outputCode: `{
    brand: "Toyota",
    model: "Vios",
    year: 2024
}`,                     explanations: [
                        '`car` is the object variable.',
                        '`brand`, `model`, and `year` are property names.',
                        '`"Toyota"`, `"Vios"`, and `2024` are their respective values.',
                        '`console.log()` displays the object in the console.'
                    ]}, explanation: 'Object literals are the most common and straightforward way to create JavaScript objects.'
                }
            }, {
                title: 'B. Using the `new Object()` Constructor', definition: 'Creates an object using JavaScript\'s built-in `Object` constructor.', example: {
                    syntax: {codeSyntax: `const objectName = new Object();`}, 
                    codeExample: {code: `const student = new Object();

student.name = "John";
student.age = 20;
student.course = "BSIT";

console.log(student);`},
                    outputExample: {outputCode: `{
    name: "John",
    age: 20,
    course: "BSIT"
}`, explanations: [
                        '`new Object()` creates an empty object.',
                        '`student.name` adds a `name` property.',
                        '`student.age` adds an `age` property.',
                        '`student.course` adds a `course` property.'
                    ]}, explanation: 'This approach creates an object first and adds its properties afterward.'
                }
            }, {
                title: 'C. Using a Constructor Function', definition: 'Creates multiple objects with the same general structure using a function that initializes their properties.', example: {
                    syntax: {codeSyntax: `function ConstructorName(parameter1, parameter2) {
    this.property1 = parameter1;
    this.property2 = parameter2;
}

const objectName = new ConstructorName(value1, value2);`}, 
                    codeExample: {code: `function Student(name, age) {
    this.name = name;
    this.age = age;
}

const student1 = new Student("John", 20);
const student2 = new Student("Mary", 21);

console.log(student1);
console.log(student2);`},
                    outputExample: {outputCode: `Student {
    name: "John",
    age: 20
}

Student {
    name: "Mary",
    age: 21
}`, explanations: [
                        '`Student()` is the constructor function.',
                        '`name` and `age` are parameters.',
                        '`this.name` and `this.age` define properties on the newly created object.',
                        '`new` creates a new object using the constructor.',
                        '`student1` and `student2` are separate object instances.'
                    ]}, explanation: 'This approach is useful when creating multiple objects with similar properties.'
                }
            }, {
                title: 'D. Using an ES6 Class', definition: 'Creates objects using JavaScript class syntax, which provides a structured way to define object properties and methods.', example: {
                    syntax: {codeSyntax: `class ClassName {
    constructor(parameter1, parameter2) {
        this.property1 = parameter1;
        this.property2 = parameter2;
    }
}

const objectName = new ClassName(value1, value2);`}, 
                    codeExample: {code: `class Student {
    constructor(name, course) {
        this.name = name;
        this.course = course;
    }
}

const student1 = new Student("John", "BSIT");

console.log(student1);`},
                    outputExample: {outputCode: `Student {
    name: "John",
    course: "BSIT"
}`, explanations: [
                        '`class Student` declares a class.',
                        '`constructor()` initializes the object\'s properties.',
                        '`this.name` stores the student\'s name.',
                        '`this.course` stores the student\'s course.',
                        '`new Student()` creates an instance of the class.'
                    ]}, explanation: 'Classes are particularly useful when an application requires many objects sharing the same structure and behavior.'
                }
            }
        ]
    }, {
        title: 'Accessing Object Properties', definitions: [
            'Accessing object properties means retrieving the values stored inside an object using their corresponding property names.',
            'JavaScript provides two primary ways to access object properties.'
        ], lists: [
            {
                title: 'A. Dot Notation (**`.`**)', definition: 'Retrieves an object property by writing the object name followed by a dot and the property name.', example: {
                    syntax: {codeSyntax: `objectName.propertyName;`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

console.log(student.name);
console.log(student.age);
console.log(student.course);`},
                    outputExample: {outputCode: `John
20
BSIT`, explanations: [
                        '`student` identifies the object.',
                        '`.` accesses a property.',
                        '`name`, `age`, and `course` identify the properties.',
                        '`console.log()` displays their values.'
                    ]}
                }
            }, {
                title: 'B. Bracket Notation (**`[]`**)', definition: 'Retrieves an object property using square brackets containing the property name as a string or an expression.', 
                examples: [{
                    syntax: {codeSyntax: `objectName["propertyName"];`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

console.log(student["name"]);
console.log(student["age"]);
console.log(student["course"]);`},
                    outputExample: {outputCode: `John
20
BSIT`, explanations: [
                        '`student` identifies the object.',
                        'accesses the property using its key.',
                        '`"name"`, `"age"`, and `"course"` specify the property names.'
                    ]}, explanation: 'Bracket notation is especially useful when property names contain spaces or when the property name is stored in a variable.'
                }, {
                    description: 'Example using a variable', codeExample: {code: `const student = {
    name: "John",
    age: 20
};

const property = "name";

console.log(student[property]);`},
                    outputExample: {outputCode: `John`},
                    explanation: 'The variable `property` contains `"name"`. Bracket notation uses that variable\'s value to identify the property.'
                }]
            }, {
                title: 'C. Dot Notation vs. Bracket Notation', table: {
                    th: ['Dot notation', 'Bracket notation'], td: [
                        ['`student.name`', '`student["name"]`'],
                        ['Uses a property identifier', 'Uses a string or expression'],
                        ['Cannot directly use a variable as the property key', 'Can use a variable as the property key'],
                        ['Cannot directly access keys containing spaces', 'Can access keys containing spaces']
                    ]
                }, lists: [
                    {
                        example: {
                            description: 'Example with a property containing spaces',
                            codeExample: {code: `const student = {
    "full name": "John Smith"
};

console.log(student["full name"]);`},
                            outputExample: {outputCode: `John Smith`}
                        }
                    }
                ]
            }
        ]
    }, {
        title: 'Adding, Updating, and Deleting Object Properties', definition: 'JavaScript objects are mutable, meaning their properties can be added, modified, or deleted.', lists: [
            {
                title: 'A. Adding Properties', definition: 'Adds a new key-value pair to an existing object.', example: {
                    syntax: {codeSyntax: `objectName.newProperty = value;`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20
};

student.course = "BSIT";

console.log(student);`},
                    outputExample: {outputCode: `{
    name: "John",
    age: 20,
    course: "BSIT"
}`}, 
                    explanation: 'The `course` property did not originally exist. Using dot notation creates the new property and assigns it the value `"BSIT"`.'
                }
            }, {
                title: 'B. Updating Properties', definition: 'Changes the existing value of an object\'s property.', example: {
                    syntax: {codeSyntax: `objectName.propertyName = newValue;`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20
};

student.age = 21;

console.log(student.age);`},
                    outputExample: {outputCode: `21`}, 
                    explanation: 'The original value of `age` was `20`. Assigning `21` replaces the existing value.'
                }
            }, {
                title: 'C. Deleting Properties', definition: 'Removes a specified property from an object.', example: {
                    syntax: {codeSyntax: `delete objectName.propertyName;`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

delete student.age;

console.log(student);`},
                    outputExample: {outputCode: `{
    name: "John",
    course: "BSIT"
}`, explanations: [
                        '`delete` removes the specified property.',
                        '`student.age` identifies the property to remove.',
                        'The remaining properties are unchanged.'
                    ]}, explanation: '**Important:** `const` prevents reassignment of the object variable, but it does not prevent modification of the object\'s properties.'
                }
            }
        ]
    }, {
        title: 'Object Properties and Methods', lists: [
            {
                title: 'A. Object Properties', definition: 'Properties are variables or data values associated with an object. They describe the characteristics or attributes of that object.', example: {
                    syntax: {codeSyntax: `const objectName = {
    propertyName: value
};`}, 
                    codeExample: {code: `const laptop = {
    brand: "Lenovo",
    ram: "16GB",
    price: 35000
};

console.log(laptop.brand);
console.log(laptop.ram);
console.log(laptop.price);`},
                    outputExample: {outputCode: `Lenovo
16GB
35000`}, 
                    explanation: 'The `laptop` object has three properties that describe its brand, RAM, and price.'
                }
            }, {
                title: 'B. Object Methods', definition: 'Methods are functions stored as object properties. They define actions or behaviors that an object can perform.', example: {
                    syntaxes: [
                        {codeSyntax: `const objectName = {
    methodName: function() {
        // Statements
    }
};`},
                        {description: 'A shorter syntax is also available', codeSyntax: `const objectName = {
    methodName() {
        // Statements
    }
};`}
                    ], codeExample: {code: `const student = {
    name: "John",

    introduce() {
        console.log("My name is " + this.name);
    }
};

student.introduce();`},
                    outputExample: {outputCode: `My name is John`}, 
                    explanations: [
                        '`introduce()` is a method.',
                        '`this.name` accesses the `name` property of the object.',
                        '`student.introduce()` calls the method.',
                        'The method displays the student\'s name.'
                    ]
                }
            }, {
                title: 'C. The `this` Keyword', definition: 'The `this` keyword refers to the object associated with the current method call.', example: {
                    syntax: {codeSyntax: `this.propertyName;`}, 
                    codeExample: {code: `const employee = {
    name: "Mary",
    position: "Manager",

    displayInfo() {
        return this.name + " is a " + this.position;
    }
};

console.log(employee.displayInfo());`},
                    outputExample: {outputCode: `Mary is a Manager`}, 
                    explanations: [
                        'Inside `displayInfo()`, `this` refers to `employee` because the method is called using `employee.displayInfo()`.',
                        '**Important:** The behavior of `this` depends on how a function is called. Arrow functions do not have their own `this` binding, so regular method syntax is generally preferable when an object method needs to access its object\'s properties.'
                    ]
                }
            }
        ]
    }, {
        title: 'Nested Objects', definitions: [
            'A nested object is an object stored as a property inside another object.',
            'Nested objects allow developers to organize related information into multiple levels.'
        ], examples: [{
            syntax: {codeSyntax: `const objectName = {
    property1: value1,

    nestedObject: {
        propertyA: valueA,
        propertyB: valueB
    }
};`},
            codeExample: {code: `const student = {
    name: "John",
    age: 20,

    address: {
        city: "Angeles City",
        province: "Pampanga"
    }
};

console.log(student.address.city);
console.log(student.address.province);`},
            outputExample: {outputCode: `Angeles City\nPampanga`},
            explanations: [
                '`student` is the main object.',
                '`address` is a nested object.',
                '`city` and `province` are properties of the nested object.',
                'Multiple dots access properties at different levels.'
            ]
        }, {
            description: 'Another way using bracket notation',
            codeExample: {code: `console.log(student["address"]["city"]);`},
            outputExample: {outputCode: `Angeles City`},
        }]
    }, {
        title: 'Objects Containing Arrays', definition: 'An object can contain an array as one of its properties. This allows multiple related values to be stored within an object.', examples: [{
            syntax: {codeSyntax: `const objectName = {
    propertyName: [value1, value2, value3]
};`}, 
            codeExample: {code: `const student = {
    name: "John",
    subjects: ["Math", "Science", "English"]
};

console.log(student.subjects);
console.log(student.subjects[0]);
console.log(student.subjects[1]);`},
            outputExample: {outputCode: `["Math", "Science", "English"]
Math
Science`, explanations: [
                '`subjects` is an array property.',
                '`[0]` accesses the first array element.',
                '`[1]` accesses the second array element.',
                'JavaScript arrays use zero-based indexing.'
            ]}
        }, {
            description: 'Combining objects and arrays',
            codeExample: {code: `const classroom = {
    room: "Room 101",
    students: [
        { name: "John", age: 20 },
        { name: "Mary", age: 21 }
    ]
};

console.log(classroom.students[0].name);
console.log(classroom.students[1].name);`},
            outputExample: {outputCode: `John\nMary`},
            explanation: 'The `students` property contains an array of objects. Each array element represents a student with its own properties.'
        }]
    }, {
        title: 'Object Destructuring', definitions: [
            'Object destructuring is a JavaScript feature that extracts property values from an object and assigns them to separate variables.',
            'It makes accessing multiple object properties more convenient.'
        ], examples: [{
            syntax: {codeSyntax: `const { property1, property2 } = objectName;`}, 
            codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

const { name, age, course } = student;

console.log(name);
console.log(age);
console.log(course);`},
            outputExample: {outputCode: `John\n20\nBSIT`, explanations: [
                '`{ name, age, course }` identifies the properties to extract.',
                '`student` is the source object.',
                'Each extracted value is assigned to a variable with the corresponding name.'
            ]}
        }], lists: [
            {
                title: 'A. Destructuring with Renaming', definition: 'Allows extracted object properties to be assigned to variables with different names.', example: {
                    syntax: {codeSyntax: `const { propertyName: newVariableName } = objectName;`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20
};

const { name: studentName } = student;

console.log(studentName);`},
                    outputExample: {outputCode: `John`}, 
                    explanation: 'The `name` property is assigned to a new variable called `studentName`.'
                }
            }, {
                title: 'B. Destructuring with Default Values', definition: 'Assigns a default value when the requested property is missing or has the value `undefined`.', example: {
                    syntax: {codeSyntax: `const { propertyName = defaultValue } = objectName;`}, 
                    codeExample: {code: `const student = {
    name: "John"
};

const { name, course = "BSIT" } = student;

console.log(name);
console.log(course);`},
                    outputExample: {outputCode: `John\nBSIT`}, 
                    explanation: 'The `course` property does not exist in the object. Therefore, JavaScript assigns the default value `"BSIT"`.'
                }
            }
        ]
    }, {
        title: 'Spread Operator (**`...`**) with Objects', definitions: [
            'The spread operator expands the enumerable own properties of an object into another object.',
            'It is commonly used to create copies of objects and combine multiple objects.'
        ], lists: [
            {
                title: 'A. Copying an Object', example: {
                    syntax: {codeSyntax: `const newObject = { ...originalObject };`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20
};

const studentCopy = { ...student };

console.log(studentCopy);`},
                    outputExample: {outputCode: `{
    name: "John",
    age: 20
}`}, 
                    explanation: 'The spread operator copies the enumerable own properties from `student` into a new object called `studentCopy`.'
                }
            }, {
                title: 'B. Combining Objects', example: {
                    syntax: {codeSyntax: `const combinedObject = {
    ...object1,
    ...object2
};`}, 
                    codeExample: {code: `const studentInfo = {
    name: "John",
    age: 20
};

const studentCourse = {
    course: "BSIT",
    year: 2
};

const student = {
    ...studentInfo,
    ...studentCourse
};

console.log(student);`},
                    outputExample: {outputCode: `{
    name: "John",
    age: 20,
    course: "BSIT",
    year: 2
}`}, 
                    explanation: 'The spread operator combines the properties of `studentInfo` and `studentCourse` into one object.'
                }
            }, {
                title: 'C. Updating an Object Using Spread', example: {
                    codeExample: {code: `const student = {
    name: "John",
    age: 20
};

const updatedStudent = {
    ...student,
    age: 21
};

console.log(updatedStudent);`},
                    outputExample: {outputCode: `{
    name: "John",
    age: 21
}`}, 
                    explanations: [
                        'The original object is copied, and `age` is assigned a new value. When duplicate property names occur, the later value takes precedence.',
                        '**Important:** Spread creates a shallow copy. Nested objects and arrays are still shared references unless they are copied separately.'
                    ]
                }
            }
        ]
    }, {
        title: 'Object Utility Methods', definition: 'JavaScript provides built-in methods through the `Object` constructor. These methods help developers retrieve, examine, copy, and manipulate object properties.', lists: [
            {
                title: 'A. `Object.keys()`', definition: 'Returns an array containing the names of an object\'s own enumerable string-keyed properties.', example: {
                    syntax: {codeSyntax: `Object.keys(objectName);`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

console.log(Object.keys(student));`},
                    outputExample: {outputCode: `["name", "age", "course"]`}, 
                    explanation: '`Object.keys()` retrieves the property names of the `student` object and returns them as an array.'
                }
            }, {
                title: 'B. `Object.values()`', definition: 'Returns an array containing the values of an object\'s own enumerable string-keyed properties.', example: {
                    syntax: {codeSyntax: `Object.values(objectName);`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

console.log(Object.values(student));`},
                    outputExample: {outputCode: `["John", 20, "BSIT"]`}, 
                    explanation: '`Object.values()` retrieves the values associated with the object\'s properties.'
                }
            }, {
                title: 'C. `Object.entries()`', definition: 'Returns an array containing the key-value pairs of an object\'s own enumerable string-keyed properties.', example: {
                    syntax: {codeSyntax: `Object.entries(objectName);`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

console.log(Object.entries(student));`},
                    outputExample: {outputCode: `[
    ["name", "John"],
    ["age", 20],
    ["course", "BSIT"]
]`}, 
                    explanation: <ol>Each element in the returned array contains two values:
                        <li>The property key.</li>
                        <li>The property's corresponding value.</li>
                    </ol>
                }
            }, {
                title: 'D. `Object.assign()`', definition: 'Copies the enumerable own properties from one or more source objects into a target object.', example: {
                    syntax: {codeSyntax: `Object.assign(targetObject, sourceObject);`}, 
                    codeExample: {code: `const student = {
    name: "John"
};

const additionalInfo = {
    age: 20,
    course: "BSIT"
};

Object.assign(student, additionalInfo);

console.log(student);`},
                    outputExample: {outputCode: `{
    name: "John",
    age: 20,
    course: "BSIT"
}`}, 
                    explanations: [
                        '`student` is the target object.',
                        '`additionalInfo` is the source object.',
                        '`Object.assign()` copies the source properties into the target object.',
                        'The original `student` object is modified.'
                    ]
                }
            }, {
                title: 'E. `Object.hasOwn()`', definition: 'Checks whether an object contains a specified property directly, rather than inheriting it from its prototype.', example: {
                    syntax: {codeSyntax: `Object.hasOwn(objectName, "propertyName");`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20
};

console.log(Object.hasOwn(student, "name"));
console.log(Object.hasOwn(student, "course"));`},
                    outputExample: {outputCode: `true\nfalse`}, 
                    explanations: [
                        '`true` means the object directly contains the specified property.',
                        '`false` means the object does not directly contain that property.',
                        'This is useful when checking whether an object has a particular property.'
                    ]
                }
            }, {
                title: 'F. `Object.freeze()`', definition: 'Prevents an object\'s existing properties from being added, removed, or changed through ordinary property operations.', example: {
                    syntax: {codeSyntax: `Object.freeze(objectName);`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20
};

Object.freeze(student);

student.age = 21;

console.log(student.age);`},
                    outputExample: {outputCode: `20`}, 
                    explanations: [
                        'The `Object.freeze()` method prevents the modification of the object\'s properties. The attempted update does not change `age`.',
                        '**Important:** `Object.freeze()` is shallow. Nested objects are not automatically frozen.'
                    ]
                }
            }, {
                title: 'G. `Object.fromEntries()`', definition: 'Converts an iterable containing key-value pairs into a new object.', example: {
                    syntax: {codeSyntax: `Object.fromEntries(iterable);`}, 
                    codeExample: {code: `const entries = [
    ["name", "John"],
    ["age", 20],
    ["course", "BSIT"]
];

const student = Object.fromEntries(entries);

console.log(student);`},
                    outputExample: {outputCode: `{
    name: "John",
    age: 20,
    course: "BSIT"
}`}, 
                    explanation: '`Object.fromEntries()` converts the array of key-value pairs into an object.'
                }
            }, {
                title: 'H. `Object.create()`', definition: 'Creates a new object using an existing object as its prototype.', example: {
                    syntax: {codeSyntax: `const newObject = Object.create(prototypeObject);`}, 
                    codeExample: {code: `const person = {
    introduce() {
        return "Hello, I am " + this.name;
    }
};

const student = Object.create(person);

student.name = "John";

console.log(student.introduce());`},
                    outputExample: {outputCode: `Hello, I am John`}, 
                    explanations: [
                        '`person` contains the `introduce()` method.',
                        '`Object.create(person)` creates a new object whose prototype is `person`.',
                        '`student` receives its own `name` property.',
                        'The student can use the inherited `introduce()` method.'
                    ]
                }
            }
        ]
    }, {
        title: 'Checking Object Properties', lists: [
            {
                title: 'A. The `in` Operator', definition: 'Checks whether a specified property exists in an object or anywhere in its prototype chain.', example: {
                    syntax: {codeSyntax: `"propertyName" in objectName;`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20
};

console.log("name" in student);
console.log("course" in student);`},
                    outputExample: {outputCode: `true\nfalse`, explanations: [
                        '`"name" in student` returns `true` because the property exists.',
                        '`"course" in student` returns `false` because the property does not exist.'
                    ]}, explanation: 'Unlike `Object.hasOwn()`, the `in` operator also checks inherited properties.'
                }
            }, {
                title: 'B. Optional Chaining (`?.`)', definition: 'Allows developers to access nested object properties or methods without causing an error when an intermediate value is `null` or `undefined`.', example: {
                    syntaxes: [
                        {codeSyntax: `objectName?.propertyName;`},
                        {description: 'For nested properties', codeSyntax: `objectName?.property1?.property2;`}
                    ], codeExample: {code: `const student = {
    name: "John",
    address: null
};

console.log(student.name);
console.log(student.address?.city);`},
                    outputExample: {outputCode: `John\nundefined`, explanations: [
                        '`student.name` retrieves `"John"`.',
                        '`student.address` contains `null`.',
                        '`?.city` stops property access when the preceding value is `null`.',
                        'Instead of throwing a TypeError, JavaScript returns `undefined`.'
                    ]}, explanation: 'Optional chaining is useful when working with API responses or objects containing optional nested properties.'
                }
            }, {
                title: 'C. Nullish Coalescing (`??`)', definition: 'Provides a default value when an expression evaluates to `null` or `undefined`.', example: {
                    syntax: {codeSyntax: `value ?? defaultValue;`}, 
                    codeExample: {code: `const student = {
    name: "John",
    course: null
};

const course = student.course ?? "Not Assigned";

console.log(course);`},
                    outputExample: {outputCode: `Not Assigned`}, 
                    explanations: [
                        'Since `course` contains `null`, the nullish coalescing operator uses `"Not Assigned"` as the default value.',
                        '**Important:** Unlike the logical OR operator (`||`), `??` does not replace valid falsy values such as `0`, `false`, or an empty string.'
                    ]
                }
            }
        ]
    }, {
        title: 'Computed Property Names', definition: 'Computed property names allow developers to use expressions or variables to determine the property names of an object dynamically.', example: {
            syntax: {codeSyntax: `const property = "name";

const objectName = {
    [property]: value
};`}, 
            codeExample: {code: `const property = "studentName";

const student = {
    [property]: "John"
};

console.log(student.studentName);`},
            outputExample: {outputCode: `John`, explanations: [
                '`property` contains `"studentName"`.',
                'Square brackets evaluate the variable.',
                'The resulting property name becomes `studentName`.',
                'The property receives the value `"John"`.'
            ]}, 
            explanation: 'This is useful when property names depend on user input or program logic.'
        }
    }, {
        title: 'Object Property Shorthand', definition: 'Object property shorthand allows developers to create object properties using existing variables with the same property and variable names.', 
        examples: [{
            syntax: {codeSyntax: `const name = "John";
const age = 20;

const objectName = {
    name,
    age
};`}, 
            codeExample: {code: `const name = "John";
const age = 20;
const course = "BSIT";

const student = {
    name,
    age,
    course
};

console.log(student);`},
            outputExample: {outputCode: `{
    name: "John",
    age: 20,
    course: "BSIT"
}`}, 
        }, {
            codeExamples: [
                {description: 'Instead of writing', code: `const student = {
    name: name,
    age: age,
    course: course
};`},
                {description: 'JavaScript allows the shorter syntax', code: `const student = {
    name,
    age,
    course
};`}
            ], explanation: 'Both produce the same object.'
        }]
    }, {
        title: 'Iterating Through Object Properties', definition: 'Iterating through an object means repeatedly accessing its properties to process or display their keys and values.', lists: [
            {
                title: 'A. `for...in` Loop', definition: 'Iterates over the enumerable string-keyed properties of an object, including inherited enumerable properties.', example: {
                    syntax: {codeSyntax: `for (let key in objectName) {
    // Statements
}`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

for (let key in student) {
    console.log(key, student[key]);
}`},
                    outputExample: {outputCode: `name John
age 20
course BSIT`, explanations: [
                        '`key` represents the current property name.',
                        '`student[key]` retrieves the corresponding value.',
                        'The loop repeats until all enumerable properties have been processed.'
                    ]}, explanation: 'For objects with inheritance, use `Object.hasOwn()` when you only want to process properties belonging directly to the object.'
                }
            }, {
                title: 'B. Using `Object.entries()` with `for...of`', definition: 'Iterates through an object\'s key-value pairs using the array returned by `Object.entries()`.', example: {
                    syntax: {codeSyntax: `for (const [key, value] of Object.entries(objectName)) {
    // Statements
}`}, 
                    codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT"
};

for (const [key, value] of Object.entries(student)) {
    console.log(key + ": " + value);
}`},
                    outputExample: {outputCode: `name: John
age: 20
course: BSIT`, explanations: [
                        '`Object.entries()` generates key-value pairs.',
                        '`[key, value]` destructures each pair.',
                        '`for...of` processes each pair.',
                        '`console.log()` displays the property and its value.'
                    ]}
                }
            }
        ]
    }, {
        title: 'Converting Objects to JSON', definitions: [
            'JSON (JavaScript Object Notation) is a text-based data format commonly used to exchange structured information between applications.',
            'JavaScript provides methods to convert objects into JSON strings and JSON strings back into JavaScript objects.',
            <ul>There are two methods that converting objects to JSON
                <li>JSON.stringfy()</li>
                <li>JSON.parse()</li>
            </ul>,
            '**Important:** Invalid JSON text causes `JSON.parse()` to throw a `SyntaxError`. Also, JSON does not preserve functions, `undefined` values, or object prototypes.'
        ], lists: [{definition: <>See more of <u><a href="/javascript/json">JavaScript JSON</a></u></>}]
    }, {
        title: 'Comparing JavaScript Objects', definitions: [
            'Object comparison determines whether two variables reference the same object in memory.',
            'JavaScript compares objects by reference, not by comparing their property contents.'
        ], example: {
            codeExample: {code: `const student1 = { name: "John" };
const student2 = { name: "John" };

const student3 = student1;

console.log(student1 === student2);
console.log(student1 === student3);`, explanations: [
                '`student1` and `student2` contain identical property values but reference different objects.',
                '`student3` references the same object as `student1`.',
                'Therefore, the first comparison returns `false`, while the second returns `true`.'
            ]}, outputExample: {outputCode: `false\ntrue`},
            explanation: '**Important:** The `===` operator does not perform deep object comparison. To compare object contents, a separate comparison strategy is needed.'
        }
    }, {
        title: 'Shallow Copy vs. Deep Copy', definition: 'These concepts are important when working with objects containing nested objects or arrays.', lists: [
            {
                title: 'A. Shallow Copy', definition: 'Creates a new object while copying the top-level properties. Nested objects remain shared references.', example: {
                    syntax: {codeSyntax: `const copiedObject = { ...originalObject };`}, 
                    codeExample: {code: `const student = {
    name: "John",
    address: {
        city: "Angeles City"
    }
};

const copy = { ...student };

copy.name = "Mary";
copy.address.city = "Manila";

console.log(student.name);
console.log(student.address.city);`},
                    outputExample: {outputCode: `John\nManila`, explanations: [
                        'The top-level `name` property was copied independently.',
                        'The nested `address` object is shared between the original and copied objects.',
                        'Changing `copy.address.city` also changes `student.address.city`.'
                    ]}
                }
            }, {
                title: 'B. Deep Copy Using `structuredClone()`', definition: 'Creates a deep copy of supported JavaScript values, including nested objects and arrays.', example: {
                    syntax: {codeSyntax: `const copiedObject = structuredClone(originalObject);`}, 
                    codeExample: {code: `const student = {
    name: "John",
    address: { city: "Angeles City" }
};

const copy = structuredClone(student);

copy.name = "Mary";
copy.address.city = "Manila";

console.log(student.name);
console.log(student.address.city);

console.log(copy.name);
console.log(copy.address.city);`},
                    outputExample: {outputCode: `John\nAngeles City\nMary\nManila`}, explanations: [
                        '`structuredClone()` creates an independent copy of the supported nested data. Changes made to the copied object do not affect the original object.',
                        '**Important:** `structuredClone()` does not support every JavaScript value. For example, ordinary functions cannot be cloned using this method.',
                    ]
                }
            }
        ]
    }, {
        title: 'JavaScript Objects Syntax Cheat Sheet', definition: 'This table summarizes the most commonly used JavaScript object operations.', table: {
            th: ['Operation', 'Syntax', 'Purpose'], td: [
                ['Create object', '`const obj = {};`', 'Create an empty object'],
                ['Object literal', '`const obj = {name: "John"};`', 'Create an object with properties'],
                ['Constructor', '`new Object()`', 'Create an object using built-in constructor'],
                ['Access property', '`obj.name`', 'Retrieve a property'],
                ['Bracket access', '`obj["name"]`', 'Retrieve a property using brackets'],
                ['Add property', '`obj.age = 20`', 'Add a property'],
                ['Update property', '`obj.age = 21`', 'Change a property'],
                ['Delete property', '`delete obj.age`', 'Remove a property'],
                ['Object method', '`obj.display()`', 'Execute an object method'],
                ['Current object', '`this.name`', 'Access a property through `this`'],
                ['Nested object', '`obj.address.city`', 'Access nested properties'],
                ['Object destructuring', '`const {name} = obj`', 'Extract properties'],
                ['Spread operator', '`{...obj}`', 'Copy top-level properties'],
                ['Combine objects', '`{...obj1, ...obj2}`', 'Merge objects'],
                ['Object keys', '`Object.keys(obj)`', 'Retrieve property names'],
                ['Object values', '`Object.values(obj)`', 'Retrieve property values'],
                ['Object entries', '`Object.entries(obj)`', 'Retrieve key-value pairs'],
                ['Assign', '`Object.assign(a, b)`', 'Copy properties into target'],
                ['Check own property', '`Object.hasOwn(obj, "name")`', 'Check direct property existence'],
                ['Check property', '`"name" in obj`', 'Check own or inherited property'],
                ['Freeze', '`Object.freeze(obj)`', 'Prevent ordinary property changes'],
                ['Create from entries', '`Object.fromEntries(arr)`', 'Convert key-value pairs into an object'],
                ['Create with prototype', '`Object.create(proto)`', 'Create an object with a specified prototype'],
                ['Optional chaining', '`obj?.name`', 'Safely access nullable properties'],
                ['Nullish coalescing', '`value ?? defaultValue`', 'Provide a fallback value'],
                ['Iterate', '`for...in`', 'Loop through enumerable property keys'],
                ['Convert to JSON', '`JSON.stringify(obj)`', 'Convert object to JSON text'],
                ['Parse JSON', '`JSON.parse(json)`', 'Convert JSON text to JavaScript value'],
                ['Deep copy', '`structuredClone(obj)`', 'Clone supported nested data']
            ]
        }
    }, {
        title: 'JavaScript Objects vs. Arrays', definition: 'Objects and arrays both store data, but they organize and access that data differently.', table: {
            th: ['Feature', 'Objects', 'Arrays'], td: [
                ['Data organization', 'Key-value pairs', 'Indexed elements'],
                ['Syntax', '`{}`', '`[]`'],
                ['Access', 'Property names', 'Numeric indexes'],
                ['Example', '`student.name`', '`subjects[0]`'],
                ['Main purpose', 'Represent structured information', 'Store ordered collections'],
                ['Common methods', '`Object.keys()`', '`push()`, `pop()`, `map()`'],
                ['Can contain mixed data types?', 'Yes', 'Yes']
            ]
        }, lists: [{examples: [{
            description: 'Object',
            codeExample: {code: `const student = {
    name: "John",
    age: 20
};

console.log(student.name);`},
            outputExample: {outputCode: `John`}
        }, {
            description: 'Array',
            codeExample: {code: `const subjects = ["Math", "Science", "English"];

console.log(subjects[0]);`},
            outputExample: {outputCode: 'Math'},
            explanation: 'Objects use property names to identify information, whereas arrays use numerical indexes to identify elements.'
        }]}]
    }, {
        title: 'Complete JavaScript Object Example', definitions: [
            'The following example combines several object concepts into one practical application.',
            '**Scenario:** A student information system that stores student details, displays information, updates student data, and calculates the average grade.'
        ], example: {
            codeExample: {code: `const student = {
    name: "John",
    age: 20,
    course: "BSIT",
    grades: {
        math: 90,
        science: 85,
        english: 95
    },
    displayInfo() {
        console.log("Student Information");
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
        console.log("Course: " + this.course);
    },
    calculateAverage() {
        const total =
            this.grades.math +
            this.grades.science +
            this.grades.english;

        return total / 3;
    }
};

// Access properties
console.log(student.name);

// Call method
student.displayInfo();

// Access nested object
console.log(student.grades.math);

// Calculate average
console.log(student.calculateAverage());

// Update property
student.age = 21;

// Add property
student.year = 2;

// Display updated object
console.log(student);`},
            outputExample: {outputCode: `John
Student Information
Name: John
Age: 20
Course: BSIT
90
90
{
    name: "John",
    age: 21,
    course: "BSIT",
    grades: {
        math: 90,
        science: 85,
        english: 95
    },
    year: 2,
    displayInfo: function,
    calculateAverage: function
}`, explanation: 'The final object display is illustrative; browser developer tools may format function properties and objects differently.'}, 
            explanations: [
                '`student` creates the main object.',
                '`name`, `age`, and `course` are object properties.',
                '`grades` is a nested object.',
                '`displayInfo()` is a method that displays student information.',
                '`this` accesses properties belonging to the current object.',
                '`calculateAverage()` calculates the average of three grades.',
                '`student.age = 21` updates an existing property.',
                '`student.year = 2` adds a new property.',
                '`console.log(student)` displays the updated object.',
                'This example demonstrates how JavaScript objects organize related data and functionality in one structure.'
            ]
        }
    }, {
        title: 'Key Takeaways', definitions: [
            'A JavaScript object is a collection of key-value pairs.',
            'Objects are commonly created using object literal syntax `{}`.',
            'Object properties store information.',
            'Object methods define actions that an object can perform.',
            'Dot notation and bracket notation access object properties.',
            'New properties can be added using assignment.',
            'Existing properties can be updated or deleted.',
            'Nested objects organize complex information.',
            'Objects can contain arrays, functions, and other objects.',
            'Destructuring extracts properties into variables.',
            'The spread operator copies and combines object properties.',
            '`Object.keys()`, `Object.values()`, and `Object.entries()` retrieve object information.',
            '`this` provides access to the current method\'s object context.',
            'JSON methods allow objects to be converted into transferable text.',
            'Objects are reference-based, meaning two objects with identical properties are not necessarily equal.'
        ]
    }, {
        title: 'References', references: [
            'MDN Web Docs – [JavaScript Object Basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Object_basics?utm_source=chatgpt.com). Covers object literals, properties, methods, nested objects, and property access.',
            'MDN – [Working with Objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects?utm_source=chatgpt.com). Covers object creation, constructors, properties, methods, and object manipulation.',
            'MDN – [JavaScript Object Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object?utm_source=chatgpt.com). Covers built-in Object methods and properties.',
            'MDN – [JavaScript Data Types and Data Structures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures?utm_source=chatgpt.com). Explains objects, mutability, properties, and references.',
            'MDN – [JavaScript Language Overview](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Language_overview?utm_source=chatgpt.com). Provides an overview of JavaScript objects and their structure.'
        ]
    }
]