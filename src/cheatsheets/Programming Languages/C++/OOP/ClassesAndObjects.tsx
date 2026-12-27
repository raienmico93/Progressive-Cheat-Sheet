import {type Components} from "../../../../components/Documentation"

export const CPPClassesAndObjects: Components[] = [
    {
        title: 'What is Class?',
        definitions: [
            `A user-defined data type that bundles data (attributes) and functions (methods) into a single unit.`,
            `It defines what an object will contain and what it can do without allocating memory itself.`
        ],
        example: {
            codeExample: {
                code: `class Car {
public:           // Access specifier
    string brand; // Attribute
    int year;     // Attribute

    void honk() { // Method
        cout << "Beep beep!" << endl;
    }
};`
            },
            explanations: [
                `The class keyword starts the definition.`,
                `Inside, brand and year are data members (state), and honk() is a member function (behavior).`
            ]
        }
    }, {
        title: 'What is Object?',
        definitions: [
            `A physical entity and an instance of a class.`,
            `When an object is created, the system allocates memory based on the class's blueprint.`
        ],
        example: {
            codeExample: {
                code: `int main() {
    Car myCar;          // Create an object of Car
    myCar.brand = "Toyota"; 
    myCar.year = 2024;
    myCar.honk();       // Call the method
    return 0;
}`
            },
            explanations: [
                `myCar is the object. `,
                `The dot operator (.) is used to access its attributes and methods.`
            ]
        }
    }, {
        title: 'Full Example',
        example: {
            codeExample: {
                code: `#include <iostream>
#include <string>

class Car {
public:
    std::string brand;
    int year;

    void displayInfo() {
        std::cout << year << " " << brand << std::endl;
    }
};

int main() {
    Car myCar; 
    myCar.brand = "Toyota";
    myCar.year = 2023;
    myCar.displayInfo();
    return 0;
}`
            },
            outputExample: {outputCode: `2023 Toyota`},
            explanations: [
                `class Car: Defines the blueprint.`,
                `public: Access specifier making members accessible outside the class.`,
                `myCar: An object instantiated from the Car class.`,
                `. (dot operator): Used to access attributes and methods..`
            ]
        }
    }, {
        title: 'Data Members',
        definition: [
            `Data members are variables declared inside a C++ class or struct.`,
            `They hold the state of an object and fall into three main categories: Instance (default), Static, and Mutable.`
        ],
        lists: [
            {
                title: 'Instance Data Members (Non-Static)',
                definitions: [
                    `Variables unique to each specific object created from a class.`,
                    `Every object has its own separate copy of these members.`
                ],
                example: {
                    codeExample: {code: `#include <iostream>\nusing namespace std;\n
class Dog {
public:
    std::string name; // Instance data member
    int age;          // Instance data member
};

int main() {
    Dog dog1;
    dog1.name = "Buddy";
    dog1.age = 3;

    Dog dog2;
    dog2.name = "Max";
    dog2.age = 5;
    
    cout << dog1.name << " is " << dog1.age << ".\\n"; // Buddy is 3
    cout << dog2.name << " is " << dog2.age << ".\\n"; // Max is 5
    return 0;
}`},
                    outputExample: {outputCode: `Buddy is 3\nMax is 5`},
                    explanations: [
                        `name and age belong to the individual object.`,
                        `Changing dog1.name has absolutely no effect on dog2.name.`
                    ]
                }
            }, {
                title: 'Static Data Members',
                definitions: [
                    `Variables shared across all instances of a class.`,
                    `There is only one copy in memory, regardless of how many objects are created.`
                ],
                example: {
                    codeExample: {code: `#include <iostream>

class Game {
public:
    static int playerCount; // Static data member declaration
    
    Game() {
        playerCount++; // Increment on object creation
    }
};

// Static data member definition (Must be done outside the class)
int Game::playerCount = 0; 

int main() {
    Game player1;
    Game player2;
    Game player3;
    
    std::cout << "Total players: " << Game::playerCount << "\n"; // Output: 3
    return 0;
}`},
                    outputExample: {outputCode: `Total players: 3`},
                    explanations: [
                        `playerCount doesn't belong to a single object.`,
                        `It tracks data across all Game instances and is initialized outside the class.`
                    ]
                }
            }, {
                title: 'Mutable Data Members',
                definition: 'Variables that can be modified even if they are inside a const object or a const member function.',
                example: {
                    codeExample: {code: `#include <iostream>

class DataFetcher {
private:
    mutable int fetchCount = 0; // Mutable data member
public:
    void fetchData() const {
        // We can modify fetchCount despite the const function signature
        fetchCount++; 
        std::cout << "Fetching data... (Count: " << fetchCount << ")\\n";
    }
};

int main() {
    const DataFetcher fetcher;
    fetcher.fetchData(); // Output: Fetching data... (Count: 1)
    fetcher.fetchData(); // Output: Fetching data... (Count: 2)
    return 0;
}`},
                    outputExample: {outputCode: ``},
                    explanations: [
                        `The fetchData() method is marked const, which usually prevents changing any class variables.`,
                        `The mutable keyword bypasses this rule, allowing caching or debugging counters to update.`
                    ]
                }
            },
        ]
    }, {
        title: 'Member Functions',
        definitions: [
            `Member functions are functions declared inside a class or struct.`,
            `They define the behaviors and actions an object can perform.`
        ],
        lists: [
            {
                title: 'Regular (Standard) Member Functions',
                definitions: [
                    `Functions that operate on specific instances of a class and can modify instance variables.`,
                    `Declared inside the class. They have access to all private and public members of that class.`,
                    `They receive an implicit this pointer pointing to the calling object.`
                ],
                example: {
                    codeExample: {code: `#include <iostream>

class Player {
private:
    int score = 0;

public:
    void addPoints(int points) {\n        score += points;\n    }\n
    void display() {\n        std::cout << "Score: " << score << std::endl;\n    }
};

int main() {
    Player p1;
    p1.addPoints(10);
    p1.display();
}`},
                    outputExample: {outputCode: `Score: 10`},
                    explanations: [
                        `addPoints and display are regular member functions.`,
                        `They directly alter and read the private variables of the p1 instance.`,
                        `You call them using the dot (.) operator on an object.`
                    ]
                }
            }, {
                title: 'Const Member Functions',
                definitions: [
                    `Functions that promise not to modify the object they are called on.`,
                    `Declared by appending the const keyword to the function signature.`,
                    `They cannot modify any non-static member variables or call non-const member functions.`
                ],
                example: {
                    codeExample: {code: `#include <iostream>

class Wallet {
private:
    int balance = 50;

public:
    int getBalance() const {
        // balance = 100; // Error: Cannot modify member variable
        return balance;
    }
};

int main() {
    const Wallet myWallet; 
    std::cout << myWallet.getBalance(); // Allowed
}`},
                    outputExample: {outputCode: `50`},
                    explanations: [
                        `getBalance() is marked const.`,
                        `This allows it to be safely executed on const Wallet myWallet.`,
                        `If a function does not change object data, always mark it const.`
                    ]
                }
            }, {
                title: 'Static Member Functions',
                definitions: [
                    `Functions that belong to the class itself rather than any specific object instance.`,
                    `Declared using the static keyword. They do not receive an implicit this pointer.`,
                    `Consequently, they can only access static member variables and other static functions.`
                ],
                example: {
                    codeExample: {code: `#include <iostream>

class MathUtils {
public:
    static int square(int x) {
        return x * x;
    }
};

int main() {
    int result = MathUtils::square(5); // Called without an object
    std::cout << result;
}`},
                    outputExample: {outputCode: `25`},
                    explanations: [
                        `square belongs to the MathUtils class footprint, not an object.`,
                        `It is invoked directly using the class name and scope resolution operator ::.`,
                        `No memory is allocated for an instance to use this function.`
                    ]
                }
            }
        ]
    }
]