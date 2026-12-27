import {type Components} from "../../../../components/Documentation"

export const CPPAccessModifiers: Components[] = [
    {
        title: 'What is Access Modifiers?',
        definitions: [
            `Access modifiers are keywords that define the accessibility and visibility of class members.`,
            `They are the foundation of encapsulation (data hiding), ensuring your data remains secure from unauthorized modification.`
        ],
        lists: [
            {
                title: 'public',
                definitions: [
                    `Members are accessible from anywhere in the program (inside or outside the class, by other classes, and in the main() function).`,
                    `Best for class methods/constructors that need to be called by the user of the class`
                ],
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

class BankAccount {
    public:
        string accountHolder;
        int balance;
    
        // Public method to set the balance
        void setBalance(double b) {
            balance = b;
        }
        
        void display() {
            cout << "Name: " << accountHolder << "\\n" << "Balance: " << balance;
        }
};

int main() {
    // Usage
    BankAccount myAccount;
    myAccount.accountHolder = "Alice"; // Accessible (public)
    myAccount.setBalance(1500.00);     // Accessible (public)
    
    myAccount.display();
    return 0;
}`},
                    outputExample: {outputCode: `Name: Alice\nBalance: 1500`},
                    explanation: `Because accountHolder, setBalance(), and display() are public, the main() function can read and modify them directly`
                }
            }, {
                title: 'private',
                definitions: [
                    `Members can only be accessed by other members of the same class or by "friend" functions/classes.`,
                    `They cannot be accessed directly from outside the class (e.g., in main()).`,
                    `Best for sensitive data/variables and internal helper functions that shouldn't be tampered with.`
                ],
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

class Employee {
    private:
        double salary = 50000.0; // Private data
    
    public:
        // Public getter to access private data safely
        double getSalary() {
            return salary;
        }
};

int main() {
    // Usage
    Employee emp;\n
    // emp.salary = 60000.0;    // ERROR: salary is private!
    cout << emp.getSalary();    // Allowed; calls public method
    return 0;
}`},
                    outputExample: {outputCode: `50000`},
                    explanation: `salary is securely locked away. The main() function must use the public getSalary function to interact with it, protecting the data from unauthorized tampering,`
                }
            }, {
                title: 'protected',
                definitions: [
                    `Members can be accessed from within the class itself and by derived (child) classes.`,
                    `Like private, they cannot be accessed directly from outside the class.`,
                    `Best for base-class variables or functions that you want to expose exclusively to subclasses for inheritance, but hide from the general public.`
                ],
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

class Vehicle {
    protected:
        int maxSpeed = 120; // Protected data
};
    
class Car : public Vehicle {
    public:
        void displaySpeed() {
            // Can access maxSpeed directly because Car inherits from Vehicle
            cout << "Max Speed: " << maxSpeed << " km/h" << endl; 
        }
};

int main() {
    // Usage
    Vehicle v;\n
    // v.maxSpeed = 100;  // ERROR: maxSpeed is protected!\n
    Car myCar;
    myCar.displaySpeed(); // Works perfectly

    return 0;
}`},
                    outputExample: {outputCode: `Max Speed: 120 km/h`},
                    explanation: `maxSpeed cannot be modified by main(), but the Manager class can safely use and manipulate it because Manager inherits from Vehicle.`
                }
            }
        ]
    }
]