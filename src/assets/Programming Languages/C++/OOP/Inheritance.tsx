import {type Components} from "../../../../components/Documentation"

export const CPPInheritance: Components[] = [
    {
        title: 'What is Inheritance?',
        definitions: [
            `Inheritance is a core Object-Oriented Programming (OOP) concept that allows a new class (derived class) to acquire the properties and behaviors of an existing class (base class).`,
            `It eliminates redundant code by promoting reusability and establishing logical hierarchies.`
        ]
    }, {
        title: 'Types of Inheritance',
        lists: [
            {
                title: 'Single Inheritance',
                definition: 'A derived class inherits from exactly one base class.',
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

// Base class
class Animal {
    public:\n        void eat() {\n            cout << "This animal can eat." << endl;\n        }\n};\n
// Derived class
class Dog : public Animal {
    public:\n        void bark() {\n            cout << "The dog can bark: Woof!" << endl;\n        }\n};\n
int main() {
    Dog myDog;
    myDog.eat();  // Inherited from Animal
    myDog.bark(); // Defined in Dog
    return 0;
}`},
                    outputExample: {outputCode: `This animal can eat.\nThe dog can bark: Woof!`},
                    explanations: [
                        `Dog inherits eat() from Animal.`,
                        `You can create a Dog object and use both the inherited method and its own specific method.`
                    ]
                }
            }, {
                title: 'Multilevel Inheritance',
                definition: 'A derived class inherits from a class, which in turn inherits from another base class. This creates a multi-step hierarchy.',
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

class Grandparent {
    public:\n        void sleep() {\n            cout << "Sleeping..." << endl;\n        }\n};\n
class Parent : public Grandparent {
    public:\n        void work() {\n            cout << "Working..." << endl;\n        }\n};\n
class Child : public Parent {
    public:\n        void play() {\n            cout << "Playing..." << endl;\n        }\n};\n
int main() {
    Child myChild;
    myChild.sleep(); // Inherited from Grandparent
    myChild.work();  // Inherited from Parent
    myChild.play();  // Defined in Child
    return 0;
}`},
                    outputExample: {outputCode: `Sleeping...\nWorking...\nPlaying...`},
                    explanation: `Child inherits all properties of Parent, which already includes all properties of Grandparent.`
                }
            }, {
                title: 'Multiple Inheritance',
                definition: 'A single derived class inherits from two or more base classes.',
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

class Engine {
public:\n    void startEngine() {\n        cout << "Vroom! Engine started." << endl;\n    }\n};\n
class GPS {
public:
    void showLocation() {
        cout << "Calculating route..." << endl;
    }
};

class Car : public Engine, public GPS {
public:
    void drive() {
        cout << "Driving the car." << endl;
    }
};

int main() {
    Car myCar;
    myCar.startEngine(); // Inherited from Engine
    myCar.showLocation(); // Inherited from GPS
    myCar.drive();        // Defined in Car
    return 0;
}`},
                    outputExample: {outputCode: `Vroom! Engine started.\nCalculating route...\nDriving the car.`},
                    explanation: `Car acquires traits of both Engine and GPS, combining multiple functionalities into a single class.`
                }
            }, {
                title: 'Hierarchical Inheritance',
                definition: 'Multiple derived classes inherit from a single base class.',
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

class Shape {
public:
    void setDimensions(double w, double h) {
        width = w;
        height = h;
    }
protected:
    double width;
    double height;
};

class Rectangle : public Shape {
public:
    double getArea() { return width * height; }
};

class Triangle : public Shape {
public:
    double getArea() { return 0.5 * width * height; }
};

int main() {
    Rectangle rect;
    rect.setDimensions(5.0, 10.0);
    cout << "Rectangle Area: " << rect.getArea() << endl;

    Triangle tri;
    tri.setDimensions(5.0, 10.0);
    cout << "Triangle Area: " << tri.getArea() << endl;
    return 0;
}`},
                    outputExample: {outputCode: `Rectangle Area: 50\nTriangle Area: 25`},
                    explanation: `Rectangle and Triangle share the Shape parent, reusing the dimension setting variables, but calculate their respective areas differently.`
                }
            }, {
                title: 'Hybrid (Multipath) Inheritance',
                definitions: [
                    `A combination of two or more types of inheritance.`,
                    `It often involves the "Diamond Problem," which is resolved using the virtual keyword.`
                ],
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

class Component {
public:
    int id;
};

class CPU : virtual public Component { /* virtual base class */ };
class Memory : virtual public Component { /* virtual base class */ };

class Computer : public CPU, public Memory {
public:
    void printDetails() {
        // Without 'virtual', 'id' would be ambiguous. 
        // With 'virtual', only one shared copy of 'id' exists.
        cout << "Computer Component ID: " << id << endl;
    }
};

int main() {
    Computer myPC;
    myPC.id = 101; 
    myPC.printDetails();
    return 0;
}`},
                    outputExample: {outputCode: `Computer Component ID: 101`},
                    explanations: [
                        `Computer inherits from both CPU and Memory. `,
                        `If Component isn't a virtual base class, Computer would pull two copies of id, causing an ambiguity error. virtual solves this.`
                    ]
                }
            }, 
        ]
    }
]