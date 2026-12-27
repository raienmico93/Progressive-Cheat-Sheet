import { type Components } from "../../../../components/Documentation"

export const JSPolymorphism: Components[] = [
    {
        title: 'What is Polymorphism in JavaScript?',
        definitions: [
            `Polymorphism means “many forms” — the same method or operation behaves differently depending on the object.`,
            `One interface, multiple implementations.`
        ],
    }, {
        title: 'Why Use Polymorphism?',
        definitions: [
            `Write flexible and reusable code`,
            `Use a common interface for different types`,
            `Improve scalability`,
            `Reduce conditional logic (if/else, switch)`
        ]
    }, {
        title: 'Types of Polymorphism in JavaScript',
        lists: [
            {
                title: 'Method Overriding (Runtime Polymorphism)',
                definition: 'A child class redefines a method inherited from its parent.',
                example: {
                    codeExample: {
                        code: `class Animal {\n  speak() {\n    return "Animal makes sound";\n  }\n}\n
class Dog extends Animal {\n  speak() {\n    return "Dog barks";\n  }\n}\n
class Cat extends Animal {\n  speak() {\n    return "Cat meows";\n  }\n}\n
const animals = [new Dog(), new Cat()];\n
animals.forEach(a => {\n  console.log(a.speak());\n});`
                    },
                    outputExample: {outputCode: `Dog barks\nCat barks`},
                    explanations: [
                        `Same method speak()`,
                        `Different behavior depending on object`,
                        `This is runtime polymorphism`
                    ]
                }
            }, {
                title: 'Duck Typing (JS Style Polymorphism)',
                definitions: [
                    `If an object has the required method, it can be used — regardless of its class.`,
                    `If it walks like a duck and quacks like a duck…`
                ],
                example: {
                    codeExample: {
                        code: `class Dog {\n  speak() {\n    return "Dog barks";\n  }\n}\n
class Robot {\n  speak() {\n    return "Robot beeps";\n  }\n}\n
function makeItSpeak(entity) {\n  console.log(entity.speak());\n}\n
makeItSpeak(new Dog());
makeItSpeak(new Robot());`
                    },
                    explanations: [
                        `No inheritance required`,
                        `Only behavior matters`,
                        `Very common in JavaScript`
                    ]
                }
            }, {
                title: 'Method Overloading (Not Native)',
                definitions: [
                    `Having multiple methods with same name but different parameters.`,
                    `Warning: JavaScript does NOT support this directly.`
                ],
                examples: [
                    {
                        description: 'Impossible',
                        codeExample: {code: `class Math {\n  add(a, b) {}\n  add(a, b, c) {} // ❌ overwritten\n}`}
                    }, {
                        description: 'Workaround',
                        codeExample: {code: `class MathHelper {
  add(...args) {
    return args.reduce((sum, val) => sum + val, 0);
  }
}

const m = new MathHelper();

console.log(m.add(2, 3));       // 5
console.log(m.add(2, 3, 4));    // 9`},
                        explanations: [
                            `Uses rest parameters (...args)`,
                            `Simulates overloading`
                        ]
                    }
                ]
            }
        ]
    },  {
        title: <>Polymorphism with <code>super</code></>,
        example: {
            codeExample: {
                code: `class Animal {
  speak() {\n    return "Animal sound";\n  }
}\n
class Dog extends Animal {
  speak() {\n    return super.speak() + " and Dog barks";\n  }
}\n\nconst d = new Dog();\nconsole.log(d.speak());`
            },
            explanation: `Extends parent behavior instead of replacing it`
        }
    }, {
        title: 'Common Mistakes',
        lists: [
            {
                title: 'Forgetting to override properly',
                example: {codeExample: {code: `speak() {\n  super.speak; // ❌ missing ()\n}`}}
            }, {
                title: 'Assuming overloading works',
                example: {codeExample: {code: `add(a, b) {}\nadd(a, b, c) {} // ❌ overwritten`}}
            }, {
                title: 'Not using consistent method names',
                example: {codeExample: {code: `dog.bark();\ncat.meow(); // ❌ breaks polymorphism`}}
            }
        ]
    }
]