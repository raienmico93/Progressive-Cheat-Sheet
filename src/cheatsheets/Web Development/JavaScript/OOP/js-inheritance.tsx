import { type Components } from "../../../../components/Documentation"

export const JSInheritance: Components[] = [
    {
        title: 'What is Inheritance in JavaScript?',
        definitions: [
            `Inheritance is a mechanism where one class (child/subclass) can reuse properties and methods of another class (parent/superclass).`,
            `A child class inherits features from a parent class.`
        ]
    }, {
        title: 'Why Use Inheritance?',
        definitions: [
            `Code reusability`,
            `Avoid duplication`,
            `Easier maintenance`,
            `Logical hierarchy (parent → child)`
        ]
    }, {
        title: 'How to Implement Inheritance',
        lists: [
            {
                title: 'Step 1: Define the Super Class',
                definition: `Create a base class with the common fields and methods you want to share.`,
                example: {
                    codeExample: {
                        code: `class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return \`$\{this.name} makes a sound\`;
  }
}`
                    }
                }
            }, {
                title: 'Step 2: Define the Sub Class and use extend keyword before Super Class',
                definition: 'Used to create a child class from a parent class.',
                example: {
                    codeExample: {
                        code: `class Dog extends Animal {
  bark() {
    return \`$\{this.name} barks\`;
  }
}`
                    }
                }
            }
        ]
    }, {
        title: 'Full Inheritance Example',
        example: {
            codeExample: {
                code: `class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return \`$\{this.name} makes a sound\`;
  }
}

class Dog extends Animal {
  bark() {
    return \`$\{this.name} barks\`;
  }
}

const d = new Dog("Buddy");

console.log(d.speak()); // inherited
console.log(d.bark());  // own method`
            },
            outputExample: {outputCode: `Buddy makes a sound\nBuddy barks`}
        }
    }, {
        title: 'extend Keyword',
        definition: 'Used to establishing a parent-child relationship. Used for Links Prototypes and Enables Inheritance',
        example: {codeExample: {code: `class Dog extends Animal {}`}}
    }, {
        title: 'Types of Inheritance in JavaScript',
        table: {
            equalWidth: true,
            th: ['Type', 'Description'],
            td: [
                ['Single', 'One child inherits from one parent'],
                ['Multilevel', 'A chain of inheritance'],
                ['Hierarchical', 'Multiple children inherit from one parent'],
                ['Multiple', 'One class inherits from multiple parents (Not supported in JavaScript, but possible with Mixins)'],
                ['Hybrid', 'Combination of multiple inheritance types.']
            ]
        }
    }, {
        title: 'super() Keyword',
        definition: 'Used to call the parent class constructor.',
        example: {
            codeExample: {
                code: `class Animal {
  constructor(name) {
    this.name = name;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name); // call parent constructor
    this.breed = breed;
  }
}

const d = new Dog("Buddy", "Labrador");
console.log(d.name);  // Buddy
console.log(d.breed); // Labrador`
            },
            outputExample: {outputCode: `Buddy\nLabrador`},
            explanations: [
                `super() must be called before using this`,
                `Initializes inherited properties`
            ]
        }
    }, {
        title: 'Method Overriding',
        definition: 'Child class redefines a method from the parent.',
        example: {
            codeExample: {
                code: `class Animal {\n  speak() {\n    return "Animal makes sound";\n  }\n}\n
class Dog extends Animal {\n  speak() {\n    return "Dog barks";\n  }\n}

const d = new Dog();
console.log(d.speak()); // Dog barks`
            },
            outputExample: {outputCode: `Dog barks`},
            explanations: [`Child version replaces parent version`, `Enables customization`]
        }
    }, {
        title: <>Using <code>super</code> in Methods</>,
        example: {
            codeExample: {
                code: `class Animal {
  speak() {\n    return "Animal sound";\n  }
}\n
class Dog extends Animal {
  speak() {\n    return super.speak() + " and Dog barks";\n  }
}\n\nconst d = new Dog();\nconsole.log(d.speak());`
            },
            explanations: [`Calls parent method inside child method`, `Extends behavior instead of replacing it`]
        }
    }, {
        title: 'Instance of (instanceof)',
        example: {
            codeExample: {code: `console.log(d instanceof Dog);\nconsole.log(d instanceof Animal);`},
            outputExample: {outputCode: `true\ntrue`}
        }
    }, {
        title: 'Common Mistakes',
        lists: [
            {
                title: 'Forgetting super()',
                example: {codeExample: {code: `constructor(name) {\n  this.name = name; // ❌ Error\n}`}}
            }, {
                title: 'Incorrect overriding',
                example: {codeExample: {code: `speak() {\n    super.speak; // ❌ forgot ()\n}`}}
            }, {
                title: 'Accessing private fields directly',
                example: {codeExample: {code: `console.log(this.#age); // ❌ not accessible in child`}}
            }
        ]
    }
]

export const JSSuper: Components[] = [
    {
        title: <>What is <code>super</code> keyword?</>,
        definitions: [
            `super is a special keyword used in classes to access the constructor of a parent class and methods from a parent class.`,
            `It only works inside class-based inheritance (extends).`
        ]
    }, {
        title: <><code>super()</code> - Calling Parent Constructor</>,
        definitions: [
            `super() calls the constructor of the parent class.`,
            `Rule: You must call super() before using this in a child class constructor.`
        ],
        example: {
            codeExample: {
                code: `class Animal {\n  constructor(name) {\n    this.name = name;\n  }\n}\n
class Dog extends Animal {
  constructor(name, breed) {
    super(name); // calls Animal constructor
    this.breed = breed;
  }
}\n
const dog = new Dog("Buddy", "Golden Retriever");\n\nconsole.log(dog.name);\nconsole.log(dog.breed);`
            },
            outputExample: {outputCode: `Buddy\nGolden Retriever`},
            explanations: [
                `super(name) passes "Buddy" to Animal`,
                `Initializes this.name from parent`,
                `Then child adds breed`
            ]
        }
    }, {
        title: <><code>super.method()</code> - Calling Parent Methods</>,
        definition: `Used to call a method from the parent class.`,
        example: {
            codeExample: {
                code: `class Animal {\n  speak() {\n    return "Animal makes a sound";\n  }\n}\n
class Dog extends Animal {\n  speak() {\n    return super.speak() + " and barks";\n  }\n}\n
const d = new Dog();\nconsole.log(d.speak());`
            },
            outputExample: {outputCode: `Animal makes a sound and barks`},
            explanations: [
                `super.speak() calls parent method`,
                `Child extends behavior instead of replacing it`,
                <><strong><code>super.speak()</code></strong> is similar to &nbsp;
                  <strong><code>new Animal.speak()</code></strong></>
            ]
        }
    }, {
        title: <><code>super</code> in Static Methods</>,
        example: {
            codeExample: {
                code: `class Animal {\n  static info() {\n    return "This is an animal class";\n  }\n}\n
class Dog extends Animal {\n  static info() {\n    return super.info() + " for dogs";\n  }\n}\n
console.log(Dog.info());`
            },
            outputExample: {outputCode: `This is an animal class for dogs`},
            explanations: [
                `super works in static context`,
                `Refers to parent class itself (not instance)`,
            ]
        }
    }, {
        title: <><code>super</code> with Object Literals (Advanced)</>,
        example: {
            codeExample: {
                code: `const parent = {\n  greet() {\n    return "Hello";\n  }\n};\n
const child = {\n  greet() {\n    return super.greet() + ", World!";\n  }\n};\n
Object.setPrototypeOf(child, parent);\n
console.log(child.greet());`
            },
            outputExample: {outputCode: `Hello, World!`},
            explanations: [
                `super works in objects with prototypes`,
                `Requires proper prototype linking`,
            ]
        }
    }, {
        title: 'Common Errors',
        lists: [
            {
                title: <>Using <code>this</code> before <code>super()</code></>,
                example: {
                    codeExamples: [
                        {
                            description: 'Problem',
                            code: `class Dog extends Animal {\n  constructor(name) {\n    this.name = name; // ❌ ERROR\n    super(name);\n  }\n}`
                        }, {
                            description: 'Fix',
                            code: `constructor(name) {\n  super(name);\n  this.name = name;\n}`
                        }
                    ]
                }
            }, {
                title: <>Using <code>super</code> outside class</>,
                example: {
                    codeExample: {
                        code: `function test() {\n  super(); // ❌ SyntaxError\n}`,
                        explanation: `super only works in Class constructors, Class methods, and Object methods (with prototype)`
                    }
                }
            }
        ]
    }
]