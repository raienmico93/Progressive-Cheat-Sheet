import { type Components } from "../../../../components/Documentation"

export const JSConstructor: Components[] = [
    {
        title: 'What is Constructor in JavaScript?',
        definitions: [
            'It is a special method called when a new object is created and initialized.',
            'It automatically runs when you create an instance using new.'
        ]
    }, {
        title: 'Constructor in Classes (ES6)',
        definition: 'In modern JavaScript, the constructor() method is defined inside a class. It runs automatically when you create a new instance of that class using the new keyword.',
        
        example: {
            syntax: {codeSyntax: `class ClassName {\n  constructor() {\n    // initialization\n  } \n}`},
            isTwoCols: true,
            codeExample: {
                code: `class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const user = new Person("Nikolai", 20);
console.log(user.name);\nconsole.log(user.age);`
            },
            outputExample: {outputCode: 'Nikolai\n20'},
            explanations: [
                `constructor() - runs automatically when a new object is created`,
                `this - refers to the new object being created`,
                `const user = new Person("Nikolai", 20); - Define behavior`,
                `Properties are assigned during initialization`,
            ]
        }
    }, {
        title: 'Default Constructor',
        definition: 'If you don’t define a constructor, JavaScript provides one automatically.',
        example: {
            codeExamples: [
                {
                    code: `class Animal {}

const a = new Animal();
console.log(a); // empty object`
                }, {
                    description: 'Equivalent to',
                    code: `constructor() {}`
                }
            ]
        }
    }, {
        title: 'Constructor with Default Values',
        definition: 'Return default value if the value is not assigned. Useful for fallback values.',
        example: {
            codeExample: {
                code: `class User {
  constructor(name = "Guest") {
    this.name = name;
  }
}

const u1 = new User();
const u2 = new User("Alice");

console.log(u1.name); // Guest
console.log(u2.name); // Alice`
            }
        }
    }, {
        title: 'Constructor with Methods',
        definition: 'Constructor sets data; methods define behavior.',
        example: {
            codeExample: {
                code: `class Car {
  constructor(brand) {
    this.brand = brand;
  }

  drive() {
    return \`$\{this.brand} is driving\`;
  }
}

const c = new Car("Toyota");
console.log(c.drive());`
            }
        }
    }, {
        title: 'Multiple Objects Using Constructor',
        definition: 'Each instance gets its own data.',
        example: {
            codeExample: {
                code: `class Book {
  constructor(title) {
    this.title = title;
  }
}

const b1 = new Book("JS Guide");
const b2 = new Book("Python Guide");

console.log(b1.title);
console.log(b2.title);`
            }
        }
    }, {
        title: 'Constructor Returning Values',
        definition: 'If constructor returns an object, it replaces this.',
        example: {
            codeExample: {
                code: `class Test {
  constructor() {
    return { message: "Custom Object" };
  }
}

const t = new Test();
console.log(t.message); // Custom Object`
            }
        }
    }, {
        title: 'One Constructor Rule',
        definition: 'A class can only have one constructor. Automatically called on object creation.',
        example: {
            codeExample: {
                code: `class A {
  constructor() {}
  // constructor() {} ❌ Error
}`
            }
        }
    },{
        title: 'Constructor vs Regular Method',
        table: {
            th: ['Feature', 'Constructor', 'Method'],
            td: [
                ['Name', 'constructor', 'Any name'], 
                ['Auto-run', 'Yes', 'No'], 
                ['Purpose', 'Initialize object', 'Define behavior'],
            ]
        }
    }, {
        title: 'Constructor in Function (Pre-ES6)',
        definition: 'Before classes, constructors were functions. Still widely used in older code.',
        example: {
            codeExample: {
                code: `function Person(name) {
  this.name = name;
}

const p = new Person("John");
console.log(p.name);`
            }
        }
    }, {
        title: 'new Keyword Explained',
        example: {
            description: 'What new does',
            codeExample: {code: `const obj = new Person("John");`},
            explanations: [
                `Creates an empty object {}`,
                `Sets prototype`,
                `Binds this to object`,
                `Executes constructor`,
                `Returns the object`,
            ]
        }
    }, {
        title: 'Parameter Destructuring in Constructor',
        definition: 'Cleaner when passing objects.',
        example: {
            codeExample: {
                code: `class User {
  constructor({ name, age }) {
    this.name = name;
    this.age = age;
  }
}

const u = new User({ name: "Alice", age: 20 });`
            }
        }
    }, {
        title: 'Constructor + Validation',
        definition: 'Helps enforce rules at creation time.',
        example: {
            codeExample: {
                code: `class Account {
  constructor(balance) {
    if (balance < 0) {
      throw new Error("Invalid balance");
    }
    this.balance = balance;
  }
}`
            }
        }
    }, {
        title: 'Common Mistakes',
        lists: [
            {
                title: 'Forgetting new keyword',
                example: {
                    codeExample: {code: `const p = Person("John"); // ❌`},
                    explanation: 'this becomes undefined (in strict mode)'
                },
            }, {
                title: 'Using Arrow Function as Constructor',
                example: {
                    codeExample: {code: `const Person = (name) => {
  this.name = name;
};`},
                    explanation: 'Arrow functions cannot be constructors.'
                },
            }
        ]
    }, {
        title: 'Pro Tips',
        definitions: [
            `Keep constructors simple (just initialization)`,
            `Avoid heavy logic inside constructors`,
            `Use methods for behavior`,
            `Combine with getters/setters for control`
        ]
    }
]