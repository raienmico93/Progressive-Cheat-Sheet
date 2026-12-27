import { type Components } from "../../../../components/Documentation"

export const CPPUtilityTypes: Components[] = [
    {
        title: "C++ Utility Types",
        definitions: [
            "Core Definition: C++ utility types are standard library class templates that bundle, wrap, or represent values in convenient, type-safe ways, such as pairs, tuples, optionals, variants, and type-erased containers.",
            "Technical Definition: C++ utility types are templates defined primarily in <utility>, <tuple>, <optional>, <variant>, and <any> headers that provide heterogeneous aggregation (std::pair, std::tuple), optional presence (std::optional), tagged unions (std::variant), type-erased storage (std::any), and reference wrapping (std::reference_wrapper), standardized in the C++ standard library.",
            "Beginner-Friendly Explanation: Utility types are like different kinds of containers from a toolbox — a pair holds two things, a tuple holds several, an optional may or may not hold something, a variant holds one of several types, an any holds anything, and a reference_wrapper holds a reference you can copy."
        ],
        lists: [
            {
                title: "std::pair",
                definitions: [
                    "Core Definition: std::pair is a class template that holds exactly two values, possibly of different types, as a single object.",
                    "Technical Definition: std::pair<T1, T2> is a struct template defined in <utility> with public members first and second of types T1 and T2, providing constructors, comparison operators, and swap, as specified in [pairs] of the C++ standard.",
                    "Beginner-Friendly Explanation: A pair is like a two-slot box — one slot for the first thing, one for the second. It is handy for returning two values from a function."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::pair",
                                    code: `#include <utility>

std::pair<T1, T2> p;
std::pair<T1, T2> p{v1, v2};
auto p = std::make_pair(v1, v2);`,
                                    explanations: [
                                        "std::pair<T1, T2> declares a pair of types T1 and T2.",
                                        "Braced initialization sets first and second.",
                                        "std::make_pair deduces the types from the arguments.",
                                        "Members are accessed as p.first and p.second."
                                    ]
                                },
                                {
                                    description: "Accessing and comparing pairs",
                                    code: `auto p = std::make_pair(1, std::string("one"));
std::cout << p.first << ' ' << p.second << '\\n';

auto q = std::make_pair(1, std::string("two"));
if (p < q) { /* lexicographic: compares first, then second */ }`,
                                    explanations: [
                                        "p.first is the int, p.second is the string.",
                                        "Comparison is lexicographic: first, then second.",
                                        "This makes pairs usable as map keys.",
                                        "std::make_pair avoids writing the types."
                                    ]
                                },
                                {
                                    description: "Structured bindings with pair (C++17)",
                                    code: `auto [id, name] = std::make_pair(42, std::string("Alice"));
std::cout << id << ' ' << name << '\\n';`,
                                    explanations: [
                                        "Structured bindings unpack the pair into id and name.",
                                        "id is the first member, name is the second.",
                                        "This is the modern, readable way to use pairs.",
                                        "C++17 or later is required."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Returning two values from a function with std::pair",
                                codeExamples: [
                                    {
                                        description: "pair.cpp — min/max function returning a pair",
                                        code: `#include <iostream>
#include <utility>
#include <vector>

std::pair<int, int> minMax(const std::vector<int>& v) {
    int lo = v[0], hi = v[0];
    for (int x : v) {
        if (x < lo) lo = x;
        if (x > hi) hi = x;
    }
    return {lo, hi};
}

int main() {
    std::vector<int> data = {3, 1, 4, 1, 5, 9, 2, 6};
    auto [lo, hi] = minMax(data);
    std::cout << "min=" << lo << " max=" << hi << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "minMax returns a std::pair<int,int>.",
                                            "It scans the vector once to find both extremes.",
                                            "main() uses structured bindings to unpack the result.",
                                            "The output prints the min and max."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `min=1 max=9`,
                                    explanations: [
                                        "The minimum of the vector is 1.",
                                        "The maximum is 9.",
                                        "Structured bindings unpack first into lo and second into hi.",
                                        "This is the idiomatic way to return two values."
                                    ]
                                },
                                explanations: [
                                    "This is the classic use case for std::pair.",
                                    "It avoids defining a custom struct for a simple two-value return.",
                                    "Structured bindings make the call site clean."
                                ]
                            },
                            {
                                description: "Using std::pair as a map value",
                                codeExamples: [
                                    {
                                        description: "map_pair.cpp — std::map with pair values",
                                        code: `#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, std::pair<int, int>> scores;
    scores["Alice"] = {90, 85};
    scores["Bob"]   = {75, 80};

    for (const auto& [name, marks] : scores) {
        std::cout << name << ": " << marks.first
                  << ", " << marks.second << '\\n';
    }
    return 0;
}`,
                                        explanations: [
                                            "The map maps names to pairs of marks.",
                                            "Insertion uses braced initialization.",
                                            "The range-for uses structured bindings.",
                                            "marks.first and marks.second access the pair."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Alice: 90, 85
Bob: 75, 80`,
                                    explanations: [
                                        "Alice has marks 90 and 85.",
                                        "Bob has marks 75 and 80.",
                                        "The map iterates in sorted key order (Alice, Bob).",
                                        "Pairs store the two marks together."
                                    ]
                                },
                                explanations: [
                                    "std::pair is commonly used as a value type in maps.",
                                    "It bundles related data without a custom struct.",
                                    "Structured bindings simplify iteration."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "std::map and std::unordered_map store std::pair<const Key, Value> as their element type.",
                            "std::minmax returns a std::pair<const T&, const T&>.",
                            "Functions returning success/failure plus a value often use std::pair<bool, T>.",
                            "Coordinate systems use std::pair<double, double> for 2D points.",
                            "std::equal_range returns a pair of iterators.",
                            "Graph algorithms store edges as std::pair<int, int>."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::pair - https://en.cppreference.com/w/cpp/utility/pair",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [pairs]",
                            "Microsoft Learn — pair Structure - https://learn.microsoft.com/en-us/cpp/standard-library/pair-structure",
                            "cplusplus.com — std::pair - https://cplusplus.com/reference/utility/pair/",
                            "C++ Core Guidelines — SL.con.2 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::tuple",
                definitions: [
                    "Core Definition: std::tuple is a class template that holds a fixed number of values of possibly different types as a single object.",
                    "Technical Definition: std::tuple<Types...> is a variadic class template defined in <tuple> that stores its elements in an implementation-defined layout, providing std::get, std::tuple_size, std::tuple_element, comparison, and structured bindings, as specified in [tuple] of the C++ standard.",
                    "Beginner-Friendly Explanation: A tuple is like a multi-slot box — you decide how many slots it has and what goes in each. It generalizes std::pair to any number of elements."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::tuple",
                                    code: `#include <tuple>

std::tuple<T1, T2, T3> t;
std::tuple<T1, T2, T3> t{v1, v2, v3};
auto t = std::make_tuple(v1, v2, v3);`,
                                    explanations: [
                                        "std::tuple<T1, T2, T3> declares a tuple of three types.",
                                        "Braced initialization sets each element.",
                                        "std::make_tuple deduces types from arguments.",
                                        "Elements are accessed via std::get<I>(t)."
                                    ]
                                },
                                {
                                    description: "Accessing tuple elements",
                                    code: `auto t = std::make_tuple(1, 2.5, std::string("three"));
std::cout << std::get<0>(t) << '\\n';  // 1
std::cout << std::get<1>(t) << '\\n';  // 2.5
std::cout << std::get<2>(t) << '\\n';  // three
std::cout << std::get<std::string>(t) << '\\n'; // by type (if unique)`,
                                    explanations: [
                                        "std::get<0>(t) accesses the first element.",
                                        "Index must be a compile-time constant.",
                                        "std::get<T>(t) accesses by type if unique.",
                                        "Types must match exactly."
                                    ]
                                },
                                {
                                    description: "Structured bindings with tuple (C++17)",
                                    code: `auto [a, b, c] = std::make_tuple(1, 2.5, std::string("three"));
std::cout << a << ' ' << b << ' ' << c << '\\n';`,
                                    explanations: [
                                        "Structured bindings unpack all three elements.",
                                        "a is int, b is double, c is std::string.",
                                        "This is the cleanest way to use tuples.",
                                        "C++17 or later is required."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Returning multiple values with std::tuple",
                                codeExamples: [
                                    {
                                        description: "tuple.cpp — function returning name, age, score",
                                        code: `#include <iostream>
#include <tuple>
#include <string>

std::tuple<std::string, int, double> getRecord() {
    return {"Alice", 30, 95.5};
}

int main() {
    auto [name, age, score] = getRecord();
    std::cout << name << ", " << age << ", " << score << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "getRecord returns a tuple of three types.",
                                            "main() uses structured bindings to unpack.",
                                            "name is std::string, age is int, score is double.",
                                            "The output prints all three."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Alice, 30, 95.5`,
                                    explanations: [
                                        "The tuple holds 'Alice', 30, and 95.5.",
                                        "Structured bindings unpack them in order.",
                                        "The output confirms the values and types.",
                                        "This is a clean way to return multiple values."
                                    ]
                                },
                                explanations: [
                                    "std::tuple generalizes std::pair to any arity.",
                                    "Structured bindings make tuples ergonomic.",
                                    "This pattern replaces out-parameters in modern C++."
                                ]
                            },
                            {
                                description: "Using std::tie and std::tuple_cat",
                                codeExamples: [
                                    {
                                        description: "tie_cat.cpp — tie for unpacking, tuple_cat for concatenation",
                                        code: `#include <iostream>
#include <tuple>
#include <string>

int main() {
    int x; double y; std::string z;
    std::tie(x, y, z) = std::make_tuple(1, 2.5, std::string("three"));
    std::cout << x << ' ' << y << ' ' << z << '\\n';

    auto a = std::make_tuple(1, 2);
    auto b = std::make_tuple(3, 4);
    auto c = std::tuple_cat(a, b);
    std::cout << std::get<0>(c) << ' ' << std::get<3>(c) << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "std::tie creates a tuple of references.",
                                            "Assigning to it unpacks the right-hand tuple.",
                                            "std::tuple_cat concatenates tuples.",
                                            "c has four elements."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `1 2.5 three
1 4`,
                                    explanations: [
                                        "tie unpacks the values into x, y, z.",
                                        "tuple_cat concatenates a and b.",
                                        "c[0] is 1 from a, c[3] is 4 from b.",
                                        "This shows tie and tuple_cat in action."
                                    ]
                                },
                                explanations: [
                                    "std::tie is the pre-C++17 way to unpack.",
                                    "std::tuple_cat combines tuples at compile time.",
                                    "Both are useful in generic code."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Database query results are often represented as tuples of column values.",
                            "Parsers return tuples of (token, position, error) for lexing.",
                            "Math libraries return tuples of (quotient, remainder) from division.",
                            "std::tie is used to implement operator< for multi-field structs.",
                            "Generic code uses tuples to store parameter packs.",
                            "std::tuple is used with std::apply to call functions with unpacked arguments."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::tuple - https://en.cppreference.com/w/cpp/utility/tuple",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [tuple]",
                            "Microsoft Learn — tuple Class - https://learn.microsoft.com/en-us/cpp/standard-library/tuple-class",
                            "cplusplus.com — std::tuple - https://cplusplus.com/reference/tuple/tuple/",
                            "C++ Core Guidelines — SL.con.2 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::optional",
                definitions: [
                    "Core Definition: std::optional is a class template that represents a value that may or may not be present.",
                    "Technical Definition: std::optional<T> is a class template defined in <optional> that either contains a value of type T or is empty, providing has_value, value, value_or, operator*, and comparison operators, as specified in [optional] of the C++ standard.",
                    "Beginner-Friendly Explanation: An optional is like a box that may or may not have something inside. You can check if it is empty before using the contents."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::optional",
                                    code: `#include <optional>

std::optional<T> o;              // empty
std::optional<T> o{value};       // contains value
std::optional<T> o = std::nullopt; // empty`,
                                    explanations: [
                                        "std::optional<T> declares an optional of type T.",
                                        "Default construction creates an empty optional.",
                                        "Braced initialization creates an engaged optional.",
                                        "std::nullopt explicitly represents emptiness."
                                    ]
                                },
                                {
                                    description: "Checking and accessing",
                                    code: `std::optional<int> o = 42;
if (o.has_value()) {
    std::cout << *o << '\\n';
}
std::cout << o.value_or(0) << '\\n';`,
                                    explanations: [
                                        "has_value() checks if the optional is engaged.",
                                        "*o dereferences the optional.",
                                        "value_or(default) returns the value or a default.",
                                        "value() throws std::bad_optional_access if empty."
                                    ]
                                },
                                {
                                    description: "Monadic operations (C++23)",
                                    code: `std::optional<int> o = 21;
auto result = o
    .and_then([](int x) { return std::optional<int>(x * 2); })
    .transform([](int x) { return x + 1; });
std::cout << result.value_or(-1) << '\\n'; // 43`,
                                    explanations: [
                                        "and_then chains a function returning an optional.",
                                        "transform applies a function to the value.",
                                        "The chain short-circuits if empty.",
                                        "C++23 or later is required."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Safe integer parsing with std::optional",
                                codeExamples: [
                                    {
                                        description: "parse.cpp — returning optional from a parser",
                                        code: `#include <iostream>
#include <optional>
#include <string>
#include <charconv>

std::optional<int> parse_int(const std::string& s) {
    int value{};
    auto [ptr, ec] = std::from_chars(s.data(), s.data() + s.size(), value);
    if (ec == std::errc{} && ptr == s.data() + s.size()) {
        return value;
    }
    return std::nullopt;
}

int main() {
    for (const std::string& s : {"42", "abc", "7x", ""}) {
        auto v = parse_int(s);
        if (v) {
            std::cout << "'" << s << "' -> " << *v << '\\n';
        } else {
            std::cout << "'" << s << "' -> invalid\\n";
        }
    }
    return 0;
}`,
                                        explanations: [
                                            "parse_int returns std::optional<int>.",
                                            "std::from_chars parses the integer.",
                                            "If parsing fails or leaves trailing characters, nullopt is returned.",
                                            "main() iterates over test strings and prints results."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `'42' -> 42
'abc' -> invalid
'7x' -> invalid
'' -> invalid`,
                                    explanations: [
                                        "'42' parses successfully to 42.",
                                        "'abc' fails to parse.",
                                        "'7x' has trailing characters and fails.",
                                        "'' is empty and fails.",
                                        "The optional explicitly models failure."
                                    ]
                                },
                                explanations: [
                                    "std::optional is ideal for parse-or-fail functions.",
                                    "It replaces sentinel values like -1 or INT_MIN.",
                                    "The caller must check engagement, making failure explicit."
                                ]
                            },
                            {
                                description: "Optional with value_or for defaults",
                                codeExamples: [
                                    {
                                        description: "config.cpp — optional config value with default",
                                        code: `#include <iostream>
#include <optional>
#include <string>

std::optional<int> readPort(bool present) {
    if (present) return 8080;
    return std::nullopt;
}

int main() {
    int port1 = readPort(true).value_or(3000);
    int port2 = readPort(false).value_or(3000);
    std::cout << "port1=" << port1 << " port2=" << port2 << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "readPort returns an optional int.",
                                            "value_or provides a default when empty.",
                                            "main() demonstrates both engaged and empty cases.",
                                            "The output shows the default applied for the empty case."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `port1=8080 port2=3000`,
                                    explanations: [
                                        "port1 uses the parsed 8080.",
                                        "port2 uses the default 3000.",
                                        "value_or is concise and safe.",
                                        "This is a common configuration pattern."
                                    ]
                                },
                                explanations: [
                                    "value_or is the simplest way to apply a default.",
                                    "It avoids explicit has_value checks.",
                                    "The default is computed eagerly."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Configuration systems use std::optional for settings that may be absent.",
                            "Parsers return std::optional for fields that may not appear.",
                            "Database queries use std::optional for nullable columns.",
                            "Cache lookups return std::optional to indicate hit or miss.",
                            "std::optional is used in APIs that previously returned raw pointers.",
                            "Monadic operations chain optional computations in C++23."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::optional - https://en.cppreference.com/w/cpp/utility/optional",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [optional]",
                            "Microsoft Learn — optional Class - https://learn.microsoft.com/en-us/cpp/standard-library/optional-class",
                            "cplusplus.com — std::optional - https://cplusplus.com/reference/optional/optional/",
                            "C++ Core Guidelines — SL.con.2 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::variant",
                definitions: [
                    "Core Definition: std::variant is a class template that represents a type-safe union, holding a value of exactly one of its alternative types at a time.",
                    "Technical Definition: std::variant<Types...> is a class template defined in <variant> that stores one value from its list of alternative types, providing std::get, std::visit, std::holds_alternative, and valueless_by_exception, as specified in [variant] of the C++ standard.",
                    "Beginner-Friendly Explanation: A variant is like a box that can hold exactly one of several possible types. You can ask which type it currently holds and use it accordingly."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::variant",
                                    code: `#include <variant>

std::variant<T1, T2, T3> v;
v = T1{...};
v = T2{...};`,
                                    explanations: [
                                        "std::variant<T1, T2, T3> declares a variant of three types.",
                                        "Assignment changes the active alternative.",
                                        "The first alternative must be default-constructible for default construction.",
                                        "std::monostate can be used to make it default-constructible."
                                    ]
                                },
                                {
                                    description: "Accessing variant alternatives",
                                    code: `std::variant<int, std::string> v = 42;
std::cout << std::get<int>(v) << '\\n';
v = std::string("hello");
std::cout << std::get<std::string>(v) << '\\n';`,
                                    explanations: [
                                        "std::get<T>(v) accesses the value if T is active.",
                                        "Throws std::bad_variant_access if T is not active.",
                                        "Assignment changes the active alternative.",
                                        "std::get<I>(v) accesses by index."
                                    ]
                                },
                                {
                                    description: "Visiting with std::visit",
                                    code: `std::variant<int, std::string> v = 42;
std::visit([](auto&& arg) {
    std::cout << arg << '\\n';
}, v);`,
                                    explanations: [
                                        "std::visit calls the visitor with the active alternative.",
                                        "The generic lambda accepts any type.",
                                        "This is the type-safe way to handle variants.",
                                        "Overload sets are common for multi-type visitors."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "A JSON-like value using std::variant",
                                codeExamples: [
                                    {
                                        description: "json.cpp — variant for JSON values",
                                        code: `#include <iostream>
#include <variant>
#include <string>
#include <vector>

using JsonValue = std::variant<
    std::monostate,
    bool,
    double,
    std::string,
    std::vector<int>
>;

void print(const JsonValue& v) {
    std::visit([](auto&& arg) {
        using T = std::decay_t<decltype(arg)>;
        if constexpr (std::is_same_v<T, std::monostate>) {
            std::cout << "null";
        } else if constexpr (std::is_same_v<T, bool>) {
            std::cout << (arg ? "true" : "false");
        } else if constexpr (std::is_same_v<T, double>) {
            std::cout << arg;
        } else if constexpr (std::is_same_v<T, std::string>) {
            std::cout << '"' << arg << '"';
        } else if constexpr (std::is_same_v<T, std::vector<int>>) {
            std::cout << '[';
            for (size_t i = 0; i < arg.size(); ++i) {
                if (i) std::cout << ',';
                std::cout << arg[i];
            }
            std::cout << ']';
        }
    }, v);
}

int main() {
    JsonValue a = 3.14;
    JsonValue b = std::string("hello");
    JsonValue c = std::vector<int>{1, 2, 3};
    JsonValue d = std::monostate{};
    print(a); std::cout << '\\n';
    print(b); std::cout << '\\n';
    print(c); std::cout << '\\n';
    print(d); std::cout << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "JsonValue is a variant of null, bool, double, string, and int vector.",
                                            "print uses std::visit with a generic lambda.",
                                            "if constexpr dispatches on the active type.",
                                            "main() creates one of each and prints them."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `3.14
"hello"
[1,2,3]
null`,
                                    explanations: [
                                        "3.14 prints as a double.",
                                        "'hello' prints with quotes.",
                                        "[1,2,3] prints the vector.",
                                        "monostate prints as null.",
                                        "Each visit dispatches to the correct branch."
                                    ]
                                },
                                explanations: [
                                    "std::variant is ideal for JSON-like recursive data.",
                                    "std::visit provides type-safe dispatch.",
                                    "if constexpr allows per-type handling.",
                                    "This pattern is common in parsers and interpreters."
                                ]
                            },
                            {
                                description: "holds_alternative and get_if",
                                codeExamples: [
                                    {
                                        description: "check.cpp — checking and extracting variant values",
                                        code: `#include <iostream>
#include <variant>
#include <string>

int main() {
    std::variant<int, std::string> v = 42;
    if (std::holds_alternative<int>(v)) {
        std::cout << "int: " << std::get<int>(v) << '\\n';
    }
    if (auto* p = std::get_if<std::string>(&v)) {
        std::cout << "string: " << *p << '\\n';
    } else {
        std::cout << "not a string\\n";
    }
    v = std::string("hello");
    if (auto* p = std::get_if<std::string>(&v)) {
        std::cout << "string: " << *p << '\\n';
    }
    return 0;
}`,
                                        explanations: [
                                            "holds_alternative checks the active type.",
                                            "get_if returns a pointer or nullptr.",
                                            "The first check finds int.",
                                            "After assignment, the second get_if finds string."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `int: 42
not a string
string: hello`,
                                    explanations: [
                                        "Initially the variant holds int 42.",
                                        "get_if<std::string> returns nullptr, so 'not a string'.",
                                        "After assignment, get_if<std::string> returns a pointer.",
                                        "The string is printed."
                                    ]
                                },
                                explanations: [
                                    "get_if is the non-throwing way to access variants.",
                                    "holds_alternative is the explicit check.",
                                    "These are useful when exceptions are undesirable."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "JSON and YAML parsers use std::variant for heterogeneous values.",
                            "State machines use std::variant for states with different data.",
                            "Error handling uses std::variant<Value, Error> as a result type.",
                            "Interpreters use std::variant for AST nodes.",
                            "Network protocols use std::variant for message types.",
                            "std::variant is used in std::expected-like result types."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::variant - https://en.cppreference.com/w/cpp/utility/variant",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [variant]",
                            "Microsoft Learn — variant Class - https://learn.microsoft.com/en-us/cpp/standard-library/variant-class",
                            "cplusplus.com — std::variant - https://cplusplus.com/reference/variant/variant/",
                            "C++ Core Guidelines — SL.con.2 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::any",
                definitions: [
                    "Core Definition: std::any is a class that can hold a value of any copy-constructible type, with type-safe retrieval via std::any_cast.",
                    "Technical Definition: std::any is a class defined in <any> that stores an object of any copy-constructible type, providing type-safe access through std::any_cast and runtime type queries via type(), as specified in [any] of the C++ standard.",
                    "Beginner-Friendly Explanation: An any is like a labeled box that can hold anything — but to get the contents out, you must know what type you put in."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::any",
                                    code: `#include <any>

std::any a;
a = 42;
a = std::string("hello");
a.reset();`,
                                    explanations: [
                                        "std::any a declares an empty any.",
                                        "Assignment stores a copy of the value.",
                                        "reset() clears the any.",
                                        "The stored type is tracked internally."
                                    ]
                                },
                                {
                                    description: "Retrieving values with std::any_cast",
                                    code: `std::any a = 42;
int x = std::any_cast<int>(a);        // copy
int& r = std::any_cast<int&>(a);      // reference
int* p = std::any_cast<int>(&a);      // pointer or nullptr`,
                                    explanations: [
                                        "any_cast<T>(a) returns a copy or throws std::bad_any_cast.",
                                        "any_cast<T&>(a) returns a reference.",
                                        "any_cast<T>(&a) returns a pointer or nullptr.",
                                        "The type must match exactly."
                                    ]
                                },
                                {
                                    description: "Checking the stored type",
                                    code: `std::any a = 42;
if (a.has_value()) {
    std::cout << a.type().name() << '\\n';
}
if (a.type() == typeid(int)) {
    std::cout << std::any_cast<int>(a) << '\\n';
}`,
                                    explanations: [
                                        "has_value() checks if the any is non-empty.",
                                        "type() returns a std::type_info.",
                                        "typeid comparison checks the stored type.",
                                        "any_cast is used after the check."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Storing heterogeneous values with std::any",
                                codeExamples: [
                                    {
                                        description: "any.cpp — storing and retrieving different types",
                                        code: `#include <iostream>
#include <any>
#include <string>
#include <vector>

int main() {
    std::vector<std::any> values;
    values.push_back(42);
    values.push_back(std::string("hello"));
    values.push_back(3.14);
    values.push_back(true);

    for (const auto& v : values) {
        if (v.type() == typeid(int)) {
            std::cout << "int: " << std::any_cast<int>(v) << '\\n';
        } else if (v.type() == typeid(std::string)) {
            std::cout << "string: " << std::any_cast<std::string>(v) << '\\n';
        } else if (v.type() == typeid(double)) {
            std::cout << "double: " << std::any_cast<double>(v) << '\\n';
        } else if (v.type() == typeid(bool)) {
            std::cout << "bool: " << std::any_cast<bool>(v) << '\\n';
        }
    }
    return 0;
}`,
                                        explanations: [
                                            "std::vector<std::any> holds heterogeneous values.",
                                            "Each push_back stores a copy of the value.",
                                            "The loop checks type() before any_cast.",
                                            "Each branch prints the value with its type."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `int: 42
string: hello
double: 3.14
bool: 1`,
                                    explanations: [
                                        "The int 42 prints as 'int: 42'.",
                                        "The string prints as 'string: hello'.",
                                        "The double prints as 'double: 3.14'.",
                                        "The bool prints as 1 (true).",
                                        "Type checks ensure safe extraction."
                                    ]
                                },
                                explanations: [
                                    "std::any allows heterogeneous storage without inheritance.",
                                    "Type checks are mandatory before extraction.",
                                    "This pattern is useful for dynamic configuration."
                                ]
                            },
                            {
                                description: "Safe extraction with any_cast pointer form",
                                codeExamples: [
                                    {
                                        description: "any_ptr.cpp — non-throwing extraction",
                                        code: `#include <iostream>
#include <any>
#include <string>

int main() {
    std::any a = std::string("hello");
    if (auto* p = std::any_cast<std::string>(&a)) {
        std::cout << "string: " << *p << '\\n';
    }
    if (auto* p = std::any_cast<int>(&a)) {
        std::cout << "int: " << *p << '\\n';
    } else {
        std::cout << "not an int\\n";
    }
    return 0;
}`,
                                        explanations: [
                                            "any_cast<T>(&a) returns a pointer or nullptr.",
                                            "The first check finds the string.",
                                            "The second check fails and prints 'not an int'.",
                                            "This form does not throw."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `string: hello
not an int`,
                                    explanations: [
                                        "The string is extracted successfully.",
                                        "The int extraction returns nullptr.",
                                        "The else branch prints the failure message.",
                                        "This is the safe, non-throwing pattern."
                                    ]
                                },
                                explanations: [
                                    "The pointer form of any_cast is preferred when failure is expected.",
                                    "It avoids exceptions and is easier to read.",
                                    "This is the idiomatic way to check and extract."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Plugin systems store configuration values of arbitrary types in std::any.",
                            "Scripting engines store variables of dynamic types in std::any.",
                            "GUI frameworks store user data attached to widgets in std::any.",
                            "Test frameworks store arbitrary test parameters in std::any.",
                            "Serialization libraries use std::any for dynamic property bags.",
                            "Dependency injection containers store services as std::any."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::any - https://en.cppreference.com/w/cpp/utility/any",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [any]",
                            "Microsoft Learn — any Class - https://learn.microsoft.com/en-us/cpp/standard-library/any-class",
                            "cplusplus.com — std::any - https://cplusplus.com/reference/any/any/",
                            "C++ Core Guidelines — SL.con.2 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            },
            {
                title: "std::reference_wrapper",
                definitions: [
                    "Core Definition: std::reference_wrapper is a class template that wraps a reference in a copyable, assignable object.",
                    "Technical Definition: std::reference_wrapper<T> is a class template defined in <functional> that holds a reference to an object of type T, providing implicit conversion to T& and supporting copy and assignment, as specified in [refwrap] of the C++ standard.",
                    "Beginner-Friendly Explanation: A reference_wrapper is a reference you can copy and store in containers — normal references cannot be copied or stored, but reference_wrapper can."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of std::reference_wrapper",
                                    code: `#include <functional>

int x = 42;
std::reference_wrapper<int> r = x;       // wraps x
r.get() = 100;                            // modifies x
int& ref = r;                             // implicit conversion`,
                                    explanations: [
                                        "std::reference_wrapper<int> wraps a reference to x.",
                                        "get() returns the underlying reference.",
                                        "Implicit conversion to int& is supported.",
                                        "The wrapper is copyable and assignable."
                                    ]
                                },
                                {
                                    description: "Using std::ref and std::cref",
                                    code: `#include <functional>

int x = 42;
auto r = std::ref(x);        // reference_wrapper<int>
auto cr = std::cref(x);      // reference_wrapper<const int>`,
                                    explanations: [
                                        "std::ref deduces the type and returns a reference_wrapper.",
                                        "std::cref returns a reference_wrapper<const T>.",
                                        "These are the idiomatic helpers.",
                                        "They are commonly used with std::bind and std::thread."
                                    ]
                                },
                                {
                                    description: "Storing references in a vector",
                                    code: `std::vector<int> data = {1, 2, 3, 4, 5};
std::vector<std::reference_wrapper<int>> refs;
for (int& x : data) refs.push_back(std::ref(x));
refs[0].get() = 100; // modifies data[0]`,
                                    explanations: [
                                        "The vector stores reference_wrappers.",
                                        "std::ref wraps each element.",
                                        "get() accesses and modifies the original.",
                                        "This is not possible with plain references."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Storing references in a vector",
                                codeExamples: [
                                    {
                                        description: "refwrap.cpp — vector of reference_wrappers",
                                        code: `#include <iostream>
#include <functional>
#include <vector>

int main() {
    int a = 1, b = 2, c = 3;
    std::vector<std::reference_wrapper<int>> refs = {std::ref(a), std::ref(b), std::ref(c)};

    for (auto& r : refs) {
        r.get() *= 10;
    }

    std::cout << a << ' ' << b << ' ' << c << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "The vector stores reference_wrappers to a, b, c.",
                                            "The loop multiplies each referenced value by 10.",
                                            "get() returns the underlying reference.",
                                            "The original variables are modified."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `10 20 30`,
                                    explanations: [
                                        "a becomes 10, b becomes 20, c becomes 30.",
                                        "The modifications are visible in the originals.",
                                        "This is the key advantage over storing copies.",
                                        "The vector remains copyable."
                                    ]
                                },
                                explanations: [
                                    "std::reference_wrapper enables reference semantics in containers.",
                                    "Plain references cannot be stored in vectors.",
                                    "This is a common pattern for views and selections."
                                ]
                            },
                            {
                                description: "Using std::ref with std::thread",
                                codeExamples: [
                                    {
                                        description: "thread_ref.cpp — passing references to threads",
                                        code: `#include <iostream>
#include <thread>
#include <functional>

void addOne(int& x) { ++x; }

int main() {
    int value = 41;
    std::thread t(addOne, std::ref(value));
    t.join();
    std::cout << "value=" << value << '\\n';
    return 0;
}`,
                                        explanations: [
                                            "std::thread copies its arguments by default.",
                                            "std::ref passes a reference instead.",
                                            "addOne modifies the original value.",
                                            "join() waits for the thread to finish."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `value=42`,
                                    explanations: [
                                        "The thread increments value from 41 to 42.",
                                        "std::ref ensures the reference is passed, not a copy.",
                                        "The output confirms the modification.",
                                        "This is the standard pattern for thread arguments."
                                    ]
                                },
                                explanations: [
                                    "std::thread requires copyable arguments by default.",
                                    "std::ref wraps the reference to make it copyable.",
                                    "This is essential for out-parameters in threads."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "std::thread uses std::ref to pass references to thread functions.",
                            "std::bind uses std::ref and std::cref to bind references.",
                            "std::function can store callables that capture references via std::ref.",
                            "Selection views in editors store reference_wrappers to model objects.",
                            "Observer patterns store reference_wrappers to observers.",
                            "Generic algorithms use reference_wrapper to avoid copies."
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "cppreference.com — std::reference_wrapper - https://en.cppreference.com/w/cpp/utility/functional/reference_wrapper",
                            "ISO/IEC 14882:2020 (C++20 Standard) — [refwrap]",
                            "Microsoft Learn — reference_wrapper Class - https://learn.microsoft.com/en-us/cpp/standard-library/reference-wrapper-class",
                            "cplusplus.com — std::reference_wrapper - https://cplusplus.com/reference/functional/reference_wrapper/",
                            "C++ Core Guidelines — F.19 - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
                        ]
                    }
                ]
            }
        ]
    }
]