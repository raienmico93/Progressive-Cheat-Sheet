import { type Components } from "../../../../components/Documentation"

export const JSAbstraction: Components[] = [
    {
        title: 'What is Abstraction in JavaScript?',
        definitions: [
            `Abstraction is the concept of hiding complex implementation details and showing only the essential features of an object.`,
            `Show what matters, hide how it works.`
        ]
    }, {
        title: 'Why Use Abstraction?',
        definitions: [
            'Reduce complexity',
            'Hide unnecessary/internal logic',
            'Focus on what instead of how',
            'Improve maintainability',
            'Make code easier to use'
        ]
    }, {
        title: 'How Abstraction Works in JavaScript',
        definition: 'JavaScript doesn’t have built-in abstract classes like some languages, but we achieve abstraction using:',
        definitions: [
            `Classes`,
            `Methods (interfaces)`,
            `Encapsulation (#private)`,
            `Throwing errors for required methods`
        ]
    }, {
        title: 'Basic Example (Hiding Complexity)',
        example: {
            codeExample: {
                code: `class CoffeeMachine {
    makeCoffee() {
        this.#boilWater();
        this.#brewCoffee();
        return "Coffee is ready!";
    }
  
    #boilWater() {
        console.log("Boiling water...");
    }
  
    #brewCoffee() {
        console.log("Brewing coffee...");
    }
}

const machine = new CoffeeMachine();
console.log(machine.makeCoffee());`
            }, outputExample: {outputCode: `Boliling water...\nBrewing coffee...\nCoffee is ready!`},
            explanations: [
                `User calls makeCoffee()`,
                `Internal steps are hidden (#boilWater, #brewCoffee)`,
                `Clean and simple interface`
            ]
        }
    }, {
        title: 'Abstract-Like Classes (Simulation)',
        definition: 'Pattern: Force Method Implementation',
        example: {
            codeExample: {
                code: `class Shape {
    area() {
        throw new Error("Method 'area()' must be implemented");
    }
}

class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }
  
    area() {
        return Math.PI * this.radius ** 2;
    }
}

const c = new Circle(2);
console.log(c.area());`
            }, 
            explanations: [
                'Shape acts like an abstract class',
                'Forces subclasses to implement area()',
                'Prevents incomplete design'
            ]
        }
    }, {
        title: 'Real-World Example',
        example: {
            codeExample: {
                code: `class Payment {
    process() {
      throw new Error("Implement process()");
    }
}

class CreditCardPayment extends Payment {
    process() {
      return "Processing credit card payment";
    }
}

class PayPalPayment extends Payment {
    process() {
      return "Processing PayPal payment";
    }
}

function makePayment(paymentMethod) {
    console.log(paymentMethod.process());
}

makePayment(new CreditCardPayment());
makePayment(new PayPalPayment());`
            }
        }
    }, {
        title: 'Common Mistakes',
        lists: [
            {
                title: 'Exposing internal logic',
                example: {codeExample: {code: `account.balance = 1000000; // ❌ breaks abstraction`}}
            }, {
                title: 'Not enforcing implementation',
                example: {codeExample: {code: `class Shape {\n  area() {} // ❌ no enforcement\n}`}}
            }, {
                title: 'Mixing too many responsibilities',
                example: {codeExample: {code: `class App {\n  login() {}\n  processPayment() {}\n  sendEmail() {}\n}`}}
            }
        ]
    }
]