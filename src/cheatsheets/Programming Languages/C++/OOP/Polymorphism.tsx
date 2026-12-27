import {type Components} from "../../../../components/Documentation"

export const CPPPolymorphism: Components[] = [
    {
        title: 'What is Polymorphism?',
        definitions: [
            `Polymorphism (meaning "many forms") allows objects of different classes to be treated as instances of a common base class.`,
            `It enables the same function call to produce different behaviors based on the object invoking it.`,
            `It is categorized into Static (Compile-time) and Dynamic (Run-time) polymorphism.`
        ]
    }, {
        title: 'Static (Compile-Time) Polymorphism',
        definitions: [
            `Behavior is resolved by the compiler before the program runs.`,
            `It is implemented via Function Overloading and Operator Overloading.`
        ],
        lists: [
            {
                title: 'Function Overloading',
                definition: 'Having multiple functions with the same name but different parameter lists (type, number, or both) in the same scope.',
                example: {
                    codeExample: {
                        code: `#include <iostream>
using namespace std;

class Printer {
public:
    void print(int i) { cout << "Printing integer: " << i << endl; }
    void print(double f) { cout << "Printing float: " << f << endl; }
    void print(string s) { cout << "Printing string: " << s << endl; }
};

int main() {
    Printer p;
    p.print(5);       // Calls print(int)
    p.print(5.5);     // Calls print(double)
    p.print("Hello"); // Calls print(string)
    return 0;
}`
                    },
                    outputExample: {
                        outputCode: `Printing integer: 5\nPrinting float: 5.5\nPrinting string: Hello`
                    },
                    explanations: [
                        `The compiler looks at the arguments passed during the function call (e.g., an int versus a string) and decides which version of the print() function to use.`,
                        `Because this is hard-coded by the compiler, there is no run-time performance overhead.`
                    ]
                }
            }, {
                title: 'Operator Overloading',
                definition: 'Redefining the way standard C++ operators (like +, -, <<) work with user-defined types (classes/structs).',
                example: {
                    codeExample: {
                        code: `#include <iostream>
using namespace std;

class Complex {
public:
    float real, imag;
    Complex(float r = 0, float i = 0) : real(r), imag(i) {}

    // Overloading the '+' operator
    Complex operator+(const Complex& obj) {
        Complex temp;
        temp.real = this->real + obj.real;
        temp.imag = this->imag + obj.imag;
        return temp;
    }
};

int main() {
    Complex c1(3.5, 2.5), c2(1.5, 1.5);
    Complex c3 = c1 + c2; // Uses overloaded '+'
    cout << "Result: " << c3.real << " + " << c3.imag << "i" << endl;
    return 0;
}`
                    },
                    outputExample: {outputCode: `Result: 5 + 4i`},
                    explanations: [
                        `Normally, the + operator only adds built-in types (like integers).`,
                        `By overloading operator+, we instruct the compiler on how to combine two Complex objects.`
                    ]
                }
            },
        ]
    }, {
        title: 'Dynamic (Run-Time) Polymorphism',
        definitions: [
            `Behavior is determined at runtime based on the actual type of the object.`,
            `It requires inheritance, virtual functions, and pointers or references to the base class.`
        ],
        lists: [
            {
                title: 'Function Overriding (Virtual Functions)',
                definitions: [
                    `Redefining a base class function inside a derived class.`,
                    `When a base class pointer points to a derived class object, the compiler decides at runtime which function to execute.`
                ],
                example: {
                    codeExample: {
                        code: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void makeSound() {     // 'virtual' enables dynamic binding
        cout << "Some generic animal sound..." << endl;
    }
};

class Dog : public Animal {
public:
    void makeSound() override {    // Overriding the base function
        cout << "Woof! Woof!" << endl;
    }
};

int main() {
    Animal* animalPtr = new Dog(); // Base pointer points to derived object
    animalPtr->makeSound();        // Output: Woof! Woof!
    delete animalPtr;
    return 0;
}`
                    },
                    outputExample: {outputCode: `Woof! Woof!`},
                    explanations: [
                        `Because makeSound() is marked virtual in the base class, C++ looks at the actual object type (Dog) during execution, rather than the pointer type (Animal), and invokes the derived class method.`,
                        `Without virtual, it would have printed the generic base class sound.`
                    ]
                }
            },{
                title: 'Pure Virtual Functions & Abstract Classes',
                definitions: [
                    `A function with no implementation in the base class (e.g., virtual void func() = 0;)`,
                    `Any class containing a pure virtual function becomes an abstract class and cannot be instantiated directly. `,
                    `Derived classes must implement this function to be instantiated.`
                ],
                example: {
                    codeExample: {
                        code: `#include <iostream>
using namespace std;

class Shape { // Abstract Base Class
public:
    virtual void draw() = 0; // Pure virtual function
};

class Circle : public Shape {
public:
    void draw() override {
        cout << "Drawing a Circle." << endl;
    }
};

int main() {
    Shape* s = new Circle();
    s->draw(); // Output: Drawing a Circle.
    delete s;
    return 0;
}`
                    },
                    outputExample: {outputCode: `Drawing a Circle.`},
                    explanations: [
                        `Pure virtual functions enforce a strict "interface" or contract.`,
                        `Every Shape must have a way to draw itself, but Shape itself is too abstract to draw.`,
                        `Every child class (like Circle) must supply its own specific draw() logic, acting as the foundation for modern C++ design patterns.`
                    ]
                }
            },
        ]
    }
]