import { type Components } from "../../../../components/Documentation"

export const CPPSmartOwnershipUtilities: Components[] = [
    {
        title: "C++ Smart Ownership Utilities",
        definitions: [
            "Core Definition: Smart ownership utilities are standard library class templates that manage the lifetime of dynamically allocated objects through RAII, ensuring automatic and exception-safe resource cleanup.",
            "Technical Definition: Smart ownership utilities in C++ are pointer-like class templates defined in <memory> — std::unique_ptr, std::shared_ptr, and std::weak_ptr — that encapsulate ownership semantics of heap-allocated objects, with std::make_unique and std::make_shared providing factory functions that construct objects and return owning smart pointers, as specified in [unique.ptr], [util.smartptr.shared], and [util.smartptr.weak] of the C++ standard.",
            "Beginner-Friendly Explanation: Smart pointers are like automatic babysitters for heap memory — they watch over the object and delete it when it is no longer needed, so you never have to remember to call delete yourself."
        ],
        lists: [
            {
                title: "std::unique_ptr",
                definitions: [
                    "Core Definition: std::unique_ptr is a smart pointer that exclusively owns a dynamically allocated object and deletes it when the unique_ptr goes out of scope.",
                    "Technical Definition: std::unique_ptr<T, Deleter> is a class template defined in <memory> that stores a pointer to an object of type T and a deleter of type Deleter, is move-only (non-copyable), and invokes the deleter on the stored pointer when the unique_ptr is destroyed or reset, as specified in [unique.ptr] of the C++ standard.",
                    "Beginner-Friendly Explanation: A unique_ptr is like a single-owner key to a storage locker — only one person can hold the key at a time, and when they are done, the locker is automatically emptied."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::unique_ptr",
                                    code: `#include <memory>

std::unique_ptr<T> p(new T(args));
auto p = std::make_unique<T>(args);

p.reset();                  // deletes and becomes null
T* raw = p.release();       // releases ownership, p becomes null
T* ptr = p.get();           // non-owning access`,
                                    explanations: [
                                        "std::unique_ptr<T> declares a unique pointer to T.",
                                        "std::make_unique<T>(args) constructs T and returns a unique_ptr.",
                                        "reset() deletes the current object and optionally takes a new one.",
                                        "release() returns the raw pointer and gives up ownership.",
                                        "get() returns the raw pointer without transferring ownership."
                                    ]
                                },
                                {
                                    description: "Ownership transfer via move",
                                    code: `std::unique_ptr<T> p1 = std::make_unique<T>();
std::unique_ptr<T> p2 = std::move(p1); // p1 is now null
// std::unique_ptr<T> p3 = p2;         // error: copy is deleted`,
                                    explanations: [
                                        "unique_ptr is move-only; copies are deleted.",
                                        "std::move transfers ownership from p1 to p2.",
                                        "After the move, p1 is null.",
                                        "Attempting to copy is a compile-time error."
                                    ]
                                },
                                {
                                    description: "Custom deleter",
                                    code: `auto deleter = [](FILE* f) { if (f) std::fclose(f); };
std::unique_ptr<FILE, decltype(deleter)> file(std::fopen("data.txt", "r"), deleter);`,
                                    explanations: [
                                        "The deleter is a lambda that closes the file.",
                                        "The second template parameter is the deleter type.",
                                        "When the unique_ptr is destroyed, the deleter is called.",
                                        "This works for any resource with a cleanup function."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Exclusive ownership with automatic cleanup",
                                codeExamples: [
                                    {
                                        description: "unique.cpp — unique_ptr lifecycle",
                                        code: `#include <iostream>
#include <memory>

class Resource {
public:
    Resource() { std::cout << "acquired\\n"; }
    ~Resource() { std::cout << "released\\n"; }
    void use() const { std::cout << "used\\n"; }
};

int main() {
    {
        auto p = std::make_unique<Resource>();
        p->use();
    } // p goes out of scope, Resource destroyed
    std::cout << "after scope\\n";
    return 0;
}`,
                                        explanations: [
                                            "make_unique constructs a Resource on the heap.",
                                            "p->use() calls the member function.",
                                            "At the end of the block, p is destroyed.",
                                            "The Resource destructor runs automatically."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `acquired
used
released
after scope`,
                                    explanations: [
                                        "'acquired' prints when Resource is constructed.",
                                        "'used' prints when use() is called.",
                                        "'released' prints when the unique_ptr is destroyed.",
                                        "'after scope' confirms cleanup happened before continuing."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates RAII in action.",
                                    "No explicit delete is needed.",
                                    "Cleanup is guaranteed even if exceptions are thrown."
                                ]
                            },
                            {
                                description: "Polymorphism with unique_ptr",
                                codeExamples: [
                                    {
                                        description: "polymorphic.cpp — virtual destructor required",
                                        code: `#include <iostream>
#include <memory>
#include <vector>

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
};

class Circle : public Shape {
public:
    explicit Circle(double r) : r_(r) {}
    double area() const override { return 3.14159 * r_ * r_; }
private:
    double r_;
};

class Square : public Shape {
public:
    explicit Square(double s) : s_(s) {}
    double area() const override { return s_ * s_; }
private:
    double s_;
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(2.0));
    shapes.push_back(std::make_unique<Square>(3.0));

    for (const auto& s : shapes) {
        std::cout << s->area() << '\\n';
    }
    return 0;
}`,
                                        explanations: [
                                            "Shape has a virtual destructor for safe deletion.",
                                            "Circle and Square override area().",
                                            "The vector stores unique_ptrs to Shape.",
                                            "Each element is a different derived type."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `12.5664
9`,
                                    explanations: [
                                        "Circle area = pi * 2^2 = 12.5664.",
                                        "Square area = 3^2 = 9.",
                                        "Virtual dispatch calls the correct area().",
                                        "Unique ownership means each shape is deleted once."
                                    ]
                                },
                                explanations: [
                                    "unique_ptr supports polymorphic containers.",
                                    "The virtual destructor ensures correct cleanup.",
                                    "This is the idiomatic way to store polymorphic objects."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "File handles are wrapped in unique_ptr with a custom fclose deleter.",
                            "Socket descriptors are wrapped with a close deleter.",
                            "Factory functions return unique_ptr to transfer ownership to the caller.",
                            "Polymorphic object hierarchies use unique_ptr for exclusive ownership.",
                            "PIMPL idiom uses unique_ptr to hide implementation details.",
                            "Database connections are wrapped with a custom disconnect deleter."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::unique_ptr - https://en.cppreference.com/w/cpp/memory/unique_ptr",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [unique.ptr]",
                            "Microsoft Learn — unique_ptr Class - https://learn.microsoft.com/en-us/cpp/standard-library/unique-ptr-class",
                            "cplusplus.com — std::unique_ptr - https://cplusplus.com/reference/memory/unique_ptr/",
                            "C++ Core Guidelines — R.20 to R.23 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::shared_ptr",
                definitions: [
                    "Core Definition: std::shared_ptr is a smart pointer that shares ownership of a dynamically allocated object among multiple shared_ptr instances, deleting the object when the last owner is destroyed.",
                    "Technical Definition: std::shared_ptr<T> is a class template defined in <memory> that stores a pointer to an object of type T and a pointer to a control block containing a reference count and deleter, incrementing the count on copy and decrementing on destruction, deleting the object when the count reaches zero, as specified in [util.smartptr.shared] of the C++ standard.",
                    "Beginner-Friendly Explanation: A shared_ptr is like a shared key to a storage locker — many people can hold a copy of the key, and the locker is emptied only when the last key holder is gone."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::shared_ptr",
                                    code: `#include <memory>

std::shared_ptr<T> p = std::make_shared<T>(args);
std::shared_ptr<T> q = p;       // shares ownership

long count = p.use_count();     // number of owners
p.reset();                       // releases ownership`,
                                    explanations: [
                                        "std::make_shared<T>(args) constructs T and returns a shared_ptr.",
                                        "Copying a shared_ptr increments the reference count.",
                                        "use_count() returns the number of shared owners.",
                                        "reset() decrements the count and releases ownership."
                                    ]
                                },
                                {
                                    description: "Sharing ownership across functions",
                                    code: `void consume(std::shared_ptr<T> p) {
    // p shares ownership with the caller
}

auto p = std::make_shared<T>();
consume(p);  // count is now 2 during the call`,
                                    explanations: [
                                        "Passing by value increments the count.",
                                        "During the call, two shared_ptrs own the object.",
                                        "When consume returns, its copy is destroyed.",
                                        "The count returns to 1."
                                    ]
                                },
                                {
                                    description: "Custom deleter",
                                    code: `auto deleter = [](T* p) { /* custom cleanup */ delete p; };
std::shared_ptr<T> p(new T, deleter);`,
                                    explanations: [
                                        "The deleter is stored in the control block.",
                                        "It is called when the last owner is destroyed.",
                                        "The deleter type is not part of shared_ptr's type.",
                                        "This allows type-erased cleanup."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Shared ownership with reference counting",
                                codeExamples: [
                                    {
                                        description: "shared.cpp — observing reference count",
                                        code: `#include <iostream>
#include <memory>

class Resource {
public:
    Resource() { std::cout << "acquired\\n"; }
    ~Resource() { std::cout << "released\\n"; }
};

int main() {
    auto p = std::make_shared<Resource>();
    std::cout << "count=" << p.use_count() << '\\n';
    {
        auto q = p;
        std::cout << "count=" << p.use_count() << '\\n';
    }
    std::cout << "count=" << p.use_count() << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "make_shared creates a Resource with count 1.",
                                            "Copying p into q increments the count to 2.",
                                            "q goes out of scope, decrementing back to 1.",
                                            "When p is destroyed, the count reaches 0 and Resource is deleted."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `acquired
count=1
count=2
count=1
released`,
                                    explanations: [
                                        "'acquired' prints on construction.",
                                        "The count starts at 1.",
                                        "Copying to q raises it to 2.",
                                        "q's destruction lowers it to 1.",
                                        "'released' prints when p is destroyed."
                                    ]
                                },
                                explanations: [
                                    "This shows reference counting in action.",
                                    "The object lives as long as at least one shared_ptr owns it.",
                                    "Cleanup is automatic and deterministic."
                                ]
                            },
                            {
                                description: "Polymorphism with shared_ptr",
                                codeExamples: [
                                    {
                                        description: "shared_poly.cpp — shared ownership of polymorphic objects",
                                        code: `#include <iostream>
#include <memory>
#include <vector>

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
};

class Circle : public Shape {
public:
    explicit Circle(double r) : r_(r) {}
    double area() const override { return 3.14159 * r_ * r_; }
private:
    double r_;
};

int main() {
    std::vector<std::shared_ptr<Shape>> shapes;
    shapes.push_back(std::make_shared<Circle>(2.0));
    shapes.push_back(std::make_shared<Circle>(3.0));

    for (const auto& s : shapes) {
        std::cout << s->area() << '\\n';
        std::cout << "count=" << s.use_count() << '\\n';
    }
    return 0;
}`,
                                        explanations: [
                                            "The vector stores shared_ptrs to Shape.",
                                            "make_shared creates Circle objects.",
                                            "Each element shares ownership with the vector.",
                                            "use_count() shows 1 for each (only the vector owns them)."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `12.5664
count=1
28.2743
count=1`,
                                    explanations: [
                                        "The first circle has area 12.5664.",
                                        "The second has area 28.2743.",
                                        "Each shared_ptr has count 1.",
                                        "Virtual dispatch works as expected."
                                    ]
                                },
                                explanations: [
                                    "shared_ptr supports polymorphic containers.",
                                    "The virtual destructor ensures safe deletion.",
                                    "Reference counting is per-object."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Shared configuration objects are held by shared_ptr across components.",
                            "Caches store shared_ptr to keep entries alive while in use.",
                            "Observer patterns use shared_ptr for shared observer lists.",
                            "Graph nodes use shared_ptr for shared edges.",
                            "Thread pools share work items via shared_ptr.",
                            "std::enable_shared_from_this is used in asynchronous callbacks."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::shared_ptr - https://en.cppreference.com/w/cpp/memory/shared_ptr",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [util.smartptr.shared]",
                            "Microsoft Learn — shared_ptr Class - https://learn.microsoft.com/en-us/cpp/standard-library/shared-ptr-class",
                            "cplusplus.com — std::shared_ptr - https://cplusplus.com/reference/memory/shared_ptr/",
                            "C++ Core Guidelines — R.20 to R.23 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::weak_ptr",
                definitions: [
                    "Core Definition: std::weak_ptr is a smart pointer that holds a non-owning reference to an object managed by std::shared_ptr, used to break reference cycles and observe objects without affecting their lifetime.",
                    "Technical Definition: std::weak_ptr<T> is a class template defined in <memory> that stores a weak reference to an object managed by a shared_ptr's control block, does not increment the strong reference count, and can be converted to a shared_ptr via lock(), as specified in [util.smartptr.weak] of the C++ standard.",
                    "Beginner-Friendly Explanation: A weak_ptr is like a window into a shared object — you can look at it, but you do not own it. If everyone else lets go, the object disappears and your window shows nothing."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::weak_ptr",
                                    code: `#include <memory>

std::shared_ptr<T> sp = std::make_shared<T>();
std::weak_ptr<T> wp = sp;       // does not increment count

if (auto locked = wp.lock()) {
    // object still alive, locked is a shared_ptr
} else {
    // object has been destroyed
}`,
                                    explanations: [
                                        "weak_ptr is constructed from a shared_ptr.",
                                        "It does not affect the strong reference count.",
                                        "lock() returns a shared_ptr or nullptr.",
                                        "expired() checks if the object is gone."
                                    ]
                                },
                                {
                                    description: "Checking expiration",
                                    code: `std::weak_ptr<T> wp;
{
    auto sp = std::make_shared<T>();
    wp = sp;
    std::cout << wp.expired() << '\\n'; // 0
}
std::cout << wp.expired() << '\\n'; // 1`,
                                    explanations: [
                                        "wp observes sp without owning it.",
                                        "expired() returns false while sp is alive.",
                                        "After sp is destroyed, expired() returns true.",
                                        "lock() would return nullptr."
                                    ]
                                },
                                {
                                    description: "Breaking a cycle with weak_ptr",
                                    code: `struct Node {
    std::shared_ptr<Node> next;
    std::weak_ptr<Node> prev; // breaks the cycle
};`,
                                    explanations: [
                                        "next is a strong reference.",
                                        "prev is a weak reference.",
                                        "Without weak_ptr, the two nodes would keep each other alive.",
                                        "With weak_ptr, the cycle is broken."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Observing a shared object with weak_ptr",
                                codeExamples: [
                                    {
                                        description: "weak.cpp — lock and expired",
                                        code: `#include <iostream>
#include <memory>

int main() {
    std::weak_ptr<int> wp;
    {
        auto sp = std::make_shared<int>(42);
        wp = sp;
        std::cout << "expired: " << wp.expired() << '\\n';
        if (auto locked = wp.lock()) {
            std::cout << "value: " << *locked << '\\n';
        }
    }
    std::cout << "expired: " << wp.expired() << '\\n';
    if (auto locked = wp.lock()) {
        std::cout << "value: " << *locked << '\\n';
    } else {
        std::cout << "object gone\\n";
    }
    return 0;
}`,
                                        explanations: [
                                            "wp observes the shared int without owning it.",
                                            "Inside the block, expired() is false and lock() succeeds.",
                                            "After the block, sp is destroyed.",
                                            "Outside, expired() is true and lock() returns nullptr."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `expired: 0
value: 42
expired: 1
object gone`,
                                    explanations: [
                                        "expired: 0 means the object is alive.",
                                        "value: 42 confirms lock() succeeded.",
                                        "expired: 1 means the object is gone.",
                                        "'object gone' is printed when lock() fails."
                                    ]
                                },
                                explanations: [
                                    "weak_ptr provides safe observation without ownership.",
                                    "lock() is the only way to access the object.",
                                    "This prevents dangling pointer access."
                                ]
                            },
                            {
                                description: "Breaking a reference cycle with weak_ptr",
                                codeExamples: [
                                    {
                                        description: "cycle.cpp — parent-child with weak back-reference",
                                        code: `#include <iostream>
#include <memory>
#include <string>

struct Child;

struct Parent {
    std::string name;
    std::shared_ptr<Child> child;
    ~Parent() { std::cout << "Parent " << name << " destroyed\\n"; }
};

struct Child {
    std::string name;
    std::weak_ptr<Parent> parent; // weak to break cycle
    ~Child() { std::cout << "Child " << name << " destroyed\\n"; }
};

int main() {
    auto p = std::make_shared<Parent>();
    p->name = "Alice";
    auto c = std::make_shared<Child>();
    c->name = "Bob";
    p->child = c;
    c->parent = p;

    std::cout << "Parent use_count: " << p.use_count() << '\\n';
    std::cout << "Child use_count: " << c.use_count() << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "Parent holds a shared_ptr to Child.",
                                            "Child holds a weak_ptr back to Parent.",
                                            "The weak_ptr does not increase Parent's count.",
                                            "Both objects are destroyed when main ends."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Parent use_count: 1
Child use_count: 2
Child Bob destroyed
Parent Alice destroyed`,
                                    explanations: [
                                        "Parent's count is 1 (only p owns it; weak_ptr does not count).",
                                        "Child's count is 2 (c and p->child).",
                                        "Child is destroyed first (Bob), then Parent (Alice).",
                                        "No leak occurs because the cycle is broken."
                                    ]
                                },
                                explanations: [
                                    "weak_ptr is essential for breaking cycles.",
                                    "Without it, Parent and Child would keep each other alive.",
                                    "This pattern is common in trees and graphs."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Observer patterns use weak_ptr to avoid keeping observers alive.",
                            "Caches use weak_ptr to allow entries to expire when unused.",
                            "Trees and graphs use weak_ptr for back-references to parents.",
                            "Asynchronous callbacks use weak_ptr to check if the target still exists.",
                            "Event systems use weak_ptr to track listeners without owning them.",
                            "std::enable_shared_from_this combined with weak_ptr is used in cyclic structures."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::weak_ptr - https://en.cppreference.com/w/cpp/memory/weak_ptr",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [util.smartptr.weak]",
                            "Microsoft Learn — weak_ptr Class - https://learn.microsoft.com/en-us/cpp/standard-library/weak-ptr-class",
                            "cplusplus.com — std::weak_ptr - https://cplusplus.com/reference/memory/weak_ptr/",
                            "C++ Core Guidelines — R.24 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::make_unique",
                definitions: [
                    "Core Definition: std::make_unique is a function template that constructs an object of type T and returns a std::unique_ptr<T> owning it.",
                    "Technical Definition: std::make_unique<T>(args...) is a function template defined in <memory> that perfectly forwards its arguments to the constructor of T, allocates the object with new, and returns a std::unique_ptr<T> with the default deleter, as specified in [unique.ptr.create] of the C++ standard.",
                    "Beginner-Friendly Explanation: make_unique is a convenient factory that builds an object and immediately wraps it in a unique_ptr, so you never have to write new or worry about leaks if construction throws."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::make_unique",
                                    code: `#include <memory>

auto p = std::make_unique<T>(args...);      // single object
auto arr = std::make_unique<T[]>(n);        // array of n elements`,
                                    explanations: [
                                        "make_unique<T>(args) forwards args to T's constructor.",
                                        "The return type is std::unique_ptr<T>.",
                                        "The array form creates a unique_ptr<T[]>.",
                                        "C++14 or later is required for make_unique."
                                    ]
                                },
                                {
                                    description: "Perfect forwarding",
                                    code: `struct Point {
    Point(int x, int y) : x_(x), y_(y) {}
    int x_, y_;
};

auto p = std::make_unique<Point>(3, 4);`,
                                    explanations: [
                                        "3 and 4 are forwarded to Point's constructor.",
                                        "The object is constructed in place.",
                                        "No temporary Point is created.",
                                        "The unique_ptr owns the new Point."
                                    ]
                                },
                                {
                                    description: "Array form",
                                    code: `auto buffer = std::make_unique<char[]>(1024);`,
                                    explanations: [
                                        "Creates an array of 1024 chars.",
                                        "Returns std::unique_ptr<char[]>.",
                                        "Value-initializes the elements (zero for char).",
                                        "The array is deleted with delete[] when destroyed."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic make_unique usage",
                                codeExamples: [
                                    {
                                        description: "make_unique.cpp — constructing objects safely",
                                        code: `#include <iostream>
#include <memory>
#include <string>

struct Person {
    Person(std::string n, int a) : name(std::move(n)), age(a) {
        std::cout << "Person constructed\\n";
    }
    ~Person() { std::cout << "Person destroyed\\n"; }
    std::string name;
    int age;
};

int main() {
    auto p = std::make_unique<Person>("Alice", 30);
    std::cout << p->name << ' ' << p->age << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "make_unique forwards 'Alice' and 30 to Person's constructor.",
                                            "The Person is constructed on the heap.",
                                            "p->name and p->age access the members.",
                                            "At the end of main, p is destroyed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Person constructed
Alice 30
Person destroyed`,
                                    explanations: [
                                        "'Person constructed' prints during make_unique.",
                                        "The member values are printed.",
                                        "'Person destroyed' prints at scope exit.",
                                        "Cleanup is automatic."
                                    ]
                                },
                                explanations: [
                                    "make_unique combines allocation and construction.",
                                    "No explicit new or delete is needed.",
                                    "The code is concise and exception-safe."
                                ]
                            },
                            {
                                description: "make_unique in a container",
                                codeExamples: [
                                    {
                                        description: "container.cpp — vector of unique_ptrs",
                                        code: `#include <iostream>
#include <memory>
#include <vector>
#include <string>

struct Task {
    std::string name;
    explicit Task(std::string n) : name(std::move(n)) {}
    void run() const { std::cout << "Running " << name << '\\n'; }
};

int main() {
    std::vector<std::unique_ptr<Task>> tasks;
    tasks.push_back(std::make_unique<Task>("compile"));
    tasks.push_back(std::make_unique<Task>("link"));
    tasks.push_back(std::make_unique<Task>("test"));

    for (const auto& t : tasks) {
        t->run();
    }
    return 0;
}`,
                                        explanations: [
                                            "The vector stores unique_ptrs to Task.",
                                            "make_unique creates each Task.",
                                            "push_back moves the unique_ptr into the vector.",
                                            "The range-for calls run() on each."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Running compile
Running link
Running test`,
                                    explanations: [
                                        "Each Task is constructed and stored.",
                                        "The order of execution matches the insertion order.",
                                        "Each unique_ptr owns its Task exclusively.",
                                        "All Tasks are destroyed when the vector is destroyed."
                                    ]
                                },
                                explanations: [
                                    "make_unique is the standard way to create unique_ptrs for containers.",
                                    "It avoids raw new and makes ownership explicit.",
                                    "The vector manages the lifetime of all tasks."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Factory functions return make_unique to transfer ownership.",
                            "Containers of polymorphic objects use make_unique for each element.",
                            "PIMPL idiom uses make_unique to create the implementation object.",
                            "Resource wrappers use make_unique for heap-allocated state.",
                            "Test fixtures use make_unique for test objects.",
                            "Graph and tree nodes use make_unique for child nodes."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::make_unique - https://en.cppreference.com/w/cpp/memory/unique_ptr/make_unique",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [unique.ptr.create]",
                            "Microsoft Learn — make_unique - https://learn.microsoft.com/en-us/cpp/standard-library/memory-functions",
                            "cplusplus.com — std::make_unique - https://cplusplus.com/reference/memory/make_unique/",
                            "C++ Core Guidelines — R.22 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::make_shared",
                definitions: [
                    "Core Definition: std::make_shared is a function template that constructs an object of type T and returns a std::shared_ptr<T> owning it, allocating the object and control block in a single allocation.",
                    "Technical Definition: std::make_shared<T>(args...) is a function template defined in <memory> that perfectly forwards its arguments to the constructor of T, allocates the object and the shared_ptr control block in a single block of memory, and returns a std::shared_ptr<T>, as specified in [util.smartptr.shared.create] of the C++ standard.",
                    "Beginner-Friendly Explanation: make_shared is like make_unique but for shared_ptr — it builds the object and its reference-counting bookkeeping together in one step, which is faster and safer."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::make_shared",
                                    code: `#include <memory>

auto p = std::make_shared<T>(args...);      // single object
auto arr = std::make_shared<T[]>(n);        // C++20 array form`,
                                    explanations: [
                                        "make_shared<T>(args) forwards args to T's constructor.",
                                        "The return type is std::shared_ptr<T>.",
                                        "The array form is C++20 and returns std::shared_ptr<T[]>.",
                                        "C++11 or later is required."
                                    ]
                                },
                                {
                                    description: "Perfect forwarding",
                                    code: `struct Point {
    Point(int x, int y) : x_(x), y_(y) {}
    int x_, y_;
};

auto p = std::make_shared<Point>(3, 4);`,
                                    explanations: [
                                        "3 and 4 are forwarded to Point's constructor.",
                                        "The object and control block are allocated together.",
                                        "No temporary Point is created.",
                                        "The shared_ptr owns the new Point."
                                    ]
                                },
                                {
                                    description: "Sharing with make_shared",
                                    code: `auto p = std::make_shared<T>();
auto q = p;                  // shares ownership
std::cout << p.use_count();  // 2`,
                                    explanations: [
                                        "make_shared creates the object with count 1.",
                                        "Copying to q increments to 2.",
                                        "Both p and q share ownership.",
                                        "The object is deleted when both are gone."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic make_shared usage",
                                codeExamples: [
                                    {
                                        description: "make_shared.cpp — constructing shared objects safely",
                                        code: `#include <iostream>
#include <memory>
#include <string>

struct Person {
    Person(std::string n, int a) : name(std::move(n)), age(a) {
        std::cout << "Person constructed\\n";
    }
    ~Person() { std::cout << "Person destroyed\\n"; }
    std::string name;
    int age;
};

int main() {
    auto p = std::make_shared<Person>("Alice", 30);
    auto q = p;
    std::cout << p->name << ' ' << p->age << '\\n';
    std::cout << "count=" << p.use_count() << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "make_shared constructs Person and the control block together.",
                                            "q shares ownership with p.",
                                            "use_count() shows 2.",
                                            "Both p and q are destroyed at the end of main."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Person constructed
Alice 30
count=2
Person destroyed`,
                                    explanations: [
                                        "'Person constructed' prints during make_shared.",
                                        "The member values are printed.",
                                        "count=2 confirms shared ownership.",
                                        "'Person destroyed' prints once when the last owner is gone."
                                    ]
                                },
                                explanations: [
                                    "make_shared is the preferred way to create shared_ptrs.",
                                    "It is exception-safe and efficient.",
                                    "Ownership is shared cleanly."
                                ]
                            },
                            {
                                description: "make_shared in a container",
                                codeExamples: [
                                    {
                                        description: "shared_container.cpp — vector of shared_ptrs",
                                        code: `#include <iostream>
#include <memory>
#include <vector>
#include <string>

struct Task {
    std::string name;
    explicit Task(std::string n) : name(std::move(n)) {}
    void run() const { std::cout << "Running " << name << '\\n'; }
};

int main() {
    std::vector<std::shared_ptr<Task>> tasks;
    tasks.push_back(std::make_shared<Task>("compile"));
    tasks.push_back(std::make_shared<Task>("link"));
    tasks.push_back(std::make_shared<Task>("test"));

    for (const auto& t : tasks) {
        t->run();
    }
    return 0;
}`,
                                        explanations: [
                                            "The vector stores shared_ptrs to Task.",
                                            "make_shared creates each Task.",
                                            "push_back copies the shared_ptr, incrementing the count.",
                                            "The range-for calls run() on each."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Running compile
Running link
Running test`,
                                    explanations: [
                                        "Each Task is constructed and stored.",
                                        "The order matches insertion.",
                                        "Each shared_ptr owns its Task.",
                                        "All Tasks are destroyed when the vector is destroyed."
                                    ]
                                },
                                explanations: [
                                    "make_shared is ideal for shared ownership in containers.",
                                    "It avoids raw new and makes ownership explicit.",
                                    "The vector manages the lifetime of all tasks."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Shared caches use make_shared to create entries.",
                            "Observer patterns use make_shared for shared observers.",
                            "Graph nodes use make_shared for shared nodes.",
                            "Thread pools use make_shared for shared work items.",
                            "std::enable_shared_from_this objects are created with make_shared.",
                            "Configuration objects shared across components use make_shared."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::make_shared - https://en.cppreference.com/w/cpp/memory/shared_ptr/make_shared",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [util.smartptr.shared.create]",
                            "Microsoft Learn — make_shared - https://learn.microsoft.com/en-us/cpp/standard-library/memory-functions",
                            "cplusplus.com — std::make_shared - https://cplusplus.com/reference/memory/make_shared/",
                            "C++ Core Guidelines — R.22 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            }
        ]
    }
]