import {type Components} from "../../../../components/Documentation"

export const CPPAbstraction: Components[] = [
    {
        title: 'What is Abstraction?',
        definitions: [
            `Abstraction is an Object-Oriented Programming (OOP) concept that exposes only essential features while hiding complex implementation details.`,
            `It simplifies code maintenance and reusability, allowing developers to focus on what an object does rather than how it does it.`
        ]
    }, {
        title: 'Access Specifiers (Data Abstraction)',
        definitions: [
            `Using private and public keywords to bind data and functions into a single unit while restricting direct access to internal variables.`,
            `The user interacts only with public methods.`
        ],
        example: {
            codeExample: {
                code: `#include <iostream>
using namespace std;

class BankAccount {
private:
    double balance; // Hidden from the user

public:
    BankAccount(double initialBalance) {
        balance = initialBalance;
    }

    void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    double getBalance() { // Public interface to access hidden data
        return balance;
    }
};

int main() {
    BankAccount account(500.0);
    account.deposit(150.0);
    cout << "Balance: $" << account.getBalance() << endl; // Output: Balance: $650
    return 0;
}`
            },
            outputExample: {outputCode: `Balance: $650`},
            explanations: [
                `The variable balance is private, protecting it from unauthorized direct modification.`,
                `The user can only interact with it safely using the public methods deposit() and getBalance(). `
            ]
        }
    }, {
        title: 'Abstract Classes',
        definitions: [
            `A class designed to be used solely as a base class.`,
            `It contains at least one pure virtual function and cannot be instantiated directly.`
        ],
        example: {
            codeExample: {
                code: `#include <iostream>
using namespace std;

// Abstract Class
class Shape {
public:
    // Pure virtual function
    virtual void draw() = 0; 
};

class Circle : public Shape {
public:
    void draw() override {
        cout << "Drawing a Circle.\\n";
    }
};

int main() {
    // Shape shape; // Compile-time Error: Cannot instantiate abstract class
    Shape* shapePtr = new Circle();
    shapePtr->draw(); // Output: Drawing a Circle.
    delete shapePtr;
    return 0;
}`
            },
            outputExample: {outputCode: `Drawing a Circle.`},
            explanations: [
                `Shape is made abstract by = 0 (making draw() a pure virtual function).`,
                `It enforces that any derived class (like Circle) provides its own specific implementation of draw().`
            ]
        }
    }, {
        title: 'Interfaces',
        definitions: [
            `In C++, an interface is an abstract class that has only pure virtual functions and no member variables.`,
            `It establishes a strict contract for derived classes.`
        ],
        example: {
            codeExample: {
                code: `#include <iostream>
using namespace std;

// Interface
class Printer {
public:
    virtual void printDocument() = 0;
    virtual ~Printer() {} // Good practice to include virtual destructor
};

class LaserPrinter : public Printer {
public:
    void printDocument() override {
        cout << "Printing via Laser Technology...\\n";
    }
};

int main() {
    LaserPrinter myPrinter;
    myPrinter.printDocument(); // Output: Printing via Laser Technology...
    return 0;
}`
            },
            outputExample: {outputCode: `Printing via Laser Technology...`},
            explanations: [
                `Printer acts as a pure interface.`,
                `It provides absolutely no implementation, forcing LaserPrinter to define exactly how printDocument() should behave.`
            ]
        }
    }
]