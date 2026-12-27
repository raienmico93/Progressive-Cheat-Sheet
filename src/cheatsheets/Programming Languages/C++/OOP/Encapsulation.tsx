import {type Components} from "../../../../components/Documentation"

export const CPPEncapsulation: Components[] = [
    {
        title: 'What is Encapsulation?', definitions: [
            `Encapsulation is the process of bundling data (variables) and member functions (methods) that operate on that data into a single unit (a Class).`,
            `It also refers to the restriction of direct access to some of an object's components, which is a means of preventing accidental interference and dependency on the internal parts of the object (Data Hiding).`
        ]
    }, {
        title: 'Data Hiding', definition: 'Restricting direct access to class members using private, protected, and public keywords to protect internal state.',
        example: {
            codeExample: {
                code: `#include <iostream>\n\nclass BankAccount {\nprivate:\n    double balance; // Hidden from outside access\n\npublic:\n    void deposit(double amount) {\n        if (amount > 0) balance += amount;\n    }\n\n    double getBalance() const {\n        return balance;\n    }\n};\n\nint main() {\n    BankAccount account;\n    // account.balance = 500; // Compile Error: private\n    account.deposit(500);     // Allowed: public\n    std::cout << account.getBalance();\n}`
            }, 
            outputExample: {outputCode: '500'},
            explanations: [
                <><strong>private</strong>: keeps the balance variable safe from unauthorized direct modifications.</>,
                <><strong>public</strong>: methods provide a controlled gateway to interact with the hidden data safely.</>
            ]
        }
    }, {
        title: 'Getters and Setters', definition: 'Public member functions used to read (getters) and write (setters) the values of private variables safely.',
        example: {
            codeExample: {
                code: `class BankAccount {\nprivate:\n    double balance; // Hidden from outside access\n\npublic:\n    // Setter\n    void setAmount(double amount) {\n        if (amount > 0) balance += amount;\n    }\n\n    // Getter\n    double getAmount() const {\n        return balance;\n    }\n};`
            },
            explanations: [
                <><strong>setAmount</strong> validates data before altering the private state, preventing negative amount inputs.</>,
                <><strong>getAmount</strong> uses the const keyword to guarantee that reading the value will not modify it.</>
            ]
        }
    }, {
        title: 'Read-Only and Write-Only Fields', definition: 'Achieved by selectively omitting either the getter or setter method to restrict data access direction.',
        example: {
            codeExample: {
                code: `class SystemConfig {\nprivate:\n    const std::string version = "v4.2";\n    std::string logToken;\n\npublic:\n    // Read-Only (Getter only)\n    std::string getVersion() const { return version; }\n    // Write-Only (Setter only)\n    void setLogToken(std::string token) { logToken = token; }\n};`
            },
            outputExample: {outputCode: ``},
            explanations: [
                <><strong>version</strong> is read-only because external code can only view it via getVersion().</>,
                <><strong>logToken</strong> is write-only, allowing systems to update keys without exposing them back to users.</>
            ]
        }
    }, {
        title: 'Constructor-Driven Encapsulation',
        definition: 'Using class constructors to initialize private data variables securely at the exact moment an object is created.',
        example: {
            codeExample: {
                code: `#include <string>\nclass User {\nprivate:\n    std::string username;\npublic:\n    // Constructor initializes private data\n    User(std::string name) : username(name) {}\n    std::string getUsername() const { return username; }\n};`
            },
            explanations: [
                <>The member initializer list : username(name) directly assigns the value during object creation.</>,
                <>This ensures the object never exists in an invalid, uninitialized, or empty state.</>
            ]
        }
    }
]