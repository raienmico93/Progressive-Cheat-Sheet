import { type Components } from "../../../../components/Documentation"

export const JSEncapsulation: Components[] = [
    {
        title: 'What is Encapsulation in JavaScript?',
        definitions: [
            `Encapsulation is the OOP principle of bundling data (properties) and methods (functions) together inside a class and restricting direct access to some of the object's components.`,
            'Hide internal details and expose only what’s necessary.',
            'Keeps data safe from unintended access or modification.',
            'Prevents unauthorized access to fields.',
        ]
    }, {
        title: 'Why Use Encapsulation?',
        definitions: [
            `Protect data from accidental modification`,
            `Control how data is accessed/updated`,
            `Improve maintainability`,
            `Prevent invalid states`
        ]
    }, {
        title: 'How to Implement Encapsulation',
        lists: [
            {
                title: 'Step 1: Declare in Private Class Variables',
                definition: 'Private fields are only accessible inside the class',
                example: {
                    codeExample: {code: `class Person {\n  #age;  // Private Field\n}`},
                    explanations: [
                        `#balance is hidden`,
                        `Cannot be accessed outside the class`,
                        `Only controlled via methods`
                    ]
                }
            }, {
                title: 'Step 2: Provide Public Getter and Setter Methods',
                definition: 'Special methods to control access to properties.',
                example: {
                    codeExample: {
                        code: `class Person {
  #age;\n
  constructor(age) {\n    this.#age = age;\n  }\n
  get age() {\n    return this.#age;\n  }\n
  set age(value) {\n    this.#age = value;\n  }
}`
                    }
                }
            }, {
                title: 'Step 3: Apply Validation Logic if applicable',
                definition: 'Inside setter methods, include logic to validate data before it is assigned. For example, you can prevent a "negative age" from being set, which maintains data integrity.',
                example: {
                    codeExample: {
                        code: `class Person {
  #age;\n
  get age() {\n    return this.#age;\n  }\n
  set age(value) {
    if (value < 0) {\n      console.log("Invalid age");\n    } else {\n      this.#age = value;\n    }
  }
}

const p = new Person();
p.age = 30;
console.log(p.age);`
                    }, 
                    explanations: [`Adds validation before modifying data`, `Prevents invalid values`]
                }
            }
        ]
    }, {
        title: 'Full Encapsulation Example',
        example: {
            codeExample: {
                code: `class Employee {
  #salary;

  constructor(name, salary) {\n    this.name = name;      // public\n    this.#salary = salary; // private\n  }

  get salary() {\n    return this.#salary;\n  }

  set salary(value) {
    if (value < 0) {
      console.log("Salary cannot be negative");
    } else {
      this.#salary = value;
    }
  }\n
  giveRaise(amount) {\n    this.#salary += amount;\n  }
}

const emp = new Employee("Nikolai", 5000);\n\nconsole.log(emp.salary); // 5000\n
emp.salary = -100; // ❌ invalid\nemp.salary = 6000; // ✅ valid\n
emp.giveRaise(500);\nconsole.log(emp.salary); // 6500`
            },
            outputExample: {outputCode: `5000\nSalary cannot be negative\n6500`},
            explanations: [
                <span><strong>"Nikolai" and 5000</strong> are initial values.</span>,
                <span><strong>console.log(emp.salary);</strong> - Display the salary.</span>,
                <span><strong>emp.salary = -100</strong> - Salary cannot be negative.</span>,
                <span><strong>emp.salary = 6000;</strong> - Valid Value for data integrity.</span>,
                <span><strong>emp.giveRaise(500);</strong> - Add Value to initial salary.</span>,
                <span><strong>console.log(emp.salary);</strong> - Display the salary after update value.</span>
            ]
        }
    }, {
        title: 'Encapsulation Using Closures (Alternative)',
        definition: 'Before private fields (#), closures were used.',
        example: {
            codeExample: {
                code: `function createCounter() {
  let count = 0;

  return {
    increment() {
      count++;
    },
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();
counter.increment();

console.log(counter.getCount()); // 1`
            }, 
            explanations: [`count is private via closure`, `Not accessible directly`]
        }
    }, {
        title: 'Common Mistakes',
        lists: [
            {
                title: 'Forgetting # for private fields',
                example: {codeExample: {code: `this.balance = 100; // public, not private`}}
            }, {
                title: 'Accessing private field outside',
                example: {codeExample: {code: `console.log(acc.#balance); // ❌ Syntax Error`}}
            }, {
                title: 'No validation',
                example: {codeExample: {code: `set age(value) {
  this.#age = value; // unsafe
}`}}
            }
        ]
    }
]