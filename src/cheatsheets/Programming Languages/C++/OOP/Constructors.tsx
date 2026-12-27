import {type Components} from "../../../../components/Documentation"

export const CPPConstructor: Components[] = [
    {
        title: 'What is Constructor?', definitions: [
            `Constructors are special, automatically invoked member functions used to initialize objects when they are first created.`,
            `They share the class name, lack a return type, and can be overloaded to handle different initialization scenarios.`
        ]
    }, {
        title: 'Types of Constructors', lists: [
            {
                title: 'Default Constructor', definitions: [
                    `A constructor that takes no parameters.`,
                    `If you do not explicitly define any constructor, the C++ compiler provides an implicit default constructor automatically.`
                ],
                example: {
                    codeExample: {code: `#include <iostream>\nusing namespace std;\n
class Box {\npublic:\n    double length;\n\n    // Default Constructor\n    Box() {\n        length = 5.0; // Sets default value\n    }\n};

int main() {\n    Box b1; // Calls Box() -> b1.length is 5.0\n    cout << b1.length;\n\n    return 0;\n}`},
                    outputExample: {outputCode: `5`},
                    explanation: ' When Box b1; executes, it triggers the default constructor, which explicitly initializes length to 5.0. '
                }
            }, {
                title: 'Parameterized Constructor', definitions: [`A constructor that accepts parameters.`,`It allowing you to pass specific values during object creation to initialize its members uniquely.`],
                example: {
                    codeExample: {code: `#include <iostream>\nusing namespace std;\n
class Box {\npublic:\n    double length;\n\n    // Parameterized Constructor\n    Box(double len) {\n        length = len; // Assigns passed argument\n    }\n};\n
int main() {\n    Box b1(10.5); // Calls Box(double) -> b2.length is 10.5\n    cout << b1.length;\n\n    return 0;\n}`},
                    outputExample: {outputCode: `10.5`},
                    explanation: 'This constructor lets you define the length of the Box object directly at the moment of instantiation by passing 10.5 inside the parentheses.'
                }
            }, {
                title: 'Constructor with Default Arguments', definition: 'Allows parameters to be omitted during object creation by providing fallback values.cpp',
                example: {
                    codeExample: {
                        code: `#include <iostream>\nusing namespace std;\n
class Employee {\npublic:\n    string name;\n    // Default argument provided for 'n'\n    Employee(string n = "Unknown") { \n        name = n; \n    }\n};\n
int main() {\n    Employee e1;            // Uses default value "Unknown"\n    Employee e2("Mike");    // Overrides default value with "Mike"\n\n\n    cout << e1.name << endl;\n    cout << e2.name;\n    return 0;\n}`
                    },
                    outputExample: {outputCode: `Unknown\nMike`},
                    explanation: 'If an argument is omitted during object instantiation, the compiler automatically substitutes the specified default value ("Unknown").'
                }
            }, {
                title: 'Copy Constructor', definitions: [`A constructor that initializes an object using another object of the same class.`,`It takes a constant reference to its own class type as a parameter.`],
                example: {
                    codeExample: {code: `#include <iostream>\nusing namespace std;\n
class Box {\npublic:\n    double length;\n    Box(double len) { length = len; }\n\n    // Copy Constructor\n    Box(const Box &obj) {\n        length = obj.length; // Copies member from obj\n    }\n};

int main() {\n    Box b3(10.5);\n    Box b4(b3); // Calls Box(const Box&) -> b4.length is 10.5\n\n    cout << b3.length << endl;\n    cout << b4.length;\n\n    return 0;\n}`},
                    outputExample: {outputCode: `10.5\n10.5`},
                    explanations: [`Box b4(b3); creates b4 as a distinct copy of b3.`,`The copy constructor explicitly takes the existing b3 object and extracts its length property to initialize b4.`]
                }
            }, {
                title: 'Move Constructor',
                definitions: [`Introduced in C++11, a constructor that transfers ownership (steals) of resources from a temporary, rvalue object rather than creating a costly copy.`,`It takes an rvalue reference &&.`],
                example: {
                    codeExample: {code: `class Box {
public:\n    int* volume;\n\n    // Move Constructor\n    Box(Box&& obj) noexcept {\n        volume = obj.volume; // Steal the pointer\n        obj.volume = nullptr; // Nullify old pointer\n    }\n    // ...\n};`},
                    explanation: 'Instead of allocating new memory and copying the data stored in obj, the move constructor simply transfers the memory address to the new object and abandons the old pointer to avoid double deletions.'
                }
            }
        ]
    }, {
        title: 'Constructor Initialization Lists', definition: 'Initializes class member variables directly before the constructor body executes, optimizing performance.', example: {
            codeExample: {
                code: `#include <iostream>\nusing namespace std;\n
class Student {\n    private:\n        int age;\n    public:\n        // Initializer list syntax\n        Student(int a) : age(a) { }\n\n        void show() {\n            cout << age; \n        }\n};\n
int main() {\n    Student s(20);\n    s.show();\n    return 0;\n}`
            },
            outputExample: {outputCode: `20`},
            explanation: 'The variable age is initialized directly when memory is allocated, rather than being uninitialized first and assigned a value later inside the curly braces {}.'
        }
    }, {
        title: 'Constructor for Constant Members', definition: 'Mandatory mechanism for setting the value of const class fields, which cannot be modified after creation.', example: {
            codeExample: {
                code: `#include <iostream>\nusing namespace std;\n
class Test {\nprivate:\n    const int x; // Constant member variable\npublic:
    // Required initialization list for const member\n    Test(int value) : x(value) { } \n\n    void display() {\n        cout << x;\n    }\n};\n
int main() {\n    Test t(10);\n    t.display();\n    return 0;\n}`
            },
            outputExample: {outputCode: `10`},
            explanation: 'In C++, const variables cannot be assigned values inside the constructor body. They must be initialized at the moment of creation via an initialization list.'
        }
    }, {
        title: 'Constructor for Reference Members', definition: 'Mandatory mechanism for binding reference variables inside a class to an existing external variable.', example: {
            codeExample: {
                code: `#include <iostream>\nusing namespace std;\n
class Demo {\n    private:\n        int& ref; // Reference member variable
    public:\n        // Required initialization list for reference member\n        Demo(int& r) : ref(r) { }\n\n        void display() {\n            cout << ref; \n        }\n};\n
int main() {\n    int x = 25;\n    Demo d(x); // 'ref' inside d now refers to 'x'\n    d.display();\n    return 0;\n}`
            },
            outputExample: {outputCode: `25`},
            explanation: 'References in C++ cannot exist without pointing to an object. Because they cannot be left uninitialized, they must be bound to a variable immediately using an initialization list.'
        }
    }, {
        title: 'Delegating Constructor (C++11)', definition: 'A delegating constructor allows one constructor to call another constructor within the same class to reduce code duplication.', example: {
            codeExample: {
                code: `#include <iostream>\n#include <string>\n
class Student {\npublic:\n    std::string name;\n    int age;\n\n    // Delegating constructor: calls the parameterized constructor\n    Student() : Student("Unknown", 0) {}\n
    // Target constructor\n    Student(std::string n, int a) : name(std::move(n)), age(a) {}\n};\n
int main() {\n    Student s;\n    std::cout << s.name << " " << s.age << std::endl;\n    return 0;\n}`,
            },
            outputExample: {outputCode: `Unknown 0`},
            explanations: [
                'Initialization lists handle the delegation syntax : Student("Unknown", 0).',
                'The target constructor executes completely before control returns to the body of the delegating constructor.',
                'Use std::move for strings in initialization lists to prevent unnecessary copy operations.'
            ]
        }
    }, {
        title: 'Explicit Constructor', definition: 'The explicit keyword prevents the compiler from performing implicit type conversions and copy-initialization during object creation.', example: {
            codeExample: {
                code: `#include <iostream>\n\nclass Number {
    public:\n        // Prevents implicit conversion from int to Number\n        explicit Number(int x) {\n            std::cout << "Value: " << x << std::endl;\n        }\n};\n
int main() {\n    Number n1(10);      // OK: Direct-initialization\n    Number n2{10};      // OK: Uniform-initialization\n\n    // Number n3 = 10;  // Compilation Error: Implicit conversion blocked\n    return 0;\n}`,
            },
            outputExample: {outputCode: `Value: 10\nValue: 10`},
            explanations: [
                'Without explicit, writing Number n = 10; forces the compiler to silently convert the integer 10 into a temporary Number object.',
                'Marking single-argument constructors as explicit eliminates bug risks caused by unintended type casting.'
            ]
        }
    }, {
        title: 'Private Constructor', definition: 'Restricting a constructor to the private access specifier prevents instantiation of the class from outside its own scope.', example: {
            codeExample: {
                code: `#include <iostream>\n\nclass Singleton {
    private:\n        // Private constructor prevents standard instantiation\n        Singleton() {\n            std::cout << "Instance Created" << std::endl;\n        }\n
    public:\n        // Static factory method manages object creation\n        static Singleton createInstance() {\n            return Singleton();\n        }\n};\n
int main() {\n    // Singleton s1; // Compilation Error: Constructor is private\n\n    Singleton s2 = Singleton::createInstance(); // OK\n    return 0;\n}`,
            },
            outputExample: {outputCode: `Instance Created`},
            explanations: [
                'Only member functions or friend classes can trigger a private constructor.',
                'This mechanism underpins the Singleton Pattern (guaranteeing a single global instance) and the Factory Pattern (encapsulating object creation logic).'
            ]
        }
    }, {
        title: 'Deleted Constructor (C++11)', definition: 'The = delete specifier explicitly disables a specific constructor, preventing the compiler from automatically generating it or allowing users to call it.', example: {
            codeExample: {
                code: `class Test {\n    public:\n        // Explicitly disable the default constructor\n        Test() = delete;\n\n        // Only parameterized instantiation is permitted\n        Test(int x) {}\n};\n
int main() {\n    Test t1(10); // OK\n\n    // Test t2;  // Compilation Error: Attempting to use a deleted function\n    return 0;\n}`,
            },
            explanations: [
                '= delete instructs the compiler to throw a compilation error immediately if the deleted signature is matched.',
                'Used frequently to make classes non-copyable by deleting the copy constructor (Test(const Test&) = delete;) and copy assignment operator.'
            ]
        }
    }
]

/*
15. Constructor and InheritanceWhen an object of a derived class is created, the base class constructor executes first, followed by the derived class constructor.Code Examplecpp#include <iostream>

class Base {
public:
    Base() {
        std::cout << "1. Base Constructor Executed" << std::endl;
    }
};

class Derived : public Base {
public:
    Derived() {
        std::cout << "2. Derived Constructor Executed" << std::endl;
    }
};

int main() {
    Derived d;
    return 0;
}
Use code with caution.Outputtext1. Base Constructor Executed
2. Derived Constructor Executed
Use code with caution.Technical BreakdownInitialization Order: A derived class cannot initialize its own members until its base class dependencies are fully constructed and stable in memory.Destruction Order: Destructors execute in the exact reverse order (Derived first, then Base).
*/