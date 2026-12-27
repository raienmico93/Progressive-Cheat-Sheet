import {type Components} from "../../../../components/Documentation"

export const CPPThisPointer: Components[] = [
    {
        title: 'What is \'this\' pointer?',
        definitions: [
            `The this pointer is a special, implicitly hidden pointer accessible within non-static member functions.`,
            `It holds the memory address of the exact object instance currently invoking that function.`,
            `It is primarily used to resolve name conflicts, access current object members, and support method chaining.`
        ]
    }, {
        title: 'Examples',
        lists: [
            {
                title: 'Resolving Name Ambiguity',
                definitions: [
                    `When a member function's parameter has the exact same name as an object's member variable, the parameter name hides the member variable.`,
                    `Use this-> to explicitly tell the compiler to update the object's property instead of the local parameter.`
                ],
                example: {
                    codeExample: {code: `#include <iostream>
#include <string>

class Rectangle {
private:
    int width;
    int height;
public:
    Rectangle(int width, int height) {
        this->width = width; 
        this->height = height;
    }

    void displayArea() {
        std::cout << "Area: " << (width * height) << std::endl;
    }
};

int main() {
    Rectangle rect(10, 5);
    rect.displayArea(); // Output: Area: 50
    return 0;
}`}, 
                    outputExample: {outputCode: `Area: 50`}, 
                    explanations: [
                        `'this->width' refers to the private data member`,
                        `'= width' refers to the constructor parameter`
                    ]
                }
            }, {
                title: 'Method Chaining (Fluent Interface)',
                definitions: [
                    `Method chaining allows you to call multiple member functions on a single object in a single line of code.`,
                    `To achieve this, the member functions must return a reference to the host object by dereferencing the pointer (return *this;)`
                ],
                example: {
                    codeExample: {code: `#include <iostream>

class Calculator {
private:
    int value = 0;

public:
    Calculator& add(int num) {
        value += num;
        return *this; // Returns reference to current object
    }

    Calculator& multiply(int num) {
        value *= num;
        return *this; // Returns reference to current object
    }

    void print() const {
        std::cout << "Result: " << value << std::endl;
    }
};

int main() {
    Calculator calc;
    // Chaining multiple methods together
    calc.add(5).multiply(3).print(); 
    return 0;
}`},
                    outputExample: {outputCode: `Result: 15`},
                    explanations: [
                        `calc.add(5) modifies the object data and returns a reference to calc.`,
                        `The subsequent .multiply(3) evaluates directly against that returned reference.`,
                        `*this turns the memory pointer back into the object reference required by the return type (Calculator&).`
                    ]
                }
            },
        ]
    }
]