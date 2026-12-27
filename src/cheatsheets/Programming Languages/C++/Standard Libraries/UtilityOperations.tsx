import { type Components } from "../../../../components/Documentation"

export const CPPUtilityOperations: Components[] = [
    {
        title: "C++ Utility Operations",
        definitions: [
            "Core Definition: C++ utility operations are standard library functions that manipulate value categories, transfer resources, exchange state, and provide const access, forming the foundation of modern C++ move semantics and generic programming.",
            "Technical Definition: Utility operations in C++ are function templates and helpers defined primarily in <utility> — std::move, std::forward, std::swap, std::exchange, and std::as_const — that manipulate value categories, perform efficient state transfer, and provide const-qualified access, as specified in [utility.arg.requirements], [utility.swap], and [utility.exchange] of the C++ standard.",
            "Beginner-Friendly Explanation: Utility operations are like tools that help you move, swap, or borrow values efficiently — they let you transfer ownership without copying, exchange two values safely, and treat objects as read-only when needed."
        ],
        lists: [
            {
                title: "std::move",
                definitions: [
                    "Core Definition: std::move is a function template that casts an lvalue to an rvalue reference, enabling move semantics.",
                    "Technical Definition: std::move is a function template defined in <utility> that returns static_cast<std::remove_reference_t<T>&&>(t), converting its argument to an xvalue so that move constructors or move assignment operators can be selected, as specified in [forward] of the C++ standard.",
                    "Beginner-Friendly Explanation: std::move is like telling the compiler 'I am done with this object, feel free to take its resources.' It does not actually move anything; it just enables the move."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::move",
                                    code: `#include <utility>

T source;
T dest = std::move(source);       // move construction
dest = std::move(source);         // move assignment
f(std::move(source));             // pass by move`,
                                    explanations: [
                                        "std::move(source) casts source to an rvalue reference.",
                                        "T dest = std::move(source) invokes the move constructor.",
                                        "dest = std::move(source) invokes move assignment.",
                                        "After the move, source is in a valid but unspecified state."
                                    ]
                                },
                                {
                                    description: "Move into a container",
                                    code: `std::vector<std::string> v;
std::string s = "hello";
v.push_back(std::move(s));        // s is moved, not copied`,
                                    explanations: [
                                        "std::move(s) enables the move overload of push_back.",
                                        "The string's buffer is transferred to the vector.",
                                        "s becomes empty or unspecified.",
                                        "This avoids a deep copy of the string."
                                    ]
                                },
                                {
                                    description: "std::move does not move by itself",
                                    code: `std::string a = "hello";
std::string b = std::move(a);     // b takes a's buffer
// a is now in a valid but unspecified state
std::cout << a.size() << '\\n';   // usually 0, but not guaranteed`,
                                    explanations: [
                                        "std::move is just a cast; the actual move happens in the constructor.",
                                        "The moved-from object is valid but unspecified.",
                                        "Do not rely on its contents after the move.",
                                        "It can be reassigned or destroyed safely."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Moving a string into a vector",
                                codeExamples: [
                                    {
                                        description: "move.cpp — move vs copy",
                                        code: `#include <iostream>
#include <string>
#include <vector>
#include <utility>

int main() {
    std::vector<std::string> v;

    std::string s1 = "short";
    v.push_back(s1);                  // copy
    std::cout << "after copy, s1=" << s1 << '\\n';

    std::string s2 = "a much longer string that would be expensive to copy";
    v.push_back(std::move(s2));       // move
    std::cout << "after move, s2.size()=" << s2.size() << '\\n';

    for (const auto& s : v) {
        std::cout << s << '\\n';
    }
    return 0;
}`,
                                        explanations: [
                                            "v.push_back(s1) copies s1 into the vector.",
                                            "s1 remains unchanged after the copy.",
                                            "v.push_back(std::move(s2)) moves s2's buffer.",
                                            "s2 is left empty or unspecified.",
                                            "The vector contains both strings."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `after copy, s1=short
after move, s2.size()=0
short
a much longer string that would be expensive to copy`,
                                    explanations: [
                                        "After copy, s1 still holds 'short'.",
                                        "After move, s2.size() is typically 0.",
                                        "Both strings are in the vector.",
                                        "The move avoided copying the long string's buffer."
                                    ]
                                },
                                explanations: [
                                    "This shows the difference between copy and move.",
                                    "Moving transfers the internal buffer pointer.",
                                    "The moved-from string is valid but empty.",
                                    "The vector owns both strings."
                                ]
                            },
                            {
                                description: "Move constructor and move assignment",
                                codeExamples: [
                                    {
                                        description: "move_ctor.cpp — custom move operations",
                                        code: `#include <iostream>
#include <utility>
#include <cstring>

class Buffer {
public:
    explicit Buffer(std::size_t n) : size_(n), data_(new char[n]) {
        std::cout << "alloc " << n << '\\n';
    }
    ~Buffer() { delete[] data_; }

    Buffer(const Buffer& other) : size_(other.size_), data_(new char[other.size_]) {
        std::memcpy(data_, other.data_, size_);
        std::cout << "copy\\n";
    }
    Buffer(Buffer&& other) noexcept : size_(other.size_), data_(other.data_) {
        other.size_ = 0;
        other.data_ = nullptr;
        std::cout << "move\\n";
    }
    Buffer& operator=(Buffer&& other) noexcept {
        if (this != &other) {
            delete[] data_;
            size_ = other.size_;
            data_ = other.data_;
            other.size_ = 0;
            other.data_ = nullptr;
        }
        std::cout << "move assign\\n";
        return *this;
    }

private:
    std::size_t size_;
    char* data_;
};

int main() {
    Buffer a(1024);
    Buffer b = std::move(a);     // move construction
    Buffer c(512);
    c = std::move(b);            // move assignment
    return 0;
}`,
                                        explanations: [
                                            "Buffer allocates a char array on the heap.",
                                            "The copy constructor duplicates the buffer.",
                                            "The move constructor steals the pointer and nulls the source.",
                                            "main() demonstrates move construction and move assignment."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `alloc 1024
move
alloc 512
move assign`,
                                    explanations: [
                                        "a allocates 1024 bytes.",
                                        "b = std::move(a) invokes the move constructor.",
                                        "c allocates 512 bytes.",
                                        "c = std::move(b) invokes move assignment.",
                                        "No copies occur, only pointer transfers."
                                    ]
                                },
                                explanations: [
                                    "This shows how move semantics transfer ownership of heap memory.",
                                    "The moved-from object is left safe to destroy.",
                                    "Move operations are marked noexcept for efficiency."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "std::vector reallocation moves elements instead of copying them.",
                            "std::unique_ptr transfer uses move semantics.",
                            "std::thread's constructor moves its callable and arguments.",
                            "std::function moves captured state when possible.",
                            "Factory functions return objects by value, relying on move or elision.",
                            "Sorting algorithms move elements to minimize copies."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::move - https://en.cppreference.com/w/cpp/utility/move",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [forward]",
                            "Microsoft Learn — std::move - https://learn.microsoft.com/en-us/cpp/standard-library/utility-functions",
                            "cplusplus.com — std::move - https://cplusplus.com/reference/utility/move/",
                            "C++ Core Guidelines — ES.56 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::forward",
                definitions: [
                    "Core Definition: std::forward is a function template that preserves the value category of an argument during perfect forwarding.",
                    "Technical Definition: std::forward<T> is a function template defined in <utility> that conditionally casts its argument to an rvalue reference if T is a non-reference type or an rvalue reference, and to an lvalue reference otherwise, enabling perfect forwarding of arguments through wrapper functions, as specified in [forward] of the C++ standard.",
                    "Beginner-Friendly Explanation: std::forward is like a relay baton pass — it hands the argument to the next function with exactly the same lvalue/rvalue status it had when it arrived."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::forward",
                                    code: `#include <utility>

template <typename T>
void wrapper(T&& arg) {
    target(std::forward<T>(arg));
}`,
                                    explanations: [
                                        "T&& in a template context is a forwarding reference.",
                                        "std::forward<T>(arg) preserves the value category.",
                                        "If the caller passed an lvalue, arg is forwarded as an lvalue.",
                                        "If the caller passed an rvalue, arg is forwarded as an rvalue."
                                    ]
                                },
                                {
                                    description: "Variadic perfect forwarding",
                                    code: `template <typename... Args>
auto make(Args&&... args) {
    return T(std::forward<Args>(args)...);
}`,
                                    explanations: [
                                        "Args&&... is a parameter pack of forwarding references.",
                                        "std::forward<Args>(args)... forwards each argument.",
                                        "Each argument retains its original value category.",
                                        "This is the basis of std::make_unique and emplace_back."
                                    ]
                                },
                                {
                                    description: "Forwarding in a factory function",
                                    code: `template <typename T, typename... Args>
std::unique_ptr<T> create(Args&&... args) {
    return std::unique_ptr<T>(new T(std::forward<Args>(args)...));
}`,
                                    explanations: [
                                        "create forwards all arguments to T's constructor.",
                                        "Lvalues are copied, rvalues are moved.",
                                        "This matches the behavior of std::make_unique.",
                                        "Perfect forwarding avoids extra copies."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Perfect forwarding in a wrapper function",
                                codeExamples: [
                                    {
                                        description: "forward.cpp — forwarding lvalues and rvalues",
                                        code: `#include <iostream>
#include <utility>
#include <string>

void target(const std::string& s) {
    std::cout << "lvalue overload: " << s << '\\n';
}

void target(std::string&& s) {
    std::cout << "rvalue overload: " << s << '\\n';
}

template <typename T>
void wrapper(T&& arg) {
    target(std::forward<T>(arg));
}

int main() {
    std::string s = "hello";
    wrapper(s);                  // lvalue
    wrapper(std::string("world")); // rvalue
    return 0;
}`,
                                        explanations: [
                                            "target has lvalue and rvalue overloads.",
                                            "wrapper takes a forwarding reference.",
                                            "std::forward preserves the value category.",
                                            "main() calls wrapper with an lvalue and an rvalue."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `lvalue overload: hello
rvalue overload: world`,
                                    explanations: [
                                        "wrapper(s) forwards s as an lvalue.",
                                        "wrapper(std::string(\"world\")) forwards as an rvalue.",
                                        "The correct target overload is selected each time.",
                                        "Perfect forwarding preserves the category."
                                    ]
                                },
                                explanations: [
                                    "This is the classic perfect forwarding example.",
                                    "Without std::forward, the rvalue would be treated as an lvalue.",
                                    "The forwarding reference T&& deduces the correct type.",
                                    "std::forward restores the original category."
                                ]
                            },
                            {
                                description: "Variadic perfect forwarding in a factory",
                                codeExamples: [
                                    {
                                        description: "factory.cpp — forwarding multiple arguments",
                                        code: `#include <iostream>
#include <memory>
#include <string>
#include <utility>

struct Widget {
    Widget(int id, std::string name) : id_(id), name_(std::move(name)) {
        std::cout << "Widget(" << id_ << ", " << name_ << ")\\n";
    }
    int id_;
    std::string name_;
};

template <typename T, typename... Args>
std::unique_ptr<T> create(Args&&... args) {
    return std::unique_ptr<T>(new T(std::forward<Args>(args)...));
}

int main() {
    auto w1 = create<Widget>(1, "alpha");
    std::string name = "beta";
    auto w2 = create<Widget>(2, name);        // copies name
    auto w3 = create<Widget>(3, std::move(name)); // moves name
    return 0;
}`,
                                        explanations: [
                                            "create forwards all arguments to Widget's constructor.",
                                            "w1 passes an int and a string literal.",
                                            "w2 passes an lvalue string, which is copied.",
                                            "w3 passes an rvalue string, which is moved."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Widget(1, alpha)
Widget(2, beta)
Widget(3, beta)`,
                                    explanations: [
                                        "All three widgets are constructed.",
                                        "w2 copies 'beta' because name is an lvalue.",
                                        "w3 moves 'beta' because std::move makes it an rvalue.",
                                        "The output is the same; the difference is in copies."
                                    ]
                                },
                                explanations: [
                                    "Perfect forwarding preserves the value category of each argument.",
                                    "This is how std::make_unique and emplace_back work.",
                                    "It avoids unnecessary copies in generic code."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "std::make_unique and std::make_shared forward arguments to constructors.",
                            "std::vector::emplace_back forwards arguments to construct elements in place.",
                            "std::thread forwards its callable and arguments to the thread function.",
                            "std::function forwards arguments to the stored callable.",
                            "std::optional::emplace forwards arguments to construct the contained value.",
                            "Generic wrappers and decorators use perfect forwarding to preserve behavior."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::forward - https://en.cppreference.com/w/cpp/utility/forward",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [forward]",
                            "Microsoft Learn — std::forward - https://learn.microsoft.com/en-us/cpp/standard-library/utility-functions",
                            "cplusplus.com — std::forward - https://cplusplus.com/reference/utility/forward/",
                            "C++ Core Guidelines — F.19 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::swap",
                definitions: [
                    "Core Definition: std::swap is a function template that exchanges the values of two objects.",
                    "Technical Definition: std::swap is a function template defined in <utility> that exchanges the values of two objects a and b by moving a to a temporary, moving b to a, and moving the temporary to b, with specializations for arrays and standard containers, as specified in [utility.swap] of the C++ standard.",
                    "Beginner-Friendly Explanation: std::swap is like swapping two boxes — you put one aside, move the second into the first's place, and then put the first into the second's place."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::swap",
                                    code: `#include <utility>

T a, b;
std::swap(a, b);          // exchanges a and b
using std::swap;
swap(a, b);               // ADL-friendly form`,
                                    explanations: [
                                        "std::swap(a, b) exchanges the values.",
                                        "The using std::swap; swap(a, b); form enables ADL.",
                                        "This allows user-defined swap overloads to be found.",
                                        "The generic version uses move semantics."
                                    ]
                                },
                                {
                                    description: "Specialization for arrays",
                                    code: `int a[3] = {1, 2, 3};
int b[3] = {4, 5, 6};
std::swap(a, b);          // swaps all elements`,
                                    explanations: [
                                        "std::swap has an overload for arrays.",
                                        "It swaps each element individually.",
                                        "Both arrays must have the same type and size.",
                                        "The overload is defined in <utility>."
                                    ]
                                },
                                {
                                    description: "User-defined swap via ADL",
                                    code: `namespace my {
    struct S { int x; };
    void swap(S& a, S& b) noexcept {
        std::swap(a.x, b.x);
    }
}

my::S a{1}, b{2};
using std::swap;
swap(a, b);               // calls my::swap via ADL`,
                                    explanations: [
                                        "The user-defined swap is found via ADL.",
                                        "using std::swap brings the generic version into scope.",
                                        "The more specialized my::swap is preferred.",
                                        "This is the standard customization pattern."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic swap of fundamental types",
                                codeExamples: [
                                    {
                                        description: "swap.cpp — swapping ints and strings",
                                        code: `#include <iostream>
#include <utility>
#include <string>

int main() {
    int a = 1, b = 2;
    std::swap(a, b);
    std::cout << "a=" << a << " b=" << b << '\\n';

    std::string s1 = "hello", s2 = "world";
    std::swap(s1, s2);
    std::cout << "s1=" << s1 << " s2=" << s2 << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "std::swap(a, b) exchanges the ints.",
                                            "std::swap(s1, s2) exchanges the strings.",
                                            "For strings, swap exchanges internal pointers, not characters.",
                                            "The output confirms the exchanges."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `a=2 b=1
s1=world s2=hello`,
                                    explanations: [
                                        "a and b are exchanged: a=2, b=1.",
                                        "s1 and s2 are exchanged: s1=world, s2=hello.",
                                        "The string swap is O(1) because it swaps pointers.",
                                        "This is efficient and exception-safe."
                                    ]
                                },
                                explanations: [
                                    "std::swap works for any move-constructible type.",
                                    "For standard containers, it is optimized to swap internal pointers.",
                                    "This makes it very efficient."
                                ]
                            },
                            {
                                description: "Copy-and-swap idiom for exception safety",
                                codeExamples: [
                                    {
                                        description: "copy_swap.cpp — strong exception safety",
                                        code: `#include <iostream>
#include <utility>
#include <string>

class Widget {
public:
    Widget(std::string name) : name_(std::move(name)) {}
    Widget(const Widget& other) : name_(other.name_) {
        std::cout << "copy\\n";
    }
    Widget(Widget&& other) noexcept : name_(std::move(other.name_)) {
        std::cout << "move\\n";
    }
    Widget& operator=(Widget other) {  // by value
        swap(other);
        return *this;
    }
    void swap(Widget& other) noexcept {
        using std::swap;
        swap(name_, other.name_);
    }
    void print() const { std::cout << name_ << '\\n'; }
private:
    std::string name_;
};

int main() {
    Widget a("alpha");
    Widget b("beta");
    a = b;                    // copy-and-swap
    a.print();
    a = std::move(b);         // move-and-swap
    a.print();
    return 0;
}`,
                                        explanations: [
                                            "operator= takes its argument by value.",
                                            "The argument is copy-constructed or move-constructed.",
                                            "swap exchanges the current state with the copy.",
                                            "The old state is destroyed when the argument goes out of scope."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `copy
alpha
move
beta`,
                                    explanations: [
                                        "a = b triggers a copy into the parameter, then swap.",
                                        "a.print() shows 'alpha' (the copied value).",
                                        "a = std::move(b) triggers a move into the parameter, then swap.",
                                        "a.print() shows 'beta' (the moved value).",
                                        "The copy-and-swap idiom provides strong exception safety."
                                    ]
                                },
                                explanations: [
                                    "Copy-and-swap centralizes assignment logic in the copy/move constructor and swap.",
                                    "It provides strong exception safety.",
                                    "It avoids code duplication between copy and move assignment."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "std::sort uses swap to reorder elements.",
                            "std::vector::swap exchanges the internal buffers of two vectors in O(1).",
                            "std::string::swap exchanges the internal buffers.",
                            "Copy-and-swap idiom is used in assignment operators.",
                            "std::unique_ptr::swap exchanges ownership.",
                            "std::shared_ptr::swap exchanges shared ownership."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::swap - https://en.cppreference.com/w/cpp/algorithm/swap",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [utility.swap]",
                            "Microsoft Learn — swap - https://learn.microsoft.com/en-us/cpp/standard-library/utility-functions",
                            "cplusplus.com — std::swap - https://cplusplus.com/reference/utility/swap/",
                            "C++ Core Guidelines — C.83 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::exchange",
                definitions: [
                    "Core Definition: std::exchange replaces the value of an object with a new value and returns the old value.",
                    "Technical Definition: std::exchange is a function template defined in <utility> that assigns new_value to obj and returns the previous value of obj, implemented as a move-based operation, as specified in [utility.exchange] of the C++ standard.",
                    "Beginner-Friendly Explanation: std::exchange is like a swap where one side is a new value — you hand over the old value and put the new one in its place."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::exchange",
                                    code: `#include <utility>

T old = std::exchange(obj, new_value);`,
                                    explanations: [
                                        "std::exchange(obj, new_value) assigns new_value to obj.",
                                        "It returns the previous value of obj.",
                                        "The old value is moved out before the assignment.",
                                        "obj is left holding new_value."
                                    ]
                                },
                                {
                                    description: "Using exchange in a move constructor",
                                    code: `class Buffer {
public:
    Buffer(Buffer&& other) noexcept
        : data_(std::exchange(other.data_, nullptr)),
          size_(std::exchange(other.size_, 0)) {}
private:
    char* data_ = nullptr;
    std::size_t size_ = 0;
};`,
                                    explanations: [
                                        "std::exchange takes other.data_ and sets it to nullptr.",
                                        "The old pointer is used to initialize data_.",
                                        "Same for size_: old value used, other set to 0.",
                                        "This is concise and exception-safe."
                                    ]
                                },
                                {
                                    description: "Updating a flag",
                                    code: `bool flag = false;
if (std::exchange(flag, true)) {
    // was already true
} else {
    // was false, now true
}`,
                                    explanations: [
                                        "std::exchange(flag, true) sets flag to true.",
                                        "It returns the previous value.",
                                        "This allows checking and updating in one step.",
                                        "Useful for one-time initialization guards."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using exchange in a move constructor",
                                codeExamples: [
                                    {
                                        description: "exchange.cpp — clean move constructor",
                                        code: `#include <iostream>
#include <utility>

class Buffer {
public:
    explicit Buffer(std::size_t n) : size_(n), data_(new char[n]) {}
    ~Buffer() { delete[] data_; }

    Buffer(Buffer&& other) noexcept
        : size_(std::exchange(other.size_, 0)),
          data_(std::exchange(other.data_, nullptr)) {
        std::cout << "moved\\n";
    }

    std::size_t size() const { return size_; }
private:
    std::size_t size_;
    char* data_;
};

int main() {
    Buffer a(1024);
    Buffer b = std::move(a);
    std::cout << "a.size=" << a.size() << " b.size=" << b.size() << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "The move constructor uses std::exchange for both members.",
                                            "other.size_ is set to 0, other.data_ to nullptr.",
                                            "The old values are used to initialize the new object.",
                                            "main() prints the sizes after the move."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `moved
a.size=0 b.size=1024`,
                                    explanations: [
                                        "'moved' prints during move construction.",
                                        "a.size is 0 because size_ was exchanged.",
                                        "b.size is 1024, the original size.",
                                        "The moved-from object is safe to destroy."
                                    ]
                                },
                                explanations: [
                                    "std::exchange simplifies move constructors.",
                                    "It combines the transfer and reset in one expression.",
                                    "This reduces the risk of forgetting to reset a member."
                                ]
                            },
                            {
                                description: "Using exchange to update state",
                                codeExamples: [
                                    {
                                        description: "state.cpp — one-time initialization guard",
                                        code: `#include <iostream>
#include <utility>

class Once {
public:
    void run() {
        if (std::exchange(ran_, true)) {
            std::cout << "already ran\\n";
        } else {
            std::cout << "running\\n";
        }
    }
private:
    bool ran_ = false;
};

int main() {
    Once o;
    o.run();
    o.run();
    o.run();
    return 0;
}`,
                                        explanations: [
                                            "ran_ starts as false.",
                                            "std::exchange(ran_, true) returns false the first time.",
                                            "Subsequent calls return true.",
                                            "The output reflects the state change."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `running
already ran
already ran`,
                                    explanations: [
                                        "The first call exchanges false for true and prints 'running'.",
                                        "The second and third calls exchange true for true and print 'already ran'.",
                                        "The flag is updated in a single expression.",
                                        "This pattern is useful for guards and flags."
                                    ]
                                },
                                explanations: [
                                    "std::exchange enables check-and-set in one step.",
                                    "It avoids a temporary variable.",
                                    "The code is concise and clear."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Move constructors use std::exchange to transfer and reset members.",
                            "Move assignment operators use std::exchange to swap state.",
                            "State machines use std::exchange to transition states.",
                            "One-time initialization guards use std::exchange.",
                            "Resource wrappers use std::exchange to transfer ownership.",
                            "Atomic-like updates use std::exchange for check-and-set."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::exchange - https://en.cppreference.com/w/cpp/utility/exchange",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [utility.exchange]",
                            "Microsoft Learn — std::exchange - https://learn.microsoft.com/en-us/cpp/standard-library/utility-functions",
                            "cplusplus.com — std::exchange - https://cplusplus.com/reference/utility/exchange/",
                            "C++ Core Guidelines — C.64 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::as_const",
                definitions: [
                    "Core Definition: std::as_const is a function template that returns a const reference to its argument, adding const without copying.",
                    "Technical Definition: std::as_const is a function template defined in <utility> that returns static_cast<const T&>(t), providing a const lvalue reference to its argument, as specified in [utility.as.const] of the C++ standard.",
                    "Beginner-Friendly Explanation: std::as_const is like putting a 'do not touch' sign on an object — you get a read-only view without actually copying it."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::as_const",
                                    code: `#include <utility>

T obj;
const T& cref = std::as_const(obj);`,
                                    explanations: [
                                        "std::as_const(obj) returns a const T&.",
                                        "No copy is made.",
                                        "The reference refers to the same object.",
                                        "Modification through cref is not allowed."
                                    ]
                                },
                                {
                                    description: "Forcing const overload in range-for",
                                    code: `std::vector<int> v = {1, 2, 3};
for (const auto& x : std::as_const(v)) {
    // x is const; v cannot be modified
}`,
                                    explanations: [
                                        "std::as_const(v) makes the range const.",
                                        "Each element is bound to a const reference.",
                                        "This prevents accidental modification.",
                                        "It also selects const overloads of begin/end."
                                    ]
                                },
                                {
                                    description: "Selecting const overload",
                                    code: `struct S {
    void f() { std::cout << "non-const\\n"; }
    void f() const { std::cout << "const\\n"; }
};

S s;
s.f();                       // non-const
std::as_const(s).f();        // const`,
                                    explanations: [
                                        "s.f() calls the non-const overload.",
                                        "std::as_const(s).f() calls the const overload.",
                                        "This is useful for testing or explicit dispatch.",
                                        "No copy of s is made."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Preventing modification in a range-for loop",
                                codeExamples: [
                                    {
                                        description: "as_const.cpp — read-only iteration",
                                        code: `#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> v = {1, 2, 3, 4, 5};

    for (const auto& x : std::as_const(v)) {
        std::cout << x << ' ';
    }
    std::cout << '\\n';

    // v is unchanged
    std::cout << "v[0]=" << v[0] << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "std::as_const(v) provides a const view of v.",
                                            "The loop binds each element to a const reference.",
                                            "Modification is not possible inside the loop.",
                                            "v remains unchanged after the loop."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `1 2 3 4 5
v[0]=1`,
                                    explanations: [
                                        "All elements are printed.",
                                        "v[0] is still 1.",
                                        "No modification occurred.",
                                        "std::as_const made the intent explicit."
                                    ]
                                },
                                explanations: [
                                    "std::as_const is useful for read-only iteration.",
                                    "It prevents accidental modification.",
                                    "It also selects const overloads of begin/end."
                                ]
                            },
                            {
                                description: "Selecting const overload explicitly",
                                codeExamples: [
                                    {
                                        description: "overload.cpp — const vs. non-const dispatch",
                                        code: `#include <iostream>
#include <utility>

struct Widget {
    void draw() { std::cout << "non-const draw\\n"; }
    void draw() const { std::cout << "const draw\\n"; }
};

int main() {
    Widget w;
    w.draw();                  // non-const
    std::as_const(w).draw();   // const
    return 0;
}`,
                                        explanations: [
                                            "w.draw() calls the non-const overload.",
                                            "std::as_const(w).draw() calls the const overload.",
                                            "No copy of w is made.",
                                            "The output confirms the dispatch."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `non-const draw
const draw`,
                                    explanations: [
                                        "The first call uses the non-const overload.",
                                        "The second uses the const overload via as_const.",
                                        "This demonstrates explicit const dispatch.",
                                        "It is useful for testing and API clarity."
                                    ]
                                },
                                explanations: [
                                    "std::as_const enables explicit const overload selection.",
                                    "It avoids const_cast and is safer.",
                                    "The intent is clear to readers."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Range-for loops use std::as_const to enforce read-only iteration.",
                            "Testing frameworks use std::as_const to call const overloads.",
                            "API design uses std::as_const to prevent accidental mutation.",
                            "Generic code uses std::as_const to select const overloads.",
                            "Logging and serialization use std::as_const for read-only access.",
                            "Thread-safe read access uses std::as_const to document intent."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::as_const - https://en.cppreference.com/w/cpp/utility/as_const",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [utility.as.const]",
                            "Microsoft Learn — std::as_const - https://learn.microsoft.com/en-us/cpp/standard-library/utility-functions",
                            "cplusplus.com — std::as_const - https://cplusplus.com/reference/utility/as_const/",
                            "C++ Core Guidelines — ES.50 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            }
        ]
    }
]